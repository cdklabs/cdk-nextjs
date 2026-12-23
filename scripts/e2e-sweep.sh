#!/usr/bin/env bash
#
# Deletes compatibility-harness stacks: a shard's own shared stack after its run
# (`--shared`), and orphans a cancelled, timed-out or dead shard left behind.
#
# Dry run by default: prints what it would delete and exits 0. Pass `--apply`
# to actually delete. Only stacks that are named
# `hrns-*` *and* tagged `cdk-nextjs:harness=1` *and* older than
# HARNESS_SWEEP_MAX_AGE_HOURS (default 6) are ever considered. "Older" is
# measured from the stack's last sign of use, not its creation: see
# `idle_hours` below.
#
# A stack in DELETE_FAILED is a candidate like any other - it is still holding
# whatever it failed to delete - and goes through the same gates. Its buckets
# are emptied before the delete is retried: see `empty_stack_buckets`.
#
# `--wait` blocks until every delete finishes and exits non-zero if any ends in
# DELETE_FAILED, so a caller that deploys into the same name next (a CI shard)
# never starts while the old stack is still DELETE_IN_PROGRESS. A delete that
# fails on a bucket is retried once, after emptying the stack's buckets.
#
# `--stack NAME` (or `--shared`) narrows the sweep to one stack by name and drops
# the age floor. That is the *only* safe way to delete a stack minutes after
# creating it: `HARNESS_SWEEP_MAX_AGE_HOURS=0` alone would also match every other
# `hrns-*` stack in the account, including another shard's, or one a developer
# is running against right then (`HARNESS_SHARED_STACK_SUFFIX=dev-$USER`).
#
# Usage:
#   scripts/e2e-sweep.sh                 # list candidates
#   scripts/e2e-sweep.sh --apply         # delete them
#   scripts/e2e-sweep.sh --apply --shared    # delete just the shared stack
#   scripts/e2e-sweep.sh --apply --stack hrns-app-1a2b3c4d
#   scripts/e2e-sweep.sh --apply --shared --wait   # and block until it is gone
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=scripts/e2e-harness/common.sh
source "$SCRIPT_DIR/e2e-harness/common.sh"

APPLY=0
ONLY_STACK=""
WAIT=0
while [ "$#" -gt 0 ]; do
  case "$1" in
  --apply) APPLY=1 ;;
  --wait) WAIT=1 ;;
  --shared) ONLY_STACK="$(harness_stack_name)" ;;
  --stack)
    ONLY_STACK="${2:-}"
    if [ -z "$ONLY_STACK" ]; then
      echo "$0: --stack needs a stack name" >&2
      exit 2
    fi
    shift
    ;;
  *)
    echo "usage: $0 [--apply] [--shared|--stack NAME] [--wait]" >&2
    exit 2
    ;;
  esac
  shift
done

# Naming one stack replaces the age floor rather than adding to it: the name is
# what makes the deletion safe, and the caller asking for it by name is the caller
# that created it.
if [ -n "$ONLY_STACK" ]; then
  MAX_AGE_HOURS=0
else
  MAX_AGE_HOURS="${HARNESS_SWEEP_MAX_AGE_HOURS:-6}"
fi
export HARNESS_STACK_PREFIX

# An age floor, not just a tag match: a concurrent run's stacks carry the same
# tag, and deleting one out from under a running test would look like an adapter
# bug. A harness deploy plus its test finishes well inside an hour.
#
# The floor is measured from a stack's last sign of use (`idle_hours`), not just
# CloudFormation's `CreationTime` / `LastUpdatedTime`: a shared stack is reused by
# name for hours and deployed into by hotswap, which never goes through
# CloudFormation, so neither timestamp moves. What does move is the server
# function's `LastModified` (or the ECS service's latest deployment), which every
# test file's hotswap rewrites.
#
# One stack by name is described by name. Listing every stack needs
# `cloudformation:ListStacks`, which a shard's own cleanup (`--shared`) should
# not depend on: before GitHubActionRole had it, that cleanup failed on
# AccessDenied and left its stack behind. A named stack that is already gone is
# simply not a candidate.
list_stacks() {
  if [ -z "$ONLY_STACK" ]; then
    aws cloudformation describe-stacks --output json
    return
  fi
  local out
  if out="$(aws cloudformation describe-stacks --stack-name "$ONLY_STACK" --output json 2>&1)"; then
    printf '%s' "$out"
    return
  fi
  case "$out" in
    *"does not exist"*) printf '{"Stacks":[]}' ;;
    *)
      printf '%s\n' "$out" >&2
      return 1
      ;;
  esac
}

