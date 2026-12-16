import { join } from "node:path";
import { ProjenStruct, Struct } from "@mrgrain/jsii-struct-builder";
import { CdklabsConstructLibrary } from "cdklabs-projen-project-types";
import { javascript, JsonPatch, ReleasableCommits } from "projen";
import { LambdaRuntime } from "projen/lib/awscdk";
import { PullRequestLintTrigger } from "projen/lib/github";
import { JobStep } from "projen/lib/github/workflows-model";
import { UpgradeDependenciesSchedule } from "projen/lib/javascript";

const nodeVersion = 26;
const pnpmVersion = "10.32.1";
const project = new CdklabsConstructLibrary({
  // repository config
  author: "Ben Stickley",
  authorAddress: "bestickley@gmail.com",
  defaultReleaseBranch: "main",
  repositoryUrl: "https://github.com/cdklabs/cdk-nextjs.git",
  private: false,
  // package.json config
  name: "cdk-nextjs",
  description:
    "Deploy Next.js apps on AWS with CDK" /* The description is just a string that helps people understand the purpose of the package. */,
  // majorVersion: 1,
  keywords: ["nextjs", "next", "next.js", "aws-cdk", "aws", "cdk"],
  cdkVersion: "2.276.0",
  jsiiVersion: "~6.0.4",
  packageManager: javascript.NodePackageManager.PNPM,
  pnpmVersion,
  projenVersion: "^0.105.6",
  devDeps: [
    "@aws-crypto/sha256-js",
    "@aws-sdk/client-api-gateway",
    "@aws-sdk/client-cloudfront",
    "@aws-sdk/client-dynamodb",
    "@aws-sdk/client-s3",
    "@aws-sdk/client-ssm",
    "@aws-sdk/lib-storage",
    // AWS icons for the README diagrams. Exact-pinned so a bump is a hand edit
    // that comes with a re-render. @see scripts/render-diagrams.mjs
    "@iconify-json/logos@1.2.16",
    "@mrgrain/jsii-struct-builder",
    // Exact-pinned to `next` and bumped with it: it is first-party and versioned
    // in lockstep, so a mismatch is a routing behavior difference. Bundled into
    // the runtime by esbuild, not resolved from the deployment tree.
    "@next/routing@16.5.2",
    "@smithy/signature-v4",
    // The CDK CLI the Next.js compatibility harness deploys with — it runs
    // `scripts/e2e-harness/app.js` from a temporary app directory outside
    // `examples/`, so it cannot use the examples workspace's copy.
    // @see scripts/e2e-harness/README.md
    // Unversioned, so projen's upgrade task keeps it current, and with it a CLI
    // that reads the cloud assembly schema `cdkVersion` emits.
    "aws-cdk",
    "@types/aws-lambda",
    "@types/debug",
    "@types/mime-types",
    "@types/node@^24",
    "@types/yauzl",
    "@types/yazl",
    "cdk-nag",
    "debug",
    "esbuild",
    "mime-types",
    // External to every esbuild bundle below, so not shipped. Its installed version
    // is the one the tests, the zero-config gate and the harness warm app build with.
    "next@^16.5.2",
    "undici",
    // Reads the init cache asset's zip in the cache seeder (bundled by esbuild).
    "yauzl",
    // Writes zips for the cache seeder's tests only.
    "yazl",
  ],
  // Synth runs on the user's Node. 22.2 is the first 22.x with `zlib.crc32`.
  minNodeVersion: "22.2.0",
  npmIgnoreOptions: {
    ignorePatterns: [
      "examples/**/*",
      // Untracked, but `npm pack` reads `.npmignore` rather than `.gitignore`, so
      // a local `.claude/worktrees/` checkout would otherwise land in the
      // tarball — tens of thousands of files, including its own `node_modules`
      // (npm only prunes the *top-level* one). `scripts/zero-config-build.mjs`
      // packs on every PR, so this is a speed matter as well as a hygiene one.
      ".claude/**/*",
      "/nextjs/",
      // README diagram sources and renders; the README links them by URL.
      "/docs/diagrams/",
    ],
  },
  // tooling config
  rosettaOptions: {
    strict: false,
  },
  enablePRAutoMerge: true,
  depsUpgradeOptions: {
    workflowOptions: {
      schedule: UpgradeDependenciesSchedule.MONTHLY,
    },
  },
  // Its PRs failed every month (the regenerated package.json no longer matched
  // the lockfile) and were closed by hand. Turned off, projen and
  // cdklabs-projen-project-types ride along in the monthly dev-deps PR instead.
  upgradeCdklabsProjenProjectTypes: false,
  autoApproveUpgrades: true,
  autoApproveOptions: {
    allowedUsernames: [
      "cdklabs-automation",
      "github-bot",
      "github-actions[bot]",
    ],
  },
  lambdaOptions: {
    runtime: new LambdaRuntime(`nodejs${nodeVersion}.x`, `node${nodeVersion}`),
    awsSdkConnectionReuse: false, // doesn't exist in AWS SDK JS v3
  },
  jestOptions: {
    jestConfig: {
      testPathIgnorePatterns: ["/node_modules/", "/cdk.out/"],
    },
  },
  projenCommand: "pnpm dlx projen",
  gitignore: [
    ".idea",
    ".DS_Store",
    "*.drawio.bkp",
    "ash_output",
    "~$*.xlsx",
    ".kiro",
    ".claude/worktrees",
    // Where .github/workflows/e2e-harness.yml checks out vercel/next.js, and
    // where the README tells you to put it locally. `actions/checkout` cannot
    // write outside the workspace, so it lands in the repo.
    "/nextjs/",
  ],
  projenrcTs: true,
  // tsconfig: {
  //   exclude: [] // doesn't work for some reason, would like to exclude nextjs-build/* since only need bundled
  // },
  eslintOptions: {
    prettier: true,
    dirs: ["src"],
    // `.mts` too: the adapter and runtime entrypoints are ESM.
    fileExtensions: [".ts", ".tsx", ".mts"],
    ignorePatterns: ["generated-structs/", "**/*-function.ts", "examples/"],
  },
  sampleCode: false,
  jsiiTargetLanguages: [],
  // `chore` releases, except dependency bumps: `chore(deps)` from the upgrade
  // workflows, `chore(deps-dev)` from Dependabot, and hand-made
  // `chore: upgrade <dep>` PRs. Those ride along with the next release instead
  // of publishing one each, which is noise for anyone watching releases.
  // `|| true` because grep exits 1 when it filters out every line, and an
  // empty list just means "nothing to release".
  releasableCommits: ReleasableCommits.exec(
    `${
      ReleasableCommits.ofType(["feat", "fix", "chore", "refactor", "perf"]).cmd
    } | grep -vE '^[0-9a-f]+ chore(\\(deps(-dev)?\\)|: upgrade )' || true`,
  ),
  githubOptions: {
    mergifyOptions: {
      rules: [
        {
          name: "Automatically merge dependency updates",
          conditions: [
            "author=github-actions[bot]",
            "title~=^chore\\(deps\\): upgrade dependencies",
            "status-success=build",
            "status-success=package-js",
          ],
          actions: {
            merge: {
              method: "squash",
              commit_message_template: `{{ title }} (#{{ number }})

{{ body }}`,
            },
          },
        },
      ],
    },
    pullRequestLintOptions: {
      // See moveAutoApproveToPullRequest.
      trigger: PullRequestLintTrigger.PULL_REQUEST,
      semanticTitleOptions: {
        types: [
          // see commit types here: https://www.conventionalcommits.org/en/v1.0.0/#summary
          "feat",
          "fix",
          "chore",
          "refactor",
          "perf",
          "docs",
          "style",
          "test",
          "build",
          "ci",
        ],
      },
    },
  },
  versionrcOptions: {
    types: [
      { type: "feat", section: "Features" },
      { type: "fix", section: "Bug Fixes" },
      { type: "chore", section: "Chores" },
      { type: "docs", section: "Docs" },
      { type: "style", hidden: true },
      { type: "refactor", hidden: true },
      { type: "perf", section: "Performance" },
      { type: "test", hidden: true },
    ],
  },
});

