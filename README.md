![Version](https://img.shields.io/github/v/release/cdklabs/cdk-nextjs)
[![npm version](https://img.shields.io/npm/v/cdk-nextjs.svg?style=flat-square)](https://www.npmjs.org/package/cdk-nextjs)
![License](https://img.shields.io/github/license/cdklabs/cdk-nextjs)

# CDK Next.js Construct Library

<!--BEGIN STABILITY BANNER-->

---

![cdk-constructs: Experimental](https://img.shields.io/badge/cdk--constructs-experimental-important.svg?style=for-the-badge)

> The APIs of higher level constructs in this module are experimental and under active development.
> They are subject to non-backward compatible changes or removal in any future version. These are
> not subject to the [Semantic Versioning](https://semver.org/) model and breaking changes will be
> announced in the release notes. This means that while you may use them, you may need to update
> your source code when upgrading to a newer version of this package.

---

<!--END STABILITY BANNER-->

Deploy [Next.js](https://nextjs.org/) apps on [AWS](https://aws.amazon.com/) with the [AWS CDK](https://aws.amazon.com/cdk/).

## Features

- Supports all features of Next.js App and Pages Router for [Node.js Runtime](https://nextjs.org/docs/app/building-your-application/rendering/edge-and-nodejs-runtimes#nodejs-runtime).
- Choose your AWS architecture for Next.js with the supported constructs: `NextjsGlobalFunctions`, `NextjsGlobalWebFunctions`, `NextjsGlobalContainers`, `NextjsRegionalContainers`, `NextjsRegionalFunctions`.
- Global Content Delivery Network (CDN) built with [Amazon CloudFront](https://aws.amazon.com/cloudfront/) to deliver content with low latency and high transfer speeds.
- Serverless functions powered by [AWS Lambda](https://aws.amazon.com/lambda/) or serverless containers powered by [AWS Fargate](https://aws.amazon.com/fargate/).
- Static assets (JS, CSS, public folder) are stored and served from [Amazon Simple Storage Service (S3)](https://aws.amazon.com/s3/) for all constructs (except `NextjsRegionalContainers`) to decrease latency and reduce compute costs by serving directly from S3.
- [Optimized images](https://nextjs.org/docs/pages/building-your-application/optimizing/images), [data cache](https://nextjs.org/docs/app/building-your-application/caching#data-cache), [full route cache](https://nextjs.org/docs/app/building-your-application/caching#full-route-cache) and [`'use cache: remote'`](https://nextjs.org/docs/app/api-reference/directives/use-cache-remote) are shared across compute with [Amazon Simple Storage Service (S3)](https://aws.amazon.com/s3/) with supporting metadata in [Amazon DynamoDB](https://aws.amazon.com/dynamodb), and `revalidateTag`/`revalidatePath` reach plain [`'use cache'`](https://nextjs.org/docs/app/api-reference/directives/use-cache) on every instance. See [`'use cache'` and `'use cache: remote'`](#use-cache-and-use-cache-remote).
- Customize every construct via `overrides`.
- AWS security and operational best practices are utilized, guided by [cdk-nag](https://github.com/cdklabs/cdk-nag).
- First class support for [monorepos](https://monorepo.tools/).
- [Bring Your Own Resources](#bring-your-own-resources) — import existing AWS resources (CloudFront distributions, ECS clusters, ALBs, S3 buckets, DynamoDB tables).
- [AWS GovCloud (US)](https://aws.amazon.com/govcloud-us) compatible with `NextjsRegionalFunctions` and `NextjsRegionalContainers`.

## Why

The simplest path to deploy Next.js is on [Vercel](https://vercel.com/) - the Platform-as-a-Service company behind Next.js. However, deploying to Vercel can be expensive and some developers want all of their workloads running _directly_ on AWS. Developers can deploy Next.js on AWS through [AWS Amplify Hosting](https://docs.aws.amazon.com/amplify/latest/userguide/ssr-Amplifysupport.html), but Amplify does not support all Next.js features and manages AWS resources for you so they cannot be customized. If Amplify meets your requirements we recommend you use it, but if you want to use all Next.js features or want more visibility into the AWS resources then this construct is for you.

## Design Principles

- Integrate through Next.js's official interfaces. Build on the [Deployment Adapter](https://nextjs.org/docs/app/guides/deployment-adapters) API and [`@next/routing`](https://www.npmjs.com/package/@next/routing) rather than Next.js internals, so new Next.js versions rarely break this construct. Where no public interface exists yet, the dependency is listed in [Next.js private APIs](docs/nextjs-private-apis.md).
- Security first.
- One architecture does not fit all.
- Enable customization everywhere.

## Prerequisites

- Next.js app running v16.4.5 or higher (`next build` fails on older versions). If you don't have one yet - follow [these steps](https://nextjs.org/docs/getting-started) to create one.
- [AWS Cloud Development Kit](https://docs.aws.amazon.com/cdk/v2/guide/home.html) app either in the same package or separate package. cdk-nextjs supports monorepos.
- A Docker compatible container engine, but **only** for `NextjsGlobalContainers` and `NextjsRegionalContainers` - we recommend [Rancher Desktop](https://rancherdesktop.io/) with dockerd (moby). The two Functions types deploy zip Lambdas and need no container engine.
- [Node.js](https://nodejs.org/en) 22.2 or higher (22, 24, or a newer LTS)

## Getting Started

1. Install `cdk-nextjs` in the package(s) containing your CDK and Next.js app with `npm i cdk-nextjs`
2. Deploy your Next.js app to AWS: `cdk deploy`. Make sure you have [AWS credentials](https://docs.aws.amazon.com/cli/v1/userguide/cli-chap-configure.html) configured.
3. Visit URL printed in terminal (CloudFormation Output) to view your Next.js app!

No `next.config` change is needed: cdk-nextjs runs `next build` itself, and sets [`NEXT_ADAPTER_PATH`](https://nextjs.org/docs/app/api-reference/config/next-config-js/adapterPath) on that build so Next.js loads cdk-nextjs's [Deployment Adapter](https://nextjs.org/docs/app/guides/deployment-adapters). If cdk-nextjs doesn't run your build, see [Registering the adapter yourself](#registering-the-adapter-yourself).

## Basic Example CDK App

```ts
import { App, Stack, StackProps } from "aws-cdk-lib";
import { Construct } from "constructs";
import { NextjsGlobalFunctions } from "cdk-nextjs";
import { join } from "node:path";

class WebStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);
    new NextjsGlobalFunctions(this, "Nextjs", {
      buildDirectory: join(import.meta.dirname),
    });
  }
}

const app = new App();

new WebStack(app, "web-stack");
```

See [examples/](./examples/) for more usage examples.

## Architecture

How requests are served inside the compute — the adapter runtime, and where it deliberately differs from `next start` — is in [docs/adapter-runtime.md](./docs/adapter-runtime.md).

### `NextjsGlobalFunctions`

Architecture includes [AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) Functions to respond to dynamic requests and [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html) Distribution to globally serve requests and distribute static assets. Use this construct when you have unpredictable traffic, can afford occasional latency (i.e. cold starts - [typically 1% of production traffic](https://aws.amazon.com/blogs/compute/operating-lambda-performance-optimization-part-1/)), and/or want the most granular pricing model. ([code](./src/root-constructs/nextjs-global-functions.ts))

![NextjsGlobalFunctions architecture: User to CloudFront, which serves S3 static assets and forwards to a Lambda function backed by a DynamoDB table and S3 cache bucket](https://raw.githubusercontent.com/cdklabs/cdk-nextjs/main/docs/diagrams/nextjs-global-functions.svg)

### `NextjsGlobalWebFunctions`

Architecture includes [AWS Lambda Web Functions](https://docs.aws.amazon.com/lambda/latest/dg/web-functions.html) to respond to dynamic requests and [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html) Distribution to globally serve requests and distribute static assets. It's the same layout as `NextjsGlobalFunctions`, but each Lambda execution environment runs a Node.js HTTP server that serves many requests at once (64 by default, up to 128), and you pay for the CPU time your app actively uses rather than the duration of each request. A request that waits on S3, DynamoDB or a `fetch` costs almost nothing while it waits, and fewer environments means fewer cold starts. Use this construct for server-rendered apps with I/O-bound requests, in a Region that has Web Functions. ([code](./src/root-constructs/nextjs-global-web-functions.ts))

How it differs from `NextjsGlobalFunctions`:

|                                         | `NextjsGlobalFunctions`                                                                                 | `NextjsGlobalWebFunctions`                                                                                   |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Lambda compute                          | [Event Functions](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) behind Function URLs       | [Web Functions](https://docs.aws.amazon.com/lambda/latest/dg/web-functions.html) behind `IAM_AUTH` endpoints |
| Requests per execution environment      | 1                                                                                                       | Up to `maxConcurrencyPerEnvironment` (64 by default, up to 128)                                              |
| Billing                                 | Duration × memory, per request                                                                          | Active vCPU time, plus memory over the environment's lifetime                                                |
| Memory and architecture                 | Configurable, x86_64 or Arm64                                                                           | Fixed: 2 GB, 2 vCPUs, Arm64                                                                                  |
| Unzipped code limit                     | 250 MB                                                                                                  | 512 MB                                                                                                       |
| Regions                                 | All commercial Regions                                                                                  | [Where Web Functions are available](https://docs.aws.amazon.com/lambda/latest/dg/web-functions.html)         |
| Request bodies from non-browser clients | Need an `x-amz-content-sha256` header; a `DELETE` with a body is rejected ([Limitations](#limitations)) | No header needed: CloudFront signs the body as `UNSIGNED-PAYLOAD`                                            |
| Viewer `Authorization` header           | Doesn't reach the app                                                                                   | Reaches the app on every method. It isn't in the cache key, so send a per-user `GET` response as `private`   |
| Overrides                               | `overrides.nextjsFunctions.functionProps` / `functionUrlProps`                                          | `overrides.nextjsWebFunctions.webFunctionProps`, typed on the `WebFunction` L2                               |

The functions are reached only through CloudFront: each endpoint is `IAM_AUTH`, CloudFront signs requests to it with Origin Access Control (`always-amz-auth`), and the function's resource-based policy allows `lambda:InvokeWebFunctionEndpoint` from this distribution only. The code is staged with `WebFunctionCode.fromAssetToManagedBucket`, which creates a versioned bucket per stack that the Lambda service can read; the CDK bootstrap bucket can't be used. Requires aws-cdk-lib 2.276.0 or later.

### `NextjsGlobalContainers`

Architecture includes [ECS Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html) containers to respond to dynamic requests and [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html) Distribution to globally serve requests and distribute static assets. Use this option when you have predictable traffic, need the lowest latency, and/or can afford a less granular pricing model. ([code](./src/root-constructs/nextjs-global-containers.ts))

![NextjsGlobalContainers architecture: User to CloudFront, which serves S3 static assets and forwards to an Application Load Balancer and ECS Fargate containers in a VPC, backed by a DynamoDB table and S3 cache bucket](https://raw.githubusercontent.com/cdklabs/cdk-nextjs/main/docs/diagrams/nextjs-global-containers.svg)

### `NextjsRegionalContainers`

Architecture includes [ECS Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html) containers to respond to dynamic requests and [Application Load Balancer](https://aws.amazon.com/elasticloadbalancing/application-load-balancer/) to regionally serve requests. Use this options when you cannot use Amazon CloudFront (i.e. [AWS GovCloud](https://aws.amazon.com/govcloud-us/?whats-new.sort-by=item.additionalFields.postDateTime&whats-new.sort-order=desc)). ([code](./src/root-constructs/nextjs-regional-containers.ts#L41))

![NextjsRegionalContainers architecture: User to an Application Load Balancer and ECS Fargate containers in a VPC, backed by a DynamoDB table and S3 cache bucket](https://raw.githubusercontent.com/cdklabs/cdk-nextjs/main/docs/diagrams/nextjs-regional-containers.svg)

### `NextjsRegionalFunctions`

Architecture includes [AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) Functions to respond to dynamic requests and [API Gateway REST API](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-rest-api.html) to regionally serve requests and distribute static assets. Use this options when you cannot use Amazon CloudFront (i.e. [AWS GovCloud](https://aws.amazon.com/govcloud-us/?whats-new.sort-by=item.additionalFields.postDateTime&whats-new.sort-order=desc)). ([code](./src/root-constructs/nextjs-regional-functions.ts))

![NextjsRegionalFunctions architecture: User to an API Gateway REST API, which serves S3 static assets and forwards to a Lambda function backed by a DynamoDB table and S3 cache bucket](https://raw.githubusercontent.com/cdklabs/cdk-nextjs/main/docs/diagrams/nextjs-regional-functions.svg)

## Configuration

The variables below are read at runtime by the cache handler inside your deployed
Lambda functions or containers. Set them on the compute through `overrides`:

```ts
// NextjsGlobalFunctions / NextjsRegionalFunctions
overrides: {
  nextjsFunctions: {
    functionProps: { environment: { CDK_NEXTJS_MEMORY_CACHE_TTL_MS: "0" } },
  },
},

// NextjsGlobalWebFunctions
overrides: {
  nextjsWebFunctions: {
    webFunctionProps: { environment: { CDK_NEXTJS_MEMORY_CACHE_TTL_MS: "0" } },
  },
},

// NextjsGlobalContainers / NextjsRegionalContainers
overrides: {
  nextjsContainers: {
    taskImageOptions: { environment: { CDK_NEXTJS_MEMORY_CACHE_TTL_MS: "0" } },
  },
},
```

Values you pass are merged over the ones the construct sets, so the same mechanism
overrides the [infrastructure variables](#infrastructure-configuration) too.

### Cache Configuration

#### `CDK_NEXTJS_MEMORY_CACHE_TTL_MS`

Time to live in milliseconds for in-memory cache entries. After this duration, entries expire and are removed from the cache.

**Note**: Every memory hit is checked against the tag revalidation markers, so an entry revalidated on another instance is not served from memory. A tag's marker is read from DynamoDB only on its first use and a rolling re-read every few minutes; in between, revalidations arrive through the revalidation log (one `Query` per [`CDK_NEXTJS_TAG_REFRESH_MS`](#cdk_nextjs_tag_refresh_ms)). Memory still saves the S3 read and body parse. Set this to `0` to disable the memory cache entirely (all requests will fall through to S3 + DynamoDB).

**Default**: `3600000` (1 hour)

**Examples**:

- Short TTL (5 minutes): `300000` - for frequently changing data
- Medium TTL (1 hour): `3600000` - balanced between freshness and performance
- Long TTL (24 hours): `86400000` - for mostly static content

**Trade-offs**:

- Lower values: More cache misses, fresher data, higher S3/DynamoDB costs
- Higher values: Fewer cache misses, better performance, but longer stale data windows

#### `CDK_NEXTJS_MEMORY_CACHE_MAX_ENTRIES`

Maximum number of cache entries to store in memory. When this limit is reached, the least recently used (LRU) entry is evicted.

**Default**: `1000`

**Examples**:

- Small cache: `100` - minimal memory footprint for simple apps
- Medium cache: `1000` - good balance for typical applications
- Large cache: `10000` - for high-traffic apps with many unique pages

**Trade-offs**:

- Lower values: Less memory usage, more cache evictions
- Higher values: More memory usage, fewer cache evictions, better hit rates

**Memory considerations**: Each entry stores the full cache value (HTML, JSON, etc.). A typical page cache might be 10-100KB, so 1000 entries ≈ 10-100MB of memory. Consider your compute environment's memory limits (Lambda: 128MB-10GB, Fargate: 512MB-30GB) and size accordingly.

### `'use cache'` and `'use cache: remote'`

The adapter registers two [`cacheHandlers`](https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheHandlers)
next to the `cacheHandler` it already sets, unless your `next.config` names a
handler of its own for either:

| Directive             | `cacheHandlers` name | Stored                           | Tags                    |
| --------------------- | -------------------- | -------------------------------- | ----------------------- |
| `'use cache'`         | `default`            | each instance's memory           | DynamoDB, all instances |
| `'use cache: remote'` | `remote`             | S3 cache bucket, memory in front | DynamoDB, all instances |

- **`'use cache: remote'`** is shared: an entry any instance generates is the one
  every instance serves, until it expires or a tag is revalidated. Use it for
  results you don't want each Lambda instance or task to compute on its own. It
  costs an S3 `GetObject` the first time an instance reads an entry, and a
  `PutObject` per generated entry. Objects live under
  `<buildId>/_use-cache/` in the cache bucket and are pruned with the build.
- **`'use cache'`** stays per instance, as Next.js intends — but `revalidateTag`,
  `updateTag` and `revalidatePath` now expire it on every instance, not only the
  one that ran them. Next.js's built-in handler keeps tags in process memory, so
  before this every other instance kept serving the revalidated value, even into
  pages re-rendered because of that revalidation.

Both read the same per-tag marker rows in the revalidation table that ISR and
the data cache use. A tag an instance has not seen yet — an entry read from S3,
a page's implicit `revalidatePath` tags — is read from its marker before it is
trusted, once per instance.

After that, an instance doesn't re-read the tags it tracks to learn what
changed. Each `revalidateTag`/`updateTag` also writes a row to a revalidation
log in the same table (`pk = <buildId>#log`, expiring after 15 minutes through
the table's `ttl` attribute). At most once per
[`CDK_NEXTJS_TAG_REFRESH_MS`](#cdk_nextjs_tag_refresh_ms),
each instance sends one DynamoDB `Query` for the rows written since its last
one and applies those for tags it tracks. So a revalidation on another instance
is honored within that window (1 second by default), and on the instance that ran
it immediately. An idle instance's query costs 0.5 RCU a second, where
re-reading up to 1000 tracked tags cost about 500. Each tag's marker is still
re-read every 7.5 to 10 minutes, a few each second rather than all at once (about 8
RCU a second at the most an instance tracks, 10,000 tags). After a gap the log
may no longer cover (a Lambda frozen between invocations, a run of failed
queries), an instance forgets its tracked markers and reads each again as it's
needed. ISR and the data cache share the same copy of the markers, so one
`revalidateTag` writes each tag's rows once and one `Query` serves them all.

If you pass your own `revalidationTable`, enabling TTL on its `ttl` attribute is
recommended. Without it the log rows (about 100 bytes per revalidated tag) are
kept until a deploy replaces their build, whose post-deploy step deletes them.

Two instances that generate the same `'use cache: remote'` entry at the same
moment both store it; each serves its own copy until that copy's `revalidate`
time, after which S3's is used.

From Next.js 16.5, a Turbopack build keys each `'use cache'` and
`'use cache: remote'` entry by the values of the environment variables its
route's code reads as well (`experimental.durableUseCacheEntries`, on by
default; webpack builds don't). So in a route that uses `'use cache: remote'`,
don't read a variable that differs per instance, such as
`AWS_LAMBDA_LOG_STREAM_NAME` or the Lambda credentials (`AWS_ACCESS_KEY_ID`,
`AWS_SESSION_TOKEN`): each instance would get its own key, and no entry would be
shared. A package listed in `serverExternalPackages` isn't bundled, so its reads
don't count. Next.js lists `@aws-sdk/client-s3` and `@aws-sdk/s3-presigned-post`
there by default; add every other `@aws-sdk/*` package such a route
imports, credential providers included.

#### `CDK_NEXTJS_TAG_REFRESH_MS`

How often, at most, in milliseconds, an instance asks the revalidation log what
other instances revalidated, for `'use cache'`, ISR and the data cache alike. A
`revalidateTag` elsewhere goes unseen for up to about the window plus a second
(2 s by default), since `'use cache'` doesn't wait for the answer - and for
longer while a query is slow or failing, or for a page render that started
inside the window, which reads what the instance knew when it began. It's one DynamoDB `Query`,
however many tags the instance tracks, shared by every request on the instance
during the window. `0` asks before every cache check, and waits for the answer
(`'use cache'` only while the instance holds an entry the answer could expire).
Otherwise `'use cache'` reads don't wait for it, and it applies from the
instance's next request. The exception is an instance that hasn't caught up for
over a second past the window (it sat idle or was frozen): it waits for the
answer, before rendering the page for a page request. `'use cache: remote'`
always waits.

**Default**: `1000`

#### `CDK_NEXTJS_USE_CACHE_MEMORY_BYTES`

Size bound, in bytes, of each handler's in-memory store: all of `'use cache'`,
and the memory tier in front of S3 for `'use cache: remote'`. Least recently used
entries are evicted first.

**Default**: `52428800` (50 MB, Next.js's own default)

### Infrastructure Configuration

The construct sets these itself and they typically don't need to be modified:

#### `CDK_NEXTJS_BUILD_ID`

Unique identifier for the Next.js build. Used for cache isolation between deployments.

#### `CDK_NEXTJS_CACHE_BUCKET_NAME`

S3 bucket name for storing cached data (optimized images, data cache, full route cache, `'use cache: remote'`).

#### `CDK_NEXTJS_REVALIDATION_TABLE_NAME`

DynamoDB table name for tracking cache revalidations and tag-to-cache-key mappings.

#### `DEBUG`

Not set by default. Set it to `cdk-nextjs:*` to enable debug logs. This is especially useful to see cache handler activity.

### `next.config.js` options cdk-nextjs reads

Both are read out of your build, so you set them in one place — your app — and the
infrastructure follows.

#### `basePath`

Becomes the S3 key prefix for static assets and the prefix on every CloudFront
cache behavior. See [Resource Isolation](#resource-isolation); the `basePath`
prop only exists to be explicit about it.

#### `assetPrefix`

- **A path** (`assetPrefix: "/cdn"`) — Next.js emits bundle URLs as
  `/cdn/_next/static/...`, on top of `basePath` rather than under it, while the
  objects stay in S3 under `<basePath>/_next/static/...`. `NextjsGlobalFunctions`
  and `NextjsGlobalContainers` add a cache behavior for
  `<assetPrefix>/_next/static*` pointing at the assets bucket, with a CloudFront
  Function that rewrites the prefix back to the S3 keys. It costs one of the 25
  cache behaviors cdk-nextjs budgets for you. **Not supported on
  `NextjsRegionalFunctions` or `NextjsRegionalContainers`** — nothing there maps
  the prefix back, so bundles would 404; synth warns if your app sets one.
- **An absolute URL** (`assetPrefix: "https://cdn.example.com"`) — names an origin
  cdk-nextjs doesn't serve, so nothing is added, on any construct. Point that host
  at the assets bucket yourself, including the `basePath` prefix the objects are
  stored under.
- **An absolute URL with a path** (`assetPrefix: "https://cdn.example.com/cdn"`) —
  its path is treated exactly like the path case above, because `next build`
  compiles a `/cdn/_next/:path+` rewrite of its own: `next start` serves bundles
  under that path too, so the Global constructs answer there as well. Useful when
  that host is a second domain on the same distribution.

### Registering the adapter yourself

Set `adapterPath` in `next.config` in three cases. An explicit `adapterPath` always wins over `NEXT_ADAPTER_PATH`, so this is also how you pin a specific adapter.

- **cdk-nextjs isn't running your build** — `skipBuild: true`, or you build in CI and hand the output to CDK.
- **cdk-nextjs isn't a dependency of the Next.js app**, only of the CDK app. cdk-nextjs resolves the adapter from your app's directory, so it can't find it in that layout.
- **cdk-nextjs is linked from outside your project root** — a `link:`/`file:` dependency on a checkout elsewhere on disk, as this repo's own examples use. The symlink resolves out of the project, and the adapter derives its cache handler path from its own location, so Next.js gets a `cacheHandler` outside `turbopack.root` and Turbopack rejects it. Setting `adapterPath` fixes this because the build resolves it, after whatever put the adapter in place.

```ts
import { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ...
  adapterPath: require.resolve("cdk-nextjs/adapter"),
};

export default nextConfig;
```

`require.resolve` works in an ESM `next.config.ts` too, because Next.js transpiles the config to CJS before evaluating it.

### cdk-nextjs Created Dockerfile

For the Containers types, cdk-nextjs generates a Dockerfile in your Next.js app's directory. It cannot clean the file up after the image is built, so either commit it or gitignore it.

Every generated Dockerfile starts with the line `# ~~ Generated by cdk-nextjs ~~`, and cdk-nextjs **overwrites** any file carrying it — that way an upgrade that changes how the image is built does not leave a stale Dockerfile behind. To customize it, delete that first line; cdk-nextjs then leaves the file alone. If you edited a generated file without deleting the header, cdk-nextjs saves your version beside it as `<name>.Dockerfile.bak` before replacing it; gitignore that too.

The generated Dockerfile runs `apk upgrade` so the image picks up Alpine security fixes released after the `node:26-alpine` base image was published. If you own your Dockerfile, add `RUN apk upgrade --no-cache` after its `FROM` line. CDK only rebuilds the image when the app or Dockerfile changes, so a stack redeployed with an unchanged app keeps its existing image and its packages.

## Splitting a Large App Across Functions

Only for `NextjsGlobalFunctions`, `NextjsGlobalWebFunctions` and
`NextjsRegionalFunctions`, and only if you need it. (A Web Function's limit is
512 MB, so `NextjsGlobalWebFunctions` rarely needs it. Its groups take
`webFunctionProps` overrides instead of `functionProps`.) AWS Lambda caps a function's unzipped code at 250 MB. If your app
exceeds it, cdk-nextjs fails at synth with the measured size and points you here:

```
Function group "default" is 274 MB unzipped, over Lambda's 250 MB limit. Use the
`functionGroups` prop to package routes into separate functions. Note that
splitting only removes route-local code — anything reachable from a shared layout
or the `next` runtime is in every group.
```

`functionGroups` declares which routes get their own Lambda. Everything you do
not name stays on the `default` function:

```ts
new NextjsGlobalFunctions(this, "Nextjs", {
  buildDirectory: join(import.meta.dirname, "..", "web"),
  functionGroups: [
    { name: "reports", routes: ["/dashboard/reports/**"] },
    { name: "admin", routes: ["/admin", "/admin/**", "/settings"] },
  ],
});
```

Each group becomes one Lambda function containing only the routes it owns (plus
the framework closure every function needs), and one CloudFront behavior — or API
Gateway resource, for `NextjsRegionalFunctions` — per pattern.

**Route patterns** are either an exact path (`/settings`) or a subtree
(`/admin/**`). A subtree owns what is _under_ it, not the path itself:
`/admin/**` does not claim `/admin`. To own a page and everything under it, list
both, as the example above does: `["/admin", "/admin/**"]`. Where two groups
could both match, the longest pattern wins, so `/api/**` and `/api/reports/**`
can coexist in different groups. Dynamic segments (`/blog/[slug]`), route group
segments (`/(marketing)/about`), `/`, and `/**` are rejected at synth —
CloudFront matches literal path prefixes and cannot express them. `/index` is
accepted for an App Router `app/index/page.tsx`, but not for a Pages Router home
page, which is the same file as `/`.

**What is routed for you.** Patterns decide which _files_ a group packages; the
edge then has to send every URL those files serve to that group. cdk-nextjs
derives these without extra patterns:

- A Pages Router page's data URL, `/_next/data/<buildId>/<page>.json`. The
  behavior carries the literal build ID, so it changes on every deploy; a
  client still on the previous build falls through to the `default` function,
  which answers 404, and the Next.js client reloads the page.
- The `trailingSlash` form of an exact pattern (`/pricing/`). CloudFront gets a
  behavior for it; on `NextjsRegionalFunctions` none is needed, because API
  Gateway already routes `/pricing/` to the `/pricing` resource.
- The parent of an optional catch-all. `/shop/**` moving
  `app/shop/[[...slug]]/page.tsx` also routes `/shop`, which the same file
  serves. Do not add `/shop` yourself: it matches no route and is rejected.
- An [interception route](https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes)
  is packaged with the group that owns the URL it intercepts, not by its own
  path: `app/feed/(..)photo/[id]` follows `/photo/[id]`, because a soft
  navigation requests `/photo/1` and Next.js rewrites it in whichever function
  receives it.

**What synth rejects.** After assigning routes, cdk-nextjs replays the
CloudFront behaviors over every URL each file serves and fails when one would
reach a function without its file, naming the file, the URL and the pattern to
add. That covers:

- A file behind several templates that a pattern only partly covers — root
  params (`app/[locale]/page.tsx` prerendered as `/en` and `/de`) grouped with
  `/en` alone. A dynamic first segment can never be routed, so such a file stays
  in `default`.
- An intercepted URL space split between groups (`/photo/[id]` in one,
  `/photo/1` in another), since the intercepting file cannot be in both.
- A `next.config` rewrite whose source reaches one group and whose destination
  file is in another: rewrites run inside the function that received the
  request. Only rewrites with a literal destination are checked.
- A group pattern that duplicates a top-level `public/` entry's behavior
  (`public/docs/` and `/docs/**`), or sits under one (`/docs/guide/**`), which
  would send the group's routes to S3.

Not checked, because it is only known at request time: **a middleware
`NextResponse.rewrite()`** to a route in another group reaches the function that
received the original URL, which lacks the route's file. It answers 404 (or a
308 to the canonical URL when only the case differs) and logs a warning naming
the group that owns the route. Keep a middleware rewrite's source and
destination in the same group. The same goes
for a `next.config` rewrite whose destination is built from its parameters
(`/b/:slug` → `/blog/:slug`), and for a dynamic segment of a `default` route
that overlaps a group's literal path (`/[section]/intro` against `/docs/**`).
Likewise **a Pages Router `res.revalidate()`** renders the page in the function
that called it, so it can only revalidate pages in its own group; the error
names the group that owns the page. Use `revalidatePath()` or `revalidateTag()`
across groups. And **an `<Image>` whose `src` is a route in another group**
(`/api/avatar/42` under an `/api/**` group) can't be optimized: `/_next/image`
runs in the `default` function, which fetches a local source that isn't a
`public/` or `_next/static` file by running its route in-process, and it doesn't
carry that route, so the image request fails. Keep image-serving routes in
`default`, or point `src` at a `public/` file or a remote URL.

**What splitting does and does not save.** Every function ships the same `next`
runtime closure, so splitting only moves route-_local_ code and its dependencies.
A group whose routes import a large library is worth extracting; splitting an app
in half does not halve either function.

Notes:

- Group names must be valid CDK construct ids (letters, digits, `-`). `default`
  is reserved.
- A pattern that matches no route in the build is a synth error, not a silent
  no-op — it is almost always a typo.
- Cannot be combined with `i18n`: locale-prefixed routes would need one
  CloudFront behavior per locale per pattern.
- Group patterns (and the routes derived from them above) count against the
  same CloudFront behavior budget as your `public/` entries (see
  [Limitations](#limitations)).
- Per-group `overrides` let you size each function independently:
  `{ name: "reports", routes: [...], overrides: { functionProps: { memorySize: 2048 } } }`.

## Running Code on Every Viewer Request

`NextjsGlobalFunctions`, `NextjsGlobalWebFunctions` and `NextjsGlobalContainers` take a
`viewerRequestFunctionCode` prop: CloudFront Function code that runs first on
every request, on every behavior cdk-nextjs adds — pages, API routes,
`_next/image`, `_next/static` and `public/` files alike. It's the place for a
gate the whole site has to pass, such as HTTP Basic auth before launch:

```ts
import { FunctionCode, KeyValueStore } from "aws-cdk-lib/aws-cloudfront";

const credentials = new KeyValueStore(this, "Credentials");
new NextjsGlobalFunctions(this, "Nextjs", {
  buildDirectory: join(import.meta.dirname),
  viewerRequestKeyValueStore: credentials,
  viewerRequestFunctionCode: FunctionCode.fromInline(`
    import cf from "cloudfront";
    const kvs = cf.kvs();
    async function viewerRequest(event) {
      const auth = event.request.headers.authorization;
      try {
        if (auth && auth.value === "Basic " + (await kvs.get("basic-auth"))) {
          // verified: don't pass the site's credentials on to the origin
          delete event.request.headers.authorization;
          return;
        }
      } catch (e) {
        // no "basic-auth" key yet: stay locked
      }
      return {
        statusCode: 401,
        statusDescription: "Unauthorized",
        headers: { "www-authenticate": { value: 'Basic realm="preview"' } },
      };
    }
  `),
});
```

Then put the credentials in the store, outside the template:

```sh
KVS_ARN=... # the store's ARN
aws cloudfront-keyvaluestore put-key --kvs-arn "$KVS_ARN" \
  --key basic-auth --value "$(printf 'user:pass' | base64 | tr -d '\n')" \
  --if-match "$(aws cloudfront-keyvaluestore describe-key-value-store \
    --kvs-arn "$KVS_ARN" --query ETag --output text)"
```

The code must define `viewerRequest(event)`, as a function (`async` or not)
or a `var`/`let`/`const`. It's a CloudFront Function handler in all but name:
return a response to answer the viewer, or the request (or nothing) to carry
on.

Why not a function of your own on viewer-request? CloudFront allows one per
event type per behavior, and on Global Functions cdk-nextjs's own one
overwrites `X-Forwarded-Host` and redirects repeated slashes. So your code is
spliced into that function, ahead of cdk-nextjs's logic, which still runs after
it, so your code can't undo the `X-Forwarded-Host` overwrite. Middleware can't
do this instead: on Global Functions CloudFront signs the request to the
Function URL with the `Authorization` header, and static assets never reach the
server at all.

- cdk-nextjs's CloudFront Functions run on `cloudfront-js-2.0`, so your code
  can be `async`, and `import cf from "cloudfront"` works when it comes first,
  as it does above.
- `viewerRequestKeyValueStore` is associated with every viewer-request function
  your code is copied into (up to three, one per kind of behavior), so
  `cf.kvs()` reads it with no ID wherever the code runs. Credentials written
  inline in the code instead end up in the CloudFormation template.
- The combined function, cdk-nextjs's code included, must fit CloudFront's
  10 KB limit; synth fails if it doesn't (or warns, if the code contains a
  CDK token, whose size isn't known until deploy).
- Your code shares the file with cdk-nextjs's `handler`, so it can't use the
  name `handler` at all, even in a comment or a string; synth refuses it.
- A viewer-request association in `overrides.*BehaviorOptions.functionAssociations`
  on a behavior this covers is refused at synth; put that logic in
  `viewerRequestFunctionCode` instead. So is
  `overrides.distributionProps.defaultBehavior` without a `basePath`, since it
  would replace the default behavior the code runs on; customize it through
  `overrides.dynamicBehaviorOptions`.
- A bring-your-own `distribution`'s default behavior is yours, so it isn't
  covered. Only the behaviors cdk-nextjs adds are, those from
  [`dynamicBehaviors`](#adding-your-own-behaviors-to-the-dynamic-origin)
  included; under a `basePath`, they include the ones that stand in for the
  default behavior.

## Adding Your Own Behaviors to the Dynamic Origin

With the three Global constructs, a path of the app's
that needs options of its own, such as a shorter cache for `detail/*`, can get
a behavior through the `dynamicBehaviors` prop. It goes to the same origin as
the rest of the app, with the same policies and function associations, bar the
fields you set:

```ts
import { Duration } from "aws-cdk-lib";
import {
  CacheCookieBehavior,
  CacheHeaderBehavior,
  CachePolicy,
  CacheQueryStringBehavior,
} from "aws-cdk-lib/aws-cloudfront";
import { S3BucketOrigin } from "aws-cdk-lib/aws-cloudfront-origins";
import { Bucket } from "aws-cdk-lib/aws-s3";

const nextjs = new NextjsGlobalContainers(this, "Nextjs", {
  buildDirectory: join(import.meta.dirname),
  healthCheckPath: "/api/health",
  dynamicBehaviors: [
    {
      pathPattern: "detail/*",
      cachePolicy: new CachePolicy(this, "DetailCachePolicy", {
        // CDK's own defaults would cache a response with no `Cache-Control`
        // for a day, and raise `maxTtl` to match.
        defaultTtl: Duration.seconds(0),
        maxTtl: Duration.seconds(60),
        // The cache key of cdk-nextjs's dynamic cache policy: every request
        // header a Next.js response varies on, so HTML and RSC payloads don't
        // share an entry.
        queryStringBehavior: CacheQueryStringBehavior.all(),
        headerBehavior: CacheHeaderBehavior.allowList(
          "accept",
          "rsc",
          "next-url",
          "next-router-state-tree",
          "next-router-prefetch",
          "next-router-segment-prefetch",
          "x-prerender-revalidate",
        ),
        cookieBehavior: CacheCookieBehavior.all(),
        enableAcceptEncodingBrotli: true,
        enableAcceptEncodingGzip: true,
      }),
    },
  ],
});

// `dynamicBehaviorOptions` holds the options cdk-nextjs builds for its dynamic
// behaviors, for reuse on a behavior with another origin.
const { nextjsDistribution } = nextjs;
const mediaBucket = new Bucket(this, "Media");
nextjsDistribution.distribution.addBehavior(
  "/media/*",
  S3BucketOrigin.withOriginAccessControl(mediaBucket),
  {
    responseHeadersPolicy:
      nextjsDistribution.dynamicBehaviorOptions.responseHeadersPolicy,
  },
);
```

- Patterns are relative to the app: under a `basePath`, cdk-nextjs prefixes
  them with it, as it does `functionGroups` patterns.
- A behavior can set `cachePolicy`, `originRequestPolicy`,
  `responseHeadersPolicy`, `allowedMethods`, `cachedMethods`, `compress` and
  `viewerProtocolPolicy`; nothing else on the object is read. Fields left unset
  keep those of `dynamicBehaviorOptions`, the options cdk-nextjs builds for its
  dynamic behaviors (`overrides.dynamicBehaviorOptions` applied, but not a
  default behavior you replace through `overrides.distributionProps`). Its
  function associations and Lambda@Edge are always those options', so
  cdk-nextjs's viewer-request function (and `viewerRequestFunctionCode`) runs
  on it.
- `allowedMethods` must include the `cachedMethods` the behavior ends up with,
  inherited ones included. On `NextjsGlobalFunctions` and
  `NextjsGlobalWebFunctions`, an `originRequestPolicy` must not forward the
  viewer's `Host` header, which a Lambda Function URL refuses and a Web
  Function endpoint answers with a 404 (`ALL_VIEWER_EXCEPT_HOST_HEADER` is the
  one cdk-nextjs uses), and a `cachePolicy` must not put it in the cache key,
  which forwards it too.
- They are added in the order given, after `_next/static*`, the `public/`
  entries, `_next/image*` and the `functionGroups` patterns, which CloudFront
  matches first, so a pattern inside one of those (`api/slow/*` under a
  group's `api/*`) never applies. They come before the behaviors that stand in
  for the default one under a `basePath`.
- They count toward `maxCacheBehaviors`, and a pattern another behavior
  already has (cdk-nextjs's, or one in
  `overrides.distributionProps.additionalBehaviors`) is a synth error.
- Prefer `dynamicBehaviors` to spreading `dynamicBehaviorOptions` into
  `distribution.addBehavior()`: a `functionAssociations` of your own would
  replace the viewer-request function there, which on Global Functions and
  Global Web Functions is what stops a viewer's own `X-Forwarded-Host`
  reaching the server, and the behavior
  would come after the `basePath` ones, which would hide it.

## Bring Your Own Resources

cdk-nextjs supports importing existing AWS resources instead of creating new ones. This is especially useful for per-branch (MR/PR) environments where you deploy shared infrastructure (VPC, ECS cluster, ALB) once and spin up lightweight branch stacks that reuse it.

### Supported Resources

| Resource                    | Prop                 | Available On                                                                  |
| --------------------------- | -------------------- | ----------------------------------------------------------------------------- |
| S3 Cache Bucket             | `cacheBucket`        | All constructs                                                                |
| DynamoDB Revalidation Table | `revalidationTable`  | All constructs                                                                |
| S3 Static Assets Bucket     | `staticAssetsBucket` | All constructs                                                                |
| CloudFront Distribution     | `distribution`       | `NextjsGlobalFunctions`, `NextjsGlobalWebFunctions`, `NextjsGlobalContainers` |
| ECS Cluster                 | `ecsCluster`         | `NextjsGlobalContainers`, `NextjsRegionalContainers`                          |
| ALB                         | `alb`                | `NextjsGlobalContainers`, `NextjsRegionalContainers`                          |

### Resource Isolation

- **Cache bucket and DynamoDB table** must be dedicated to one deployment. Sharing either between deployments (branches, stages, apps) is not supported: each deploy's post-deploy step prunes every cache object and revalidation entry that isn't from its own current build, so deploying one branch wipes the others' caches. Buckets and tables are cheap, so give each deployment its own, or leave `cacheBucket`/`revalidationTable` unset and let cdk-nextjs create them (they are removed with the stack).
- **Static assets bucket** can be shared, but only between deployments with different `basePath`s, which become their S3 key prefixes. Pruning only looks at `<basePath>/_next/`, so it never touches another prefix. Two deployments under the same prefix (for example two subdomain previews both at the root) overwrite each other's `public/` files and prune each other's `_next/` assets once they are past the prune TTL (30 days by default), so give those their own buckets. `NextjsGlobalFunctions`, `NextjsGlobalWebFunctions` and `NextjsGlobalContainers` read the `basePath` out of your Next.js build and use it as the S3 key prefix, since CloudFront serves assets from S3 by request path and the two can't differ. Set the `basePath` prop only if you want to be explicit about it; a value that disagrees with your app's fails at synth. Each deployment also adds an ownership tag per static asset upload (1 to 3, by whether the build has `public/` files and service workers) to a bucket created in your CDK app; an imported bucket gets none. S3 allows 50 tags per bucket, so such a bucket holds at least 16 deployments.

### Shared ALB and `removeAutoCreatedListener()`

`ApplicationLoadBalancedFargateService` always creates a listener on port 80 — there is no opt-out. When you import an ALB that already has a listener on that port, the duplicate causes a deployment failure. Since CDK doesn't expose a way to prevent this, `removeAutoCreatedListener()` surgically removes the generated CloudFormation resources: the `CfnListener`, its security group ingress rule, rebuilds the ECS service `DependsOn` without the deleted listener, and removes auto-created `CfnOutput` resources:

```ts
const nextjs = new NextjsRegionalContainers(this, "Nextjs", {
  // ...
  alb: sharedAlb,
  ecsCluster: sharedCluster,
});
nextjs.nextjsContainers.removeAutoCreatedListener();
```

### Examples

See [examples/bring-your-own/](./examples/bring-your-own/) for a complete deployable example with a shared VPC, ECS cluster, and ALB, per-branch host-header routing, and a cache bucket, revalidation table, and static assets bucket per branch.

## VPC Block Public Access

[VPC Block Public Access](https://docs.aws.amazon.com/vpc/latest/userguide/security-vpc-bpa.html) (VPC BPA) breaks both containers patterns. It drops the connections CloudFront makes to the `NextjsGlobalContainers` ALB through its VPC origin, and it blocks internet traffic to the `NextjsRegionalContainers` ALB. If VPC BPA is on, or about to be, in the Region you deploy to, exempt the ALB's subnets with a `CfnVPCBlockPublicAccessExclusion` each:

```ts
import { CfnVPCBlockPublicAccessExclusion } from "aws-cdk-lib/aws-ec2";

const nextjs = new NextjsRegionalContainers(this, "Nextjs", {/* ... */});
const { ecsCluster, albFargateService } = nextjs.nextjsContainers;
// The subnets the ALB is in. With the VPC cdk-nextjs creates, that's
// publicSubnets for Regional and privateSubnets for Global (internal ALB);
// Global also needs its NAT subnets excluded if BPA blocks both directions
// (below).
for (const subnet of ecsCluster.vpc.publicSubnets) {
  const exclusion = new CfnVPCBlockPublicAccessExclusion(
    subnet,
    "BlockPublicAccessExclusion",
    {
      internetGatewayExclusionMode: "allow-bidirectional",
      subnetId: subnet.subnetId,
    },
  );
  // The ALB waits for its subnets' exclusions, so it, the service and (for
  // Global) CloudFront's VPC origin only come up once traffic can reach them.
  albFargateService.loadBalancer.node.addDependency(exclusion);
}
```

- **Create each exclusion as a child of its subnet**, as above, not under a name built from its position in the list. A subnet takes only one exclusion, and CloudFormation creates a renamed exclusion before it deletes the old one, so a logical ID that changes fails the deploy with `AlreadyExists`. A child of the subnet keeps its ID, and stays unique with more than one VPC in the stack. An imported or looked-up VPC numbers its subnets by position, so create those in your stack under a name built from the literal subnet ID instead.
- **Use the ALB's own subnets.** A VPC of your own may put an internal ALB in isolated subnets (`vpc.isolatedSubnets`), or `vpcSubnets` may narrow it to some. If you bring your own ALB (`alb`, or `overrides.albFargateServiceProps.loadBalancer`), create the exclusions where it and its VPC are defined, and make it depend on them; `albFargateService.loadBalancer` throws for an imported one.
- **An `allow-bidirectional` exclusion of a public subnet** makes everything in it reachable through the internet gateway again, behind only its security groups. An `allow-egress` one reopens outbound traffic only.
- **If BPA blocks both directions** (its bidirectional mode), it also blocks traffic out through the NAT gateways. In the VPC cdk-nextjs creates, Regional's NAT gateways sit in the same public subnets as its ALB, so the exclusions above already cover them. For Global, or a VPC whose NAT gateways are in other subnets, also give the NAT gateways' subnets an `allow-egress` exclusion, and make the service (`albFargateService.service`) wait for them, or the tasks lose outbound internet access.
- **Exclude a subnet once**, in the stack that defines its VPC: the app's own stack when cdk-nextjs creates the VPC, as above. A second app in the same VPC, or subnets shared to your account through AWS RAM (only the owner account can exclude them), would fail the deploy. An AWS Organizations policy can also disallow exclusions. Each exclusion counts against the account's quota of 50 per Region.
- **To exempt the whole VPC** instead, NAT gateways included, give it one exclusion with `vpcId: vpc.vpcId`, created as a child of the VPC (`new CfnVPCBlockPublicAccessExclusion(vpc, "BlockPublicAccessExclusion", {...})`), and make the ALB depend on it. It's broader: every public subnet in the VPC is reachable through the internet gateway again.

[examples/global-containers](./examples/global-containers/), [examples/regional-containers](./examples/regional-containers/) and [examples/bring-your-own](./examples/bring-your-own/) exempt their whole VPC, through [examples/shared/exclude-from-vpc-bpa.ts](./examples/shared/exclude-from-vpc-bpa.ts).

## Preview Environments (Per-Branch Deployments)

cdk-nextjs can deploy ephemeral preview environments per merge request (MR) or pull request (PR). The recommended approach uses subdomain-based routing (`pr-123.app.example.com`) so each preview environment runs the same Next.js build as production — no `basePath` configuration or separate builds required.

See [examples/bring-your-own/](./examples/bring-your-own/) for a fully deployable example using `NextjsRegionalContainers` with a shared VPC, ALB, and ECS Cluster (connected via SSM Parameter Store), and S3 buckets and a DynamoDB table owned by each branch stack.

Each preview environment needs its own cache bucket and revalidation table (see [Resource Isolation](#resource-isolation)). Since every preview serves the same build at the root, give each its own static assets bucket too. Leaving `cacheBucket`, `revalidationTable`, and `staticAssetsBucket` unset does this: cdk-nextjs creates them in the branch stack and deletes them when it's torn down.

### Prerequisites

- Wildcard DNS record: `*.app.example.com` → your routing layer (ALB, CloudFront, API Gateway)
- Wildcard ACM certificate: `*.app.example.com`

### Per-Architecture Recommendations

#### `NextjsGlobalContainers` and `NextjsRegionalContainers` (ALB-based)

Subdomain routing via ALB host-based listener rules. This is the fastest and simplest approach. For `NextjsGlobalContainers`, CloudFront forwards the `Host` header to the ALB origin, so the ALB handles all branch routing — no CloudFront changes needed per branch.

See [examples/bring-your-own/](./examples/bring-your-own/) for the full implementation.

#### `NextjsRegionalFunctions` (API Gateway)

Subdomain routing via API Gateway custom domain mappings.

1. Per branch, deploy a cdk-nextjs stack that creates its own API Gateway, Lambda function, S3 buckets, and DynamoDB table
2. Create an API Gateway custom domain (`pr-123.app.example.com`) mapped to the branch's API stage
3. Tear down the branch stack on MR close

#### `NextjsGlobalFunctions` (Lambda + CloudFront)

Requires a separate cdk-nextjs stack per branch, each with its own CloudFront distribution. CloudFront cannot route to different Lambda Function URL origins based on the `Host` header — origin selection is determined by cache behavior path patterns, not request headers.

1. Per branch, deploy a full cdk-nextjs stack that creates its own CloudFront distribution, Lambda function, S3 buckets, and DynamoDB table
2. Point `pr-123.app.example.com` DNS to the branch's CloudFront distribution
3. Tear down the branch stack on MR close

Note: CloudFront distributions take several minutes to create/update, so this architecture has the slowest preview environment spin-up time.

## Limitations

- If using `NextjsGlobalFunctions`, `NextjsGlobalWebFunctions` or `NextjsGlobalContainers` (which use CloudFront), each top level file/directory in `public/` takes a CloudFront cache behavior, and a distribution's default quota is 75 behaviors (cdk-nextjs uses 3 to 6 itself). We recommend you put all of your public assets into one top level directory (i.e. public/static) so you don't reach this limit. If you raise the quota for your account, set `maxCacheBehaviors` on the distribution props (`overrides.nextjsGlobalFunctions.nextjsDistributionProps`, or the Web Functions or Containers equivalent) to match. The synth check only counts the behaviors cdk-nextjs adds, so if you pass your own `distribution` (or add behaviors through `overrides.nextjsDistribution.distributionProps`), lower `maxCacheBehaviors` by the behaviors it already has. See [CloudFront Quotas](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html) for more information.
- If using `NextjsGlobalFunctions`, `NextjsGlobalWebFunctions` or `NextjsGlobalContainers`, on-demand revalidation ([revalidatePath](https://nextjs.org/docs/app/api-reference/functions/revalidatePath), [revalidateTag](https://nextjs.org/docs/app/api-reference/functions/revalidateTag)) creates the CloudFront invalidations for you (so does the Pages Router's `res.revalidate()`, for the page's HTML and `_next/data` copies), but [invalidations](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html) are eventually consistent: until one completes (usually seconds, occasionally minutes), some edge locations can still serve the previous copy.
  - **Burst limit.** CloudFront allows 15 wildcard invalidation paths in progress per distribution, and each page cdk-nextjs invalidates is one wildcard path (`/blog*`). Next.js sends every `revalidatePath`/`revalidateTag` from one request as a single call, one invalidation per cache-life profile, however many pages it covers. A Pages Router `res.revalidate()` sends one invalidation per call, and a page regenerated after a stale-while-revalidate `revalidateTag(tag, profile)` sends one more when it lands. When the quota is full, cdk-nextjs retries the request as a single `/*` (a colder edge, never a stale page). If that is also rejected, it logs `Failed to create CloudFront invalidation` and the page stays stale at the edge until its `s-maxage` expires.
  - **For bulk updates** (a CMS webhook touching many pages), call `revalidateTag` with a tag the pages share, or `revalidatePath` for each page within one request, rather than looping `res.revalidate()`. If you need to know when invalidations are dropped, add a CloudWatch Logs metric filter on that log line.
  - **Purge or short edge TTL.** If pages change too often to purge one by one (thousands a day, or webhooks close enough together that their wildcard paths exceed the 15 in progress and fall back to `/*`), set `invalidateCdnOnRevalidate: false` and cap those pages' edge TTL instead, with a short `s-maxage` or a behavior with a low `maxTtl`. Revalidation still reaches the origin cache on every instance, and the edge picks up the new page when its copy expires. Cap pages that only revalidate on demand too: with `revalidate: false`, Next.js sends `s-maxage=31536000`, so the edge would keep them for a year. The invalidation after each deploy still runs. Changing the setting on a running stack takes effect as functions and tasks are replaced; until then an old one can log `Failed to create CloudFront invalidation`. Turning it back on with the same build ID leaves pages cached while it was off unpurged by `revalidateTag` until they expire, since no mapping rows were written for them. Beyond the first 1,000 paths a month, CloudFront [charges per invalidation path](https://aws.amazon.com/cloudfront/pricing/).
- If using `NextjsGlobalFunctions`, a client-supplied `Authorization` header does not reach your app: CloudFront signs each request to the Lambda Function URL with SigV4, which uses that header. Send credentials under a different name (e.g. `x-authorization`) and read that header in your app. cdk-nextjs does not rename it for you — it no longer uses [AWS Lambda Web Adapter](https://github.com/awslabs/aws-lambda-web-adapter), so `AWS_LWA_AUTHORIZATION_SOURCE` no longer applies.
- If using `NextjsGlobalFunctions`, a request with a body (`POST`, `PUT`, `PATCH`) must carry an `x-amz-content-sha256` header holding the hex SHA-256 of that body. This is [AWS behavior](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-lambda.html), not a cdk-nextjs choice: CloudFront signs the origin request to the Lambda Function URL with SigV4 but does not hash the body, and Lambda rejects an unsigned payload with `403 InvalidSignatureException`. Requests from your own pages are handled for you — cdk-nextjs injects a `fetch`/`XMLHttpRequest`/`navigator.sendBeacon` wrapper into the client bundle that adds the header, so server actions, route handlers, `fetch`, `XMLHttpRequest` and beacons from the browser work untouched. The exceptions, which get the 403:
  - A native `<form method="post">` submitted before the page hydrates (a server action form without JavaScript, or clicked before the bundle loads): the browser sends it, not the wrapper.
  - A body the wrapper would have to read asynchronously, on a request that can't wait for it: a synchronous `XMLHttpRequest` with a `Blob` or `FormData` body, and a `sendBeacon` with a `Blob` or `FormData`. Send a string or `ArrayBuffer` instead.
  - In Firefox, which has no `Request.body`, a `keepalive` `fetch` of a `Request` that carries its own body, whatever the body: the wrapper can't tell it has one without waiting to read it. Pass the body in `init` instead (`fetch(url, { method, body, keepalive: true })`).
  - Every `sendBeacon`, whatever its body, in a browser without `keepalive` fetches (Firefox before 133): the wrapper leaves it to the browser's own `sendBeacon`, which can't carry the header.
  - An `XMLHttpRequest` with a `Document` body.

  A `keepalive` `fetch` with a `Blob` or `FormData` body, or outside Firefox a `Request` body, is signed once its body is read, so one sent as the page unloads may never go out at all; send a string or `ArrayBuffer` there too. A `ReadableStream` body is read to its end before the request goes out, so a stream that stays open never sends. A `FormData` body is sent with its own `multipart/form-data` boundary, replacing a `content-type` you set on a `fetch`. A same-origin `fetch` with `mode: "no-cors"` is sent as `cors`, since `no-cors` would drop the header: its response is readable rather than `opaque`, and one your server redirects to another origin needs that origin's CORS approval. **Anything that is not that browser bundle has to add the header itself**: `curl`, a mobile app, a webhook provider, another service calling your API routes. Server-to-server callers can compute it with the AWS SDK's `Sha256`, or with `crypto.createHash("sha256").update(body).digest("hex")`. A `DELETE` with a request body can't be sent at all: the Function URL rejects it with `403 InvalidSignatureException` whatever `x-amz-content-sha256` holds, so send that data in the URL or use another method. A `DELETE` without a body is fine. The other four deployment types are unaffected.

- If using `NextjsGlobalFunctions`, that wrapper is prepended to client chunks whose names hash the chunk as Next.js built it, not the wrapper, and `_next/static` is served `immutable` for a year. So when a cdk-nextjs upgrade fixes the wrapper and your app's chunks don't otherwise change, returning visitors keep the old wrapper from their browser cache. To move them onto the new one at once, set or change [`deploymentId`](https://nextjs.org/docs/app/api-reference/config/next-config-js/deploymentId) in `next.config` with the upgrade: Next.js adds it to every chunk URL as `?dpl=<id>`, so browsers fetch the chunks anew.
- If using `NextjsGlobalWebFunctions`, the stack must deploy to a Region with [Lambda Web Functions](https://docs.aws.amazon.com/lambda/latest/dg/web-functions.html). cdk-nextjs doesn't check the Region at synth: elsewhere the deploy fails on the first `AWS::Lambda::WebFunction`. Memory is fixed at 2 GB on Arm64, there are no WebSocket upgrades, and the endpoint stays `IAM_AUTH` in the stack's Region: an override that asks for `APPLICATION_MANAGED` or a multi-Region endpoint fails at synth. The `vpc` prop gives the functions VPC egress through a Lambda network connector in the VPC's private subnets.
- If using `NextjsGlobalFunctions`, a `HEAD` request is answered with `content-length: 0`, whatever length your handler declares. This is Lambda Function URL behavior.
- On Next.js 16.4.5 and later, a `HEAD` to an App Router route handler carries no `content-length` on the other types either: Next.js strips `content-length`, `content-encoding` and `transfer-encoding` from a route handler's `Response` ([GHSA-pc58-hwjq-p385](https://github.com/vercel/next.js/security/advisories/GHSA-pc58-hwjq-p385)). On earlier versions the declared length reaches the client through API Gateway (`NextjsRegionalFunctions`), a Web Function endpoint (`NextjsGlobalWebFunctions`), and from an ALB, with or without CloudFront in front (the two Containers types).
- On Next.js 16.4.5 and later, a route handler that returns a body it compressed itself, with its own `content-encoding`, sends the client a body it cannot decode, on every method and deployment type: the same filter drops the `content-encoding`, whatever the content type. This happens under `next start` too. Return the uncompressed body instead: cdk-nextjs compresses it when next.config's `compress` is on (the default) and the content type is text-like (`text/*`, JSON, JavaScript, XML, SVG), and sends it uncompressed otherwise.
- On Next.js 16.5 and later, `next start` follows a redirect from an `<Image>` whose `src` is a route of the app itself (up to `images.maximumRedirects`). cdk-nextjs doesn't yet: such an image answers 400 instead, on every deployment type. Point `src` at the redirect's target instead.
- `experimental.imgOptSafeMode`, which optimizes images with `@next/safe-image-optimization` instead of `sharp` (Next.js 16.5 and later), runs a worker executable. cdk-nextjs stages the deployment target's worker only when the flag is on (`-gnu` for the Functions types, `-musl` for the Containers types), and with it off drops the build machine's worker unless it's already the target's, since Next.js loads it only under this flag. cdk-nextjs's tests don't yet run the worker in a deployed Lambda or container.
- Group patterns declared via [`functionGroups`](#splitting-a-large-app-across-functions) also count against the CloudFront behavior limit above.
- If using `NextjsRegionalFunctions` without a custom domain, API Gateway REST APIs require a [stage name](https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-stages.html) (default: `/prod`) to be specified. This causes links to pages and static assets to break because they're not prefixed with the stage name. You can work around this issue by specifying [basePath](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath) in next.config.js as your stage name — leave the construct's `basePath` prop unset when you do, since API Gateway strips the stage before matching resources. API Gateway strips the stage from the path it passes to Lambda; cdk-nextjs puts it back for an app whose `basePath` starts with it, reading the stage off each request, so no middleware is needed and a renamed stage needs no configuration. Mapping a custom domain at the root avoids all of this — see [examples/regional-functions/README.md](./examples/regional-functions/README.md#with-a-custom-domain-no-stage-workarounds).

## Additional Security Recommendations

This construct by default implements all AWS security best practices that a CDK construct library reasonably can considering cost and complexity. Below are additional security practices we recommend you implement within your CDK app. Please see them below:

- [VPC Flow Logs](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html). See [examples/](./examples) for sample implementation.
- [Scan ECR Images For Vulnerabilities](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html).
- For `NextjsGlobalFunctions`, `NextjsGlobalWebFunctions` and `NextjsGlobalContainers`, [CloudFront Access Logs](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/AccessLogs.html). See [examples/](./examples) for sample implementation.
- For `NextjsGlobalContainers` and `NextjsRegionalContainers`, use [ALB HTTPS Listener](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html)
- If using `NextjsGlobalContainers` and `NextjsRegionalContainers`, enable `ReadonlyRootFilesystem`. This will remove ability to use Static On-Demand feature of Next.js so it's not enabled by default, but is recommended for security.

## Estimated Costs

### Assumptions

The following basic assumptions were used for a typical medium Next.js app. See [docs/usage.xlsx](./docs/usage.xlsx) for detailed assumptions and usage per construct type that you can plug into AWS Pricing Calculator.

| Metric                                                       | Value |
| ------------------------------------------------------------ | ----- |
| Monthly Active Users                                         | 1K    |
| Pages Visited Per Month Per User                             | 100   |
| Avg Request Size                                             | 50KB  |
| Static Requests Per Page (js, css, etc)                      | 15    |
| Static Requests Cache Hit %                                  | 50%   |
| Static Assets Size                                           | 10GB  |
| Dynamic Requests Per Page (document, optimized images, etc.) | 5     |
| Dynamic Cache Read %                                         | 50%   |
| Dynamic Cache Write %                                        | 5%    |
| Dynamic Cache Data Size                                      | 10GB  |
| Average Dynamic Cache Request Size                           | 100KB |
| Dynamic Revalidate Tag %                                     | 1%    |

More Details:

- Assume ARM architecture for compute
- AWS Region: us-east-1
- Excludes charges related to: CloudWatch Logs, NAT Gateway data processing

### NextjsGlobalFunctions

[AWS Pricing Calculator](https://calculator.aws/#/estimate?id=23611f6fea87ef05d5fe87c33135ddde43b17a98)

| Service    | Monthly Usage                                  | Estimated Monthly Cost (USD) |
| ---------- | ---------------------------------------------- | ---------------------------- |
| Lambda     | 500K requests, 2 GB memory, 150ms avg duration | $0.00 (Always Free Tier)     |
| CloudFront | 2M requests, 100 GB transfer to internet       | $0.00 (Always Free Tier)     |
| S3         | 20 GB storage, 1M GET, 250K PUT requests       | $2.11                        |
| DynamoDB   | 10 GB storage, 5K Reads, 5K Writes             | $2.50                        |
| Total      |                                                | $8.09                        |

### NextjsGlobalContainers

[AWS Pricing Calculator](https://calculator.aws/#/estimate?id=02f0073e612d1eee2a7ccace2c636adc5f0acab7)

| Service     | Monthly Usage                            | Estimated Monthly Cost (USD) |
| ----------- | ---------------------------------------- | ---------------------------- |
| ECS Fargate | 1 task (1 vCPU, 2 GB)                    | $28.44                       |
| ALB         | 1 LB, 1.04GB/hr, 5.79 conn/sec           | $22.50                       |
| CloudFront  | 2M requests, 100 GB transfer to internet | $0.00 (Always Free Tier)     |
| S3          | 20 GB storage, 1M GET, 250K PUT requests | $2.11                        |
| DynamoDB    | 10 GB storage, 5K Reads, 5K Writes       | $2.50                        |
| VPC         | NAT Gateway, 2 AZs                       | $65.70                       |
| Total       |                                          | $121.25                      |

### NextjsRegionalContainers

[AWS Pricing Calculator](https://calculator.aws/#/estimate?id=e214abe60eb4e24fc5866d07ef4355393261af3c)

| Service     | Monthly Usage                              | Estimated Monthly Cost (USD) |
| ----------- | ------------------------------------------ | ---------------------------- |
| ECS Fargate | 1 task (2 vCPU, 4 GB), always on           | $28.44                       |
| ALB         | 1 LB, 4.17 GB/hr, 23.15 conn/sec           | $40.78                       |
| S3          | 10 GB storage, 250K GET, 250K PUT requests | $1.58                        |
| DynamoDB    | 10 GB storage, 5K Reads, 5K Writes         | $2.50                        |
| VPC         | NAT Gateway, 2 AZs                         | $65.70                       |
| Total       |                                            | $139.00                      |

### NextjsRegionalFunctions

[AWS Pricing Calculator](https://calculator.aws/#/estimate?id=60da38c7993c1baeee2fee4bd19ba6441608bb15)

| Service     | Monthly Usage                                  | Estimated Monthly Cost (USD) |
| ----------- | ---------------------------------------------- | ---------------------------- |
| Lambda      | 500K requests, 2 GB memory, 150ms avg duration | $0.00 (Always Free Tier)     |
| API Gateway | 2M requests                                    | $7.00                        |
| S3          | 10 GB storage, 250K GET, 250K PUT requests     | $1.58                        |
| DynamoDB    | 10 GB storage, 5K Reads, 5K Writes             | $2.50                        |
| Total       |                                                | $11.08                       |

## Performance

Measured with [k6](https://grafana.com/docs/k6/latest/) from EC2 in us-east-1, the region of the stacks under test (one load generator per stack), against a small benchmark app ([`examples/bench-app`](./examples/bench-app)) that makes no calls outside its own stack. Functions run the default 2048 MB Lambda functions. Containers run the default 1 vCPU / 2 GB Fargate tasks, with CPU autoscaling from 2 to 10 tasks added (the default is one task and no autoscaling). Methodology, caveats, and how to reproduce the numbers: [`examples/load-tests`](./examples/load-tests).

What each route measures:

- `static-asset`, `static`, `image`: CloudFront's cache on the Global constructs, and the construct itself on the Regional ones.
- `isr`: the cache until the page is stale (10 s), then a background revalidation through the S3 + DynamoDB cache.
- `ssr`, `stream`, `rsc`, `api`: the construct's compute on every request, on every construct.

<!-- tables generated by `pnpm report` in examples/load-tests -->

| Construct                  | `ssr` at 10 req/s | `ssr` at 50 req/s                         | `ssr` capacity | `isr` capacity | Cold start p50 |
| -------------------------- | ----------------- | ----------------------------------------- | -------------- | -------------- | -------------- |
| `NextjsGlobalFunctions`    | 36 / 103          | 33 / 84                                   | ≥ 6560 req/s   | ≥ 6560 req/s   | 1390 ms        |
| `NextjsGlobalWebFunctions` | 18 / 44           | 14 / 36                                   | ≥ 6560 req/s   | ≥ 6560 req/s   | –              |
| `NextjsGlobalContainers`   | 19 / 44           | 18 / 219                                  | 194 req/s      | ≥ 6400 req/s   | –              |
| `NextjsRegionalContainers` | 22 / 172          | 1972 / 39536 ⚠️ 0.54% errors, 76% dropped | 675 req/s      | ≥ 6075 req/s   | –              |
| `NextjsRegionalFunctions`  | 32 / 114          | 30 / 103                                  | ≥ 6560 req/s   | ≥ 6560 req/s   | 1380 ms        |

_Latency is p50 / p99 in ms, with every route loaded at that rate at once. Capacity is the highest rate sustained with p99 under 1000 ms and under 1% errors._

What this means for choosing one:

- **Web Functions halve the Functions constructs' compute latency.** `NextjsGlobalWebFunctions` served SSR at 12–18 ms p50 and under 50 ms p99 at every rate up to 6,560 req/s, against 26–34 ms p50 for `NextjsGlobalFunctions` measured alongside it. One execution environment serves many requests at once (`maxConcurrencyPerEnvironment`, 64 by default), but Lambda added environments well before that: none served more than 11 requests at once, and at 5,600 req/s of SSR 77 environments averaged 2 each.
- **Functions constructs scale with no sizing.** All three held at least 6,560 req/s of SSR, the load generator's limit, at the same latency as at 10 req/s. The cost, on the two Event Functions constructs, is a cold start of about 1.4 s on a new execution environment; Web Functions' wasn't measured.
- **Containers constructs are fastest per request but need sizing.** Two 1 vCPU tasks served SSR at 19–22 ms p50 against Lambda's ~30 ms, but tasks take minutes to add. Past capacity they don't degrade gradually: tasks too busy to answer the ALB health check are replaced, which leaves fewer tasks for the same load. Leave headroom.
- **CloudFront carries the Global constructs' cached traffic.** Prerendered pages, ISR hits, images and assets were answered at the edge in 2–3 ms at every rate. On the Regional constructs every request reaches the construct: `NextjsRegionalContainers` serves assets and image optimization from the same tasks, so 50 req/s on every route at once (400 req/s) is already more than two tasks handle.
- **Cached pages scale on every construct.** ISR hits held at least 6,000 req/s on all of them: at the edge on the Global constructs, and through the S3 + DynamoDB cache on the Regional ones, where each instance holds a tag's revalidation marker for a second (`CDK_NEXTJS_TAG_REFRESH_MS`, see the [Caching Guide](./docs/caching-guide.md)).

<details>
<summary><code>NextjsGlobalFunctions</code></summary>

Latency per route, p50 / p99 in ms, with every route at the same rate at once:

| Route         | 10 req/s  | 50 req/s  | 250 req/s | 1000 req/s | CDN hits |
| ------------- | --------- | --------- | --------- | ---------- | -------- |
| static-asset  | 2.1 / 4.8 | 2.1 / 4.7 | 2.0 / 4.9 | 2.1 / 11   | 100%     |
| static        | 3.3 / 7.5 | 3.2 / 6.8 | 3.1 / 7.3 | 3.2 / 13   | 100%     |
| isr           | 3.3 / 7.4 | 3.3 / 7.7 | 3.2 / 7.2 | 3.2 / 12   | 100%     |
| ssr           | 36 / 103  | 33 / 84   | 31 / 86   | 29 / 73    | 0%       |
| stream        | 233 / 268 | 230 / 261 | 228 / 259 | 226 / 252  | 0%       |
| stream (TTFB) | 32 / 89   | 29 / 66   | 27 / 65   | 25 / 57    |          |
| rsc           | 32 / 67   | 28 / 61   | 27 / 60   | 25 / 52    | 0%       |
| api           | 29 / 79   | 26 / 55   | 24 / 61   | 23 / 47    | 0%       |
| image         | 3.2 / 6.3 | 3.1 / 6.8 | 3.1 / 7.0 | 3.1 / 12   | 100%     |

Capacity: `isr` ≥ 6560 req/s, `ssr` ≥ 6560 req/s.

Cold start, time to first byte of `/ssr` on a new execution environment: p50 1390 ms, p90 1451 ms (warm: 84 ms).

Browser, p75 in ms, under 50 req/s per route:

| Route  | LCP | TTFB | Client-side navigation |
| ------ | --- | ---- | ---------------------- |
| static | 76  | 13   | 15                     |
| ssr    | 80  | 39   | 53                     |
| isr    | 52  | 8.7  | 12                     |
| stream | 64  | 34   | 38                     |
| image  | 52  | 6.7  | 10                     |

</details>

<details>
<summary><code>NextjsGlobalWebFunctions</code></summary>

Latency per route, p50 / p99 in ms, with every route at the same rate at once:

| Route         | 10 req/s  | 50 req/s  | 250 req/s | 1000 req/s | CDN hits |
| ------------- | --------- | --------- | --------- | ---------- | -------- |
| static-asset  | 1.0 / 3.4 | 1.0 / 2.7 | 0.9 / 2.9 | 1.0 / 5.5  | 100%     |
| static        | 1.8 / 4.3 | 1.7 / 5.9 | 1.8 / 4.2 | 1.8 / 6.9  | 100%     |
| isr           | 1.8 / 4.6 | 1.8 / 4.0 | 1.8 / 4.2 | 1.7 / 7.1  | 100%     |
| ssr           | 18 / 44   | 14 / 36   | 13 / 40   | 13 / 47    | 0%       |
| stream        | 216 / 239 | 213 / 233 | 212 / 239 | 212 / 244  | 0%       |
| stream (TTFB) | 16 / 39   | 12 / 30   | 11 / 34   | 11 / 38    |          |
| rsc           | 16 / 42   | 12 / 30   | 12 / 31   | 11 / 33    | 0%       |
| api           | 13 / 33   | 11 / 26   | 9.9 / 25  | 9.3 / 27   | 0%       |
| image         | 1.8 / 4.7 | 1.7 / 3.6 | 1.8 / 4.4 | 1.7 / 6.8  | 100%     |

Capacity: `isr` ≥ 6560 req/s, `ssr` ≥ 6560 req/s.

Cold start: not measured. `pnpm cold-start` retires execution environments by changing a function's configuration, which a Web Function does only through a new revision.

</details>

<details>
<summary><code>NextjsGlobalContainers</code></summary>

Latency per route, p50 / p99 in ms, with every route at the same rate at once:

| Route         | 10 req/s  | 50 req/s  | CDN hits |
| ------------- | --------- | --------- | -------- |
| static-asset  | 1.4 / 3.9 | 1.5 / 3.7 | 100%     |
| static        | 1.9 / 4.8 | 1.8 / 3.7 | 100%     |
| isr           | 2.0 / 4.4 | 1.7 / 4.0 | 100%     |
| ssr           | 19 / 44   | 18 / 219  | 0%       |
| stream        | 217 / 242 | 217 / 359 | 0%       |
| stream (TTFB) | 17 / 45   | 16 / 207  |          |
| rsc           | 12 / 26   | 12 / 86   | 0%       |
| api           | 11 / 23   | 10 / 81   | 0%       |
| image         | 2.0 / 4.7 | 1.7 / 4.1 | 100%     |

Capacity: `isr` ≥ 6400 req/s, `ssr` 194 req/s.

Browser, p75 in ms, under 50 req/s per route:

| Route  | LCP | TTFB | Client-side navigation |
| ------ | --- | ---- | ---------------------- |
| static | 88  | 12   | 17                     |
| ssr    | 80  | 26   | 39                     |
| isr    | 56  | 6.1  | 13                     |
| stream | 64  | 20   | 25                     |
| image  | 52  | 5.4  | 11                     |

</details>

<details>
<summary><code>NextjsRegionalContainers</code></summary>

Latency per route, p50 / p99 in ms, with every route at the same rate at once:

| Route         | 10 req/s  | 50 req/s                                  | CDN hits |
| ------------- | --------- | ----------------------------------------- | -------- |
| static-asset  | 18 / 159  | 1698 / 28824 ⚠️ 0.40% errors, 72% dropped | no CDN   |
| static        | 41 / 163  | 916 / 28298 ⚠️ 0.46% errors, 66% dropped  | no CDN   |
| isr           | 40 / 169  | 697 / 27146 ⚠️ 0.36% errors, 57% dropped  | no CDN   |
| ssr           | 22 / 172  | 1972 / 39536 ⚠️ 0.54% errors, 76% dropped | no CDN   |
| stream        | 221 / 354 | 1909 / 27423 ⚠️ 0.44% errors, 72% dropped | no CDN   |
| stream (TTFB) | 19 / 166  | 1881 / 27162                              |          |
| rsc           | 9.4 / 64  | 433 / 26066 ⚠️ 0.25% errors, 39% dropped  | no CDN   |
| api           | 6.9 / 55  | 429 / 26041 ⚠️ 0.25% errors, 38% dropped  | no CDN   |
| image         | 140 / 440 | 1599 / 27489 ⚠️ 0.22% errors, 69% dropped | no CDN   |

Capacity: `isr` ≥ 6075 req/s, `ssr` 675 req/s.

Browser, p75 in ms, under 10 req/s per route. `static` is each visit's first page: on a plain-HTTP origin, Chrome tries HTTPS first and falls back after about 3 s (HTTPS-Upgrades), which real visitors pay too. Put a certificate on the ALB to avoid it.

| Route  | LCP  | TTFB | Client-side navigation |
| ------ | ---- | ---- | ---------------------- |
| static | 3100 | 3047 | 16                     |
| ssr    | 68   | 14   | 27                     |
| isr    | 88   | 43   | 13                     |
| stream | 48   | 11   | 13                     |
| image  | 212  | 38   | 9.6                    |

</details>

<details>
<summary><code>NextjsRegionalFunctions</code></summary>

Latency per route, p50 / p99 in ms, with every route at the same rate at once:

| Route         | 10 req/s  | 50 req/s  | 250 req/s | 1000 req/s | CDN hits |
| ------------- | --------- | --------- | --------- | ---------- | -------- |
| static-asset  | 34 / 76   | 32 / 72   | 30 / 72   | 30 / 68    | no CDN   |
| static        | 58 / 138  | 57 / 140  | 57 / 147  | 57 / 127   | no CDN   |
| isr           | 58 / 149  | 56 / 124  | 56 / 145  | 55 / 125   | no CDN   |
| ssr           | 32 / 114  | 30 / 103  | 29 / 115  | 29 / 98    | no CDN   |
| stream        | 229 / 293 | 227 / 288 | 227 / 299 | 226 / 282  | no CDN   |
| stream (TTFB) | 27 / 85   | 25 / 84   | 25 / 97   | 24 / 76    |          |
| rsc           | 27 / 76   | 26 / 73   | 25 / 83   | 25 / 70    | no CDN   |
| api           | 24 / 84   | 22 / 70   | 22 / 97   | 22 / 67    | no CDN   |
| image         | 127 / 210 | 125 / 221 | 125 / 236 | 123 / 211  | no CDN   |

Capacity: `isr` ≥ 6560 req/s, `ssr` ≥ 6560 req/s.

Cold start, time to first byte of `/ssr` on a new execution environment: p50 1380 ms, p90 1442 ms (warm: 71 ms).

Browser, p75 in ms, under 50 req/s per route:

| Route  | LCP | TTFB | Client-side navigation |
| ------ | --- | ---- | ---------------------- |
| static | 128 | 70   | 17                     |
| ssr    | 88  | 35   | 50                     |
| isr    | 108 | 62   | 13                     |
| stream | 64  | 31   | 36                     |
| image  | 220 | 60   | 9.6                    |

</details>

## Guides

- [Caching Guide](./docs/caching-guide.md)
- [Pruning Guide](./docs/pruning-guide.md)
- [Native Dependencies Guide](./docs/native-dependencies-guide.md)
- [Next Build Output Guide](./docs/next-build-output-guide.ts)
- [Development Guide](./docs/development-guide.ts)

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for how to report issues, how pull requests from forks are handled, and how to build locally.

## FAQ

Q: How does this compare to [cdk-nextjs-standalone](https://github.com/jetbridge/cdk-nextjs) or [OpenNext](https://opennext.js.org)?<br/>
A: cdk-nextjs builds on Next.js's official [Deployment Adapter](https://nextjs.org/docs/app/guides/deployment-adapters) API and runs requests through [`@next/routing`](https://www.npmjs.com/package/@next/routing), the routing library Next.js publishes for platform adapters. Next.js tells cdk-nextjs what it built, and routing follows the same rules as `next start`. Nothing re-implements Next.js's router or patches its server. The few Next.js internals cdk-nextjs does load (the image optimizer and static file server) are loaded as they are, not modified. This keeps upgrades cheap and breaking changes rare. cdk-nextjs is tested against Next.js's own end-to-end test suite; [harness-coverage.md](docs/harness-coverage.md) lists the cases that differ and why.

Q: Why does cdk-nextjs depend upon Next.js v16.4.5 or higher?
A: cdk-nextjs builds through the public [Adapter API](https://nextjs.org/docs/app/api-reference/config/next-config-js/adapterPath), and 16.3 is the first version whose build output carries everything it reads (middleware matchers and per-file asset hashes). The floor is 16.4.5 because that release patches security advisories that every earlier 16.3 and 16.4 release is affected by, several of them in the self-hosted caching cdk-nextjs uses ([Next.js security advisories](https://github.com/vercel/next.js/security/advisories)). 16.2 also added the [Image Optimization Caching](https://nextjs.org/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath#image-optimization-caching) it relies on. The runtime bundles `@next/routing` at the version it was tested against (see `package.json`), and newer Next.js 16 releases are expected to work.

Q: How does cdk-nextjs support caching in Next.js?<br/>
A: See [Caching Guide](./docs/caching-guide.md)

Q: How customizable is the `cdk-nextjs` package for different use cases?<br/>
A: The `cdk-nextjs` package offers deep customization through _prop-based_ overrides. These can be accessed in the construct props, allowing you to override settings like VPC configurations, CloudFront distribution, and ECS/Fargate setup. For example, you can modify `nextjsBuildProps` to customize the build process or use `nextjsDistributionProps` to adjust how CloudFront handles caching and routing. This level of control makes it easy to adapt the infrastructure to your application’s specific performance, networking, or deployment needs.

Q: How can I use a custom domain with `cdk-nextjs`?<br/>
A: See [low-cost example](./examples/low-cost/app.ts).

Q: What is difference between `NextjsGlobalFunctionsProps.overrides.nextjsDistribution` and `NextjsGlobalFunctionsProps.overrides.nextjsGlobalFunctions.nextjsDistributionProps`<br/>
A: `NextjsGlobalFunctionsProps.overrides.nextjsDistribution` allows you to customize any construct's props _within_ `NextjsDistribution` and is likely what you want whereas `NextjsGlobalFunctionsProps.overrides.nextjsGlobalFunctions.nextjsDistributionProps` allows you to customize the props passed into the construct: `NextjsDistribution`. This principle also applies to other similarly named overrides.

Q: How can I `cdk bootstrap --cloudformation-execution-policies ...` my AWS Account with limited permissions for cdk-nextjs to deploy?<br />
A: See [docs/cdk-nextjs-cfn-exec-policy.json](./docs/cdk-nextjs-cfn-exec-policy.json). Note, this IAM Policy is scoped to all cdk-nextjs constructs so you can remove services if you know the construct you're using doesn't use that service.

## Acknowledgements

This construct was built on the shoulders of giants. Thank you to the contributors of [cdk-nextjs-standalone](https://github.com/jetbridge/cdk-nextjs) and [OpenNext](https://opennext.js.org).

## 🥂 Thanks Contributors

Thank you for helping other developers deploy Next.js apps on AWS

<a href="https://github.com/cdklabs/cdk-nextjs/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=cdklabs/cdk-nextjs" />
</a>