# The tagged `hrns-*` stacks that are not already being deleted, one per line as
# `name status created updated probe`, tab-separated.
# DELETE_IN_PROGRESS is already going; DELETE_COMPLETE is gone. A DELETE_FAILED
# stack is exactly what needs another attempt.
LISTING="$(list_stacks)"
CANDIDATES="$(
  printf '%s' "$LISTING" | node -e '
    const { HARNESS_TAG_KEY, HARNESS_TAG_VALUE, HARNESS_STACK_PREFIX } = process.env;
    let raw = "";
    process.stdin.on("data", (chunk) => (raw += chunk));
    process.stdin.on("end", () => {
      for (const stack of JSON.parse(raw).Stacks || []) {
        if (!stack.StackName.startsWith(HARNESS_STACK_PREFIX)) continue;
        if (["DELETE_IN_PROGRESS", "DELETE_COMPLETE"].includes(stack.StackStatus)) continue;
        const tagged = (stack.Tags || []).some(
          (tag) => tag.Key === HARNESS_TAG_KEY && tag.Value === HARNESS_TAG_VALUE,
        );
        if (!tagged) continue;
        // What a hotswap moves: the server function for the Functions types,
        // the ECS service (as `ecs:<cluster>/<service>`) for the Containers types.
        // Not a Web Function: the CDK CLI cannot hotswap one, so every deploy
        // of it is a full one, which moves the stack timestamp, and Lambda
        // `get-function-configuration` is not the API that reads it. (No
        // apostrophes in here: this script is single-quoted.)
        const output = (key) => ((stack.Outputs || []).find((o) => o.OutputKey === key) || {}).OutputValue;
        const webFunctions = output("ServerFunctionKind") === "WebFunction";
        const fn = webFunctions ? undefined : output("ServerFunctionName");
        const cluster = output("EcsClusterName");
        const service = output("EcsServiceName");
        const probe = fn || (cluster && service ? `ecs:${cluster}/${service}` : "-");
        console.log(
          [stack.StackName, stack.StackStatus, stack.CreationTime, stack.LastUpdatedTime || "-", probe].join("\t"),
        );
      }
    });
  '
)"

# Hours, rounded down to 0.1, since the most recent of a stack's CloudFormation
# timestamps and its probe's last hotswap. Read-only. A function or service that
# is gone (a DELETE_FAILED stack, say) contributes nothing - including a service
# ECS reports MISSING in a cluster that is still there, which comes back with no
# `services` at all, hence the `|| []`. Any other read failure
# (throttling, AccessDenied) returns non-zero instead, and the caller keeps the
# stack: without that timestamp, the floor can't tell an abandoned stack from one
# being hotswapped into right now.
idle_hours() {
  local created="$1" updated="$2" probe="$3"
  local modified=""
  if [ "${probe#ecs:}" != "$probe" ]; then
    local cluster service
    cluster="${probe#ecs:}"
    service="${cluster#*/}"
    cluster="${cluster%%/*}"
    if ! modified="$(aws ecs describe-services --cluster "$cluster" --services "$service" \
      --query 'max_by(services[0].deployments || `[]`, &updatedAt).updatedAt' --output text 2>&1)"; then
      case "$modified" in
        *ClusterNotFoundException*) modified="" ;;
        *)
          echo "sweep: cannot read $probe's deployments: $modified" >&2
          return 1
          ;;
      esac
    fi
  elif [ "$probe" != "-" ]; then
    if ! modified="$(aws lambda get-function-configuration --function-name "$probe" \
      --query LastModified --output text 2>&1)"; then
      case "$modified" in
        *ResourceNotFoundException*) modified="" ;;
        *)
          echo "sweep: cannot read $probe's LastModified: $modified" >&2
          return 1
          ;;
      esac
    fi
  fi
  node -e '
    // ISO timestamps, and from ECS possibly epoch seconds, depending on the
    // CLI'"'"'s `cli_timestamp_format`.
    const ms = (t) => !t || t === "-" || t === "None" ? 0
      : /^[\d.]+$/.test(t) ? Number(t) * 1000
      : new Date(t).getTime() || 0;
    const hours = (Date.now() - Math.max(...process.argv.slice(1).map(ms))) / 3_600_000;
    process.stdout.write((Math.floor(hours * 10) / 10).toFixed(1));
  ' "$created" "$updated" "$modified"
}