// override cdklabs views on stability
project.package.addField("stability", "stable");

// by default projen ignores all tsconfigs, but we don't want do this for non-projen
// managed repo.
project.gitignore.addPatterns("!/examples/**/tsconfig.json"); // must call method, cannot set in initial props
copyDockerfiles();
checkBundleSyntax(bundle());
typeCheckEsmSources();
updateGitHubWorkflows();
skipDraftAndForkAutoQueue();
moveAutoApproveToPullRequest();
generateStructs();
updatePackageJson();
restrictNextValueImports();
addDiagramTasks();

project.synth();

/**
 * Renders `docs/diagrams/*.mmd` to the SVGs the README links. Rendering needs
 * Chrome, so it is run by hand; `test` only checks each SVG's source hash
 * against its `.mmd`. @see scripts/render-diagrams.mjs
 */
function addDiagramTasks() {
  project.addTask("diagrams", {
    description: "Render the README architecture diagrams",
    exec: "node scripts/render-diagrams.mjs",
  });
  const check = project.addTask("diagrams:check", {
    description: "Fail if a README diagram is stale against its source",
    exec: "node scripts/render-diagrams.mjs --check",
  });
  project.testTask.spawn(check);
}

/**
 * Shims the CJS globals (`require`, `__dirname`, `__filename`) that bundled CJS
 * dependencies reference as bare identifiers but that don't exist in ESM scope.
 * The runtime shells need `__dirname`: `@next/routing`'s prebuilt dist reads it
 * at module load. The adapter bundles keep `createRequireBanner` instead:
 * they never use `__dirname`, and `fileURLToPath(import.meta.url)` is unsafe
 * inside a user's webpack/Turbopack build, which rewrites `import.meta.url`.
 *
 * esbuild treats a banner as opaque text, so it cannot rename a source module's
 * imports out of the way of a name the banner declares: importing
 * `fileURLToPath` (or `createRequire`, or `dirname`) anywhere in the bundled
 * sources would emit a hoisted `import` of the same name at the top level and
 * the file would fail to parse with "Identifier ... has already been declared".
 * Hence the `__cdkNextjs` prefixes — only the three CJS globals themselves,
 * which no ESM source declares, keep their required names.
 */
function cjsGlobalsBanner() {
  return [
    "import { createRequire as __cdkNextjsCreateRequire } from 'node:module';",
    "import { fileURLToPath as __cdkNextjsFileURLToPath } from 'node:url';",
    "import { dirname as __cdkNextjsDirname } from 'node:path';",
    "const require = __cdkNextjsCreateRequire(import.meta.url);",
    "const __filename = __cdkNextjsFileURLToPath(import.meta.url);",
    "const __dirname = __cdkNextjsDirname(__filename);",
  ].join(" ");
}

function bundle(): javascript.Bundle[] {
  const target = `node${nodeVersion}`;
  // The cache handlers and the adapter are also loaded by the user's own
  // `next build`, on whatever Node runs synth.
  const buildTarget = `node${project.package.minNodeVersion}`;
  const bundles: javascript.Bundle[] = [];
  const addBundle = (entry: string, options: javascript.AddBundleOptions) =>
    bundles.push(project.bundler.addBundle(entry, options));
  // esbuild's CJS-interop shim calls `require` for inlined CommonJS deps, so
  // these ESM bundles must define it. Use a *static* import rather than
  // `await import('node:module')`: these files get pulled into the user's own
  // Next.js build (the cache handler is injected via `cacheHandler`, which
  // webpack traces into `.next/server/middleware.js`), and webpack rewrites a
  // dynamic `import()` of a CJS module through its `__webpack_require__.t`
  // namespace helper. That helper only copies named exports when
  // `typeof exports === "object"`; `node:module` exports a *function*, so the
  // namespace ends up as `{ default }` and `.createRequire` is undefined —
  // producing "(intermediate value).createRequire is not a function" at
  // runtime (cdklabs/cdk-nextjs#270). A static import also keeps the bundles
  // free of top-level await, so Node (22.12+) can still `require()` them
  // instead of throwing ERR_REQUIRE_ASYNC_MODULE.
  // Prefixed for the reason {@link cjsGlobalsBanner} documents: `build-outputs.ts`
  // imports `createRequire` by name and is in the adapter bundle's tree, so a
  // banner declaring the bare name makes the output fail to parse
  // ("Identifier 'createRequire' has already been declared"). `require` itself
  // keeps its name — that is the whole point of the banner.
  const createRequireBanner = [
    "import { createRequire as __cdkNextjsCreateRequire } from 'node:module';",
    "const require = __cdkNextjsCreateRequire(import.meta.url);",
  ].join(" ");
  addBundle("src/adapter/cache-handler.ts", {
    platform: "node",
    target: buildTarget,
    outfile: "../../../lib/adapter/cache-handler.mjs",
    externals: ["next"],
    format: "esm",
    banner: createRequireBanner,
  });
  // One bundle per `cacheHandlers` name: Next.js loads each from its own path
  // and takes the module's default export as the handler.
  for (const kind of ["default", "remote"]) {
    addBundle(`src/adapter/use-cache-${kind}-handler.ts`, {
      platform: "node",
      target: buildTarget,
      outfile: `../../../lib/adapter/use-cache-${kind}-handler.mjs`,
      externals: ["next"],
      format: "esm",
      banner: createRequireBanner,
    });
  }
  addBundle("src/adapter/adapter.mts", {
    platform: "node",
    target: buildTarget,
    outfile: "../../../lib/adapter/adapter.mjs",
    externals: ["next"],
    format: "esm",
    banner: createRequireBanner,
  });
  addBundle("src/nextjs-build/patch-fetch.js", {
    platform: "browser",
    // https://nextjs.org/docs/architecture/supported-browsers
    target: "chrome111,firefox111,safari16.4,edge111",
    minify: true,
    outfile: "../../../lib/nextjs-build/patch-fetch.js",
    // Prepended to Next's client entry chunk, a sloppy-mode script, so it must
    // not open with the `"use strict"` the repo tsconfig's `alwaysStrict`
    // makes esbuild emit: it would make the whole chunk strict, and webpack's
    // `_N_E=e.O()` would throw (#376).
    esbuildArgs: {
      "--tsconfig-raw": '{"compilerOptions":{"alwaysStrict":false}}',
    },
  });
  // The request-handling shells: Event Functions, Containers, Web Functions.
  // "next" stays external: the deployment already carries the traced `next`
  // files every built entrypoint requires, and a second bundled copy would be a
  // different module instance of the same singletons. "@next/routing" and the AWS SDK are bundled (see devDeps).
  for (const shell of ["lambda", "server", "web-function"]) {
    addBundle(`src/runtime/${shell}.mts`, {
      platform: "node",
      target,
      outfile: `../../../lib/runtime/${shell}.mjs`,
      externals: ["next", "sharp", "@opentelemetry/api"],
      format: "esm",
      // Bundled CJS dependencies reference `require`/`__dirname`/`__filename`
      // as bare globals, which do not exist in ESM scope.
      banner: cjsGlobalsBanner(),
    });
  }
  return bundles;
}