# A named stack mid-operation (a full update a timed-out deploy left running
# server-side, or its rollback) can't be deleted until it settles:
# `delete-stack` is rejected, and under `set -e` that would end the sweep with
# the stack still up. So poll until it does, bounded at 20 minutes, and print
# the status it settled on - or nothing, if it is gone. Diagnostics on stderr.
# (DELETE_IN_PROGRESS is fine as it is: `delete-stack` on it is a no-op.)
settled_status() {
  local status
  for _ in $(seq 1 80); do
    status="$(harness_stack_status "$1")" || return 1
    case "$status" in
      REVIEW_IN_PROGRESS | DELETE_IN_PROGRESS) break ;;
      *_IN_PROGRESS)
        echo "sweep: $1 is $status; waiting for it to settle" >&2
        sleep 15
        ;;
      *) break ;;
    esac
  done
  printf '%s' "$status"
}

# Empties the S3 buckets a stack still holds, so that retrying its delete can
# remove them. The buckets' own `autoDeleteObjects` custom resource can't: it
# runs early in the first delete and is deleted itself, so whatever lands in a
# bucket after it ran keeps the bucket - and the stack - from ever deleting.
# Measured (hrns-rc-shard-6, 2026-12-16): a cancelled shard's hotswap had
# already invoked the BucketDeployment Lambdas, which kept running after the
# `cdk deploy` that invoked them was killed, so `harness_wait_for_cdk` saw
# nothing to wait for. They uploaded a fixture's static assets and cache seed
# 10-15 seconds after the buckets were emptied, and the stack sat in
# DELETE_FAILED for five days, failing that shard of every run.
#
# Only the stack's own buckets, by physical ID, and only those not yet deleted.
# A Global Web Functions stack's code bucket (`WebFunctionCode
# .fromAssetToManagedBucket`) is versioned, where `s3 rm` would only add delete
# markers, so every version and delete marker goes. A bucket that is already
# gone is skipped.
#
# The writes that left the bucket full can still be landing, but only into a
# stack named here (`--shared`, `--stack`) minutes after its run: a
# BucketDeployment Lambda runs for up to 15 minutes. So a named stack's buckets
# are emptied in up to 10 passes 30 seconds apart, until one finds nothing; one
# still being written to after that fails, leaving the stack to the next sweep.
# An account-wide sweep only reaches stacks idle for HARNESS_SWEEP_MAX_AGE_HOURS,
# so it makes one pass.
empty_stack_buckets() {
  local stack="$1" passes=1 buckets bucket count total pass
  [ -z "$ONLY_STACK" ] || passes=10
  buckets="$(aws cloudformation list-stack-resources --stack-name "$stack" \
    --query "StackResourceSummaries[?ResourceType=='AWS::S3::Bucket' && ResourceStatus!='DELETE_COMPLETE'].PhysicalResourceId" \
    --output text)" || return 1
  for pass in $(seq 1 "$passes"); do
    total=0
    for bucket in $buckets; do
      [ "$bucket" != "None" ] || continue
      count="$(empty_bucket "$bucket")" || return 1
      if [ "$count" != "0" ]; then
        echo "sweep: deleted $count objects from $bucket, which $stack has not deleted"
      fi
      total=$((total + count))
    done
    if [ "$total" = "0" ] || [ "$passes" = "1" ]; then
      return 0
    fi
    [ "$pass" = "$passes" ] || sleep 30
  done
  echo "sweep: $stack's buckets were still being written to after $passes passes" >&2
  return 1
}

# Deletes every object version and delete marker in a bucket, 1000 at a time
# (the most one `delete-objects` takes), and prints how many. An unversioned
# bucket's objects list with version ID `null`, which deletes them too.
# `delete-objects` exits 0 when some keys fail, so its `Errors` are checked.
empty_bucket() {
  local bucket="$1" batch batch_file failures deleted=0
  while :; do
    # stderr apart: a CLI warning on a successful call would corrupt the batch.
    batch_file="$(mktemp)"
    if ! batch="$(aws s3api list-object-versions --bucket "$bucket" --max-keys 1000 --no-paginate \
      --query '{Quiet: `true`, Objects: [(Versions || `[]`)[].{Key: Key, VersionId: VersionId}, (DeleteMarkers || `[]`)[].{Key: Key, VersionId: VersionId}][]}' \
      --output json 2>"$batch_file")"; then
      case "$(cat "$batch_file")" in
        *NoSuchBucket*)
          rm -f "$batch_file"
          break
          ;;
        *)
          cat "$batch_file" >&2
          rm -f "$batch_file"
          return 1
          ;;
      esac
    fi
    rm -f "$batch_file"
    case "$batch" in
      *'"Key"'*) ;;
      *) break ;;
    esac
    # From a file: 1000 entries pass Linux's 128 KiB limit on one argument.
    batch_file="$(mktemp)"
    printf '%s' "$batch" >"$batch_file"
    if ! failures="$(aws s3api delete-objects --bucket "$bucket" --delete "file://$batch_file" \
      --query 'length(Errors || `[]`)' --output text)"; then
      rm -f "$batch_file"
      return 1
    fi
    rm -f "$batch_file"
    if [ "$failures" != "0" ]; then
      echo "sweep: $failures objects in $bucket could not be deleted" >&2
      return 1
    fi
    deleted=$((deleted + $(printf '%s' "$batch" | grep -c '"Key"')))
  done
  printf '%s' "$deleted"
}