/**
 * `.mts` sources are bundled by esbuild, which does not type-check, and jsii's
 * `include` of `src/**\/*.ts` does not match `.mts` — so without this the runtime
 * shells and the build adapter would be the only unchecked code in the repo.
 *
 * A separate config rather than widening jsii's: these files are ESM with
 * `import.meta`, resolved the way esbuild resolves them (extensionless relative
 * imports), which is not how the JSII assembly is compiled.
 */
function typeCheckEsmSources() {
  const tsconfig = new javascript.TypescriptConfig(project, {
    fileName: "tsconfig.esm.json",
    extends: javascript.TypescriptConfigExtends.fromPaths(["./tsconfig.json"]),
    // The `.ts` files are included because the `.mts` entrypoints import them;
    // they are checked again here under ESM resolution rules.
    include: ["src/**/*.mts", "src/**/*.ts"],
    compilerOptions: {
      noEmit: true,
      declaration: false,
      noEmitOnError: false,
      module: "esnext",
      moduleResolution: javascript.TypeScriptModuleResolution.BUNDLER,
    },
  });
  project.compileTask.exec(`tsc -p ${tsconfig.fileName}`);
  // `tsconfig.json` doesn't include the `.mts` entrypoints, so ESLint's project
  // service can't find them; lint them under this config instead.
  // (`EslintOverride` has no `parserOptions`, hence the raw file edit.)
  project.tryFindObjectFile(".eslintrc.json")?.addToArray("overrides", {
    files: ["**/*.mts"],
    parserOptions: { projectService: false, project: `./${tsconfig.fileName}` },
  });
}

/**
 * Parses every bundle esbuild emits. Nothing else in the repo does: the bundles
 * are ESM run by Node in Lambda/Fargate, not by jest or jsii, so a bundle that
 * esbuild happily writes but Node cannot parse (see `cjsGlobalsBanner`) would
 * otherwise first surface as a `Runtime.UserCodeSyntaxError` in a deployment.
 */
function checkBundleSyntax(bundles: javascript.Bundle[]) {
  const bundleTask = project.tasks.tryFind("bundle");
  if (!bundleTask) return;
  const esm = bundles.map((b) => b.outfile).filter((f) => f.endsWith(".mjs"));
  for (const bundled of esm.sort()) {
    bundleTask.exec(`node --check ${bundled}`);
  }
}

function copyDockerfiles() {
  const bundleTask = project.tasks.tryFind("bundle");
  if (bundleTask) {
    bundleTask.exec(`mkdir -p ${join("lib", "nextjs-build")}`);
    bundleTask.exec(
      `cp ${join("src", "nextjs-build", "global-containers.Dockerfile")} ${join("lib", "nextjs-build")}`,
    );
    bundleTask.exec(
      `cp ${join("src", "nextjs-build", "regional-containers.Dockerfile")} ${join("lib", "nextjs-build")}`,
    );
  }
}

/**
 * @mrgrain/jsii-struct-builder is also used to generate optional structs of code
 * within this repository (OptionalNextjsBucketDeploymentProps, etc.). In order
 * for @mrgrain/jsii-struct-builder to read the source code struct to create a
 * generate struct with optional properties, the JSII assembly must exist. If
 * you simply run projen build this would fail because the JSII assembly of the
 * source code hasn't been created yet. We can get around this issue by running
 * projen compile first to create the JSII assembly, then projen build to use
 * @mrgrain/jsii-struct-builder to create the optional version of the struct.
 * The .projenrc.ts patches the build GitHub Workflow and Job to compile then
 * build. See more here.
 */
function updateGitHubWorkflows() {
  // .github/workflows/build.yml
  const buildWorkflow = project.github?.tryFindWorkflow("build");
  if (!buildWorkflow) return;
  const buildJob = buildWorkflow.getJob("build");
  if (!buildJob || !("steps" in buildJob)) return;
  // TODO: figure out why wrong types
  const getBuildSteps = buildJob.steps as unknown as () => JobStep[];
  const buildJobSteps = getBuildSteps();
  buildWorkflow.updateJob("build", {
    ...buildJob,
    steps: [
      ...buildJobSteps.slice(0, 4),
      {
        name: "Compile JSII",
        run: `pnpm projen compile`,
      },
      ...buildJobSteps.slice(4),
    ],
  });
  // .github/workflows/release.yml
  const releaseWorkflow = project.github?.tryFindWorkflow("release");
  if (!releaseWorkflow) return;
  const releaseJob = releaseWorkflow.getJob("release");
  if (!releaseJob || !("steps" in releaseJob)) return;
  const releaseJobSteps = releaseJob.steps;
  releaseWorkflow.updateJob("release", {
    ...releaseJob,
    steps: [
      ...releaseJobSteps.slice(0, 5),
      {
        name: "Compile JSII",
        run: `pnpm projen compile`,
      },
      ...releaseJobSteps.slice(5),
    ],
  });
  // .github/workflows/upgrade-main.yml
  const upgradeMainWorkflow = project.github?.tryFindWorkflow("upgrade-main");
  if (!upgradeMainWorkflow) return;
  const upgradeJob = upgradeMainWorkflow.getJob("upgrade");
  if (!upgradeJob || !("steps" in upgradeJob)) return;
  const upgradeJobSteps = upgradeJob.steps;
  upgradeMainWorkflow.updateJob("upgrade", {
    ...upgradeJob,
    steps: [
      ...upgradeJobSteps.slice(0, 4),
      {
        name: "Compile JSII",
        run: `pnpm projen compile`,
      },
      ...upgradeJobSteps.slice(4),
    ],
  });
  // .github/workflows/upgrade-dev-deps-main.yml
  const upgradeDevDepsWorkflow = project.github?.tryFindWorkflow(
    "upgrade-dev-deps-main",
  );
  if (!upgradeDevDepsWorkflow) return;
  const upgradeDevDepsJob = upgradeDevDepsWorkflow.getJob("upgrade");
  if (!upgradeDevDepsJob || !("steps" in upgradeDevDepsJob)) return;
  const upgradeDevDepsJobSteps = upgradeDevDepsJob.steps;
  upgradeDevDepsWorkflow.updateJob("upgrade", {
    ...upgradeDevDepsJob,
    steps: [
      ...upgradeDevDepsJobSteps.slice(0, 4),
      {
        name: "Compile JSII",
        run: `pnpm projen compile`,
      },
      ...upgradeDevDepsJobSteps.slice(4),
    ],
  });
}