DESCRIPTION="harness stacks unused for ${MAX_AGE_HOURS}h"
if [ -n "$ONLY_STACK" ]; then
  DESCRIPTION="harness stack ${ONLY_STACK}"
fi

FOUND=0
DELETED=()
# On fd 4 rather than stdin, so that nothing the loop body runs can read the list
# out from under it.
while IFS=$'\t' read -r name status created updated probe <&4; do
  [ -n "$name" ] || continue
  # An operation in flight is someone using the stack. An account-wide sweep
  # leaves it to the next sweep; a named one waits for it below. (A change set
  # that was never executed, REVIEW_IN_PROGRESS, never settles by itself.)
  if [ -z "$ONLY_STACK" ] && [ "$status" != "REVIEW_IN_PROGRESS" ] \
    && [ "${status%_IN_PROGRESS}" != "$status" ]; then
    echo "sweep: keeping $name - $status"
    continue
  fi
  # Skipped when one stack is named, since that drops the floor altogether.
  used=""
  if [ "$MAX_AGE_HOURS" != "0" ]; then
    if ! idle="$(idle_hours "$created" "$updated" "$probe")"; then
      echo "sweep: keeping $name - could not confirm it is unused"
      continue
    fi
    if ! awk -v idle="$idle" -v max="$MAX_AGE_HOURS" 'BEGIN { exit !(idle >= max) }'; then
      echo "sweep: keeping $name - in use ${idle}h ago"
      continue
    fi
    used=", last used ${idle}h ago"
  fi
  FOUND=1
  if [ "$APPLY" != "1" ]; then
    echo "sweep: would delete $name ($status$used)"
    continue
  fi
  if [ -n "$ONLY_STACK" ]; then
    # A hotswap an orphaned `cdk deploy` is still running is invisible to
    # CloudFormation, so `settled_status` alone would not wait for it.
    harness_wait_for_cdk "$name"
    if ! status="$(settled_status "$name")"; then
      echo "sweep: keeping $name - could not re-read its status" >&2
      exit 1
    fi
    case "$status" in
      "")
        echo "sweep: $name is already gone"
        continue
        ;;
      REVIEW_IN_PROGRESS | DELETE_IN_PROGRESS) ;;
      *_IN_PROGRESS)
        echo "sweep: $name is still $status after 20 minutes; not deleting it" >&2
        exit 1
        ;;
    esac
  else
    # The listing's status can be minutes old by now; a deploy that started
    # since is someone using the stack.
    if ! status="$(harness_stack_status "$name")"; then
      echo "sweep: keeping $name - could not re-read its status"
      continue
    fi
    case "$status" in
      "")
        echo "sweep: $name is already gone"
        continue
        ;;
      REVIEW_IN_PROGRESS) ;;
      *_IN_PROGRESS)
        echo "sweep: keeping $name - $status"
        continue
        ;;
    esac
  fi
  # Re-check the tag immediately before deleting rather than trusting the
  # listing, and after the settle wait, which can outlast the stack it began on.
  if ! harness_stack_is_ours "$name"; then
    echo "sweep: skipping $name - no longer tagged ${HARNESS_TAG_KEY}=${HARNESS_TAG_VALUE}"
    continue
  fi
  echo "sweep: deleting $name ($status$used)"
  harness_stop_proxy "$name"
  if [ "$status" = "DELETE_FAILED" ]; then
    empty_stack_buckets "$name" || echo "sweep: could not empty $name's buckets; deleting anyway" >&2
  fi
  aws cloudformation delete-stack --stack-name "$name"
  DELETED+=("$name")