/**
 * GitHub refuses auto-merge on a draft PR, so projen's auto-queue job fails on
 * every draft that is opened. It also runs on `ready_for_review`, which is when
 * a draft gets queued, so skipping drafts loses nothing.
 *
 * A PR from a fork isn't queued either: e2e-tests.yml skips it with the same
 * head-repo test, so it would merge on its first approval without an
 * end-to-end run. A maintainer recreates it on a branch here instead (see
 * CONTRIBUTING.md).
 *
 * ANDed onto whatever condition projen generates (labels, authors), and loud
 * if a projen upgrade renames the workflow or the job, rather than silently
 * bringing back the draft failures or auto-merge for fork PRs.
 *
 * auto-queue is the one workflow here on `pull_request_target`, which GitHub
 * blocks in public repositories unless an Actions event policy allows it; this
 * repository's policy allows it for auto-queue.yml alone. It needs the trigger
 * on two kinds of PR: a Dependabot PR, whose `pull_request` runs get no Actions
 * secrets and so no `PROJEN_GITHUB_TOKEN`, and a PR with a merge conflict, on
 * which `pull_request` runs nothing. It is safe because the job runs the base
 * branch's copy of this workflow and none of the PR's code: one `gh pr merge`
 * on the PR's number. So synth fails here if any job in the workflow, not just
 * enableAutoQueue, calls a reusable workflow, runs an action (a checkout, say)
 * or has a `run:` step that fetches code (`gh pr checkout`, `git fetch`,
 * `git clone`), since nothing else would stop the PR's code from getting the
 * token. A text screen of `run:` steps, not a proof: it catches what a projen
 * upgrade would plausibly add, not a deliberately obscured fetch.
 */
function skipDraftAndForkAutoQueue() {
  const workflow = project.github?.tryFindWorkflow("auto-queue");
  const job = workflow?.getJob("enableAutoQueue");
  if (!workflow || !job) {
    throw new Error(
      "skipDraftAndForkAutoQueue: projen's auto-queue workflow or its enableAutoQueue job is gone",
    );
  }
  const fetchesCode =
    /\bgh\s+pr\s+checkout\b|\bgit\s+(fetch|clone|pull|checkout)\b/;
  for (const [id, each] of Object.entries(workflow.jobs)) {
    if (
      !("steps" in each) ||
      each.steps.some(
        (step) => step.uses || (step.run && fetchesCode.test(step.run)),
      )
    ) {
      throw new Error(
        `skipDraftAndForkAutoQueue: auto-queue runs on pull_request_target with PROJEN_GITHUB_TOKEN, so its ${id} job must not run an action, call a reusable workflow or fetch code, any of which could run the PR's code`,
      );
    }
  }
  const queueable =
    "!github.event.pull_request.draft && github.event.pull_request.head.repo.full_name == github.repository";
  workflow.updateJob("enableAutoQueue", {
    ...job,
    if: job.if ? `(${job.if}) && ${queueable}` : queueable,
  });
}

/**
 * projen's auto-approve hardcodes `pull_request_target`, which GitHub blocks in
 * public repositories by default, so its trigger becomes `pull_request` here
 * (projen's pull-request-lint takes a `trigger` option instead; see
 * `pullRequestLintOptions`). auto-approve only approves the upgrade bots' PRs,
 * which come from branches in this repository and get the workflow's write
 * token under `pull_request`. A fork's PR gets a read-only token, so it does
 * nothing there. auto-queue stays on `pull_request_target`; see
 * skipDraftAndForkAutoQueue.
 *
 * A file override, projen's public escape hatch, because a workflow's events
 * are private. It restates projen's event types, so a projen upgrade that
 * changes them needs the same change here. Loud if a projen upgrade renames the
 * workflow, rather than silently bringing `pull_request_target` back.
 */
function moveAutoApproveToPullRequest() {
  const file = project.github?.tryFindWorkflow("auto-approve")?.file;
  if (!file) {
    throw new Error(
      "moveAutoApproveToPullRequest: projen's auto-approve workflow is gone",
    );
  }
  file.addDeletionOverride("on.pull_request_target");
  file.addOverride("on.pull_request", {
    types: ["labeled", "opened", "synchronize", "reopened", "ready_for_review"],
  });
}

/**
 * When you want to reuse interfaces/structs from the AWS CDK library and
 * customize them so all of their properties are optional, you cannot simply use
 * the TypeScript utility type, [Partial](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype),
 * because of the TypeScript [limitations](https://aws.github.io/jsii/user-guides/lib-author/typescript-restrictions/#typescript-mapped-types)
 * of JSII. To solve this problem, this construct library uses
 * [@mrgrain/jsii-struct-builder](https://github.com/mrgrain/jsii-struct-builder)
 * to generate partial types. These types are defined in the .projenrc.ts files
 * (you'll need to scroll down to see them) and are primarily used in
 * NextjsOverrides. They files are in the src/generated-structs folder.
 *
 * Note, sometimes you might need to delete .jsii file to reset
 */
function generateStructs() {
  const getFilePath = (fileName: string) =>
    "src/generated-structs/" + fileName + ".ts";
  new ProjenStruct(project, {
    name: "OptionalNextjsPostDeployProps",
    filePath: getFilePath("OptionalNextjsPostDeployProps"),
  })
    .mixin(Struct.fromFqn("cdk-nextjs.NextjsPostDeployProps"))
    .omit("overrides")
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalPostDeployCustomResourceProperties",
    filePath: getFilePath("OptionalPostDeployCustomResourceProperties"),
  })
    .mixin(Struct.fromFqn("cdk-nextjs.PostDeployCustomResourceProperties"))
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalCustomResourceProps",
    filePath: getFilePath("OptionalCustomResourceProps"),
  })
    .mixin(Struct.fromFqn("aws-cdk-lib.CustomResourceProps"))
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalS3OriginBucketWithOACProps",
    filePath: getFilePath("OptionalS3OriginBucketWithOACProps"),
  })
    .mixin(
      Struct.fromFqn(
        "aws-cdk-lib.aws_cloudfront_origins.S3BucketOriginWithOACProps",
      ),
    )
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalEdgeFunctionProps",
    filePath: getFilePath("OptionalEdgeFunctionProps"),
  })
    .mixin(
      Struct.fromFqn(
        "aws-cdk-lib.aws_cloudfront.experimental.EdgeFunctionProps",
      ),
    )
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalCloudFrontFunctionProps",
    filePath: getFilePath("OptionalCloudFrontFunctionProps"),
  })
    .mixin(Struct.fromFqn("aws-cdk-lib.aws_cloudfront.FunctionProps"))
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalDistributionProps",
    filePath: getFilePath("OptionalDistributionProps"),
  })
    .mixin(Struct.fromFqn("aws-cdk-lib.aws_cloudfront.DistributionProps"))
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalClusterProps",
    filePath: getFilePath("OptionalClusterProps"),
  })
    .mixin(Struct.fromFqn("aws-cdk-lib.aws_ecs.ClusterProps"))
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalDockerImageAssetProps",
    filePath: getFilePath("OptionalDockerImageAssetProps"),
  })
    .mixin(Struct.fromFqn("aws-cdk-lib.aws_ecr_assets.DockerImageAssetProps"))
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalNextjsBuildProps",
    filePath: getFilePath("OptionalNextjsBuildProps"),
  })
    .mixin(Struct.fromFqn("cdk-nextjs.NextjsBuildProps"))
    // `functionGroups` is the root constructs' prop: set here, it would split
    // the build without the behaviors or API routes that reach the groups.
    // `architecture` is set through
    // `overrides.nextjsFunctions.functionProps.architecture`, which the build reads.
    .omit("overrides", "functionGroups", "architecture")
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalNextjsCacheProps",
    filePath: getFilePath("OptionalNextjsCacheProps"),
  })
    .mixin(Struct.fromFqn("cdk-nextjs.NextjsCacheProps"))
    .omit("overrides")
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalNextjsDistributionProps",
    filePath: getFilePath("OptionalNextjsDistributionProps"),
  })
    .mixin(Struct.fromFqn("cdk-nextjs.NextjsDistributionProps"))
    // Build-derived routing: set here, the deployed behaviors would differ from
    // the ones the build checked every route against.
    .omit("overrides", "functionGroups", "functionGroupBehaviors")
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalNextjsApiProps",
    filePath: getFilePath("OptionalNextjsApiProps"),
  })
    .mixin(Struct.fromFqn("cdk-nextjs.NextjsApiProps"))
    // Same reason as `OptionalNextjsDistributionProps`.
    .omit("overrides", "functionGroups", "functionGroupBehaviors")
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalNextjsContainersProps",
    filePath: getFilePath("OptionalNextjsContainersProps"),
  })
    .mixin(Struct.fromFqn("cdk-nextjs.NextjsContainersProps"))
    .omit("overrides")
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalApplicationLoadBalancedTaskImageOptions",
    filePath: getFilePath("OptionalApplicationLoadBalancedTaskImageOptions"),
  })
    .mixin(
      Struct.fromFqn(
        "aws-cdk-lib.aws_ecs_patterns.ApplicationLoadBalancedTaskImageOptions",
      ),
    )
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalVpcProps",
    filePath: getFilePath("OptionalVpcProps"),
  })
    .mixin(Struct.fromFqn("aws-cdk-lib.aws_ec2.VpcProps"))
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalFunctionProps",
    filePath: getFilePath("OptionalFunctionProps"),
  })
    .mixin(Struct.fromFqn("aws-cdk-lib.aws_lambda.FunctionProps"))
    .allOptional();
  // The Web Function's own props, endpoint settings nested under
  // `defaultEndpoint` exactly as on the L2, so `overrides` tracks it 1:1.
  new ProjenStruct(project, {
    name: "OptionalWebFunctionProps",
    filePath: getFilePath("OptionalWebFunctionProps"),
  })
    .mixin(Struct.fromFqn("aws-cdk-lib.aws_lambda.WebFunctionProps"))
    // The L2 types it `IRoleRef & IGrantable`, which the builder can only
    // render as `any`. `IRole` is both.
    .update("role", { type: { fqn: "aws-cdk-lib.aws_iam.IRole" } })
    .allOptional();
  new ProjenStruct(project, {
    name: "OptionalFunctionUrlProps",
    filePath: getFilePath("OptionalFunctionUrlProps"),
  })
    .mixin(Struct.fromFqn("aws-cdk-lib.aws_lambda.FunctionUrlProps"))
    .allOptional();
}