done 4<<<"$CANDIDATES"

# Log groups outlive their stacks: the ECS task's is the stack's own but
# retained, and Lambda's and Container Insights' are created by AWS outside the
# stack, so no stack setting can expire them. Two days of runs left ~450. Only on
# an account-wide sweep, and only a group whose stack no longer exists (the name
# starts with `<stack>-`) and that is over an hour old - a stack being created
# right now is listed, so its groups are kept.
sweep_log_groups() {
  local stacks
  stacks="$(aws cloudformation describe-stacks \
    --query "Stacks[?starts_with(StackName, '${HARNESS_STACK_PREFIX}')].StackName" \
    --output text | tr '\t' '\n')" || return 1
  local cutoff=$((($(date +%s) - 3600) * 1000))
  local prefix group created base stack live count=0
  for prefix in "${HARNESS_STACK_PREFIX}" "/aws/lambda/${HARNESS_STACK_PREFIX}" \
    "/aws/ecs/containerinsights/${HARNESS_STACK_PREFIX}"; do
    while IFS=$'\t' read -r group created; do
      [ -n "$group" ] || continue
      [ "$created" -lt "$cutoff" ] || continue
      base="${group#/aws/lambda/}"
      base="${base#/aws/ecs/containerinsights/}"
      live=0
      while IFS= read -r stack; do
        if [ -n "$stack" ] && { [ "$base" = "$stack" ] || [ "${base#"$stack"-}" != "$base" ]; }; then
          live=1
          break
        fi
      done <<<"$stacks"
      [ "$live" = "0" ] || continue
      count=$((count + 1))
      if [ "$APPLY" = "1" ]; then
        aws logs delete-log-group --log-group-name "$group"
      else
        echo "sweep: would delete log group $group"
      fi
    done < <(aws logs describe-log-groups --log-group-name-prefix "$prefix" \
      --query 'logGroups[].[logGroupName, creationTime]' --output text)
  done
  if [ "$APPLY" = "1" ]; then
    echo "sweep: deleted $count log groups of stacks that are gone"
  else
    echo "sweep: $count log groups of stacks that are gone"
  fi
}
if [ -z "$ONLY_STACK" ]; then
  sweep_log_groups || echo "sweep: could not sweep log groups" >&2
fi

if [ "$FOUND" = "0" ]; then
  echo "sweep: no ${DESCRIPTION}"
  exit 0
fi
if [ "$APPLY" != "1" ]; then
  echo "sweep: dry run; re-run with --apply to delete the above"
  exit 0
fi

if [ "$WAIT" = "1" ]; then
  FAILED=0
  for name in "${DELETED[@]+"${DELETED[@]}"}"; do
    echo "sweep: waiting for $name to finish deleting"
    if aws cloudformation wait stack-delete-complete --stack-name "$name"; then
      continue
    fi
    echo "sweep: $name did not delete cleanly; its last failure events:" >&2
    aws cloudformation describe-stack-events --stack-name "$name" \
      --query "StackEvents[?ends_with(ResourceStatus, 'FAILED')] | [0:5].[LogicalResourceId, ResourceStatusReason]" \
      --output text >&2 || true
    # Once, here, rather than leaving it to the next sweep: this shard's next
    # run deploys into the same name, and fails on a DELETE_FAILED stack. Only
    # when a bucket is what failed: a retry of anything else would most likely
    # fail the same way, and could run the step out of time.
    if [ "$(harness_stack_status "$name" || true)" = "DELETE_FAILED" ] \
      && [ -n "$(aws cloudformation list-stack-resources --stack-name "$name" \
        --query "StackResourceSummaries[?ResourceType=='AWS::S3::Bucket' && ResourceStatus=='DELETE_FAILED'].LogicalResourceId" \
        --output text 2>/dev/null | grep -v '^None$' || true)" ]; then
      if empty_stack_buckets "$name"; then
        echo "sweep: retrying $name's delete"
        if aws cloudformation delete-stack --stack-name "$name" \
          && aws cloudformation wait stack-delete-complete --stack-name "$name"; then
          echo "sweep: $name deleted on the retry"
          continue
        fi
        echo "sweep: $name's retried delete failed too" >&2
      else
        echo "sweep: could not empty $name's buckets; not retrying its delete" >&2
      fi
    fi
    FAILED=1
  done
  if [ "$FAILED" = "1" ]; then
    echo "sweep: at least one delete failed; the next sweep retries DELETE_FAILED stacks" >&2
    exit 1
  fi
fi