/**
 * The adapter and runtime bundles must not import `next` at runtime: esbuild
 * can't inline a `const enum` such as `CachedRouteKind`, so a value import
 * left a real `import` of `next/dist/...` in the bundle. Types are fine.
 * Tests run under ts-jest against the installed `next`, so they're exempt.
 */
function restrictNextValueImports() {
  project.eslint?.addRules({
    "@typescript-eslint/no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: ["next", "next/*"],
            allowTypeImports: true,
            message:
              "Import only types from next; the bundles can't import it at runtime.",
          },
        ],
      },
    ],
  });
  project.eslint?.addOverride({
    files: ["**/*.test.ts"],
    rules: { "@typescript-eslint/no-restricted-imports": "off" },
  });
}

function updatePackageJson() {
  const packageJson = project.tryFindObjectFile("package.json");
  packageJson?.patch(
    JsonPatch.add("/pnpm/onlyBuiltDependencies", [
      "esbuild",
      "unrs-resolver",
      "sharp",
    ]),
  );
  packageJson?.patch(
    JsonPatch.add("/pnpm/overrides", {
      postcss: "^8.5.23",
      browserslist: "^4.28.7",
      "js-yaml@3": "^3.15.1",
      "js-yaml@4": "^4.3.1",
      "brace-expansion@1": "^1.1.21",
      "brace-expansion@5": "^5.0.12",
      "@babel/core": "^7.29.6",
      sharp: "^0.35.5",
      "source-map-js": "^1.2.2",
      "handlebars@4": "^4.7.10",
      "cross-spawn@7": "^7.1.2",
      "minimatch@11": "^11.0.12",
      "fast-xml-parser@5": "^5.12.1",
      // jest 29 pins glob 7, which has no patched release; jest only calls
      // `glob.sync`, which glob 9+ still exports.
      "glob@7": "^14.0.6",
    }),
  );
  packageJson?.patch(JsonPatch.add("/packageManager", `pnpm@${pnpmVersion}`));
  packageJson?.patch(
    JsonPatch.add("/exports", {
      ".": {
        types: "./lib/index.d.ts",
        import: "./lib/index.js",
        default: "./lib/index.js",
      },
      "./adapter": {
        import: "./lib/adapter/adapter.mjs",
        default: "./lib/adapter/adapter.mjs",
      },
      "./cache-handler": {
        import: "./lib/adapter/cache-handler.mjs",
        default: "./lib/adapter/cache-handler.mjs",
      },
      "./cache-handlers/default": {
        import: "./lib/adapter/use-cache-default-handler.mjs",
        default: "./lib/adapter/use-cache-default-handler.mjs",
      },
      "./cache-handlers/remote": {
        import: "./lib/adapter/use-cache-remote-handler.mjs",
        default: "./lib/adapter/use-cache-remote-handler.mjs",
      },
    }),
  );
}
