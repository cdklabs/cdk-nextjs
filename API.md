# API Reference <a name="API Reference" id="api-reference"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### NextjsApi <a name="NextjsApi" id="cdk-nextjs.NextjsApi"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Creates an API Gateway REST API for Next.js applications.

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsApi.Initializer"></a>

```typescript
import { NextjsApi } from 'cdk-nextjs'

new NextjsApi(scope: Construct, id: string, props: NextjsApiProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsApi.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsApi.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsApi.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsApiProps">NextjsApiProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsApi.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsApi.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsApi.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsApiProps">NextjsApiProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsApi.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsApi.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsApi.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsApi.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsApi.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsApi.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsApi.isConstruct"></a>

```typescript
import { NextjsApi } from 'cdk-nextjs'

NextjsApi.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsApi.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsApi.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsApi.property.api">api</a></code> | <code>aws-cdk-lib.aws_apigateway.RestApi</code> | The API Gateway REST API. |
| <code><a href="#cdk-nextjs.NextjsApi.property.url">url</a></code> | <code>string</code> | Public URL of the app, including every path segment the API nests it under. |
| <code><a href="#cdk-nextjs.NextjsApi.property.missingRouteResponse">missingRouteResponse</a></code> | <code>aws-cdk-lib.aws_apigateway.GatewayResponse</code> | The 404 for a request no route matches. |
| <code><a href="#cdk-nextjs.NextjsApi.property.redeployFunction">redeployFunction</a></code> | <code>aws-cdk-lib.aws_lambda.Function</code> | Deploys the stage again after each stack update. |
| <code><a href="#cdk-nextjs.NextjsApi.property.redeployRule">redeployRule</a></code> | <code>aws-cdk-lib.aws_events.Rule</code> | Matches this stack's `UPDATE_COMPLETE` and `UPDATE_ROLLBACK_COMPLETE` and invokes {@link redeployFunction}. |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsApi.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `api`<sup>Required</sup> <a name="api" id="cdk-nextjs.NextjsApi.property.api"></a>

```typescript
public readonly api: RestApi;
```

- *Type:* aws-cdk-lib.aws_apigateway.RestApi

The API Gateway REST API.

---

##### `url`<sup>Required</sup> <a name="url" id="cdk-nextjs.NextjsApi.property.url"></a>

```typescript
public readonly url: string;
```

- *Type:* string

Public URL of the app, including every path segment the API nests it under.

Prefers a custom domain configured through `overrides.restApiProps.domainName`
over the execute-api endpoint.

A domain attached after this construct is created (`api.addDomainName()`) is
still used for the host, but CDK keeps its base path mappings private, so a
mapping added that way won't show up here.

---

##### `missingRouteResponse`<sup>Optional</sup> <a name="missingRouteResponse" id="cdk-nextjs.NextjsApi.property.missingRouteResponse"></a>

```typescript
public readonly missingRouteResponse: GatewayResponse;
```

- *Type:* aws-cdk-lib.aws_apigateway.GatewayResponse

The 404 for a request no route matches.

Added when the app is synthesized, after any response of the same type
the stack adds by hand, so it is `undefined` until then, and stays so when
skipped.

> [NextjsApiProps.missingRouteNotFound](NextjsApiProps.missingRouteNotFound)

---

##### `redeployFunction`<sup>Optional</sup> <a name="redeployFunction" id="cdk-nextjs.NextjsApi.property.redeployFunction"></a>

```typescript
public readonly redeployFunction: Function;
```

- *Type:* aws-cdk-lib.aws_lambda.Function

Deploys the stage again after each stack update.

> [NextjsApiProps.redeployAfterUpdate](NextjsApiProps.redeployAfterUpdate)

---

##### `redeployRule`<sup>Optional</sup> <a name="redeployRule" id="cdk-nextjs.NextjsApi.property.redeployRule"></a>

```typescript
public readonly redeployRule: Rule;
```

- *Type:* aws-cdk-lib.aws_events.Rule

Matches this stack's `UPDATE_COMPLETE` and `UPDATE_ROLLBACK_COMPLETE` and invokes {@link redeployFunction}.

---


### NextjsBaseConstruct <a name="NextjsBaseConstruct" id="cdk-nextjs.NextjsBaseConstruct"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Base class for all Next.js root constructs.

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsBaseConstruct.Initializer"></a>

```typescript
import { NextjsBaseConstruct } from 'cdk-nextjs'

new NextjsBaseConstruct(scope: Construct, id: string, props: NextjsBaseConstructProps, nextjsType: NextjsType)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsBaseConstruct.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBaseConstruct.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBaseConstruct.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsBaseConstructProps">NextjsBaseConstructProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBaseConstruct.Initializer.parameter.nextjsType">nextjsType</a></code> | <code><a href="#cdk-nextjs.NextjsType">NextjsType</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsBaseConstruct.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsBaseConstruct.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsBaseConstruct.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsBaseConstructProps">NextjsBaseConstructProps</a>

---

##### `nextjsType`<sup>Required</sup> <a name="nextjsType" id="cdk-nextjs.NextjsBaseConstruct.Initializer.parameter.nextjsType"></a>

- *Type:* <a href="#cdk-nextjs.NextjsType">NextjsType</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsBaseConstruct.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsBaseConstruct.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsBaseConstruct.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsBaseConstruct.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsBaseConstruct.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsBaseConstruct.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsBaseConstruct.isConstruct"></a>

```typescript
import { NextjsBaseConstruct } from 'cdk-nextjs'

NextjsBaseConstruct.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsBaseConstruct.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsBaseConstruct.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsBaseConstruct.property.url">url</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBaseConstruct.property.nextjsBuild">nextjsBuild</a></code> | <code><a href="#cdk-nextjs.NextjsBuild">NextjsBuild</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBaseConstruct.property.nextjsCache">nextjsCache</a></code> | <code><a href="#cdk-nextjs.NextjsCache">NextjsCache</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBaseConstruct.property.nextjsStaticAssets">nextjsStaticAssets</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssets">NextjsStaticAssets</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsBaseConstruct.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `url`<sup>Required</sup> <a name="url" id="cdk-nextjs.NextjsBaseConstruct.property.url"></a>

```typescript
public readonly url: string;
```

- *Type:* string

---

##### `nextjsBuild`<sup>Required</sup> <a name="nextjsBuild" id="cdk-nextjs.NextjsBaseConstruct.property.nextjsBuild"></a>

```typescript
public readonly nextjsBuild: NextjsBuild;
```

- *Type:* <a href="#cdk-nextjs.NextjsBuild">NextjsBuild</a>

---

##### `nextjsCache`<sup>Required</sup> <a name="nextjsCache" id="cdk-nextjs.NextjsBaseConstruct.property.nextjsCache"></a>

```typescript
public readonly nextjsCache: NextjsCache;
```

- *Type:* <a href="#cdk-nextjs.NextjsCache">NextjsCache</a>

---

##### `nextjsStaticAssets`<sup>Required</sup> <a name="nextjsStaticAssets" id="cdk-nextjs.NextjsBaseConstruct.property.nextjsStaticAssets"></a>

```typescript
public readonly nextjsStaticAssets: NextjsStaticAssets;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssets">NextjsStaticAssets</a>

---


### NextjsBuild <a name="NextjsBuild" id="cdk-nextjs.NextjsBuild"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Builds Next.js assets.

> [https://nextjs.org/docs/pages/api-reference/next-config-js/output](https://nextjs.org/docs/pages/api-reference/next-config-js/output)

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsBuild.Initializer"></a>

```typescript
import { NextjsBuild } from 'cdk-nextjs'

new NextjsBuild(scope: Construct, id: string, props: NextjsBuildProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsBuild.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBuild.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBuild.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsBuildProps">NextjsBuildProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsBuild.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsBuild.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsBuild.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsBuildProps">NextjsBuildProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsBuild.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsBuild.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsBuild.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsBuild.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsBuild.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsBuild.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsBuild.isConstruct"></a>

```typescript
import { NextjsBuild } from 'cdk-nextjs'

NextjsBuild.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsBuild.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsBuild.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsBuild.property.architecture">architecture</a></code> | <code>aws-cdk-lib.aws_lambda.Architecture</code> | The architecture every deployment root's native dependencies (`sharp`) were staged for. |
| <code><a href="#cdk-nextjs.NextjsBuild.property.buildId">buildId</a></code> | <code>string</code> | Unique id for this deployment. Used to partition cache storage and as metadata for static assets in S3 bucket. |
| <code><a href="#cdk-nextjs.NextjsBuild.property.deploymentRoots">deploymentRoots</a></code> | <code><a href="#cdk-nextjs.NextjsDeploymentRoot">NextjsDeploymentRoot</a>[]</code> | Every staged deployment root, one per function group, `default` first: the staged union of each group's shipped outputs and their traced assets, written by the adapter's `onBuildComplete`. |
| <code><a href="#cdk-nextjs.NextjsBuild.property.dotNextPath">dotNextPath</a></code> | <code>string</code> | Absolute path to the .next directory containing Next.js build artifacts. |
| <code><a href="#cdk-nextjs.NextjsBuild.property.functionGroupBehaviors">functionGroupBehaviors</a></code> | <code><a href="#cdk-nextjs.NextjsFunctionGroupBehavior">NextjsFunctionGroupBehavior</a>[]</code> | What routes each non-default function group's URLs to it, most specific first — the order CloudFront has to see them in, since it stops at the first match. |
| <code><a href="#cdk-nextjs.NextjsBuild.property.initCacheDir">initCacheDir</a></code> | <code>string</code> | Absolute path to the init cache directory. |
| <code><a href="#cdk-nextjs.NextjsBuild.property.nextConfigAssetPrefix">nextConfigAssetPrefix</a></code> | <code>string</code> | The Next.js app's own `assetPrefix`, as a path with a leading slash and no trailing one, empty when the app sets none or sets an absolute URL (which names an origin cdk-nextjs does not serve). |
| <code><a href="#cdk-nextjs.NextjsBuild.property.nextConfigAssetPrefixPath">nextConfigAssetPrefixPath</a></code> | <code>string</code> | The path portion of the app's `assetPrefix`, whichever form it takes: "/cdn" for both `assetPrefix: "/cdn"` and `assetPrefix: "https://cdn.example.com/cdn"`, empty when there is no path to answer on. |
| <code><a href="#cdk-nextjs.NextjsBuild.property.nextConfigBasePath">nextConfigBasePath</a></code> | <code>string</code> | The Next.js app's own `basePath` — the URL prefix it generates its links and asset hrefs under — as the adapter manifest recorded it. Normalized to a bare path segment, empty when the app sets none. Exposed so root constructs can reconcile it with the CDK `basePath` prop, which is a distinct thing; see `resolveBasePath`. |
| <code><a href="#cdk-nextjs.NextjsBuild.property.publicDirEntries">publicDirEntries</a></code> | <code><a href="#cdk-nextjs.PublicDirEntry">PublicDirEntry</a>[]</code> | Absolute path to public. |
| <code><a href="#cdk-nextjs.NextjsBuild.property.relativePathToEntrypoint">relativePathToEntrypoint</a></code> | <code>string</code> | The JavaScript file Node.js runs to serve requests, relative to the deployment root: cdk-nextjs's own HTTP server shell, not `next build` output, so it is the same path for every app. The container shell, or on `NextjsGlobalWebFunctions` the Web Function one. The Event Functions types name a handler instead. |
| <code><a href="#cdk-nextjs.NextjsBuild.property.relativeProjectDir">relativeProjectDir</a></code> | <code>string</code> | From the deployment root to the Next.js project dir, POSIX, `""` when the app is at the repo root. The runtime `chdir`s here; Containers pass it to their Dockerfile so `.next/static` and `public` land in the same place. |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsBuild.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `architecture`<sup>Required</sup> <a name="architecture" id="cdk-nextjs.NextjsBuild.property.architecture"></a>

```typescript
public readonly architecture: Architecture;
```

- *Type:* aws-cdk-lib.aws_lambda.Architecture

The architecture every deployment root's native dependencies (`sharp`) were staged for.

The Lambdas deploying them must use the same one.

---

##### `buildId`<sup>Required</sup> <a name="buildId" id="cdk-nextjs.NextjsBuild.property.buildId"></a>

```typescript
public readonly buildId: string;
```

- *Type:* string

Unique id for this deployment. Used to partition cache storage and as metadata for static assets in S3 bucket.

Next.js's build ID, suffixed with the app's `deploymentId` when it sets
one. The build ID alone is not unique per deployment: setting
`deploymentId` (or building with `NEXT_DEPLOYMENT_ID`) turns on skew
protection, and next.js then *pins* the build ID to the constant
`build-TfctsWXpff2fKS` — see `getBuildId` in `next/dist/build/index.js`,
which does that deliberately so that tooling doing
`.replace(escapedBuildId, …)` still has something to replace. Two
successive deployments of such an app would share one cache prefix and one
revalidation-table partition, and the new one would read the previous
one's prerenders. Appending the deployment ID restores the "one
deployment, one partition" invariant that ID exists to carry.

Nothing routes on this value — the `/_next/data/<buildId>/…` URL space is
routed on Next.js's own build ID, which is what the app's client bundles
carry — so it is free to be longer than next.js's own.

---

##### `deploymentRoots`<sup>Required</sup> <a name="deploymentRoots" id="cdk-nextjs.NextjsBuild.property.deploymentRoots"></a>

```typescript
public readonly deploymentRoots: NextjsDeploymentRoot[];
```

- *Type:* <a href="#cdk-nextjs.NextjsDeploymentRoot">NextjsDeploymentRoot</a>[]

Every staged deployment root, one per function group, `default` first: the staged union of each group's shipped outputs and their traced assets, written by the adapter's `onBuildComplete`.

Exactly one entry (named
`default`, at `.next/cdk-nextjs-adapter/app`) unless `functionGroups`
splits the app. The Lambda zip assets; Containers `COPY` the `default` one.

---

##### `dotNextPath`<sup>Required</sup> <a name="dotNextPath" id="cdk-nextjs.NextjsBuild.property.dotNextPath"></a>

```typescript
public readonly dotNextPath: string;
```

- *Type:* string

Absolute path to the .next directory containing Next.js build artifacts.

---

##### `functionGroupBehaviors`<sup>Required</sup> <a name="functionGroupBehaviors" id="cdk-nextjs.NextjsBuild.property.functionGroupBehaviors"></a>

```typescript
public readonly functionGroupBehaviors: NextjsFunctionGroupBehavior[];
```

- *Type:* <a href="#cdk-nextjs.NextjsFunctionGroupBehavior">NextjsFunctionGroupBehavior</a>[]

What routes each non-default function group's URLs to it, most specific first — the order CloudFront has to see them in, since it stops at the first match.

Empty unless `functionGroups` splits the app.

---

##### `initCacheDir`<sup>Required</sup> <a name="initCacheDir" id="cdk-nextjs.NextjsBuild.property.initCacheDir"></a>

```typescript
public readonly initCacheDir: string;
```

- *Type:* string

Absolute path to the init cache directory.

---

*Example*

```typescript
"/Users/john/myapp/.next/cdk-nextjs-init-cache"
```


##### `nextConfigAssetPrefix`<sup>Required</sup> <a name="nextConfigAssetPrefix" id="cdk-nextjs.NextjsBuild.property.nextConfigAssetPrefix"></a>

```typescript
public readonly nextConfigAssetPrefix: string;
```

- *Type:* string

The Next.js app's own `assetPrefix`, as a path with a leading slash and no trailing one, empty when the app sets none or sets an absolute URL (which names an origin cdk-nextjs does not serve).

Exposed because it is the shape of `assetPrefix` the regional
`NextjsType`s cannot serve — see `warnUnservedAssetPrefix`. What the
distribution has to answer on is {@link nextConfigAssetPrefixPath}, which
also covers the path an absolute prefix carries.

---

##### `nextConfigAssetPrefixPath`<sup>Required</sup> <a name="nextConfigAssetPrefixPath" id="cdk-nextjs.NextjsBuild.property.nextConfigAssetPrefixPath"></a>

```typescript
public readonly nextConfigAssetPrefixPath: string;
```

- *Type:* string

The path portion of the app's `assetPrefix`, whichever form it takes: "/cdn" for both `assetPrefix: "/cdn"` and `assetPrefix: "https://cdn.example.com/cdn"`, empty when there is no path to answer on.

Exposed because it is a URL prefix the distribution has to answer on: Next.js
emits `<assetPrefix>/_next/static/...` for every bundle and compiles a rewrite
that serves those URLs' paths itself, while the objects live in S3 under
`<basePath>/_next/static/...`.

---

##### `nextConfigBasePath`<sup>Required</sup> <a name="nextConfigBasePath" id="cdk-nextjs.NextjsBuild.property.nextConfigBasePath"></a>

```typescript
public readonly nextConfigBasePath: string;
```

- *Type:* string

The Next.js app's own `basePath` — the URL prefix it generates its links and asset hrefs under — as the adapter manifest recorded it. Normalized to a bare path segment, empty when the app sets none. Exposed so root constructs can reconcile it with the CDK `basePath` prop, which is a distinct thing; see `resolveBasePath`.

---

##### `publicDirEntries`<sup>Required</sup> <a name="publicDirEntries" id="cdk-nextjs.NextjsBuild.property.publicDirEntries"></a>

```typescript
public readonly publicDirEntries: PublicDirEntry[];
```

- *Type:* <a href="#cdk-nextjs.PublicDirEntry">PublicDirEntry</a>[]

Absolute path to public.

Use by CloudFront/ALB to create behaviors/rules

---

*Example*

```typescript
"/Users/john/myapp/public"
```


##### `relativePathToEntrypoint`<sup>Required</sup> <a name="relativePathToEntrypoint" id="cdk-nextjs.NextjsBuild.property.relativePathToEntrypoint"></a>

```typescript
public readonly relativePathToEntrypoint: string;
```

- *Type:* string

The JavaScript file Node.js runs to serve requests, relative to the deployment root: cdk-nextjs's own HTTP server shell, not `next build` output, so it is the same path for every app. The container shell, or on `NextjsGlobalWebFunctions` the Web Function one. The Event Functions types name a handler instead.

---

*Example*

```typescript
"cdk-nextjs-runtime/server.mjs"
```


##### `relativeProjectDir`<sup>Required</sup> <a name="relativeProjectDir" id="cdk-nextjs.NextjsBuild.property.relativeProjectDir"></a>

```typescript
public readonly relativeProjectDir: string;
```

- *Type:* string

From the deployment root to the Next.js project dir, POSIX, `""` when the app is at the repo root. The runtime `chdir`s here; Containers pass it to their Dockerfile so `.next/static` and `public` land in the same place.

> [AdapterManifest.relativeProjectDir](AdapterManifest.relativeProjectDir)

---


### NextjsCache <a name="NextjsCache" id="cdk-nextjs.NextjsCache"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Next.js Cache construct providing unified S3 and DynamoDB cache management.

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsCache.Initializer"></a>

```typescript
import { NextjsCache } from 'cdk-nextjs'

new NextjsCache(scope: Construct, id: string, props: NextjsCacheProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsCache.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsCache.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsCache.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsCacheProps">NextjsCacheProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsCache.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsCache.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsCache.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsCacheProps">NextjsCacheProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsCache.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsCache.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsCache.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsCache.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsCache.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsCache.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsCache.isConstruct"></a>

```typescript
import { NextjsCache } from 'cdk-nextjs'

NextjsCache.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsCache.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsCache.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsCache.property.buildId">buildId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsCache.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsCache.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsCache.property.cacheSeed">cacheSeed</a></code> | <code>aws-cdk-lib.CustomResource</code> | Writes the init cache (`initCacheDir`) into the cache bucket's `<buildId>/` prefix, once per build and never over a key the app has written. |
| <code><a href="#cdk-nextjs.NextjsCache.property.cacheSeedFunction">cacheSeedFunction</a></code> | <code>aws-cdk-lib.aws_lambda.Function</code> | The Lambda function behind `cacheSeed`. |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsCache.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `buildId`<sup>Required</sup> <a name="buildId" id="cdk-nextjs.NextjsCache.property.buildId"></a>

```typescript
public readonly buildId: string;
```

- *Type:* string

---

##### `cacheBucket`<sup>Required</sup> <a name="cacheBucket" id="cdk-nextjs.NextjsCache.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

---

##### `revalidationTable`<sup>Required</sup> <a name="revalidationTable" id="cdk-nextjs.NextjsCache.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

---

##### `cacheSeed`<sup>Optional</sup> <a name="cacheSeed" id="cdk-nextjs.NextjsCache.property.cacheSeed"></a>

```typescript
public readonly cacheSeed: CustomResource;
```

- *Type:* aws-cdk-lib.CustomResource

Writes the init cache (`initCacheDir`) into the cache bucket's `<buildId>/` prefix, once per build and never over a key the app has written.

Only exists when the init cache holds a file. The compute should
depend on it, so that a new build takes traffic with its cache already
seeded.

Its type is `Custom::CDKBucketDeployment`, `BucketDeployment`'s, so that
`cdk deploy --hotswap` runs it too.

---

##### `cacheSeedFunction`<sup>Optional</sup> <a name="cacheSeedFunction" id="cdk-nextjs.NextjsCache.property.cacheSeedFunction"></a>

```typescript
public readonly cacheSeedFunction: Function;
```

- *Type:* aws-cdk-lib.aws_lambda.Function

The Lambda function behind `cacheSeed`.

---


### NextjsContainers <a name="NextjsContainers" id="cdk-nextjs.NextjsContainers"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Next.js load balanced via Application Load Balancer with containers via AWS Fargate.

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsContainers.Initializer"></a>

```typescript
import { NextjsContainers } from 'cdk-nextjs'

new NextjsContainers(scope: Construct, id: string, props: NextjsContainersProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsContainers.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsContainers.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsContainers.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsContainersProps">NextjsContainersProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsContainers.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsContainers.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsContainers.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsContainersProps">NextjsContainersProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsContainers.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsContainers.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#cdk-nextjs.NextjsContainers.removeAutoCreatedListener">removeAutoCreatedListener</a></code> | Remove the HTTP listener that `ApplicationLoadBalancedFargateService` always creates. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsContainers.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsContainers.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsContainers.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `removeAutoCreatedListener` <a name="removeAutoCreatedListener" id="cdk-nextjs.NextjsContainers.removeAutoCreatedListener"></a>

```typescript
public removeAutoCreatedListener(): void
```

Remove the HTTP listener that `ApplicationLoadBalancedFargateService` always creates.

Call this when you bring your own ALB that already has a
listener on the same port (typically port 80) to avoid a
"listener already exists on this port" deployment failure.

This method:
1. Removes the L1 `CfnListener` resource (keeps the L2 node so the
   target group child is preserved).
2. Removes the associated security-group ingress rule for port 80.
3. Rebuilds the ECS service `DependsOn` without the deleted listener.
4. Removes `CfnOutput` resources auto-created by the ecs-patterns construct.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsContainers.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsContainers.isConstruct"></a>

```typescript
import { NextjsContainers } from 'cdk-nextjs'

NextjsContainers.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsContainers.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsContainers.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsContainers.property.albFargateService">albFargateService</a></code> | <code>aws-cdk-lib.aws_ecs_patterns.ApplicationLoadBalancedFargateService</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsContainers.property.dockerImageAsset">dockerImageAsset</a></code> | <code>aws-cdk-lib.aws_ecr_assets.DockerImageAsset</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsContainers.property.ecsCluster">ecsCluster</a></code> | <code>aws-cdk-lib.aws_ecs.ICluster</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsContainers.property.url">url</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsContainers.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `albFargateService`<sup>Required</sup> <a name="albFargateService" id="cdk-nextjs.NextjsContainers.property.albFargateService"></a>

```typescript
public readonly albFargateService: ApplicationLoadBalancedFargateService;
```

- *Type:* aws-cdk-lib.aws_ecs_patterns.ApplicationLoadBalancedFargateService

---

##### `dockerImageAsset`<sup>Required</sup> <a name="dockerImageAsset" id="cdk-nextjs.NextjsContainers.property.dockerImageAsset"></a>

```typescript
public readonly dockerImageAsset: DockerImageAsset;
```

- *Type:* aws-cdk-lib.aws_ecr_assets.DockerImageAsset

---

##### `ecsCluster`<sup>Required</sup> <a name="ecsCluster" id="cdk-nextjs.NextjsContainers.property.ecsCluster"></a>

```typescript
public readonly ecsCluster: ICluster;
```

- *Type:* aws-cdk-lib.aws_ecs.ICluster

---

##### `url`<sup>Required</sup> <a name="url" id="cdk-nextjs.NextjsContainers.property.url"></a>

```typescript
public readonly url: string;
```

- *Type:* string

---


### NextjsDistribution <a name="NextjsDistribution" id="cdk-nextjs.NextjsDistribution"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsDistribution.Initializer"></a>

```typescript
import { NextjsDistribution } from 'cdk-nextjs'

new NextjsDistribution(scope: Construct, id: string, props: NextjsDistributionProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsDistribution.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistribution.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistribution.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsDistributionProps">NextjsDistributionProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsDistribution.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsDistribution.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsDistribution.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsDistributionProps">NextjsDistributionProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsDistribution.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsDistribution.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsDistribution.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsDistribution.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsDistribution.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsDistribution.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsDistribution.isConstruct"></a>

```typescript
import { NextjsDistribution } from 'cdk-nextjs'

NextjsDistribution.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsDistribution.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsDistribution.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsDistribution.property.dynamicBehaviorOptions">dynamicBehaviorOptions</a></code> | <code>aws-cdk-lib.aws_cloudfront.BehaviorOptions</code> | The options cdk-nextjs builds for the behaviors that send requests to the Next.js server (the default behavior, unless `overrides.distributionProps.defaultBehavior` replaces it): their origin, cache, origin request and response headers policies, and function associations, with `overrides.dynamicBehaviorOptions` applied. |
| <code><a href="#cdk-nextjs.NextjsDistribution.property.distribution">distribution</a></code> | <code>aws-cdk-lib.aws_cloudfront.Distribution</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsDistribution.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `dynamicBehaviorOptions`<sup>Required</sup> <a name="dynamicBehaviorOptions" id="cdk-nextjs.NextjsDistribution.property.dynamicBehaviorOptions"></a>

```typescript
public readonly dynamicBehaviorOptions: BehaviorOptions;
```

- *Type:* aws-cdk-lib.aws_cloudfront.BehaviorOptions

The options cdk-nextjs builds for the behaviors that send requests to the Next.js server (the default behavior, unless `overrides.distributionProps.defaultBehavior` replaces it): their origin, cache, origin request and response headers policies, and function associations, with `overrides.dynamicBehaviorOptions` applied.

Read it to reuse a policy on a behavior of your own with another origin,
e.g. the `responseHeadersPolicy` on a path served from another bucket, or
the `origin` as the fallback of an origin group. To send another path to
the Next.js server with some options changed, use
{@link NextjsDistributionProps.dynamicBehaviors} rather than spreading
this into `distribution.addBehavior`: a `functionAssociations` of your
own there would drop cdk-nextjs's viewer-request function.

Frozen, `functionAssociations` and `edgeLambdas` included: the behaviors
cdk-nextjs builds from it would change with it.

---

##### `distribution`<sup>Required</sup> <a name="distribution" id="cdk-nextjs.NextjsDistribution.property.distribution"></a>

```typescript
public readonly distribution: Distribution;
```

- *Type:* aws-cdk-lib.aws_cloudfront.Distribution

---


### NextjsFunctions <a name="NextjsFunctions" id="cdk-nextjs.NextjsFunctions"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Run Next.js in functions on AWS with AWS Lambda.

A plain zip function on the Node.js managed runtime: the deployment root
`NextjsBuild` staged is the asset, and cdk-nextjs's own bundled shell
(`cdk-nextjs-runtime/lambda.mjs`) is the handler. It invokes the entrypoints
`next build` produced in-process, so there is no Next.js HTTP server, no
Docker image, and no Lambda Web Adapter — response streaming comes from
`awslambda.streamifyResponse` directly.

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsFunctions.Initializer"></a>

```typescript
import { NextjsFunctions } from 'cdk-nextjs'

new NextjsFunctions(scope: Construct, id: string, props: NextjsFunctionsProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsFunctions.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsFunctions.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsFunctions.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsFunctionsProps">NextjsFunctionsProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsFunctions.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsFunctions.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsFunctions.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsFunctionsProps">NextjsFunctionsProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsFunctions.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsFunctions.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsFunctions.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsFunctions.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsFunctions.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsFunctions.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsFunctions.isConstruct"></a>

```typescript
import { NextjsFunctions } from 'cdk-nextjs'

NextjsFunctions.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsFunctions.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsFunctions.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsFunctions.property.function">function</a></code> | <code>aws-cdk-lib.aws_lambda.Function</code> | The `default` group's function: the one the distribution's default behavior targets, and the only one at all unless `functionGroups` is used. |
| <code><a href="#cdk-nextjs.NextjsFunctions.property.functionGroups">functionGroups</a></code> | <code><a href="#cdk-nextjs.NextjsFunctionGroupResources">NextjsFunctionGroupResources</a>[]</code> | Every deployed group, `default` first. |
| <code><a href="#cdk-nextjs.NextjsFunctions.property.functionUrl">functionUrl</a></code> | <code>aws-cdk-lib.aws_lambda.FunctionUrl</code> | The `default` group's Function URL. |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsFunctions.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `function`<sup>Required</sup> <a name="function" id="cdk-nextjs.NextjsFunctions.property.function"></a>

```typescript
public readonly function: Function;
```

- *Type:* aws-cdk-lib.aws_lambda.Function

The `default` group's function: the one the distribution's default behavior targets, and the only one at all unless `functionGroups` is used.

A zip-packaged `lambda.Function` since 0.7.0; before that it was a
`DockerImageFunction`. Code that relied on the image-specific type (its
repository, or `DockerImageCode`) has to change.

---

##### `functionGroups`<sup>Required</sup> <a name="functionGroups" id="cdk-nextjs.NextjsFunctions.property.functionGroups"></a>

```typescript
public readonly functionGroups: NextjsFunctionGroupResources[];
```

- *Type:* <a href="#cdk-nextjs.NextjsFunctionGroupResources">NextjsFunctionGroupResources</a>[]

Every deployed group, `default` first.

Iterate this rather than
{@link function} for anything that must reach all of them — IAM grants and
CloudFront behaviors both do.

---

##### `functionUrl`<sup>Optional</sup> <a name="functionUrl" id="cdk-nextjs.NextjsFunctions.property.functionUrl"></a>

```typescript
public readonly functionUrl: FunctionUrl;
```

- *Type:* aws-cdk-lib.aws_lambda.FunctionUrl

The `default` group's Function URL.

Only for `GLOBAL_FUNCTIONS`.

---


### NextjsGlobalContainers <a name="NextjsGlobalContainers" id="cdk-nextjs.NextjsGlobalContainers"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Deploy Next.js globally distributed with containers. Uses [CloudFront Distribution](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-working-with.html) as Content Delivery Network (CDN) for global distribution and [AWS Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html) for containers.

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsGlobalContainers.Initializer"></a>

```typescript
import { NextjsGlobalContainers } from 'cdk-nextjs'

new NextjsGlobalContainers(scope: Construct, id: string, props: NextjsGlobalContainersProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalContainers.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainers.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainers.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsGlobalContainersProps">NextjsGlobalContainersProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsGlobalContainers.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsGlobalContainers.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsGlobalContainers.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsGlobalContainersProps">NextjsGlobalContainersProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalContainers.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainers.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsGlobalContainers.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsGlobalContainers.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsGlobalContainers.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalContainers.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsGlobalContainers.isConstruct"></a>

```typescript
import { NextjsGlobalContainers } from 'cdk-nextjs'

NextjsGlobalContainers.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsGlobalContainers.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalContainers.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainers.property.url">url</a></code> | <code>string</code> | Public URL of the app, including `basePath` — the app only answers under that prefix, and it's derived from the app's own `basePath` when the prop is left unset, so it's there whether or not you asked for it. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainers.property.nextjsBuild">nextjsBuild</a></code> | <code><a href="#cdk-nextjs.NextjsBuild">NextjsBuild</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainers.property.nextjsCache">nextjsCache</a></code> | <code><a href="#cdk-nextjs.NextjsCache">NextjsCache</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainers.property.nextjsStaticAssets">nextjsStaticAssets</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssets">NextjsStaticAssets</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainers.property.nextjsContainers">nextjsContainers</a></code> | <code><a href="#cdk-nextjs.NextjsContainers">NextjsContainers</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainers.property.nextjsDistribution">nextjsDistribution</a></code> | <code><a href="#cdk-nextjs.NextjsDistribution">NextjsDistribution</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainers.property.nextjsPostDeploy">nextjsPostDeploy</a></code> | <code><a href="#cdk-nextjs.NextjsPostDeploy">NextjsPostDeploy</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsGlobalContainers.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `url`<sup>Required</sup> <a name="url" id="cdk-nextjs.NextjsGlobalContainers.property.url"></a>

```typescript
public readonly url: string;
```

- *Type:* string

Public URL of the app, including `basePath` — the app only answers under that prefix, and it's derived from the app's own `basePath` when the prop is left unset, so it's there whether or not you asked for it.

---

##### `nextjsBuild`<sup>Required</sup> <a name="nextjsBuild" id="cdk-nextjs.NextjsGlobalContainers.property.nextjsBuild"></a>

```typescript
public readonly nextjsBuild: NextjsBuild;
```

- *Type:* <a href="#cdk-nextjs.NextjsBuild">NextjsBuild</a>

---

##### `nextjsCache`<sup>Required</sup> <a name="nextjsCache" id="cdk-nextjs.NextjsGlobalContainers.property.nextjsCache"></a>

```typescript
public readonly nextjsCache: NextjsCache;
```

- *Type:* <a href="#cdk-nextjs.NextjsCache">NextjsCache</a>

---

##### `nextjsStaticAssets`<sup>Required</sup> <a name="nextjsStaticAssets" id="cdk-nextjs.NextjsGlobalContainers.property.nextjsStaticAssets"></a>

```typescript
public readonly nextjsStaticAssets: NextjsStaticAssets;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssets">NextjsStaticAssets</a>

---

##### `nextjsContainers`<sup>Required</sup> <a name="nextjsContainers" id="cdk-nextjs.NextjsGlobalContainers.property.nextjsContainers"></a>

```typescript
public readonly nextjsContainers: NextjsContainers;
```

- *Type:* <a href="#cdk-nextjs.NextjsContainers">NextjsContainers</a>

---

##### `nextjsDistribution`<sup>Required</sup> <a name="nextjsDistribution" id="cdk-nextjs.NextjsGlobalContainers.property.nextjsDistribution"></a>

```typescript
public readonly nextjsDistribution: NextjsDistribution;
```

- *Type:* <a href="#cdk-nextjs.NextjsDistribution">NextjsDistribution</a>

---

##### `nextjsPostDeploy`<sup>Required</sup> <a name="nextjsPostDeploy" id="cdk-nextjs.NextjsGlobalContainers.property.nextjsPostDeploy"></a>

```typescript
public readonly nextjsPostDeploy: NextjsPostDeploy;
```

- *Type:* <a href="#cdk-nextjs.NextjsPostDeploy">NextjsPostDeploy</a>

---


### NextjsGlobalFunctions <a name="NextjsGlobalFunctions" id="cdk-nextjs.NextjsGlobalFunctions"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Deploy Next.js globally distributed with functions. Uses [CloudFront Distribution](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-working-with.html) as Content Delivery Network (CDN) for global distribution and [AWS Lambda Functions](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) for functions.

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsGlobalFunctions.Initializer"></a>

```typescript
import { NextjsGlobalFunctions } from 'cdk-nextjs'

new NextjsGlobalFunctions(scope: Construct, id: string, props: NextjsGlobalFunctionsProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctions.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctions.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctions.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps">NextjsGlobalFunctionsProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsGlobalFunctions.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsGlobalFunctions.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsGlobalFunctions.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsGlobalFunctionsProps">NextjsGlobalFunctionsProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctions.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctions.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsGlobalFunctions.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsGlobalFunctions.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsGlobalFunctions.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctions.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsGlobalFunctions.isConstruct"></a>

```typescript
import { NextjsGlobalFunctions } from 'cdk-nextjs'

NextjsGlobalFunctions.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsGlobalFunctions.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctions.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctions.property.url">url</a></code> | <code>string</code> | Public URL of the app, including `basePath` — the app only answers under that prefix, and it's derived from the app's own `basePath` when the prop is left unset, so it's there whether or not you asked for it. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctions.property.nextjsBuild">nextjsBuild</a></code> | <code><a href="#cdk-nextjs.NextjsBuild">NextjsBuild</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctions.property.nextjsCache">nextjsCache</a></code> | <code><a href="#cdk-nextjs.NextjsCache">NextjsCache</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctions.property.nextjsStaticAssets">nextjsStaticAssets</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssets">NextjsStaticAssets</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctions.property.nextjsDistribution">nextjsDistribution</a></code> | <code><a href="#cdk-nextjs.NextjsDistribution">NextjsDistribution</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctions.property.nextjsFunctions">nextjsFunctions</a></code> | <code><a href="#cdk-nextjs.NextjsFunctions">NextjsFunctions</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctions.property.nextjsPostDeploy">nextjsPostDeploy</a></code> | <code><a href="#cdk-nextjs.NextjsPostDeploy">NextjsPostDeploy</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsGlobalFunctions.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `url`<sup>Required</sup> <a name="url" id="cdk-nextjs.NextjsGlobalFunctions.property.url"></a>

```typescript
public readonly url: string;
```

- *Type:* string

Public URL of the app, including `basePath` — the app only answers under that prefix, and it's derived from the app's own `basePath` when the prop is left unset, so it's there whether or not you asked for it.

---

##### `nextjsBuild`<sup>Required</sup> <a name="nextjsBuild" id="cdk-nextjs.NextjsGlobalFunctions.property.nextjsBuild"></a>

```typescript
public readonly nextjsBuild: NextjsBuild;
```

- *Type:* <a href="#cdk-nextjs.NextjsBuild">NextjsBuild</a>

---

##### `nextjsCache`<sup>Required</sup> <a name="nextjsCache" id="cdk-nextjs.NextjsGlobalFunctions.property.nextjsCache"></a>

```typescript
public readonly nextjsCache: NextjsCache;
```

- *Type:* <a href="#cdk-nextjs.NextjsCache">NextjsCache</a>

---

##### `nextjsStaticAssets`<sup>Required</sup> <a name="nextjsStaticAssets" id="cdk-nextjs.NextjsGlobalFunctions.property.nextjsStaticAssets"></a>

```typescript
public readonly nextjsStaticAssets: NextjsStaticAssets;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssets">NextjsStaticAssets</a>

---

##### `nextjsDistribution`<sup>Required</sup> <a name="nextjsDistribution" id="cdk-nextjs.NextjsGlobalFunctions.property.nextjsDistribution"></a>

```typescript
public readonly nextjsDistribution: NextjsDistribution;
```

- *Type:* <a href="#cdk-nextjs.NextjsDistribution">NextjsDistribution</a>

---

##### `nextjsFunctions`<sup>Required</sup> <a name="nextjsFunctions" id="cdk-nextjs.NextjsGlobalFunctions.property.nextjsFunctions"></a>

```typescript
public readonly nextjsFunctions: NextjsFunctions;
```

- *Type:* <a href="#cdk-nextjs.NextjsFunctions">NextjsFunctions</a>

---

##### `nextjsPostDeploy`<sup>Required</sup> <a name="nextjsPostDeploy" id="cdk-nextjs.NextjsGlobalFunctions.property.nextjsPostDeploy"></a>

```typescript
public readonly nextjsPostDeploy: NextjsPostDeploy;
```

- *Type:* <a href="#cdk-nextjs.NextjsPostDeploy">NextjsPostDeploy</a>

---


### NextjsGlobalWebFunctions <a name="NextjsGlobalWebFunctions" id="cdk-nextjs.NextjsGlobalWebFunctions"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Deploy Next.js globally distributed with Lambda Web Functions. Uses [CloudFront Distribution](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-working-with.html) as Content Delivery Network (CDN) for global distribution and [AWS Lambda Web Functions](https://docs.aws.amazon.com/lambda/latest/dg/web-functions.html) for compute: a Node.js HTTP server per execution environment, serving many requests at once and billed for the CPU they actively use.

Web Functions are available in fewer Regions than Event Functions, with
fixed 2 GB memory on Arm64; synth fails in an unsupported Region. Use
`NextjsGlobalFunctions` where these don't fit.

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsGlobalWebFunctions.Initializer"></a>

```typescript
import { NextjsGlobalWebFunctions } from 'cdk-nextjs'

new NextjsGlobalWebFunctions(scope: Construct, id: string, props: NextjsGlobalWebFunctionsProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctions.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctions.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctions.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps">NextjsGlobalWebFunctionsProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsGlobalWebFunctions.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsGlobalWebFunctions.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsGlobalWebFunctions.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps">NextjsGlobalWebFunctionsProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctions.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctions.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsGlobalWebFunctions.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsGlobalWebFunctions.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsGlobalWebFunctions.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctions.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsGlobalWebFunctions.isConstruct"></a>

```typescript
import { NextjsGlobalWebFunctions } from 'cdk-nextjs'

NextjsGlobalWebFunctions.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsGlobalWebFunctions.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctions.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctions.property.url">url</a></code> | <code>string</code> | Public URL of the app, including `basePath` — the app only answers under that prefix, and it's derived from the app's own `basePath` when the prop is left unset, so it's there whether or not you asked for it. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctions.property.nextjsBuild">nextjsBuild</a></code> | <code><a href="#cdk-nextjs.NextjsBuild">NextjsBuild</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctions.property.nextjsCache">nextjsCache</a></code> | <code><a href="#cdk-nextjs.NextjsCache">NextjsCache</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctions.property.nextjsStaticAssets">nextjsStaticAssets</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssets">NextjsStaticAssets</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctions.property.nextjsDistribution">nextjsDistribution</a></code> | <code><a href="#cdk-nextjs.NextjsDistribution">NextjsDistribution</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctions.property.nextjsPostDeploy">nextjsPostDeploy</a></code> | <code><a href="#cdk-nextjs.NextjsPostDeploy">NextjsPostDeploy</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctions.property.nextjsWebFunctions">nextjsWebFunctions</a></code> | <code><a href="#cdk-nextjs.NextjsWebFunctions">NextjsWebFunctions</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsGlobalWebFunctions.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `url`<sup>Required</sup> <a name="url" id="cdk-nextjs.NextjsGlobalWebFunctions.property.url"></a>

```typescript
public readonly url: string;
```

- *Type:* string

Public URL of the app, including `basePath` — the app only answers under that prefix, and it's derived from the app's own `basePath` when the prop is left unset, so it's there whether or not you asked for it.

---

##### `nextjsBuild`<sup>Required</sup> <a name="nextjsBuild" id="cdk-nextjs.NextjsGlobalWebFunctions.property.nextjsBuild"></a>

```typescript
public readonly nextjsBuild: NextjsBuild;
```

- *Type:* <a href="#cdk-nextjs.NextjsBuild">NextjsBuild</a>

---

##### `nextjsCache`<sup>Required</sup> <a name="nextjsCache" id="cdk-nextjs.NextjsGlobalWebFunctions.property.nextjsCache"></a>

```typescript
public readonly nextjsCache: NextjsCache;
```

- *Type:* <a href="#cdk-nextjs.NextjsCache">NextjsCache</a>

---

##### `nextjsStaticAssets`<sup>Required</sup> <a name="nextjsStaticAssets" id="cdk-nextjs.NextjsGlobalWebFunctions.property.nextjsStaticAssets"></a>

```typescript
public readonly nextjsStaticAssets: NextjsStaticAssets;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssets">NextjsStaticAssets</a>

---

##### `nextjsDistribution`<sup>Required</sup> <a name="nextjsDistribution" id="cdk-nextjs.NextjsGlobalWebFunctions.property.nextjsDistribution"></a>

```typescript
public readonly nextjsDistribution: NextjsDistribution;
```

- *Type:* <a href="#cdk-nextjs.NextjsDistribution">NextjsDistribution</a>

---

##### `nextjsPostDeploy`<sup>Required</sup> <a name="nextjsPostDeploy" id="cdk-nextjs.NextjsGlobalWebFunctions.property.nextjsPostDeploy"></a>

```typescript
public readonly nextjsPostDeploy: NextjsPostDeploy;
```

- *Type:* <a href="#cdk-nextjs.NextjsPostDeploy">NextjsPostDeploy</a>

---

##### `nextjsWebFunctions`<sup>Required</sup> <a name="nextjsWebFunctions" id="cdk-nextjs.NextjsGlobalWebFunctions.property.nextjsWebFunctions"></a>

```typescript
public readonly nextjsWebFunctions: NextjsWebFunctions;
```

- *Type:* <a href="#cdk-nextjs.NextjsWebFunctions">NextjsWebFunctions</a>

---


### NextjsPostDeploy <a name="NextjsPostDeploy" id="cdk-nextjs.NextjsPostDeploy"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Performs post deployment tasks in custom resource.

1. CloudFront Invalidation of every URI of the app (`/*` without a `basePath`)
2. Prune cache bucket by removing objects with old BUILD_ID prefixes
3. Prune DynamoDB revalidation table by removing entries with old BUILD_ID prefixes
4. Prune static assets S3 by removing objects that don't have next-build-id metadata of
current build id AND are older than `msTtl`

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsPostDeploy.Initializer"></a>

```typescript
import { NextjsPostDeploy } from 'cdk-nextjs'

new NextjsPostDeploy(scope: Construct, id: string, props: NextjsPostDeployProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsPostDeploy.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsPostDeploy.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsPostDeploy.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsPostDeployProps">NextjsPostDeployProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsPostDeploy.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsPostDeploy.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsPostDeploy.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsPostDeployProps">NextjsPostDeployProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsPostDeploy.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsPostDeploy.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsPostDeploy.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsPostDeploy.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsPostDeploy.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsPostDeploy.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsPostDeploy.isConstruct"></a>

```typescript
import { NextjsPostDeploy } from 'cdk-nextjs'

NextjsPostDeploy.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsPostDeploy.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsPostDeploy.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsPostDeploy.property.customResource">customResource</a></code> | <code>aws-cdk-lib.CustomResource</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsPostDeploy.property.lambdaFunction">lambdaFunction</a></code> | <code>aws-cdk-lib.aws_lambda.Function</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsPostDeploy.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `customResource`<sup>Required</sup> <a name="customResource" id="cdk-nextjs.NextjsPostDeploy.property.customResource"></a>

```typescript
public readonly customResource: CustomResource;
```

- *Type:* aws-cdk-lib.CustomResource

---

##### `lambdaFunction`<sup>Required</sup> <a name="lambdaFunction" id="cdk-nextjs.NextjsPostDeploy.property.lambdaFunction"></a>

```typescript
public readonly lambdaFunction: Function;
```

- *Type:* aws-cdk-lib.aws_lambda.Function

---


### NextjsRegionalContainers <a name="NextjsRegionalContainers" id="cdk-nextjs.NextjsRegionalContainers"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Deploy Next.js load balanced with containers. Uses [Application Load Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html) for load balancing and [AWS Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html) for containers.

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsRegionalContainers.Initializer"></a>

```typescript
import { NextjsRegionalContainers } from 'cdk-nextjs'

new NextjsRegionalContainers(scope: Construct, id: string, props: NextjsRegionalContainersProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsRegionalContainers.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalContainers.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalContainers.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsRegionalContainersProps">NextjsRegionalContainersProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsRegionalContainers.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsRegionalContainers.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsRegionalContainers.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsRegionalContainersProps">NextjsRegionalContainersProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsRegionalContainers.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsRegionalContainers.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsRegionalContainers.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsRegionalContainers.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsRegionalContainers.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsRegionalContainers.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsRegionalContainers.isConstruct"></a>

```typescript
import { NextjsRegionalContainers } from 'cdk-nextjs'

NextjsRegionalContainers.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsRegionalContainers.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsRegionalContainers.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsRegionalContainers.property.url">url</a></code> | <code>string</code> | The ALB forwards every path to the container unchanged, so the app only answers under its own `basePath`. |
| <code><a href="#cdk-nextjs.NextjsRegionalContainers.property.nextjsBuild">nextjsBuild</a></code> | <code><a href="#cdk-nextjs.NextjsBuild">NextjsBuild</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalContainers.property.nextjsCache">nextjsCache</a></code> | <code><a href="#cdk-nextjs.NextjsCache">NextjsCache</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalContainers.property.nextjsStaticAssets">nextjsStaticAssets</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssets">NextjsStaticAssets</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalContainers.property.nextjsContainers">nextjsContainers</a></code> | <code><a href="#cdk-nextjs.NextjsContainers">NextjsContainers</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalContainers.property.nextjsPostDeploy">nextjsPostDeploy</a></code> | <code><a href="#cdk-nextjs.NextjsPostDeploy">NextjsPostDeploy</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsRegionalContainers.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `url`<sup>Required</sup> <a name="url" id="cdk-nextjs.NextjsRegionalContainers.property.url"></a>

```typescript
public readonly url: string;
```

- *Type:* string

The ALB forwards every path to the container unchanged, so the app only answers under its own `basePath`.

`resolvedBasePath` is deliberately not
used here: for this `NextjsType` it only namespaces the S3 bucket and has no
routing meaning, whereas the app's own `basePath` is what the container
serves from.

---

##### `nextjsBuild`<sup>Required</sup> <a name="nextjsBuild" id="cdk-nextjs.NextjsRegionalContainers.property.nextjsBuild"></a>

```typescript
public readonly nextjsBuild: NextjsBuild;
```

- *Type:* <a href="#cdk-nextjs.NextjsBuild">NextjsBuild</a>

---

##### `nextjsCache`<sup>Required</sup> <a name="nextjsCache" id="cdk-nextjs.NextjsRegionalContainers.property.nextjsCache"></a>

```typescript
public readonly nextjsCache: NextjsCache;
```

- *Type:* <a href="#cdk-nextjs.NextjsCache">NextjsCache</a>

---

##### `nextjsStaticAssets`<sup>Required</sup> <a name="nextjsStaticAssets" id="cdk-nextjs.NextjsRegionalContainers.property.nextjsStaticAssets"></a>

```typescript
public readonly nextjsStaticAssets: NextjsStaticAssets;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssets">NextjsStaticAssets</a>

---

##### `nextjsContainers`<sup>Required</sup> <a name="nextjsContainers" id="cdk-nextjs.NextjsRegionalContainers.property.nextjsContainers"></a>

```typescript
public readonly nextjsContainers: NextjsContainers;
```

- *Type:* <a href="#cdk-nextjs.NextjsContainers">NextjsContainers</a>

---

##### `nextjsPostDeploy`<sup>Required</sup> <a name="nextjsPostDeploy" id="cdk-nextjs.NextjsRegionalContainers.property.nextjsPostDeploy"></a>

```typescript
public readonly nextjsPostDeploy: NextjsPostDeploy;
```

- *Type:* <a href="#cdk-nextjs.NextjsPostDeploy">NextjsPostDeploy</a>

---


### NextjsRegionalFunctions <a name="NextjsRegionalFunctions" id="cdk-nextjs.NextjsRegionalFunctions"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Deploy Next.js regionally with functions. Uses API Gateway REST API for routing requests and AWS Lambda Functions for server-side rendering.

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsRegionalFunctions.Initializer"></a>

```typescript
import { NextjsRegionalFunctions } from 'cdk-nextjs'

new NextjsRegionalFunctions(scope: Construct, id: string, props: NextjsRegionalFunctionsProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctions.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctions.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctions.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsRegionalFunctionsProps">NextjsRegionalFunctionsProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsRegionalFunctions.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsRegionalFunctions.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsRegionalFunctions.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsRegionalFunctionsProps">NextjsRegionalFunctionsProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctions.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctions.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsRegionalFunctions.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsRegionalFunctions.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsRegionalFunctions.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctions.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsRegionalFunctions.isConstruct"></a>

```typescript
import { NextjsRegionalFunctions } from 'cdk-nextjs'

NextjsRegionalFunctions.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsRegionalFunctions.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctions.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctions.property.url">url</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctions.property.nextjsBuild">nextjsBuild</a></code> | <code><a href="#cdk-nextjs.NextjsBuild">NextjsBuild</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctions.property.nextjsCache">nextjsCache</a></code> | <code><a href="#cdk-nextjs.NextjsCache">NextjsCache</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctions.property.nextjsStaticAssets">nextjsStaticAssets</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssets">NextjsStaticAssets</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctions.property.nextjsApi">nextjsApi</a></code> | <code><a href="#cdk-nextjs.NextjsApi">NextjsApi</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctions.property.nextjsFunctions">nextjsFunctions</a></code> | <code><a href="#cdk-nextjs.NextjsFunctions">NextjsFunctions</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctions.property.nextjsPostDeploy">nextjsPostDeploy</a></code> | <code><a href="#cdk-nextjs.NextjsPostDeploy">NextjsPostDeploy</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsRegionalFunctions.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `url`<sup>Required</sup> <a name="url" id="cdk-nextjs.NextjsRegionalFunctions.property.url"></a>

```typescript
public readonly url: string;
```

- *Type:* string

---

##### `nextjsBuild`<sup>Required</sup> <a name="nextjsBuild" id="cdk-nextjs.NextjsRegionalFunctions.property.nextjsBuild"></a>

```typescript
public readonly nextjsBuild: NextjsBuild;
```

- *Type:* <a href="#cdk-nextjs.NextjsBuild">NextjsBuild</a>

---

##### `nextjsCache`<sup>Required</sup> <a name="nextjsCache" id="cdk-nextjs.NextjsRegionalFunctions.property.nextjsCache"></a>

```typescript
public readonly nextjsCache: NextjsCache;
```

- *Type:* <a href="#cdk-nextjs.NextjsCache">NextjsCache</a>

---

##### `nextjsStaticAssets`<sup>Required</sup> <a name="nextjsStaticAssets" id="cdk-nextjs.NextjsRegionalFunctions.property.nextjsStaticAssets"></a>

```typescript
public readonly nextjsStaticAssets: NextjsStaticAssets;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssets">NextjsStaticAssets</a>

---

##### `nextjsApi`<sup>Required</sup> <a name="nextjsApi" id="cdk-nextjs.NextjsRegionalFunctions.property.nextjsApi"></a>

```typescript
public readonly nextjsApi: NextjsApi;
```

- *Type:* <a href="#cdk-nextjs.NextjsApi">NextjsApi</a>

---

##### `nextjsFunctions`<sup>Required</sup> <a name="nextjsFunctions" id="cdk-nextjs.NextjsRegionalFunctions.property.nextjsFunctions"></a>

```typescript
public readonly nextjsFunctions: NextjsFunctions;
```

- *Type:* <a href="#cdk-nextjs.NextjsFunctions">NextjsFunctions</a>

---

##### `nextjsPostDeploy`<sup>Required</sup> <a name="nextjsPostDeploy" id="cdk-nextjs.NextjsRegionalFunctions.property.nextjsPostDeploy"></a>

```typescript
public readonly nextjsPostDeploy: NextjsPostDeploy;
```

- *Type:* <a href="#cdk-nextjs.NextjsPostDeploy">NextjsPostDeploy</a>

---


### NextjsStaticAssets <a name="NextjsStaticAssets" id="cdk-nextjs.NextjsStaticAssets"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Creates S3 Bucket for public and _next/static assets and deploys them using S3Deployment.

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsStaticAssets.Initializer"></a>

```typescript
import { NextjsStaticAssets } from 'cdk-nextjs'

new NextjsStaticAssets(scope: Construct, id: string, props: NextjsStaticAssetsProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsStaticAssets.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsStaticAssets.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsStaticAssets.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssetsProps">NextjsStaticAssetsProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsStaticAssets.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsStaticAssets.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsStaticAssets.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssetsProps">NextjsStaticAssetsProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsStaticAssets.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsStaticAssets.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsStaticAssets.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsStaticAssets.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsStaticAssets.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsStaticAssets.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsStaticAssets.isConstruct"></a>

```typescript
import { NextjsStaticAssets } from 'cdk-nextjs'

NextjsStaticAssets.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsStaticAssets.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsStaticAssets.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsStaticAssets.property.keyPrefix">keyPrefix</a></code> | <code>string</code> | S3 key prefix the assets are actually uploaded under, normalized to a bare path segment (empty when they live at the bucket root). |
| <code><a href="#cdk-nextjs.NextjsStaticAssets.property.publicDeployment">publicDeployment</a></code> | <code>aws-cdk-lib.aws_s3_deployment.BucketDeployment</code> | Uploads `public/`, separately from `staticDeployment` because its files keep their names when they change and so can't be `immutable`. |
| <code><a href="#cdk-nextjs.NextjsStaticAssets.property.serviceWorkerDeployment">serviceWorkerDeployment</a></code> | <code>aws-cdk-lib.aws_s3_deployment.BucketDeployment</code> | Uploads `.next/static/service-worker` with `Cache-Control: public, max-age=0, must-revalidate`, as Next.js serves it: a service worker keeps its URL across builds, so it can't be `immutable`. Absent if the build has no service worker. |
| <code><a href="#cdk-nextjs.NextjsStaticAssets.property.staticDeployment">staticDeployment</a></code> | <code>aws-cdk-lib.aws_s3_deployment.BucketDeployment</code> | Uploads `.next/static` to `_next/static/` with `Cache-Control: public, max-age=31536000, immutable`, except for `service-worker/` (see `serviceWorkerDeployment`). Absent if the build has no `.next/static`. |
| <code><a href="#cdk-nextjs.NextjsStaticAssets.property.bucket">bucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsStaticAssets.property.deployment">deployment</a></code> | <code>aws-cdk-lib.aws_s3_deployment.BucketDeployment</code> | The first of `staticDeployment`, `serviceWorkerDeployment` and `publicDeployment` the build has files for. |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsStaticAssets.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `keyPrefix`<sup>Required</sup> <a name="keyPrefix" id="cdk-nextjs.NextjsStaticAssets.property.keyPrefix"></a>

```typescript
public readonly keyPrefix: string;
```

- *Type:* string

S3 key prefix the assets are actually uploaded under, normalized to a bare path segment (empty when they live at the bucket root).

Consumers that read assets back out of the bucket (the runtime's image
optimizer, `NextjsApi`'s S3 integrations) must use this rather than the
`basePath` prop, since `overrides.bucketDeploymentProps` can replace the
prefix outright. Nor can they derive it from the app's own `basePath`: that
is the prefix of the *URL* the app is served at, which for the API Gateway
deployment types is the stage name and has nothing to do with where the
bytes were uploaded.

---

##### `publicDeployment`<sup>Optional</sup> <a name="publicDeployment" id="cdk-nextjs.NextjsStaticAssets.property.publicDeployment"></a>

```typescript
public readonly publicDeployment: BucketDeployment;
```

- *Type:* aws-cdk-lib.aws_s3_deployment.BucketDeployment

Uploads `public/`, separately from `staticDeployment` because its files keep their names when they change and so can't be `immutable`.

Absent if
the build has no `public` directory.

---

##### `serviceWorkerDeployment`<sup>Optional</sup> <a name="serviceWorkerDeployment" id="cdk-nextjs.NextjsStaticAssets.property.serviceWorkerDeployment"></a>

```typescript
public readonly serviceWorkerDeployment: BucketDeployment;
```

- *Type:* aws-cdk-lib.aws_s3_deployment.BucketDeployment

Uploads `.next/static/service-worker` with `Cache-Control: public, max-age=0, must-revalidate`, as Next.js serves it: a service worker keeps its URL across builds, so it can't be `immutable`. Absent if the build has no service worker.

---

##### `staticDeployment`<sup>Optional</sup> <a name="staticDeployment" id="cdk-nextjs.NextjsStaticAssets.property.staticDeployment"></a>

```typescript
public readonly staticDeployment: BucketDeployment;
```

- *Type:* aws-cdk-lib.aws_s3_deployment.BucketDeployment

Uploads `.next/static` to `_next/static/` with `Cache-Control: public, max-age=31536000, immutable`, except for `service-worker/` (see `serviceWorkerDeployment`). Absent if the build has no `.next/static`.

---

##### `bucket`<sup>Required</sup> <a name="bucket" id="cdk-nextjs.NextjsStaticAssets.property.bucket"></a>

```typescript
public readonly bucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

---

##### ~~`deployment`~~<sup>Required</sup> <a name="deployment" id="cdk-nextjs.NextjsStaticAssets.property.deployment"></a>

- *Deprecated:* The assets are uploaded by up to three deployments, and this
is only one of them: a dependency on it doesn't wait for the others. Use
`staticDeployment`, `serviceWorkerDeployment` and `publicDeployment`.

```typescript
public readonly deployment: BucketDeployment;
```

- *Type:* aws-cdk-lib.aws_s3_deployment.BucketDeployment

The first of `staticDeployment`, `serviceWorkerDeployment` and `publicDeployment` the build has files for.

---


### NextjsWebFunctions <a name="NextjsWebFunctions" id="cdk-nextjs.NextjsWebFunctions"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Run Next.js on AWS Lambda Web Functions.

Each function runs cdk-nextjs's own HTTP server shell
(`cdk-nextjs-runtime/web-function.mjs`) around the entrypoints `next build`
produced, serving up to `maxConcurrencyPerEnvironment` requests at once per
execution environment. The function's default endpoint is `IAM_AUTH` and in
the stack's Region; nothing is reachable without a SigV4 signature, which
`NextjsDistribution` has CloudFront's Origin Access Control add.

The code is staged with `WebFunctionCode.fromAssetToManagedBucket`: Lambda
reads it at runtime as its service principal, which the CDK bootstrap bucket
doesn't allow.

> [https://docs.aws.amazon.com/lambda/latest/dg/web-functions.html](https://docs.aws.amazon.com/lambda/latest/dg/web-functions.html)

#### Initializers <a name="Initializers" id="cdk-nextjs.NextjsWebFunctions.Initializer"></a>

```typescript
import { NextjsWebFunctions } from 'cdk-nextjs'

new NextjsWebFunctions(scope: Construct, id: string, props: NextjsWebFunctionsProps)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsWebFunctions.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsWebFunctions.Initializer.parameter.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsWebFunctions.Initializer.parameter.props">props</a></code> | <code><a href="#cdk-nextjs.NextjsWebFunctionsProps">NextjsWebFunctionsProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="cdk-nextjs.NextjsWebFunctions.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

---

##### `id`<sup>Required</sup> <a name="id" id="cdk-nextjs.NextjsWebFunctions.Initializer.parameter.id"></a>

- *Type:* string

---

##### `props`<sup>Required</sup> <a name="props" id="cdk-nextjs.NextjsWebFunctions.Initializer.parameter.props"></a>

- *Type:* <a href="#cdk-nextjs.NextjsWebFunctionsProps">NextjsWebFunctionsProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsWebFunctions.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#cdk-nextjs.NextjsWebFunctions.with">with</a></code> | Applies one or more mixins to this construct. |

---

##### `toString` <a name="toString" id="cdk-nextjs.NextjsWebFunctions.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="cdk-nextjs.NextjsWebFunctions.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="cdk-nextjs.NextjsWebFunctions.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsWebFunctions.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="cdk-nextjs.NextjsWebFunctions.isConstruct"></a>

```typescript
import { NextjsWebFunctions } from 'cdk-nextjs'

NextjsWebFunctions.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="cdk-nextjs.NextjsWebFunctions.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsWebFunctions.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#cdk-nextjs.NextjsWebFunctions.property.endpoint">endpoint</a></code> | <code>aws-cdk-lib.aws_lambda.WebFunctionEndpoint</code> | The `default` group's endpoint. |
| <code><a href="#cdk-nextjs.NextjsWebFunctions.property.functionGroups">functionGroups</a></code> | <code><a href="#cdk-nextjs.NextjsWebFunctionGroupResources">NextjsWebFunctionGroupResources</a>[]</code> | Every deployed group, `default` first. |
| <code><a href="#cdk-nextjs.NextjsWebFunctions.property.webFunction">webFunction</a></code> | <code>aws-cdk-lib.aws_lambda.WebFunction</code> | The `default` group's Web Function: the one the distribution's default behavior targets, and the only one unless `functionGroups` is used. |

---

##### `node`<sup>Required</sup> <a name="node" id="cdk-nextjs.NextjsWebFunctions.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `endpoint`<sup>Required</sup> <a name="endpoint" id="cdk-nextjs.NextjsWebFunctions.property.endpoint"></a>

```typescript
public readonly endpoint: WebFunctionEndpoint;
```

- *Type:* aws-cdk-lib.aws_lambda.WebFunctionEndpoint

The `default` group's endpoint.

---

##### `functionGroups`<sup>Required</sup> <a name="functionGroups" id="cdk-nextjs.NextjsWebFunctions.property.functionGroups"></a>

```typescript
public readonly functionGroups: NextjsWebFunctionGroupResources[];
```

- *Type:* <a href="#cdk-nextjs.NextjsWebFunctionGroupResources">NextjsWebFunctionGroupResources</a>[]

Every deployed group, `default` first.

Iterate this rather than
{@link webFunction} for anything that must reach all of them.

---

##### `webFunction`<sup>Required</sup> <a name="webFunction" id="cdk-nextjs.NextjsWebFunctions.property.webFunction"></a>

```typescript
public readonly webFunction: WebFunction;
```

- *Type:* aws-cdk-lib.aws_lambda.WebFunction

The `default` group's Web Function: the one the distribution's default behavior targets, and the only one unless `functionGroups` is used.

---


## Structs <a name="Structs" id="Structs"></a>

### NextjsApiFunctionGroup <a name="NextjsApiFunctionGroup" id="cdk-nextjs.NextjsApiFunctionGroup"></a>

A non-default function group and the Lambda its routes must reach.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsApiFunctionGroup.Initializer"></a>

```typescript
import { NextjsApiFunctionGroup } from 'cdk-nextjs'

const nextjsApiFunctionGroup: NextjsApiFunctionGroup = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsApiFunctionGroup.property.function">function</a></code> | <code>aws-cdk-lib.aws_lambda.IFunction</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsApiFunctionGroup.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `function`<sup>Required</sup> <a name="function" id="cdk-nextjs.NextjsApiFunctionGroup.property.function"></a>

```typescript
public readonly function: IFunction;
```

- *Type:* aws-cdk-lib.aws_lambda.IFunction

---

##### `name`<sup>Required</sup> <a name="name" id="cdk-nextjs.NextjsApiFunctionGroup.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

### NextjsApiOverrides <a name="NextjsApiOverrides" id="cdk-nextjs.NextjsApiOverrides"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsApiOverrides.Initializer"></a>

```typescript
import { NextjsApiOverrides } from 'cdk-nextjs'

const nextjsApiOverrides: NextjsApiOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsApiOverrides.property.dynamicIntegrationProps">dynamicIntegrationProps</a></code> | <code>aws-cdk-lib.aws_apigateway.LambdaIntegrationOptions</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsApiOverrides.property.missingRouteResponseProps">missingRouteResponseProps</a></code> | <code><a href="#cdk-nextjs.OptionalGatewayResponseOptions">OptionalGatewayResponseOptions</a></code> | Props for the gateway response to a request no resource or method matches. |
| <code><a href="#cdk-nextjs.NextjsApiOverrides.property.redeployFunctionProps">redeployFunctionProps</a></code> | <code><a href="#cdk-nextjs.OptionalFunctionProps">OptionalFunctionProps</a></code> | Props for the function that deploys the stage again after each stack update. |
| <code><a href="#cdk-nextjs.NextjsApiOverrides.property.restApiProps">restApiProps</a></code> | <code>aws-cdk-lib.aws_apigateway.RestApiProps</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsApiOverrides.property.s3MethodOptions">s3MethodOptions</a></code> | <code>aws-cdk-lib.aws_apigateway.MethodOptions</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsApiOverrides.property.staticIntegrationProps">staticIntegrationProps</a></code> | <code>aws-cdk-lib.aws_apigateway.AwsIntegrationProps</code> | *No description.* |

---

##### `dynamicIntegrationProps`<sup>Optional</sup> <a name="dynamicIntegrationProps" id="cdk-nextjs.NextjsApiOverrides.property.dynamicIntegrationProps"></a>

```typescript
public readonly dynamicIntegrationProps: LambdaIntegrationOptions;
```

- *Type:* aws-cdk-lib.aws_apigateway.LambdaIntegrationOptions

---

##### `missingRouteResponseProps`<sup>Optional</sup> <a name="missingRouteResponseProps" id="cdk-nextjs.NextjsApiOverrides.property.missingRouteResponseProps"></a>

```typescript
public readonly missingRouteResponseProps: OptionalGatewayResponseOptions;
```

- *Type:* <a href="#cdk-nextjs.OptionalGatewayResponseOptions">OptionalGatewayResponseOptions</a>

Props for the gateway response to a request no resource or method matches.

Each prop replaces the default one whole: overriding only
`statusCode` keeps the `{"message":"Not Found"}` body.

> [NextjsApiProps.missingRouteNotFound](NextjsApiProps.missingRouteNotFound)

---

##### `redeployFunctionProps`<sup>Optional</sup> <a name="redeployFunctionProps" id="cdk-nextjs.NextjsApiOverrides.property.redeployFunctionProps"></a>

```typescript
public readonly redeployFunctionProps: OptionalFunctionProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalFunctionProps">OptionalFunctionProps</a>

Props for the function that deploys the stage again after each stack update.

> [NextjsApiProps.redeployAfterUpdate](NextjsApiProps.redeployAfterUpdate)

---

##### `restApiProps`<sup>Optional</sup> <a name="restApiProps" id="cdk-nextjs.NextjsApiOverrides.property.restApiProps"></a>

```typescript
public readonly restApiProps: RestApiProps;
```

- *Type:* aws-cdk-lib.aws_apigateway.RestApiProps

---

##### `s3MethodOptions`<sup>Optional</sup> <a name="s3MethodOptions" id="cdk-nextjs.NextjsApiOverrides.property.s3MethodOptions"></a>

```typescript
public readonly s3MethodOptions: MethodOptions;
```

- *Type:* aws-cdk-lib.aws_apigateway.MethodOptions

---

##### `staticIntegrationProps`<sup>Optional</sup> <a name="staticIntegrationProps" id="cdk-nextjs.NextjsApiOverrides.property.staticIntegrationProps"></a>

```typescript
public readonly staticIntegrationProps: AwsIntegrationProps;
```

- *Type:* aws-cdk-lib.aws_apigateway.AwsIntegrationProps

---

### NextjsApiProps <a name="NextjsApiProps" id="cdk-nextjs.NextjsApiProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsApiProps.Initializer"></a>

```typescript
import { NextjsApiProps } from 'cdk-nextjs'

const nextjsApiProps: NextjsApiProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsApiProps.property.publicDirEntries">publicDirEntries</a></code> | <code><a href="#cdk-nextjs.PublicDirEntry">PublicDirEntry</a>[]</code> | Path to directory of Next.js app's public directory. Used to add resources to API Gateway REST API for public directory to go directly to S3. |
| <code><a href="#cdk-nextjs.NextjsApiProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | The S3 bucket containing static assets. |
| <code><a href="#cdk-nextjs.NextjsApiProps.property.basePath">basePath</a></code> | <code>string</code> | Optional base path for the application. |
| <code><a href="#cdk-nextjs.NextjsApiProps.property.functionGroupBehaviors">functionGroupBehaviors</a></code> | <code><a href="#cdk-nextjs.NextjsFunctionGroupBehavior">NextjsFunctionGroupBehavior</a>[]</code> | `NextjsBuild.functionGroupBehaviors`: each distinct `route` becomes a resource subtree integrated with its group, so the routes each group was packaged with reach it rather than {@link serverFunction}. |
| <code><a href="#cdk-nextjs.NextjsApiProps.property.functionGroups">functionGroups</a></code> | <code><a href="#cdk-nextjs.NextjsApiFunctionGroup">NextjsApiFunctionGroup</a>[]</code> | The non-`default` function groups, the Lambdas {@link functionGroupBehaviors} route to. |
| <code><a href="#cdk-nextjs.NextjsApiProps.property.missingRouteNotFound">missingRouteNotFound</a></code> | <code>boolean</code> | Answer 404 to a request that no resource, or no method on its resource, matches, the way `next start` answers a path it has no route for. |
| <code><a href="#cdk-nextjs.NextjsApiProps.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsApiOverrides">NextjsApiOverrides</a></code> | Override props for every construct. |
| <code><a href="#cdk-nextjs.NextjsApiProps.property.redeployAfterUpdate">redeployAfterUpdate</a></code> | <code>boolean</code> | Deploy the stage again once each stack update has finished, so it serves the API as it is after the update. |
| <code><a href="#cdk-nextjs.NextjsApiProps.property.serverFunction">serverFunction</a></code> | <code>aws-cdk-lib.aws_lambda.IFunction</code> | Required if `NextjsRegionalFunctions`. |
| <code><a href="#cdk-nextjs.NextjsApiProps.property.serviceWorkerAllowed">serviceWorkerAllowed</a></code> | <code>string</code> | The `Service-Worker-Allowed` header for `_next/static/service-worker/*`, which Next.js sends so a compiled service worker can register at a scope wider than its own directory, such as `/`. S3 can't send an arbitrary header, so setting this adds a resource for those files whose integration response does. Next.js uses the app's `basePath`, or `/` for none. |
| <code><a href="#cdk-nextjs.NextjsApiProps.property.staticAssetsKeyPrefix">staticAssetsKeyPrefix</a></code> | <code>string</code> | S3 key prefix the static assets were uploaded under, i.e. `NextjsStaticAssets.keyPrefix`, which namespaces a shared bucket. |
| <code><a href="#cdk-nextjs.NextjsApiProps.property.vpc">vpc</a></code> | <code>aws-cdk-lib.aws_ec2.IVpc</code> | [Future] Required if `NextjsRegionalContainers`. |

---

##### `publicDirEntries`<sup>Required</sup> <a name="publicDirEntries" id="cdk-nextjs.NextjsApiProps.property.publicDirEntries"></a>

```typescript
public readonly publicDirEntries: PublicDirEntry[];
```

- *Type:* <a href="#cdk-nextjs.PublicDirEntry">PublicDirEntry</a>[]

Path to directory of Next.js app's public directory. Used to add resources to API Gateway REST API for public directory to go directly to S3.

---

##### `staticAssetsBucket`<sup>Required</sup> <a name="staticAssetsBucket" id="cdk-nextjs.NextjsApiProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

The S3 bucket containing static assets.

---

##### `basePath`<sup>Optional</sup> <a name="basePath" id="cdk-nextjs.NextjsApiProps.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string

Optional base path for the application.

---

##### `functionGroupBehaviors`<sup>Optional</sup> <a name="functionGroupBehaviors" id="cdk-nextjs.NextjsApiProps.property.functionGroupBehaviors"></a>

```typescript
public readonly functionGroupBehaviors: NextjsFunctionGroupBehavior[];
```

- *Type:* <a href="#cdk-nextjs.NextjsFunctionGroupBehavior">NextjsFunctionGroupBehavior</a>[]
- *Default:* none

`NextjsBuild.functionGroupBehaviors`: each distinct `route` becomes a resource subtree integrated with its group, so the routes each group was packaged with reach it rather than {@link serverFunction}.

---

##### `functionGroups`<sup>Optional</sup> <a name="functionGroups" id="cdk-nextjs.NextjsApiProps.property.functionGroups"></a>

```typescript
public readonly functionGroups: NextjsApiFunctionGroup[];
```

- *Type:* <a href="#cdk-nextjs.NextjsApiFunctionGroup">NextjsApiFunctionGroup</a>[]
- *Default:* no splitting; `{proxy+}` serves every dynamic route

The non-`default` function groups, the Lambdas {@link functionGroupBehaviors} route to.

---

##### `missingRouteNotFound`<sup>Optional</sup> <a name="missingRouteNotFound" id="cdk-nextjs.NextjsApiProps.property.missingRouteNotFound"></a>

```typescript
public readonly missingRouteNotFound: boolean;
```

- *Type:* boolean
- *Default:* true

Answer 404 to a request that no resource, or no method on its resource, matches, the way `next start` answers a path it has no route for.

API Gateway calls that case `MISSING_AUTHENTICATION_TOKEN` and answers it
itself, with a 403 `{"message":"Missing Authentication Token"}` that reads
like an auth failure. With a `basePath` every path outside it is such a
request, since the resource tree starts at the base path. So is a method a
resource doesn't declare, such as a `HEAD` on the `GET`-only static assets.

The response applies to the whole REST API, so it is skipped, keeping the
403, when:
- `overrides.restApiProps.defaultMethodOptions.authorizationType` is
  `AWS_IAM`: API Gateway reports an unsigned request with this same type,
  and a 404 would hide the auth failure.
- the REST API already has a `MISSING_AUTHENTICATION_TOKEN` response, for
  example one added with `api.addGatewayResponse()`: API Gateway takes one
  response per type, and the one added by hand wins.

Customize it with `overrides.missingRouteResponseProps`.

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsApiProps.property.overrides"></a>

```typescript
public readonly overrides: NextjsApiOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsApiOverrides">NextjsApiOverrides</a>

Override props for every construct.

---

##### `redeployAfterUpdate`<sup>Optional</sup> <a name="redeployAfterUpdate" id="cdk-nextjs.NextjsApiProps.property.redeployAfterUpdate"></a>

```typescript
public readonly redeployAfterUpdate: boolean;
```

- *Type:* boolean
- *Default:* true

Deploy the stage again once each stack update has finished, so it serves the API as it is after the update.

CloudFormation snapshots the API into a new deployment while resources
removed from the template still exist — it deletes them only during
cleanup — so the stage keeps serving them. After removing a function
group, its routes then point at a deleted Lambda and answer 500 until the
next deployment. An EventBridge rule on this stack's `UPDATE_COMPLETE`
(and `UPDATE_ROLLBACK_COMPLETE`) invokes a small function that deploys the
stage from the live API and deletes the deployments its earlier runs made.

Ignored when `overrides.restApiProps.deploy` is `false`: there is no stage.

---

##### `serverFunction`<sup>Optional</sup> <a name="serverFunction" id="cdk-nextjs.NextjsApiProps.property.serverFunction"></a>

```typescript
public readonly serverFunction: IFunction;
```

- *Type:* aws-cdk-lib.aws_lambda.IFunction

Required if `NextjsRegionalFunctions`.

The Lambda function for server-side rendering

---

##### `serviceWorkerAllowed`<sup>Optional</sup> <a name="serviceWorkerAllowed" id="cdk-nextjs.NextjsApiProps.property.serviceWorkerAllowed"></a>

```typescript
public readonly serviceWorkerAllowed: string;
```

- *Type:* string
- *Default:* no resource; the build has no service worker

The `Service-Worker-Allowed` header for `_next/static/service-worker/*`, which Next.js sends so a compiled service worker can register at a scope wider than its own directory, such as `/`. S3 can't send an arbitrary header, so setting this adds a resource for those files whose integration response does. Next.js uses the app's `basePath`, or `/` for none.

---

##### `staticAssetsKeyPrefix`<sup>Optional</sup> <a name="staticAssetsKeyPrefix" id="cdk-nextjs.NextjsApiProps.property.staticAssetsKeyPrefix"></a>

```typescript
public readonly staticAssetsKeyPrefix: string;
```

- *Type:* string

S3 key prefix the static assets were uploaded under, i.e. `NextjsStaticAssets.keyPrefix`, which namespaces a shared bucket.

Independent of `basePath` above: that one is the URL prefix the REST API
serves the app at (commonly the API Gateway stage), while this one is where
the objects live in the bucket. `_next/static` and public directory
requests are mapped to S3 keys directly, so they 404 unless this prefix is
applied.

---

##### `vpc`<sup>Optional</sup> <a name="vpc" id="cdk-nextjs.NextjsApiProps.property.vpc"></a>

```typescript
public readonly vpc: IVpc;
```

- *Type:* aws-cdk-lib.aws_ec2.IVpc

[Future] Required if `NextjsRegionalContainers`.

VPC to create VPC Link and ECS Service Discovery

---

### NextjsBaseConstructOverrides <a name="NextjsBaseConstructOverrides" id="cdk-nextjs.NextjsBaseConstructOverrides"></a>

Base overrides for the props passed to constructs within root/top-level Next.js constructs.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsBaseConstructOverrides.Initializer"></a>

```typescript
import { NextjsBaseConstructOverrides } from 'cdk-nextjs'

const nextjsBaseConstructOverrides: NextjsBaseConstructOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsBaseConstructOverrides.property.nextjsBuildProps">nextjsBuildProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsBuildProps">OptionalNextjsBuildProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBaseConstructOverrides.property.nextjsCacheProps">nextjsCacheProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsCacheProps">OptionalNextjsCacheProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBaseConstructOverrides.property.nextjsPostDeployProps">nextjsPostDeployProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsPostDeployProps">OptionalNextjsPostDeployProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBaseConstructOverrides.property.nextjsStaticAssetsProps">nextjsStaticAssetsProps</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssetsProps">NextjsStaticAssetsProps</a></code> | *No description.* |

---

##### `nextjsBuildProps`<sup>Optional</sup> <a name="nextjsBuildProps" id="cdk-nextjs.NextjsBaseConstructOverrides.property.nextjsBuildProps"></a>

```typescript
public readonly nextjsBuildProps: OptionalNextjsBuildProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsBuildProps">OptionalNextjsBuildProps</a>

---

##### `nextjsCacheProps`<sup>Optional</sup> <a name="nextjsCacheProps" id="cdk-nextjs.NextjsBaseConstructOverrides.property.nextjsCacheProps"></a>

```typescript
public readonly nextjsCacheProps: OptionalNextjsCacheProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsCacheProps">OptionalNextjsCacheProps</a>

---

##### `nextjsPostDeployProps`<sup>Optional</sup> <a name="nextjsPostDeployProps" id="cdk-nextjs.NextjsBaseConstructOverrides.property.nextjsPostDeployProps"></a>

```typescript
public readonly nextjsPostDeployProps: OptionalNextjsPostDeployProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsPostDeployProps">OptionalNextjsPostDeployProps</a>

---

##### `nextjsStaticAssetsProps`<sup>Optional</sup> <a name="nextjsStaticAssetsProps" id="cdk-nextjs.NextjsBaseConstructOverrides.property.nextjsStaticAssetsProps"></a>

```typescript
public readonly nextjsStaticAssetsProps: NextjsStaticAssetsProps;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssetsProps">NextjsStaticAssetsProps</a>

---

### NextjsBaseConstructProps <a name="NextjsBaseConstructProps" id="cdk-nextjs.NextjsBaseConstructProps"></a>

Required because if we add `overrides` onto `NextjsBaseProps` we get jsii error: `Interface ... re-declares member "overrides"`.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsBaseConstructProps.Initializer"></a>

```typescript
import { NextjsBaseConstructProps } from 'cdk-nextjs'

const nextjsBaseConstructProps: NextjsBaseConstructProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsBaseConstructProps.property.buildDirectory">buildDirectory</a></code> | <code>string</code> | Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. This is where {@link NextjsBaseProps.buildCommand} is run. |
| <code><a href="#cdk-nextjs.NextjsBaseConstructProps.property.basePath">basePath</a></code> | <code>string</code> | Prefix to the URI path the app will be served at. |
| <code><a href="#cdk-nextjs.NextjsBaseConstructProps.property.buildCommand">buildCommand</a></code> | <code>string</code> | Command to generate optimized version of your Next.js app in container; |
| <code><a href="#cdk-nextjs.NextjsBaseConstructProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for cache storage. |
| <code><a href="#cdk-nextjs.NextjsBaseConstructProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | Bring your own DynamoDB table for revalidation metadata. |
| <code><a href="#cdk-nextjs.NextjsBaseConstructProps.property.skipBuild">skipBuild</a></code> | <code>boolean</code> | Skips running `next build`. |
| <code><a href="#cdk-nextjs.NextjsBaseConstructProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for static assets. |
| <code><a href="#cdk-nextjs.NextjsBaseConstructProps.property.vpc">vpc</a></code> | <code>aws-cdk-lib.aws_ec2.IVpc</code> | Bring your own VPC. |
| <code><a href="#cdk-nextjs.NextjsBaseConstructProps.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsBaseOverrides">NextjsBaseOverrides</a></code> | *No description.* |

---

##### `buildDirectory`<sup>Required</sup> <a name="buildDirectory" id="cdk-nextjs.NextjsBaseConstructProps.property.buildDirectory"></a>

```typescript
public readonly buildDirectory: string;
```

- *Type:* string

Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. This is where {@link NextjsBaseProps.buildCommand} is run.

---

*Example*

```typescript
join(import.meta.dirname, "..", "web") or "/path/to/nextjs/app"
```


##### `basePath`<sup>Optional</sup> <a name="basePath" id="cdk-nextjs.NextjsBaseConstructProps.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string

Prefix to the URI path the app will be served at.

Also namespaces the
static assets in S3, so it doubles as a way to host multiple apps or
branches out of one bucket.

How this relates to the `basePath` in your app's `next.config.js` depends
on the construct, and synth fails on a combination that can't serve the
app:

- `NextjsGlobalFunctions`/`NextjsGlobalWebFunctions`/`NextjsGlobalContainers`: leave this unset and it
  follows your app's `basePath`, which is what you want — CloudFront serves
  static assets from S3 using the request path as the object key, so the two
  have to be identical and a mismatch 404s all of them. Setting a different
  value throws.
- `NextjsRegionalFunctions`: leave this unset and it follows your app's
  `basePath` minus the prefix API Gateway strips before matching resources —
  the stage (`deployOptions.stageName`, default `prod`), or the base path
  mapping of a custom domain set in `restApiProps.domainName`. So
  `basePath: "/prod"` mounts at the root, `"/prod/base"` under `base`, and
  `"/docs"` behind a custom domain mapped at the root under `docs`. On the
  execute-api endpoint an app `basePath` that doesn't start with the stage
  warns, since its links will miss the stage. If you set this, the app's
  `basePath` must end with it. A domain attached later with
  `addDomainName()` is not seen at synth; set this explicitly then — to
  `"/"` when that domain's base path mapping strips your app's whole
  `basePath`, which mounts every resource at the root.
- `NextjsRegionalContainers`: only namespaces the S3 bucket. The ALB sends
  every path to the container, which serves its own static assets, so this
  is unconstrained.

---

*Example*

```typescript
"/my-base-path"
```


##### `buildCommand`<sup>Optional</sup> <a name="buildCommand" id="cdk-nextjs.NextjsBaseConstructProps.property.buildCommand"></a>

```typescript
public readonly buildCommand: string;
```

- *Type:* string
- *Default:* "npm run build"

Command to generate optimized version of your Next.js app in container;

---

##### `cacheBucket`<sup>Optional</sup> <a name="cacheBucket" id="cdk-nextjs.NextjsBaseConstructProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for cache storage.

When provided, cdk-nextjs
will use this bucket instead of creating a new one.

The bucket must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes every object under a top-level prefix other than
the current `buildId/`, which includes every other deployment's cache.

---

##### `revalidationTable`<sup>Optional</sup> <a name="revalidationTable" id="cdk-nextjs.NextjsBaseConstructProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

Bring your own DynamoDB table for revalidation metadata.

When provided,
cdk-nextjs will use this table instead of creating a new one. The table
must have `pk` (String) as partition key and `sk` (String) as sort key.
Enable TTL on its `ttl` attribute too: each tag revalidation writes a
revalidation log row that expires through it, and without TTL those rows
accumulate.

The table must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes the entries of the build it last recorded in the
table, which with a shared table is another deployment's live build.

---

##### `skipBuild`<sup>Optional</sup> <a name="skipBuild" id="cdk-nextjs.NextjsBaseConstructProps.property.skipBuild"></a>

```typescript
public readonly skipBuild: boolean;
```

- *Type:* boolean
- *Default:* false

Skips running `next build`.

If `true`, you are responsible for running
`next build` before this construct is synthesized.

---

##### `staticAssetsBucket`<sup>Optional</sup> <a name="staticAssetsBucket" id="cdk-nextjs.NextjsBaseConstructProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for static assets.

When provided, cdk-nextjs
will deploy static assets to this bucket instead of creating a new one.

Unlike `cacheBucket`, this one can be shared, but only between deployments
with different `basePath`s (so different S3 key prefixes). Pruning only
touches `<basePath>/_next/`, so it leaves the others' assets alone. Two
deployments under the same prefix overwrite each other's `public/` files
and prune each other's `_next/` assets once they are past the prune
TTL (30 days by default).

---

##### `vpc`<sup>Optional</sup> <a name="vpc" id="cdk-nextjs.NextjsBaseConstructProps.property.vpc"></a>

```typescript
public readonly vpc: IVpc;
```

- *Type:* aws-cdk-lib.aws_ec2.IVpc

Bring your own VPC.

If provided, will be passed via overrides to the ECS Cluster (for container-based constructs)
or to the Lambda function (for function-based constructs).
If not provided, ECS Cluster will create a VPC automatically for containers,
and Lambda functions will run outside a VPC.

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsBaseConstructProps.property.overrides"></a>

```typescript
public readonly overrides: NextjsBaseOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsBaseOverrides">NextjsBaseOverrides</a>

---

### NextjsBaseOverrides <a name="NextjsBaseOverrides" id="cdk-nextjs.NextjsBaseOverrides"></a>

Base overrides for constructs shared between all root/top-level Next.js constructs.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsBaseOverrides.Initializer"></a>

```typescript
import { NextjsBaseOverrides } from 'cdk-nextjs'

const nextjsBaseOverrides: NextjsBaseOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsBaseOverrides.property.nextjsCache">nextjsCache</a></code> | <code><a href="#cdk-nextjs.NextjsCacheOverrides">NextjsCacheOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBaseOverrides.property.nextjsPostDeploy">nextjsPostDeploy</a></code> | <code><a href="#cdk-nextjs.NextjsPostDeployOverrides">NextjsPostDeployOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBaseOverrides.property.nextjsStaticAssets">nextjsStaticAssets</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssetsOverrides">NextjsStaticAssetsOverrides</a></code> | *No description.* |

---

##### `nextjsCache`<sup>Optional</sup> <a name="nextjsCache" id="cdk-nextjs.NextjsBaseOverrides.property.nextjsCache"></a>

```typescript
public readonly nextjsCache: NextjsCacheOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsCacheOverrides">NextjsCacheOverrides</a>

---

##### `nextjsPostDeploy`<sup>Optional</sup> <a name="nextjsPostDeploy" id="cdk-nextjs.NextjsBaseOverrides.property.nextjsPostDeploy"></a>

```typescript
public readonly nextjsPostDeploy: NextjsPostDeployOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsPostDeployOverrides">NextjsPostDeployOverrides</a>

---

##### `nextjsStaticAssets`<sup>Optional</sup> <a name="nextjsStaticAssets" id="cdk-nextjs.NextjsBaseOverrides.property.nextjsStaticAssets"></a>

```typescript
public readonly nextjsStaticAssets: NextjsStaticAssetsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssetsOverrides">NextjsStaticAssetsOverrides</a>

---

### NextjsBaseProps <a name="NextjsBaseProps" id="cdk-nextjs.NextjsBaseProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsBaseProps.Initializer"></a>

```typescript
import { NextjsBaseProps } from 'cdk-nextjs'

const nextjsBaseProps: NextjsBaseProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsBaseProps.property.buildDirectory">buildDirectory</a></code> | <code>string</code> | Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. This is where {@link NextjsBaseProps.buildCommand} is run. |
| <code><a href="#cdk-nextjs.NextjsBaseProps.property.basePath">basePath</a></code> | <code>string</code> | Prefix to the URI path the app will be served at. |
| <code><a href="#cdk-nextjs.NextjsBaseProps.property.buildCommand">buildCommand</a></code> | <code>string</code> | Command to generate optimized version of your Next.js app in container; |
| <code><a href="#cdk-nextjs.NextjsBaseProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for cache storage. |
| <code><a href="#cdk-nextjs.NextjsBaseProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | Bring your own DynamoDB table for revalidation metadata. |
| <code><a href="#cdk-nextjs.NextjsBaseProps.property.skipBuild">skipBuild</a></code> | <code>boolean</code> | Skips running `next build`. |
| <code><a href="#cdk-nextjs.NextjsBaseProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for static assets. |
| <code><a href="#cdk-nextjs.NextjsBaseProps.property.vpc">vpc</a></code> | <code>aws-cdk-lib.aws_ec2.IVpc</code> | Bring your own VPC. |

---

##### `buildDirectory`<sup>Required</sup> <a name="buildDirectory" id="cdk-nextjs.NextjsBaseProps.property.buildDirectory"></a>

```typescript
public readonly buildDirectory: string;
```

- *Type:* string

Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. This is where {@link NextjsBaseProps.buildCommand} is run.

---

*Example*

```typescript
join(import.meta.dirname, "..", "web") or "/path/to/nextjs/app"
```


##### `basePath`<sup>Optional</sup> <a name="basePath" id="cdk-nextjs.NextjsBaseProps.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string

Prefix to the URI path the app will be served at.

Also namespaces the
static assets in S3, so it doubles as a way to host multiple apps or
branches out of one bucket.

How this relates to the `basePath` in your app's `next.config.js` depends
on the construct, and synth fails on a combination that can't serve the
app:

- `NextjsGlobalFunctions`/`NextjsGlobalWebFunctions`/`NextjsGlobalContainers`: leave this unset and it
  follows your app's `basePath`, which is what you want — CloudFront serves
  static assets from S3 using the request path as the object key, so the two
  have to be identical and a mismatch 404s all of them. Setting a different
  value throws.
- `NextjsRegionalFunctions`: leave this unset and it follows your app's
  `basePath` minus the prefix API Gateway strips before matching resources —
  the stage (`deployOptions.stageName`, default `prod`), or the base path
  mapping of a custom domain set in `restApiProps.domainName`. So
  `basePath: "/prod"` mounts at the root, `"/prod/base"` under `base`, and
  `"/docs"` behind a custom domain mapped at the root under `docs`. On the
  execute-api endpoint an app `basePath` that doesn't start with the stage
  warns, since its links will miss the stage. If you set this, the app's
  `basePath` must end with it. A domain attached later with
  `addDomainName()` is not seen at synth; set this explicitly then — to
  `"/"` when that domain's base path mapping strips your app's whole
  `basePath`, which mounts every resource at the root.
- `NextjsRegionalContainers`: only namespaces the S3 bucket. The ALB sends
  every path to the container, which serves its own static assets, so this
  is unconstrained.

---

*Example*

```typescript
"/my-base-path"
```


##### `buildCommand`<sup>Optional</sup> <a name="buildCommand" id="cdk-nextjs.NextjsBaseProps.property.buildCommand"></a>

```typescript
public readonly buildCommand: string;
```

- *Type:* string
- *Default:* "npm run build"

Command to generate optimized version of your Next.js app in container;

---

##### `cacheBucket`<sup>Optional</sup> <a name="cacheBucket" id="cdk-nextjs.NextjsBaseProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for cache storage.

When provided, cdk-nextjs
will use this bucket instead of creating a new one.

The bucket must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes every object under a top-level prefix other than
the current `buildId/`, which includes every other deployment's cache.

---

##### `revalidationTable`<sup>Optional</sup> <a name="revalidationTable" id="cdk-nextjs.NextjsBaseProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

Bring your own DynamoDB table for revalidation metadata.

When provided,
cdk-nextjs will use this table instead of creating a new one. The table
must have `pk` (String) as partition key and `sk` (String) as sort key.
Enable TTL on its `ttl` attribute too: each tag revalidation writes a
revalidation log row that expires through it, and without TTL those rows
accumulate.

The table must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes the entries of the build it last recorded in the
table, which with a shared table is another deployment's live build.

---

##### `skipBuild`<sup>Optional</sup> <a name="skipBuild" id="cdk-nextjs.NextjsBaseProps.property.skipBuild"></a>

```typescript
public readonly skipBuild: boolean;
```

- *Type:* boolean
- *Default:* false

Skips running `next build`.

If `true`, you are responsible for running
`next build` before this construct is synthesized.

---

##### `staticAssetsBucket`<sup>Optional</sup> <a name="staticAssetsBucket" id="cdk-nextjs.NextjsBaseProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for static assets.

When provided, cdk-nextjs
will deploy static assets to this bucket instead of creating a new one.

Unlike `cacheBucket`, this one can be shared, but only between deployments
with different `basePath`s (so different S3 key prefixes). Pruning only
touches `<basePath>/_next/`, so it leaves the others' assets alone. Two
deployments under the same prefix overwrite each other's `public/` files
and prune each other's `_next/` assets once they are past the prune
TTL (30 days by default).

---

##### `vpc`<sup>Optional</sup> <a name="vpc" id="cdk-nextjs.NextjsBaseProps.property.vpc"></a>

```typescript
public readonly vpc: IVpc;
```

- *Type:* aws-cdk-lib.aws_ec2.IVpc

Bring your own VPC.

If provided, will be passed via overrides to the ECS Cluster (for container-based constructs)
or to the Lambda function (for function-based constructs).
If not provided, ECS Cluster will create a VPC automatically for containers,
and Lambda functions will run outside a VPC.

---

### NextjsBuildProps <a name="NextjsBuildProps" id="cdk-nextjs.NextjsBuildProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsBuildProps.Initializer"></a>

```typescript
import { NextjsBuildProps } from 'cdk-nextjs'

const nextjsBuildProps: NextjsBuildProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsBuildProps.property.buildDirectory">buildDirectory</a></code> | <code>string</code> | Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. |
| <code><a href="#cdk-nextjs.NextjsBuildProps.property.nextjsType">nextjsType</a></code> | <code><a href="#cdk-nextjs.NextjsType">NextjsType</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBuildProps.property.architecture">architecture</a></code> | <code>aws-cdk-lib.aws_lambda.Architecture</code> | Lambda architecture the Functions types deploy, which decides the `sharp` binaries staged into the deployment roots. |
| <code><a href="#cdk-nextjs.NextjsBuildProps.property.buildCommand">buildCommand</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsBuildProps.property.functionGroups">functionGroups</a></code> | <code><a href="#cdk-nextjs.NextjsFunctionGroupRoutes">NextjsFunctionGroupRoutes</a>[]</code> | Route groups to package into separate Lambda functions. |
| <code><a href="#cdk-nextjs.NextjsBuildProps.property.skipBuild">skipBuild</a></code> | <code>boolean</code> | *No description.* |

---

##### `buildDirectory`<sup>Required</sup> <a name="buildDirectory" id="cdk-nextjs.NextjsBuildProps.property.buildDirectory"></a>

```typescript
public readonly buildDirectory: string;
```

- *Type:* string

Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files.

---

##### `nextjsType`<sup>Required</sup> <a name="nextjsType" id="cdk-nextjs.NextjsBuildProps.property.nextjsType"></a>

```typescript
public readonly nextjsType: NextjsType;
```

- *Type:* <a href="#cdk-nextjs.NextjsType">NextjsType</a>

---

##### `architecture`<sup>Optional</sup> <a name="architecture" id="cdk-nextjs.NextjsBuildProps.property.architecture"></a>

```typescript
public readonly architecture: Architecture;
```

- *Type:* aws-cdk-lib.aws_lambda.Architecture
- *Default:* the architecture of the machine running synth

Lambda architecture the Functions types deploy, which decides the `sharp` binaries staged into the deployment roots.

Ignored by the Containers
types, whose image is built for the synth machine, and by
`NextjsGlobalWebFunctions`, which runs on Arm64 only.

---

##### `buildCommand`<sup>Optional</sup> <a name="buildCommand" id="cdk-nextjs.NextjsBuildProps.property.buildCommand"></a>

```typescript
public readonly buildCommand: string;
```

- *Type:* string

> [{@link NextjsBaseProps | ["buildCommand"]}]({@link NextjsBaseProps | ["buildCommand"]})

---

##### `functionGroups`<sup>Optional</sup> <a name="functionGroups" id="cdk-nextjs.NextjsBuildProps.property.functionGroups"></a>

```typescript
public readonly functionGroups: NextjsFunctionGroupRoutes[];
```

- *Type:* <a href="#cdk-nextjs.NextjsFunctionGroupRoutes">NextjsFunctionGroupRoutes</a>[]

Route groups to package into separate Lambda functions.

Only the two
Functions `NextjsType`s pass this; see `NextjsFunctionGroup`.

---

##### `skipBuild`<sup>Optional</sup> <a name="skipBuild" id="cdk-nextjs.NextjsBuildProps.property.skipBuild"></a>

```typescript
public readonly skipBuild: boolean;
```

- *Type:* boolean

> [{@link NextjsBaseProps.skipBuild }]({@link NextjsBaseProps.skipBuild })

---

### NextjsCacheOverrides <a name="NextjsCacheOverrides" id="cdk-nextjs.NextjsCacheOverrides"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsCacheOverrides.Initializer"></a>

```typescript
import { NextjsCacheOverrides } from 'cdk-nextjs'

const nextjsCacheOverrides: NextjsCacheOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsCacheOverrides.property.cacheBucketProps">cacheBucketProps</a></code> | <code>aws-cdk-lib.aws_s3.BucketProps</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsCacheOverrides.property.cacheSeed">cacheSeed</a></code> | <code><a href="#cdk-nextjs.NextjsCacheSeedOverrides">NextjsCacheSeedOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsCacheOverrides.property.revalidationTableProps">revalidationTableProps</a></code> | <code>aws-cdk-lib.aws_dynamodb.TablePropsV2</code> | *No description.* |

---

##### `cacheBucketProps`<sup>Optional</sup> <a name="cacheBucketProps" id="cdk-nextjs.NextjsCacheOverrides.property.cacheBucketProps"></a>

```typescript
public readonly cacheBucketProps: BucketProps;
```

- *Type:* aws-cdk-lib.aws_s3.BucketProps

---

##### `cacheSeed`<sup>Optional</sup> <a name="cacheSeed" id="cdk-nextjs.NextjsCacheOverrides.property.cacheSeed"></a>

```typescript
public readonly cacheSeed: NextjsCacheSeedOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsCacheSeedOverrides">NextjsCacheSeedOverrides</a>

---

##### `revalidationTableProps`<sup>Optional</sup> <a name="revalidationTableProps" id="cdk-nextjs.NextjsCacheOverrides.property.revalidationTableProps"></a>

```typescript
public readonly revalidationTableProps: TablePropsV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.TablePropsV2

---

### NextjsCacheProps <a name="NextjsCacheProps" id="cdk-nextjs.NextjsCacheProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsCacheProps.Initializer"></a>

```typescript
import { NextjsCacheProps } from 'cdk-nextjs'

const nextjsCacheProps: NextjsCacheProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsCacheProps.property.buildId">buildId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsCacheProps.property.initCacheDir">initCacheDir</a></code> | <code>string</code> | Absolute path to the init cache directory. |
| <code><a href="#cdk-nextjs.NextjsCacheProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for cache storage. When provided, cdk-nextjs will skip creating a new bucket. |
| <code><a href="#cdk-nextjs.NextjsCacheProps.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsCacheOverrides">NextjsCacheOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsCacheProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | Bring your own DynamoDB table for revalidation metadata. |

---

##### `buildId`<sup>Required</sup> <a name="buildId" id="cdk-nextjs.NextjsCacheProps.property.buildId"></a>

```typescript
public readonly buildId: string;
```

- *Type:* string

---

##### `initCacheDir`<sup>Required</sup> <a name="initCacheDir" id="cdk-nextjs.NextjsCacheProps.property.initCacheDir"></a>

```typescript
public readonly initCacheDir: string;
```

- *Type:* string

Absolute path to the init cache directory.

---

*Example*

```typescript
"/Users/john/myapp/.next/cdk-nextjs-init-cache"
```


##### `cacheBucket`<sup>Optional</sup> <a name="cacheBucket" id="cdk-nextjs.NextjsCacheProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for cache storage. When provided, cdk-nextjs will skip creating a new bucket.

The bucket must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes every object under a top-level prefix other than
the current `buildId/`, which includes every other deployment's cache.

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsCacheProps.property.overrides"></a>

```typescript
public readonly overrides: NextjsCacheOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsCacheOverrides">NextjsCacheOverrides</a>

---

##### `revalidationTable`<sup>Optional</sup> <a name="revalidationTable" id="cdk-nextjs.NextjsCacheProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

Bring your own DynamoDB table for revalidation metadata.

When provided,
cdk-nextjs will skip creating a new table. The table must have `pk` (String)
as partition key and `sk` (String) as sort key.
Enabling TTL on its `ttl` attribute is recommended: each tag revalidation
writes a revalidation log row that expires through it after 15 minutes.
Without TTL those rows are kept until a deploy replaces their build, whose
post-deploy step deletes them.

The table must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes the entries of the build it last recorded in the
table, which with a shared table is another deployment's live build.

---

### NextjsCacheSeedOverrides <a name="NextjsCacheSeedOverrides" id="cdk-nextjs.NextjsCacheSeedOverrides"></a>

Overrides for the cache seed: the Lambda function that writes the init cache into the cache bucket, and the custom resource that runs it.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsCacheSeedOverrides.Initializer"></a>

```typescript
import { NextjsCacheSeedOverrides } from 'cdk-nextjs'

const nextjsCacheSeedOverrides: NextjsCacheSeedOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsCacheSeedOverrides.property.customResourceProps">customResourceProps</a></code> | <code><a href="#cdk-nextjs.OptionalCustomResourceProps">OptionalCustomResourceProps</a></code> | Overriding `resourceType` stops `cdk deploy --hotswap` from seeding: see `NextjsCache.cacheSeed`. |
| <code><a href="#cdk-nextjs.NextjsCacheSeedOverrides.property.functionProps">functionProps</a></code> | <code><a href="#cdk-nextjs.OptionalFunctionProps">OptionalFunctionProps</a></code> | Set log retention through `logGroup`, not `logRetention`: the function already has a log group, and CDK refuses both. |

---

##### `customResourceProps`<sup>Optional</sup> <a name="customResourceProps" id="cdk-nextjs.NextjsCacheSeedOverrides.property.customResourceProps"></a>

```typescript
public readonly customResourceProps: OptionalCustomResourceProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalCustomResourceProps">OptionalCustomResourceProps</a>

Overriding `resourceType` stops `cdk deploy --hotswap` from seeding: see `NextjsCache.cacheSeed`.

---

##### `functionProps`<sup>Optional</sup> <a name="functionProps" id="cdk-nextjs.NextjsCacheSeedOverrides.property.functionProps"></a>

```typescript
public readonly functionProps: OptionalFunctionProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalFunctionProps">OptionalFunctionProps</a>

Set log retention through `logGroup`, not `logRetention`: the function already has a log group, and CDK refuses both.

---

### NextjsComputeBaseProps <a name="NextjsComputeBaseProps" id="cdk-nextjs.NextjsComputeBaseProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsComputeBaseProps.Initializer"></a>

```typescript
import { NextjsComputeBaseProps } from 'cdk-nextjs'

const nextjsComputeBaseProps: NextjsComputeBaseProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsComputeBaseProps.property.buildId">buildId</a></code> | <code>string</code> | Build ID for cache key prefixing. |
| <code><a href="#cdk-nextjs.NextjsComputeBaseProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | S3 bucket for cache storage. |
| <code><a href="#cdk-nextjs.NextjsComputeBaseProps.property.nextjsType">nextjsType</a></code> | <code><a href="#cdk-nextjs.NextjsType">NextjsType</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsComputeBaseProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | DynamoDB table for revalidation metadata. |
| <code><a href="#cdk-nextjs.NextjsComputeBaseProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | S3 bucket holding `.next/static` and `public`. On every type but `NextjsRegionalContainers` the runtime reads it: its image optimizer fetches the bytes of every non-absolute `<Image>` from S3, since they are deliberately not in the deployment package, and so does a rewrite that lands on a `public/` file. `NextjsRegionalContainers` carries both in its image, so it gets neither the bucket's environment nor read access to it. Read access is scoped to `staticAssetsKeyPrefix`. |
| <code><a href="#cdk-nextjs.NextjsComputeBaseProps.property.staticAssetsKeyPrefix">staticAssetsKeyPrefix</a></code> | <code>string</code> | Key prefix the assets were uploaded under, so the image optimizer can rebuild the same keys. |

---

##### `buildId`<sup>Required</sup> <a name="buildId" id="cdk-nextjs.NextjsComputeBaseProps.property.buildId"></a>

```typescript
public readonly buildId: string;
```

- *Type:* string

Build ID for cache key prefixing.

---

##### `cacheBucket`<sup>Required</sup> <a name="cacheBucket" id="cdk-nextjs.NextjsComputeBaseProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

S3 bucket for cache storage.

---

##### `nextjsType`<sup>Required</sup> <a name="nextjsType" id="cdk-nextjs.NextjsComputeBaseProps.property.nextjsType"></a>

```typescript
public readonly nextjsType: NextjsType;
```

- *Type:* <a href="#cdk-nextjs.NextjsType">NextjsType</a>

---

##### `revalidationTable`<sup>Required</sup> <a name="revalidationTable" id="cdk-nextjs.NextjsComputeBaseProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

DynamoDB table for revalidation metadata.

---

##### `staticAssetsBucket`<sup>Required</sup> <a name="staticAssetsBucket" id="cdk-nextjs.NextjsComputeBaseProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

S3 bucket holding `.next/static` and `public`. On every type but `NextjsRegionalContainers` the runtime reads it: its image optimizer fetches the bytes of every non-absolute `<Image>` from S3, since they are deliberately not in the deployment package, and so does a rewrite that lands on a `public/` file. `NextjsRegionalContainers` carries both in its image, so it gets neither the bucket's environment nor read access to it. Read access is scoped to `staticAssetsKeyPrefix`.

---

##### `staticAssetsKeyPrefix`<sup>Optional</sup> <a name="staticAssetsKeyPrefix" id="cdk-nextjs.NextjsComputeBaseProps.property.staticAssetsKeyPrefix"></a>

```typescript
public readonly staticAssetsKeyPrefix: string;
```

- *Type:* string

Key prefix the assets were uploaded under, so the image optimizer can rebuild the same keys.

> [NextjsStaticAssets.keyPrefix](NextjsStaticAssets.keyPrefix)

---

### NextjsContainersOverrides <a name="NextjsContainersOverrides" id="cdk-nextjs.NextjsContainersOverrides"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsContainersOverrides.Initializer"></a>

```typescript
import { NextjsContainersOverrides } from 'cdk-nextjs'

const nextjsContainersOverrides: NextjsContainersOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsContainersOverrides.property.albFargateServiceProps">albFargateServiceProps</a></code> | <code>aws-cdk-lib.aws_ecs_patterns.ApplicationLoadBalancedFargateServiceProps</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsContainersOverrides.property.dockerImageAssetProps">dockerImageAssetProps</a></code> | <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps">OptionalDockerImageAssetProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsContainersOverrides.property.ecsClusterProps">ecsClusterProps</a></code> | <code><a href="#cdk-nextjs.OptionalClusterProps">OptionalClusterProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsContainersOverrides.property.taskImageOptions">taskImageOptions</a></code> | <code><a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions">OptionalApplicationLoadBalancedTaskImageOptions</a></code> | *No description.* |

---

##### `albFargateServiceProps`<sup>Optional</sup> <a name="albFargateServiceProps" id="cdk-nextjs.NextjsContainersOverrides.property.albFargateServiceProps"></a>

```typescript
public readonly albFargateServiceProps: ApplicationLoadBalancedFargateServiceProps;
```

- *Type:* aws-cdk-lib.aws_ecs_patterns.ApplicationLoadBalancedFargateServiceProps

---

##### `dockerImageAssetProps`<sup>Optional</sup> <a name="dockerImageAssetProps" id="cdk-nextjs.NextjsContainersOverrides.property.dockerImageAssetProps"></a>

```typescript
public readonly dockerImageAssetProps: OptionalDockerImageAssetProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalDockerImageAssetProps">OptionalDockerImageAssetProps</a>

---

##### `ecsClusterProps`<sup>Optional</sup> <a name="ecsClusterProps" id="cdk-nextjs.NextjsContainersOverrides.property.ecsClusterProps"></a>

```typescript
public readonly ecsClusterProps: OptionalClusterProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalClusterProps">OptionalClusterProps</a>

---

##### `taskImageOptions`<sup>Optional</sup> <a name="taskImageOptions" id="cdk-nextjs.NextjsContainersOverrides.property.taskImageOptions"></a>

```typescript
public readonly taskImageOptions: OptionalApplicationLoadBalancedTaskImageOptions;
```

- *Type:* <a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions">OptionalApplicationLoadBalancedTaskImageOptions</a>

---

### NextjsContainersProps <a name="NextjsContainersProps" id="cdk-nextjs.NextjsContainersProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsContainersProps.Initializer"></a>

```typescript
import { NextjsContainersProps } from 'cdk-nextjs'

const nextjsContainersProps: NextjsContainersProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsContainersProps.property.buildId">buildId</a></code> | <code>string</code> | Build ID for cache key prefixing. |
| <code><a href="#cdk-nextjs.NextjsContainersProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | S3 bucket for cache storage. |
| <code><a href="#cdk-nextjs.NextjsContainersProps.property.nextjsType">nextjsType</a></code> | <code><a href="#cdk-nextjs.NextjsType">NextjsType</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsContainersProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | DynamoDB table for revalidation metadata. |
| <code><a href="#cdk-nextjs.NextjsContainersProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | S3 bucket holding `.next/static` and `public`. On every type but `NextjsRegionalContainers` the runtime reads it: its image optimizer fetches the bytes of every non-absolute `<Image>` from S3, since they are deliberately not in the deployment package, and so does a rewrite that lands on a `public/` file. `NextjsRegionalContainers` carries both in its image, so it gets neither the bucket's environment nor read access to it. Read access is scoped to `staticAssetsKeyPrefix`. |
| <code><a href="#cdk-nextjs.NextjsContainersProps.property.staticAssetsKeyPrefix">staticAssetsKeyPrefix</a></code> | <code>string</code> | Key prefix the assets were uploaded under, so the image optimizer can rebuild the same keys. |
| <code><a href="#cdk-nextjs.NextjsContainersProps.property.buildDirectory">buildDirectory</a></code> | <code>string</code> | Directory where the Next.js application is located: the Docker build context, holding the `.next` directory and other build artifacts. |
| <code><a href="#cdk-nextjs.NextjsContainersProps.property.healthCheckPath">healthCheckPath</a></code> | <code>string</code> | Path to an API Route Handler that returns HTTP 200, used by the ALB target group and the ECS container health check. |
| <code><a href="#cdk-nextjs.NextjsContainersProps.property.relativeEntrypointPath">relativeEntrypointPath</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsContainersProps.property.relativeProjectDir">relativeProjectDir</a></code> | <code>string</code> | From the deployment root to the Next.js project dir, POSIX, `""` at the repo root. |
| <code><a href="#cdk-nextjs.NextjsContainersProps.property.alb">alb</a></code> | <code>aws-cdk-lib.aws_elasticloadbalancingv2.IApplicationLoadBalancer</code> | Bring your own Application Load Balancer. |
| <code><a href="#cdk-nextjs.NextjsContainersProps.property.ecsCluster">ecsCluster</a></code> | <code>aws-cdk-lib.aws_ecs.ICluster</code> | Bring your own ECS cluster. |
| <code><a href="#cdk-nextjs.NextjsContainersProps.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsContainersOverrides">NextjsContainersOverrides</a></code> | *No description.* |

---

##### `buildId`<sup>Required</sup> <a name="buildId" id="cdk-nextjs.NextjsContainersProps.property.buildId"></a>

```typescript
public readonly buildId: string;
```

- *Type:* string

Build ID for cache key prefixing.

---

##### `cacheBucket`<sup>Required</sup> <a name="cacheBucket" id="cdk-nextjs.NextjsContainersProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

S3 bucket for cache storage.

---

##### `nextjsType`<sup>Required</sup> <a name="nextjsType" id="cdk-nextjs.NextjsContainersProps.property.nextjsType"></a>

```typescript
public readonly nextjsType: NextjsType;
```

- *Type:* <a href="#cdk-nextjs.NextjsType">NextjsType</a>

---

##### `revalidationTable`<sup>Required</sup> <a name="revalidationTable" id="cdk-nextjs.NextjsContainersProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

DynamoDB table for revalidation metadata.

---

##### `staticAssetsBucket`<sup>Required</sup> <a name="staticAssetsBucket" id="cdk-nextjs.NextjsContainersProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

S3 bucket holding `.next/static` and `public`. On every type but `NextjsRegionalContainers` the runtime reads it: its image optimizer fetches the bytes of every non-absolute `<Image>` from S3, since they are deliberately not in the deployment package, and so does a rewrite that lands on a `public/` file. `NextjsRegionalContainers` carries both in its image, so it gets neither the bucket's environment nor read access to it. Read access is scoped to `staticAssetsKeyPrefix`.

---

##### `staticAssetsKeyPrefix`<sup>Optional</sup> <a name="staticAssetsKeyPrefix" id="cdk-nextjs.NextjsContainersProps.property.staticAssetsKeyPrefix"></a>

```typescript
public readonly staticAssetsKeyPrefix: string;
```

- *Type:* string

Key prefix the assets were uploaded under, so the image optimizer can rebuild the same keys.

> [NextjsStaticAssets.keyPrefix](NextjsStaticAssets.keyPrefix)

---

##### `buildDirectory`<sup>Required</sup> <a name="buildDirectory" id="cdk-nextjs.NextjsContainersProps.property.buildDirectory"></a>

```typescript
public readonly buildDirectory: string;
```

- *Type:* string

Directory where the Next.js application is located: the Docker build context, holding the `.next` directory and other build artifacts.

---

##### `healthCheckPath`<sup>Required</sup> <a name="healthCheckPath" id="cdk-nextjs.NextjsContainersProps.property.healthCheckPath"></a>

```typescript
public readonly healthCheckPath: string;
```

- *Type:* string

Path to an API Route Handler that returns HTTP 200, used by the ALB target group and the ECS container health check.

Both hit the app directly, so this
is the path including the app's `basePath` — the root constructs prefix their
own `healthCheckPath` prop with it.

---

*Example*

```typescript
"/api/health"
```


##### `relativeEntrypointPath`<sup>Required</sup> <a name="relativeEntrypointPath" id="cdk-nextjs.NextjsContainersProps.property.relativeEntrypointPath"></a>

```typescript
public readonly relativeEntrypointPath: string;
```

- *Type:* string

---

##### `relativeProjectDir`<sup>Required</sup> <a name="relativeProjectDir" id="cdk-nextjs.NextjsContainersProps.property.relativeProjectDir"></a>

```typescript
public readonly relativeProjectDir: string;
```

- *Type:* string

From the deployment root to the Next.js project dir, POSIX, `""` at the repo root.

> [NextjsBuild.relativeProjectDir](NextjsBuild.relativeProjectDir)

---

##### `alb`<sup>Optional</sup> <a name="alb" id="cdk-nextjs.NextjsContainersProps.property.alb"></a>

```typescript
public readonly alb: IApplicationLoadBalancer;
```

- *Type:* aws-cdk-lib.aws_elasticloadbalancingv2.IApplicationLoadBalancer

Bring your own Application Load Balancer.

When provided, it is passed
directly to `ApplicationLoadBalancedFargateService`. If the ALB already
has a listener on port 80, call `removeAutoCreatedListener()` after
construction to avoid deployment failures.

---

##### `ecsCluster`<sup>Optional</sup> <a name="ecsCluster" id="cdk-nextjs.NextjsContainersProps.property.ecsCluster"></a>

```typescript
public readonly ecsCluster: ICluster;
```

- *Type:* aws-cdk-lib.aws_ecs.ICluster

Bring your own ECS cluster.

When provided, cdk-nextjs will skip creating
a new cluster and VPC gateway endpoints. The cluster is passed directly
to `ApplicationLoadBalancedFargateService`.

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsContainersProps.property.overrides"></a>

```typescript
public readonly overrides: NextjsContainersOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsContainersOverrides">NextjsContainersOverrides</a>

---

### NextjsDeploymentRoot <a name="NextjsDeploymentRoot" id="cdk-nextjs.NextjsDeploymentRoot"></a>

One staged deployment root, and the function group it belongs to.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsDeploymentRoot.Initializer"></a>

```typescript
import { NextjsDeploymentRoot } from 'cdk-nextjs'

const nextjsDeploymentRoot: NextjsDeploymentRoot = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsDeploymentRoot.property.name">name</a></code> | <code>string</code> | Group name, `default` for the implicit group that owns every unassigned route. |
| <code><a href="#cdk-nextjs.NextjsDeploymentRoot.property.path">path</a></code> | <code>string</code> | Absolute path to the deployment root: the Lambda zip asset's source. |
| <code><a href="#cdk-nextjs.NextjsDeploymentRoot.property.routes">routes</a></code> | <code>string[]</code> | Route templates this root's package holds, as the adapter assigned them. |

---

##### `name`<sup>Required</sup> <a name="name" id="cdk-nextjs.NextjsDeploymentRoot.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Group name, `default` for the implicit group that owns every unassigned route.

The only entry is `default` when `functionGroups` is not used.

---

##### `path`<sup>Required</sup> <a name="path" id="cdk-nextjs.NextjsDeploymentRoot.property.path"></a>

```typescript
public readonly path: string;
```

- *Type:* string

Absolute path to the deployment root: the Lambda zip asset's source.

---

##### `routes`<sup>Required</sup> <a name="routes" id="cdk-nextjs.NextjsDeploymentRoot.property.routes"></a>

```typescript
public readonly routes: string[];
```

- *Type:* string[]

Route templates this root's package holds, as the adapter assigned them.

Empty is legal: the default group still serves `/_next/image`, the static
files the runtime reads off disk, and anything the catch-all routes to it.

---

### NextjsDistributionFunctionGroup <a name="NextjsDistributionFunctionGroup" id="cdk-nextjs.NextjsDistributionFunctionGroup"></a>

A non-default function group and the origin its routes must reach.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsDistributionFunctionGroup.Initializer"></a>

```typescript
import { NextjsDistributionFunctionGroup } from 'cdk-nextjs'

const nextjsDistributionFunctionGroup: NextjsDistributionFunctionGroup = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsDistributionFunctionGroup.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistributionFunctionGroup.property.functionUrl">functionUrl</a></code> | <code>aws-cdk-lib.aws_lambda.IFunctionUrl</code> | The group's Lambda Function URL, on `NextjsType.GLOBAL_FUNCTIONS`. |
| <code><a href="#cdk-nextjs.NextjsDistributionFunctionGroup.property.webFunctionEndpoint">webFunctionEndpoint</a></code> | <code>aws-cdk-lib.aws_lambda.IWebFunctionEndpoint</code> | The group's Web Function endpoint, on `NextjsType.GLOBAL_WEB_FUNCTIONS`. |

---

##### `name`<sup>Required</sup> <a name="name" id="cdk-nextjs.NextjsDistributionFunctionGroup.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `functionUrl`<sup>Optional</sup> <a name="functionUrl" id="cdk-nextjs.NextjsDistributionFunctionGroup.property.functionUrl"></a>

```typescript
public readonly functionUrl: IFunctionUrl;
```

- *Type:* aws-cdk-lib.aws_lambda.IFunctionUrl

The group's Lambda Function URL, on `NextjsType.GLOBAL_FUNCTIONS`.

---

##### `webFunctionEndpoint`<sup>Optional</sup> <a name="webFunctionEndpoint" id="cdk-nextjs.NextjsDistributionFunctionGroup.property.webFunctionEndpoint"></a>

```typescript
public readonly webFunctionEndpoint: IWebFunctionEndpoint;
```

- *Type:* aws-cdk-lib.aws_lambda.IWebFunctionEndpoint

The group's Web Function endpoint, on `NextjsType.GLOBAL_WEB_FUNCTIONS`.

> [NextjsDistributionProps.webFunctionEndpoint](NextjsDistributionProps.webFunctionEndpoint)

---

### NextjsDistributionOverrides <a name="NextjsDistributionOverrides" id="cdk-nextjs.NextjsDistributionOverrides"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsDistributionOverrides.Initializer"></a>

```typescript
import { NextjsDistributionOverrides } from 'cdk-nextjs'

const nextjsDistributionOverrides: NextjsDistributionOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsDistributionOverrides.property.distributionProps">distributionProps</a></code> | <code><a href="#cdk-nextjs.OptionalDistributionProps">OptionalDistributionProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistributionOverrides.property.dynamicBehaviorOptions">dynamicBehaviorOptions</a></code> | <code>aws-cdk-lib.aws_cloudfront.AddBehaviorOptions</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistributionOverrides.property.dynamicCachePolicyProps">dynamicCachePolicyProps</a></code> | <code>aws-cdk-lib.aws_cloudfront.CachePolicyProps</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistributionOverrides.property.dynamicFunctionUrlOriginWithOACProps">dynamicFunctionUrlOriginWithOACProps</a></code> | <code>aws-cdk-lib.aws_cloudfront_origins.FunctionUrlOriginWithOACProps</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistributionOverrides.property.dynamicResponseHeadersPolicyProps">dynamicResponseHeadersPolicyProps</a></code> | <code>aws-cdk-lib.aws_cloudfront.ResponseHeadersPolicyProps</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistributionOverrides.property.dynamicVpcOriginWithEndpointProps">dynamicVpcOriginWithEndpointProps</a></code> | <code>aws-cdk-lib.aws_cloudfront_origins.VpcOriginWithEndpointProps</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistributionOverrides.property.dynamicWebFunctionOriginProps">dynamicWebFunctionOriginProps</a></code> | <code>aws-cdk-lib.aws_cloudfront_origins.HttpOriginProps</code> | Props for the `HttpOrigin` every Web Function endpoint is reached through, on `NextjsType.GLOBAL_WEB_FUNCTIONS`. Its `originAccessControlId` is cdk-nextjs's own Origin Access Control, which signs with `always-amz-auth`, the only behavior a Web Function origin accepts. |
| <code><a href="#cdk-nextjs.NextjsDistributionOverrides.property.imageBehaviorOptions">imageBehaviorOptions</a></code> | <code>aws-cdk-lib.aws_cloudfront.AddBehaviorOptions</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistributionOverrides.property.imageCachePolicyProps">imageCachePolicyProps</a></code> | <code>aws-cdk-lib.aws_cloudfront.CachePolicyProps</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistributionOverrides.property.imageResponseHeadersPolicyProps">imageResponseHeadersPolicyProps</a></code> | <code>aws-cdk-lib.aws_cloudfront.ResponseHeadersPolicyProps</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistributionOverrides.property.s3BucketOriginProps">s3BucketOriginProps</a></code> | <code><a href="#cdk-nextjs.OptionalS3OriginBucketWithOACProps">OptionalS3OriginBucketWithOACProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistributionOverrides.property.staticBehaviorOptions">staticBehaviorOptions</a></code> | <code>aws-cdk-lib.aws_cloudfront.AddBehaviorOptions</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistributionOverrides.property.staticResponseHeadersPolicyProps">staticResponseHeadersPolicyProps</a></code> | <code>aws-cdk-lib.aws_cloudfront.ResponseHeadersPolicyProps</code> | *No description.* |

---

##### `distributionProps`<sup>Optional</sup> <a name="distributionProps" id="cdk-nextjs.NextjsDistributionOverrides.property.distributionProps"></a>

```typescript
public readonly distributionProps: OptionalDistributionProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalDistributionProps">OptionalDistributionProps</a>

---

##### `dynamicBehaviorOptions`<sup>Optional</sup> <a name="dynamicBehaviorOptions" id="cdk-nextjs.NextjsDistributionOverrides.property.dynamicBehaviorOptions"></a>

```typescript
public readonly dynamicBehaviorOptions: AddBehaviorOptions;
```

- *Type:* aws-cdk-lib.aws_cloudfront.AddBehaviorOptions

---

##### `dynamicCachePolicyProps`<sup>Optional</sup> <a name="dynamicCachePolicyProps" id="cdk-nextjs.NextjsDistributionOverrides.property.dynamicCachePolicyProps"></a>

```typescript
public readonly dynamicCachePolicyProps: CachePolicyProps;
```

- *Type:* aws-cdk-lib.aws_cloudfront.CachePolicyProps

---

##### `dynamicFunctionUrlOriginWithOACProps`<sup>Optional</sup> <a name="dynamicFunctionUrlOriginWithOACProps" id="cdk-nextjs.NextjsDistributionOverrides.property.dynamicFunctionUrlOriginWithOACProps"></a>

```typescript
public readonly dynamicFunctionUrlOriginWithOACProps: FunctionUrlOriginWithOACProps;
```

- *Type:* aws-cdk-lib.aws_cloudfront_origins.FunctionUrlOriginWithOACProps

---

##### `dynamicResponseHeadersPolicyProps`<sup>Optional</sup> <a name="dynamicResponseHeadersPolicyProps" id="cdk-nextjs.NextjsDistributionOverrides.property.dynamicResponseHeadersPolicyProps"></a>

```typescript
public readonly dynamicResponseHeadersPolicyProps: ResponseHeadersPolicyProps;
```

- *Type:* aws-cdk-lib.aws_cloudfront.ResponseHeadersPolicyProps

---

##### `dynamicVpcOriginWithEndpointProps`<sup>Optional</sup> <a name="dynamicVpcOriginWithEndpointProps" id="cdk-nextjs.NextjsDistributionOverrides.property.dynamicVpcOriginWithEndpointProps"></a>

```typescript
public readonly dynamicVpcOriginWithEndpointProps: VpcOriginWithEndpointProps;
```

- *Type:* aws-cdk-lib.aws_cloudfront_origins.VpcOriginWithEndpointProps

---

##### `dynamicWebFunctionOriginProps`<sup>Optional</sup> <a name="dynamicWebFunctionOriginProps" id="cdk-nextjs.NextjsDistributionOverrides.property.dynamicWebFunctionOriginProps"></a>

```typescript
public readonly dynamicWebFunctionOriginProps: HttpOriginProps;
```

- *Type:* aws-cdk-lib.aws_cloudfront_origins.HttpOriginProps

Props for the `HttpOrigin` every Web Function endpoint is reached through, on `NextjsType.GLOBAL_WEB_FUNCTIONS`. Its `originAccessControlId` is cdk-nextjs's own Origin Access Control, which signs with `always-amz-auth`, the only behavior a Web Function origin accepts.

---

##### `imageBehaviorOptions`<sup>Optional</sup> <a name="imageBehaviorOptions" id="cdk-nextjs.NextjsDistributionOverrides.property.imageBehaviorOptions"></a>

```typescript
public readonly imageBehaviorOptions: AddBehaviorOptions;
```

- *Type:* aws-cdk-lib.aws_cloudfront.AddBehaviorOptions

---

##### `imageCachePolicyProps`<sup>Optional</sup> <a name="imageCachePolicyProps" id="cdk-nextjs.NextjsDistributionOverrides.property.imageCachePolicyProps"></a>

```typescript
public readonly imageCachePolicyProps: CachePolicyProps;
```

- *Type:* aws-cdk-lib.aws_cloudfront.CachePolicyProps

---

##### `imageResponseHeadersPolicyProps`<sup>Optional</sup> <a name="imageResponseHeadersPolicyProps" id="cdk-nextjs.NextjsDistributionOverrides.property.imageResponseHeadersPolicyProps"></a>

```typescript
public readonly imageResponseHeadersPolicyProps: ResponseHeadersPolicyProps;
```

- *Type:* aws-cdk-lib.aws_cloudfront.ResponseHeadersPolicyProps

---

##### `s3BucketOriginProps`<sup>Optional</sup> <a name="s3BucketOriginProps" id="cdk-nextjs.NextjsDistributionOverrides.property.s3BucketOriginProps"></a>

```typescript
public readonly s3BucketOriginProps: OptionalS3OriginBucketWithOACProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalS3OriginBucketWithOACProps">OptionalS3OriginBucketWithOACProps</a>

---

##### `staticBehaviorOptions`<sup>Optional</sup> <a name="staticBehaviorOptions" id="cdk-nextjs.NextjsDistributionOverrides.property.staticBehaviorOptions"></a>

```typescript
public readonly staticBehaviorOptions: AddBehaviorOptions;
```

- *Type:* aws-cdk-lib.aws_cloudfront.AddBehaviorOptions

---

##### `staticResponseHeadersPolicyProps`<sup>Optional</sup> <a name="staticResponseHeadersPolicyProps" id="cdk-nextjs.NextjsDistributionOverrides.property.staticResponseHeadersPolicyProps"></a>

```typescript
public readonly staticResponseHeadersPolicyProps: ResponseHeadersPolicyProps;
```

- *Type:* aws-cdk-lib.aws_cloudfront.ResponseHeadersPolicyProps

---

### NextjsDistributionProps <a name="NextjsDistributionProps" id="cdk-nextjs.NextjsDistributionProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsDistributionProps.Initializer"></a>

```typescript
import { NextjsDistributionProps } from 'cdk-nextjs'

const nextjsDistributionProps: NextjsDistributionProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.assetsBucket">assetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bucket containing static assets. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.nextjsType">nextjsType</a></code> | <code><a href="#cdk-nextjs.NextjsType">NextjsType</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.publicDirEntries">publicDirEntries</a></code> | <code><a href="#cdk-nextjs.PublicDirEntry">PublicDirEntry</a>[]</code> | Entries (files/directories) within Next.js app's public directory. Used to add static behaviors to distribution. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.assetPrefix">assetPrefix</a></code> | <code>string</code> | The app's own `assetPrefix`. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.basePath">basePath</a></code> | <code>string</code> | URI path prefix the app is served at. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.certificate">certificate</a></code> | <code>aws-cdk-lib.aws_certificatemanager.ICertificate</code> | Optional but only applicable for `NextjsType.GLOBAL_CONTAINERS`. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.distribution">distribution</a></code> | <code>aws-cdk-lib.aws_cloudfront.Distribution</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.dynamicBehaviors">dynamicBehaviors</a></code> | <code><a href="#cdk-nextjs.NextjsDynamicBehavior">NextjsDynamicBehavior</a>[]</code> | Behaviors of your own that send a path to the Next.js server like the default behavior, with some of its options changed: a shorter cache for `detail/*`, say. Each gets {@link NextjsDistribution.dynamicBehaviorOptions}, function associations and Lambda@Edge included, with the fields it sets replacing those. Those are the options cdk-nextjs builds for its dynamic behaviors, so a default behavior replaced through `overrides.distributionProps.defaultBehavior` isn't what they copy. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.functionGroupBehaviors">functionGroupBehaviors</a></code> | <code><a href="#cdk-nextjs.NextjsFunctionGroupBehavior">NextjsFunctionGroupBehavior</a>[]</code> | `NextjsBuild.functionGroupBehaviors`: one cache behavior each, added in order, so the routes each group was packaged with reach it rather than the default function. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.functionGroups">functionGroups</a></code> | <code><a href="#cdk-nextjs.NextjsDistributionFunctionGroup">NextjsDistributionFunctionGroup</a>[]</code> | The non-`default` function groups, the origins {@link functionGroupBehaviors} route to. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.functionUrl">functionUrl</a></code> | <code>aws-cdk-lib.aws_lambda.IFunctionUrl</code> | Required if `NextjsType.GLOBAL_FUNCTIONS`. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.loadBalancer">loadBalancer</a></code> | <code>aws-cdk-lib.aws_elasticloadbalancingv2.IApplicationLoadBalancer</code> | Required if `NextjsType.GLOBAL_CONTAINERS` or `NextjsType.REGIONAL_CONTAINERS`. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.maxCacheBehaviors">maxCacheBehaviors</a></code> | <code>number</code> | The most cache behaviors the distribution may have, the default one included. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsDistributionOverrides">NextjsDistributionOverrides</a></code> | Override props for every construct. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.serviceWorkerAllowed">serviceWorkerAllowed</a></code> | <code>string</code> | The `Service-Worker-Allowed` header for `_next/static/service-worker/*`, which Next.js sends so a compiled service worker can register at a scope wider than its own directory, such as `/`. S3 can't send an arbitrary header, so setting this adds a behavior for those files whose response headers policy does. Next.js uses the app's `basePath`, or `/` for none. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.viewerRequestFunctionCode">viewerRequestFunctionCode</a></code> | <code>aws-cdk-lib.aws_cloudfront.FunctionCode</code> | CloudFront Function code run first on every viewer request, on every behavior cdk-nextjs adds, static assets included — HTTP Basic auth on a pre-launch site, geo-gating. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.viewerRequestKeyValueStore">viewerRequestKeyValueStore</a></code> | <code>aws-cdk-lib.aws_cloudfront.IKeyValueStore</code> | A CloudFront KeyValueStore associated with every viewer-request function {@link viewerRequestFunctionCode} is copied into (up to three, one per kind of behavior), so values it reads — Basic auth credentials, an allowlist — live outside the CloudFormation template and change without a deploy. |
| <code><a href="#cdk-nextjs.NextjsDistributionProps.property.webFunctionEndpoint">webFunctionEndpoint</a></code> | <code>aws-cdk-lib.aws_lambda.IWebFunctionEndpoint</code> | Required if `NextjsType.GLOBAL_WEB_FUNCTIONS`. Must be an `IAM_AUTH`, home-Region endpoint: CloudFront's Origin Access Control signs requests to it, and is granted `lambda:InvokeWebFunctionEndpoint` on it. |

---

##### `assetsBucket`<sup>Required</sup> <a name="assetsBucket" id="cdk-nextjs.NextjsDistributionProps.property.assetsBucket"></a>

```typescript
public readonly assetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bucket containing static assets.

Must be provided if you want to serve static files.

---

##### `nextjsType`<sup>Required</sup> <a name="nextjsType" id="cdk-nextjs.NextjsDistributionProps.property.nextjsType"></a>

```typescript
public readonly nextjsType: NextjsType;
```

- *Type:* <a href="#cdk-nextjs.NextjsType">NextjsType</a>

---

##### `publicDirEntries`<sup>Required</sup> <a name="publicDirEntries" id="cdk-nextjs.NextjsDistributionProps.property.publicDirEntries"></a>

```typescript
public readonly publicDirEntries: PublicDirEntry[];
```

- *Type:* <a href="#cdk-nextjs.PublicDirEntry">PublicDirEntry</a>[]

Entries (files/directories) within Next.js app's public directory. Used to add static behaviors to distribution.

---

##### `assetPrefix`<sup>Optional</sup> <a name="assetPrefix" id="cdk-nextjs.NextjsDistributionProps.property.assetPrefix"></a>

```typescript
public readonly assetPrefix: string;
```

- *Type:* string
- *Default:* none; pass `NextjsBuild.nextConfigAssetPrefixPath`

The app's own `assetPrefix`.

Next.js emits `<assetPrefix>/_next/static/...`
for every bundle while the objects stay at `<basePath>/_next/static/...` in
S3, so the prefix's path gets a cache behavior of its own that rewrites it
away.

Either form is accepted: a path ("/cdn"), or an absolute URL, in which case
only its path counts ("https://cdn.example.com/cdn" behaves as "/cdn", and
"https://cdn.example.com" needs no behavior at all). An absolute prefix's path
matters because `next build` compiles a `/cdn/_next/:path+` rewrite of its
own, so `next start` serves every bundle under it — a CDN fronting this
distribution there has to be answered too.

Applied on top of `basePath`, not under it, because that is how Next.js
builds the URL.

---

##### `basePath`<sup>Optional</sup> <a name="basePath" id="cdk-nextjs.NextjsDistributionProps.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string

URI path prefix the app is served at.

Surrounding slashes are normalized
away, so "/base", "base" and "/base/" all produce the same cache behaviors.

---

##### `certificate`<sup>Optional</sup> <a name="certificate" id="cdk-nextjs.NextjsDistributionProps.property.certificate"></a>

```typescript
public readonly certificate: ICertificate;
```

- *Type:* aws-cdk-lib.aws_certificatemanager.ICertificate

Optional but only applicable for `NextjsType.GLOBAL_CONTAINERS`.

---

##### `distribution`<sup>Optional</sup> <a name="distribution" id="cdk-nextjs.NextjsDistributionProps.property.distribution"></a>

```typescript
public readonly distribution: Distribution;
```

- *Type:* aws-cdk-lib.aws_cloudfront.Distribution

---

##### `dynamicBehaviors`<sup>Optional</sup> <a name="dynamicBehaviors" id="cdk-nextjs.NextjsDistributionProps.property.dynamicBehaviors"></a>

```typescript
public readonly dynamicBehaviors: NextjsDynamicBehavior[];
```

- *Type:* <a href="#cdk-nextjs.NextjsDynamicBehavior">NextjsDynamicBehavior</a>[]
- *Default:* none

Behaviors of your own that send a path to the Next.js server like the default behavior, with some of its options changed: a shorter cache for `detail/*`, say. Each gets {@link NextjsDistribution.dynamicBehaviorOptions}, function associations and Lambda@Edge included, with the fields it sets replacing those. Those are the options cdk-nextjs builds for its dynamic behaviors, so a default behavior replaced through `overrides.distributionProps.defaultBehavior` isn't what they copy.

Their patterns are relative to the app, like `functionGroups` patterns:
under a `basePath`, cdk-nextjs prefixes them with it. They are added in
the order given, after `_next/static*`, `_next/image*`, the `public/`
entries and the `functionGroups` patterns, which CloudFront matches
first, so a pattern inside one of those (`api/slow/*` under a group's
`api/*`) never applies. They come before the behaviors that stand in for
the default one under a `basePath`. A pattern another behavior already has
is a synth error, and they count toward {@link maxCacheBehaviors}.

> [https://github.com/cdklabs/cdk-nextjs#adding-your-own-behaviors-to-the-dynamic-origin](https://github.com/cdklabs/cdk-nextjs#adding-your-own-behaviors-to-the-dynamic-origin)

---

##### `functionGroupBehaviors`<sup>Optional</sup> <a name="functionGroupBehaviors" id="cdk-nextjs.NextjsDistributionProps.property.functionGroupBehaviors"></a>

```typescript
public readonly functionGroupBehaviors: NextjsFunctionGroupBehavior[];
```

- *Type:* <a href="#cdk-nextjs.NextjsFunctionGroupBehavior">NextjsFunctionGroupBehavior</a>[]
- *Default:* none

`NextjsBuild.functionGroupBehaviors`: one cache behavior each, added in order, so the routes each group was packaged with reach it rather than the default function.

---

##### `functionGroups`<sup>Optional</sup> <a name="functionGroups" id="cdk-nextjs.NextjsDistributionProps.property.functionGroups"></a>

```typescript
public readonly functionGroups: NextjsDistributionFunctionGroup[];
```

- *Type:* <a href="#cdk-nextjs.NextjsDistributionFunctionGroup">NextjsDistributionFunctionGroup</a>[]
- *Default:* no splitting; the default behavior serves every dynamic route

The non-`default` function groups, the origins {@link functionGroupBehaviors} route to.

---

##### `functionUrl`<sup>Optional</sup> <a name="functionUrl" id="cdk-nextjs.NextjsDistributionProps.property.functionUrl"></a>

```typescript
public readonly functionUrl: IFunctionUrl;
```

- *Type:* aws-cdk-lib.aws_lambda.IFunctionUrl

Required if `NextjsType.GLOBAL_FUNCTIONS`.

---

##### `loadBalancer`<sup>Optional</sup> <a name="loadBalancer" id="cdk-nextjs.NextjsDistributionProps.property.loadBalancer"></a>

```typescript
public readonly loadBalancer: IApplicationLoadBalancer;
```

- *Type:* aws-cdk-lib.aws_elasticloadbalancingv2.IApplicationLoadBalancer

Required if `NextjsType.GLOBAL_CONTAINERS` or `NextjsType.REGIONAL_CONTAINERS`.

---

##### `maxCacheBehaviors`<sup>Optional</sup> <a name="maxCacheBehaviors" id="cdk-nextjs.NextjsDistributionProps.property.maxCacheBehaviors"></a>

```typescript
public readonly maxCacheBehaviors: number;
```

- *Type:* number
- *Default:* 75 - CloudFront's default quota

The most cache behaviors the distribution may have, the default one included.

cdk-nextjs counts what it adds against this at synth, so running
out is a synth error naming what used them rather than a failed deploy.

Raise it after raising the "Cache behaviors per distribution" quota for
your account. Lower it by the behaviors a supplied {@link distribution}
(or `overrides.distributionProps`) already has, which are not counted.

> [https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html#limits-web-distributions](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html#limits-web-distributions)

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsDistributionProps.property.overrides"></a>

```typescript
public readonly overrides: NextjsDistributionOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsDistributionOverrides">NextjsDistributionOverrides</a>

Override props for every construct.

---

##### `serviceWorkerAllowed`<sup>Optional</sup> <a name="serviceWorkerAllowed" id="cdk-nextjs.NextjsDistributionProps.property.serviceWorkerAllowed"></a>

```typescript
public readonly serviceWorkerAllowed: string;
```

- *Type:* string
- *Default:* no behavior; the build has no service worker

The `Service-Worker-Allowed` header for `_next/static/service-worker/*`, which Next.js sends so a compiled service worker can register at a scope wider than its own directory, such as `/`. S3 can't send an arbitrary header, so setting this adds a behavior for those files whose response headers policy does. Next.js uses the app's `basePath`, or `/` for none.

---

##### `viewerRequestFunctionCode`<sup>Optional</sup> <a name="viewerRequestFunctionCode" id="cdk-nextjs.NextjsDistributionProps.property.viewerRequestFunctionCode"></a>

```typescript
public readonly viewerRequestFunctionCode: FunctionCode;
```

- *Type:* aws-cdk-lib.aws_cloudfront.FunctionCode
- *Default:* none

CloudFront Function code run first on every viewer request, on every behavior cdk-nextjs adds, static assets included — HTTP Basic auth on a pre-launch site, geo-gating.

It must define `viewerRequest(event)` (a function, sync or async, or a
`var`/`let`/`const`): return a response to answer the viewer, or the
request (or nothing) to carry on. It is spliced into cdk-nextjs's own
viewer-request functions, ahead of their logic, so it may not use the
name `handler`, and the combined function must fit CloudFront's 10 KB.
It runs on `cloudfront-js-2.0`, so it may be async and read
{@link viewerRequestKeyValueStore} with `cf.kvs()`. A bring-your-own
{@link distribution}'s default behavior isn't covered.

> [https://github.com/cdklabs/cdk-nextjs#running-code-on-every-viewer-request](https://github.com/cdklabs/cdk-nextjs#running-code-on-every-viewer-request)

---

##### `viewerRequestKeyValueStore`<sup>Optional</sup> <a name="viewerRequestKeyValueStore" id="cdk-nextjs.NextjsDistributionProps.property.viewerRequestKeyValueStore"></a>

```typescript
public readonly viewerRequestKeyValueStore: IKeyValueStore;
```

- *Type:* aws-cdk-lib.aws_cloudfront.IKeyValueStore
- *Default:* none

A CloudFront KeyValueStore associated with every viewer-request function {@link viewerRequestFunctionCode} is copied into (up to three, one per kind of behavior), so values it reads — Basic auth credentials, an allowlist — live outside the CloudFormation template and change without a deploy.

Read it with `cf.kvs()`, no ID needed.

> [https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/functions-custom-methods.html](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/functions-custom-methods.html)

---

##### `webFunctionEndpoint`<sup>Optional</sup> <a name="webFunctionEndpoint" id="cdk-nextjs.NextjsDistributionProps.property.webFunctionEndpoint"></a>

```typescript
public readonly webFunctionEndpoint: IWebFunctionEndpoint;
```

- *Type:* aws-cdk-lib.aws_lambda.IWebFunctionEndpoint

Required if `NextjsType.GLOBAL_WEB_FUNCTIONS`. Must be an `IAM_AUTH`, home-Region endpoint: CloudFront's Origin Access Control signs requests to it, and is granted `lambda:InvokeWebFunctionEndpoint` on it.

---

### NextjsDynamicBehavior <a name="NextjsDynamicBehavior" id="cdk-nextjs.NextjsDynamicBehavior"></a>

A behavior of your own to the Next.js server, one of {@link NextjsDistributionProps.dynamicBehaviors}. Fields left unset keep those of {@link NextjsDistribution.dynamicBehaviorOptions}. Its function associations and Lambda@Edge are always those options', so cdk-nextjs's viewer-request function runs on it; only the fields here are read.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsDynamicBehavior.Initializer"></a>

```typescript
import { NextjsDynamicBehavior } from 'cdk-nextjs'

const nextjsDynamicBehavior: NextjsDynamicBehavior = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsDynamicBehavior.property.pathPattern">pathPattern</a></code> | <code>string</code> | The path pattern, relative to the app (`detail/*`): under a `basePath`, cdk-nextjs prefixes it with it. |
| <code><a href="#cdk-nextjs.NextjsDynamicBehavior.property.allowedMethods">allowedMethods</a></code> | <code>aws-cdk-lib.aws_cloudfront.AllowedMethods</code> | Its allowed methods, which must include its `cachedMethods`, inherited ones included. |
| <code><a href="#cdk-nextjs.NextjsDynamicBehavior.property.cachedMethods">cachedMethods</a></code> | <code>aws-cdk-lib.aws_cloudfront.CachedMethods</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDynamicBehavior.property.cachePolicy">cachePolicy</a></code> | <code>aws-cdk-lib.aws_cloudfront.ICachePolicy</code> | Its cache policy. |
| <code><a href="#cdk-nextjs.NextjsDynamicBehavior.property.compress">compress</a></code> | <code>boolean</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDynamicBehavior.property.originRequestPolicy">originRequestPolicy</a></code> | <code>aws-cdk-lib.aws_cloudfront.IOriginRequestPolicy</code> | Its origin request policy. |
| <code><a href="#cdk-nextjs.NextjsDynamicBehavior.property.responseHeadersPolicy">responseHeadersPolicy</a></code> | <code>aws-cdk-lib.aws_cloudfront.IResponseHeadersPolicy</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsDynamicBehavior.property.viewerProtocolPolicy">viewerProtocolPolicy</a></code> | <code>aws-cdk-lib.aws_cloudfront.ViewerProtocolPolicy</code> | *No description.* |

---

##### `pathPattern`<sup>Required</sup> <a name="pathPattern" id="cdk-nextjs.NextjsDynamicBehavior.property.pathPattern"></a>

```typescript
public readonly pathPattern: string;
```

- *Type:* string

The path pattern, relative to the app (`detail/*`): under a `basePath`, cdk-nextjs prefixes it with it.

---

##### `allowedMethods`<sup>Optional</sup> <a name="allowedMethods" id="cdk-nextjs.NextjsDynamicBehavior.property.allowedMethods"></a>

```typescript
public readonly allowedMethods: AllowedMethods;
```

- *Type:* aws-cdk-lib.aws_cloudfront.AllowedMethods
- *Default:* that of `NextjsDistribution.dynamicBehaviorOptions`

Its allowed methods, which must include its `cachedMethods`, inherited ones included.

---

##### `cachedMethods`<sup>Optional</sup> <a name="cachedMethods" id="cdk-nextjs.NextjsDynamicBehavior.property.cachedMethods"></a>

```typescript
public readonly cachedMethods: CachedMethods;
```

- *Type:* aws-cdk-lib.aws_cloudfront.CachedMethods
- *Default:* that of `NextjsDistribution.dynamicBehaviorOptions`

---

##### `cachePolicy`<sup>Optional</sup> <a name="cachePolicy" id="cdk-nextjs.NextjsDynamicBehavior.property.cachePolicy"></a>

```typescript
public readonly cachePolicy: ICachePolicy;
```

- *Type:* aws-cdk-lib.aws_cloudfront.ICachePolicy
- *Default:* that of `NextjsDistribution.dynamicBehaviorOptions`

Its cache policy.

Build it from the dynamic one's cache key, and set
`defaultTtl`, which CDK otherwise defaults to a day. On
NextjsGlobalFunctions and NextjsGlobalWebFunctions its cache key must not
include the viewer's `Host` header: CloudFront forwards cache key headers
to the origin, and a Lambda Function URL refuses that one, as a Web
Function endpoint does with a 404.

> [https://github.com/cdklabs/cdk-nextjs#adding-your-own-behaviors-to-the-dynamic-origin](https://github.com/cdklabs/cdk-nextjs#adding-your-own-behaviors-to-the-dynamic-origin)

---

##### `compress`<sup>Optional</sup> <a name="compress" id="cdk-nextjs.NextjsDynamicBehavior.property.compress"></a>

```typescript
public readonly compress: boolean;
```

- *Type:* boolean
- *Default:* that of `NextjsDistribution.dynamicBehaviorOptions`

---

##### `originRequestPolicy`<sup>Optional</sup> <a name="originRequestPolicy" id="cdk-nextjs.NextjsDynamicBehavior.property.originRequestPolicy"></a>

```typescript
public readonly originRequestPolicy: IOriginRequestPolicy;
```

- *Type:* aws-cdk-lib.aws_cloudfront.IOriginRequestPolicy
- *Default:* that of `NextjsDistribution.dynamicBehaviorOptions`

Its origin request policy.

On NextjsGlobalFunctions and
NextjsGlobalWebFunctions it must not forward the viewer's `Host` header,
which a Lambda Function URL refuses and a Web Function endpoint answers
with a 404.

---

##### `responseHeadersPolicy`<sup>Optional</sup> <a name="responseHeadersPolicy" id="cdk-nextjs.NextjsDynamicBehavior.property.responseHeadersPolicy"></a>

```typescript
public readonly responseHeadersPolicy: IResponseHeadersPolicy;
```

- *Type:* aws-cdk-lib.aws_cloudfront.IResponseHeadersPolicy
- *Default:* that of `NextjsDistribution.dynamicBehaviorOptions`

---

##### `viewerProtocolPolicy`<sup>Optional</sup> <a name="viewerProtocolPolicy" id="cdk-nextjs.NextjsDynamicBehavior.property.viewerProtocolPolicy"></a>

```typescript
public readonly viewerProtocolPolicy: ViewerProtocolPolicy;
```

- *Type:* aws-cdk-lib.aws_cloudfront.ViewerProtocolPolicy
- *Default:* that of `NextjsDistribution.dynamicBehaviorOptions`

---

### NextjsFunctionGroup <a name="NextjsFunctionGroup" id="cdk-nextjs.NextjsFunctionGroup"></a>

A set of routes to package into their own Lambda function.

The only reason to reach for this is Lambda's 250 MB unzipped limit. Every
group ships the *same* Next.js runtime and the same shared code — splitting
only moves route-local code (and whatever it pulls in) out of the other
functions. So group by what is heavy, not by what is logically related.

Each group becomes one Lambda function and one CloudFront behavior per
pattern, out of a per-distribution budget of 75 that `public/` entries also
draw on. Routes not matched by any group stay in the implicit `default` group.

Patterns are an exact path or a subtree, and nothing else:

- `/pricing` — that route, exactly.
- `/api/reports/**` — everything *under* `/api/reports`, including
  `/api/reports/[id]`, but not `/api/reports` itself. List both to own both.

Dynamic segments (`/blog/[slug]`) and route groups (`/(marketing)/about`) are
synth errors: CloudFront path patterns support only `*` and `?`, so neither
could be honored at the granularity it implies. Use a subtree.

When two patterns match a route, the longest wins — `/api/**` in one group and
`/api/reports/**` in another is a valid and useful pair.

*Example*

```typescript
functionGroups: [
  { name: "reports", routes: ["/api/reports/**"] },
  { name: "admin", routes: ["/admin/**"], overrides: { functionProps: { memorySize: 3008 } } },
]
```


#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsFunctionGroup.Initializer"></a>

```typescript
import { NextjsFunctionGroup } from 'cdk-nextjs'

const nextjsFunctionGroup: NextjsFunctionGroup = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsFunctionGroup.property.name">name</a></code> | <code>string</code> | Group name. |
| <code><a href="#cdk-nextjs.NextjsFunctionGroup.property.routes">routes</a></code> | <code>string[]</code> | Path patterns this group owns. |
| <code><a href="#cdk-nextjs.NextjsFunctionGroup.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsFunctionsOverrides">NextjsFunctionsOverrides</a></code> | Per-group overrides, merged over the construct-wide `overrides` — which is the point of splitting for anything other than size: a group can have its own memory, timeout, or concurrency. |

---

##### `name`<sup>Required</sup> <a name="name" id="cdk-nextjs.NextjsFunctionGroup.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Group name.

Becomes a construct id and part of the Lambda function name, so
it must match `/^[a-zA-Z0-9-]+$/`. `default` is reserved.

---

##### `routes`<sup>Required</sup> <a name="routes" id="cdk-nextjs.NextjsFunctionGroup.property.routes"></a>

```typescript
public readonly routes: string[];
```

- *Type:* string[]

Path patterns this group owns.

At least one; see {@link NextjsFunctionGroup}.

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsFunctionGroup.property.overrides"></a>

```typescript
public readonly overrides: NextjsFunctionsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsFunctionsOverrides">NextjsFunctionsOverrides</a>

Per-group overrides, merged over the construct-wide `overrides` — which is the point of splitting for anything other than size: a group can have its own memory, timeout, or concurrency.

Not its own architecture: every group
deploys the one the build staged `sharp` for.

---

### NextjsFunctionGroupBehavior <a name="NextjsFunctionGroupBehavior" id="cdk-nextjs.NextjsFunctionGroupBehavior"></a>

One behavior that routes a function group's URLs to it, as the adapter checked them against what each group was packaged with.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsFunctionGroupBehavior.Initializer"></a>

```typescript
import { NextjsFunctionGroupBehavior } from 'cdk-nextjs'

const nextjsFunctionGroupBehavior: NextjsFunctionGroupBehavior = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsFunctionGroupBehavior.property.group">group</a></code> | <code>string</code> | The function group the behavior routes to. |
| <code><a href="#cdk-nextjs.NextjsFunctionGroupBehavior.property.pattern">pattern</a></code> | <code>string</code> | The CloudFront path pattern, before basePath and without a leading slash: `blog/*`, `pricing`, `pricing/` for a `trailingSlash` app, and `_next/data/<buildId>/blog/*` for a group owning a Pages Router page. |
| <code><a href="#cdk-nextjs.NextjsFunctionGroupBehavior.property.route">route</a></code> | <code>string</code> | The group pattern it came from (`/blog/**`), or the parent of an optional catch-all a subtree pattern moved into the group (`/blog` for `/blog/[[...slug]]`), which that subtree's behavior does not match. |

---

##### `group`<sup>Required</sup> <a name="group" id="cdk-nextjs.NextjsFunctionGroupBehavior.property.group"></a>

```typescript
public readonly group: string;
```

- *Type:* string

The function group the behavior routes to.

---

##### `pattern`<sup>Required</sup> <a name="pattern" id="cdk-nextjs.NextjsFunctionGroupBehavior.property.pattern"></a>

```typescript
public readonly pattern: string;
```

- *Type:* string

The CloudFront path pattern, before basePath and without a leading slash: `blog/*`, `pricing`, `pricing/` for a `trailingSlash` app, and `_next/data/<buildId>/blog/*` for a group owning a Pages Router page.

---

##### `route`<sup>Required</sup> <a name="route" id="cdk-nextjs.NextjsFunctionGroupBehavior.property.route"></a>

```typescript
public readonly route: string;
```

- *Type:* string

The group pattern it came from (`/blog/**`), or the parent of an optional catch-all a subtree pattern moved into the group (`/blog` for `/blog/[[...slug]]`), which that subtree's behavior does not match.

---

### NextjsFunctionGroupResources <a name="NextjsFunctionGroupResources" id="cdk-nextjs.NextjsFunctionGroupResources"></a>

One deployed function group: its Lambda, its URL, and what it serves.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsFunctionGroupResources.Initializer"></a>

```typescript
import { NextjsFunctionGroupResources } from 'cdk-nextjs'

const nextjsFunctionGroupResources: NextjsFunctionGroupResources = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsFunctionGroupResources.property.function">function</a></code> | <code>aws-cdk-lib.aws_lambda.Function</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsFunctionGroupResources.property.name">name</a></code> | <code>string</code> | Group name; |
| <code><a href="#cdk-nextjs.NextjsFunctionGroupResources.property.routes">routes</a></code> | <code>string[]</code> | Route templates packaged into this function, as the adapter assigned them. |
| <code><a href="#cdk-nextjs.NextjsFunctionGroupResources.property.functionUrl">functionUrl</a></code> | <code>aws-cdk-lib.aws_lambda.FunctionUrl</code> | Only for `GLOBAL_FUNCTIONS`; |

---

##### `function`<sup>Required</sup> <a name="function" id="cdk-nextjs.NextjsFunctionGroupResources.property.function"></a>

```typescript
public readonly function: Function;
```

- *Type:* aws-cdk-lib.aws_lambda.Function

---

##### `name`<sup>Required</sup> <a name="name" id="cdk-nextjs.NextjsFunctionGroupResources.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Group name;

`default` for the implicit catch-all group.

---

##### `routes`<sup>Required</sup> <a name="routes" id="cdk-nextjs.NextjsFunctionGroupResources.property.routes"></a>

```typescript
public readonly routes: string[];
```

- *Type:* string[]

Route templates packaged into this function, as the adapter assigned them.

Empty for the default group is normal in a heavily split app.

---

##### `functionUrl`<sup>Optional</sup> <a name="functionUrl" id="cdk-nextjs.NextjsFunctionGroupResources.property.functionUrl"></a>

```typescript
public readonly functionUrl: FunctionUrl;
```

- *Type:* aws-cdk-lib.aws_lambda.FunctionUrl

Only for `GLOBAL_FUNCTIONS`;

Regional fronts its functions with API Gateway.

---

### NextjsFunctionGroupRoutes <a name="NextjsFunctionGroupRoutes" id="cdk-nextjs.NextjsFunctionGroupRoutes"></a>

The part of a function group `NextjsBuild` needs: which routes it owns.

The
per-group Lambda `overrides` are `NextjsFunctions`' business.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsFunctionGroupRoutes.Initializer"></a>

```typescript
import { NextjsFunctionGroupRoutes } from 'cdk-nextjs'

const nextjsFunctionGroupRoutes: NextjsFunctionGroupRoutes = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsFunctionGroupRoutes.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsFunctionGroupRoutes.property.routes">routes</a></code> | <code>string[]</code> | *No description.* |

---

##### `name`<sup>Required</sup> <a name="name" id="cdk-nextjs.NextjsFunctionGroupRoutes.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `routes`<sup>Required</sup> <a name="routes" id="cdk-nextjs.NextjsFunctionGroupRoutes.property.routes"></a>

```typescript
public readonly routes: string[];
```

- *Type:* string[]

---

### NextjsFunctionsOverrides <a name="NextjsFunctionsOverrides" id="cdk-nextjs.NextjsFunctionsOverrides"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsFunctionsOverrides.Initializer"></a>

```typescript
import { NextjsFunctionsOverrides } from 'cdk-nextjs'

const nextjsFunctionsOverrides: NextjsFunctionsOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsFunctionsOverrides.property.functionProps">functionProps</a></code> | <code><a href="#cdk-nextjs.OptionalFunctionProps">OptionalFunctionProps</a></code> | Props for the Lambda function. |
| <code><a href="#cdk-nextjs.NextjsFunctionsOverrides.property.functionUrlProps">functionUrlProps</a></code> | <code><a href="#cdk-nextjs.OptionalFunctionUrlProps">OptionalFunctionUrlProps</a></code> | *No description.* |

---

##### `functionProps`<sup>Optional</sup> <a name="functionProps" id="cdk-nextjs.NextjsFunctionsOverrides.property.functionProps"></a>

```typescript
public readonly functionProps: OptionalFunctionProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalFunctionProps">OptionalFunctionProps</a>

Props for the Lambda function.

Construct-wide (`NextjsFunctionsProps.overrides`), these apply to every
function group's Lambda — memory, timeout, VPC, role and the rest are
shared — except the props that identify one function: `functionName`,
`code` and `handler` apply to the `default` group only. A second function
with the same name fails the deploy, and another group's code or handler
would ship the wrong deployment root. Set those per group, in the group's
own `overrides`, where they apply to that group alone.

---

##### `functionUrlProps`<sup>Optional</sup> <a name="functionUrlProps" id="cdk-nextjs.NextjsFunctionsOverrides.property.functionUrlProps"></a>

```typescript
public readonly functionUrlProps: OptionalFunctionUrlProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalFunctionUrlProps">OptionalFunctionUrlProps</a>

---

### NextjsFunctionsProps <a name="NextjsFunctionsProps" id="cdk-nextjs.NextjsFunctionsProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsFunctionsProps.Initializer"></a>

```typescript
import { NextjsFunctionsProps } from 'cdk-nextjs'

const nextjsFunctionsProps: NextjsFunctionsProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsFunctionsProps.property.buildId">buildId</a></code> | <code>string</code> | Build ID for cache key prefixing. |
| <code><a href="#cdk-nextjs.NextjsFunctionsProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | S3 bucket for cache storage. |
| <code><a href="#cdk-nextjs.NextjsFunctionsProps.property.nextjsType">nextjsType</a></code> | <code><a href="#cdk-nextjs.NextjsType">NextjsType</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsFunctionsProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | DynamoDB table for revalidation metadata. |
| <code><a href="#cdk-nextjs.NextjsFunctionsProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | S3 bucket holding `.next/static` and `public`. On every type but `NextjsRegionalContainers` the runtime reads it: its image optimizer fetches the bytes of every non-absolute `<Image>` from S3, since they are deliberately not in the deployment package, and so does a rewrite that lands on a `public/` file. `NextjsRegionalContainers` carries both in its image, so it gets neither the bucket's environment nor read access to it. Read access is scoped to `staticAssetsKeyPrefix`. |
| <code><a href="#cdk-nextjs.NextjsFunctionsProps.property.staticAssetsKeyPrefix">staticAssetsKeyPrefix</a></code> | <code>string</code> | Key prefix the assets were uploaded under, so the image optimizer can rebuild the same keys. |
| <code><a href="#cdk-nextjs.NextjsFunctionsProps.property.deploymentRoots">deploymentRoots</a></code> | <code><a href="#cdk-nextjs.NextjsDeploymentRoot">NextjsDeploymentRoot</a>[]</code> | The staged deployment roots, one per function group, `default` among them. |
| <code><a href="#cdk-nextjs.NextjsFunctionsProps.property.architecture">architecture</a></code> | <code>aws-cdk-lib.aws_lambda.Architecture</code> | The architecture `NextjsBuild` staged the deployment roots' native dependencies (`sharp`) for, which every function deploys. |
| <code><a href="#cdk-nextjs.NextjsFunctionsProps.property.functionGroups">functionGroups</a></code> | <code><a href="#cdk-nextjs.NextjsFunctionGroup">NextjsFunctionGroup</a>[]</code> | Per-group configuration, keyed by name against {@link deploymentRoots}. |
| <code><a href="#cdk-nextjs.NextjsFunctionsProps.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsFunctionsOverrides">NextjsFunctionsOverrides</a></code> | *No description.* |

---

##### `buildId`<sup>Required</sup> <a name="buildId" id="cdk-nextjs.NextjsFunctionsProps.property.buildId"></a>

```typescript
public readonly buildId: string;
```

- *Type:* string

Build ID for cache key prefixing.

---

##### `cacheBucket`<sup>Required</sup> <a name="cacheBucket" id="cdk-nextjs.NextjsFunctionsProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

S3 bucket for cache storage.

---

##### `nextjsType`<sup>Required</sup> <a name="nextjsType" id="cdk-nextjs.NextjsFunctionsProps.property.nextjsType"></a>

```typescript
public readonly nextjsType: NextjsType;
```

- *Type:* <a href="#cdk-nextjs.NextjsType">NextjsType</a>

---

##### `revalidationTable`<sup>Required</sup> <a name="revalidationTable" id="cdk-nextjs.NextjsFunctionsProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

DynamoDB table for revalidation metadata.

---

##### `staticAssetsBucket`<sup>Required</sup> <a name="staticAssetsBucket" id="cdk-nextjs.NextjsFunctionsProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

S3 bucket holding `.next/static` and `public`. On every type but `NextjsRegionalContainers` the runtime reads it: its image optimizer fetches the bytes of every non-absolute `<Image>` from S3, since they are deliberately not in the deployment package, and so does a rewrite that lands on a `public/` file. `NextjsRegionalContainers` carries both in its image, so it gets neither the bucket's environment nor read access to it. Read access is scoped to `staticAssetsKeyPrefix`.

---

##### `staticAssetsKeyPrefix`<sup>Optional</sup> <a name="staticAssetsKeyPrefix" id="cdk-nextjs.NextjsFunctionsProps.property.staticAssetsKeyPrefix"></a>

```typescript
public readonly staticAssetsKeyPrefix: string;
```

- *Type:* string

Key prefix the assets were uploaded under, so the image optimizer can rebuild the same keys.

> [NextjsStaticAssets.keyPrefix](NextjsStaticAssets.keyPrefix)

---

##### `deploymentRoots`<sup>Required</sup> <a name="deploymentRoots" id="cdk-nextjs.NextjsFunctionsProps.property.deploymentRoots"></a>

```typescript
public readonly deploymentRoots: NextjsDeploymentRoot[];
```

- *Type:* <a href="#cdk-nextjs.NextjsDeploymentRoot">NextjsDeploymentRoot</a>[]

The staged deployment roots, one per function group, `default` among them.

> [NextjsBuild.deploymentRoots](NextjsBuild.deploymentRoots)

---

##### `architecture`<sup>Optional</sup> <a name="architecture" id="cdk-nextjs.NextjsFunctionsProps.property.architecture"></a>

```typescript
public readonly architecture: Architecture;
```

- *Type:* aws-cdk-lib.aws_lambda.Architecture
- *Default:* the architecture of the machine running synth, as `NextjsBuild`'s

The architecture `NextjsBuild` staged the deployment roots' native dependencies (`sharp`) for, which every function deploys.

> [NextjsBuild.architecture *](NextjsBuild.architecture *)

---

##### `functionGroups`<sup>Optional</sup> <a name="functionGroups" id="cdk-nextjs.NextjsFunctionsProps.property.functionGroups"></a>

```typescript
public readonly functionGroups: NextjsFunctionGroup[];
```

- *Type:* <a href="#cdk-nextjs.NextjsFunctionGroup">NextjsFunctionGroup</a>[]

Per-group configuration, keyed by name against {@link deploymentRoots}.

Routes come from the build rather than from here, since the adapter resolved
them; this only carries `overrides`.

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsFunctionsProps.property.overrides"></a>

```typescript
public readonly overrides: NextjsFunctionsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsFunctionsOverrides">NextjsFunctionsOverrides</a>

---

### NextjsGlobalContainersConstructOverrides <a name="NextjsGlobalContainersConstructOverrides" id="cdk-nextjs.NextjsGlobalContainersConstructOverrides"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsGlobalContainersConstructOverrides.Initializer"></a>

```typescript
import { NextjsGlobalContainersConstructOverrides } from 'cdk-nextjs'

const nextjsGlobalContainersConstructOverrides: NextjsGlobalContainersConstructOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersConstructOverrides.property.nextjsBuildProps">nextjsBuildProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsBuildProps">OptionalNextjsBuildProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersConstructOverrides.property.nextjsCacheProps">nextjsCacheProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsCacheProps">OptionalNextjsCacheProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersConstructOverrides.property.nextjsPostDeployProps">nextjsPostDeployProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsPostDeployProps">OptionalNextjsPostDeployProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersConstructOverrides.property.nextjsStaticAssetsProps">nextjsStaticAssetsProps</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssetsProps">NextjsStaticAssetsProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersConstructOverrides.property.nextjsContainersProps">nextjsContainersProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsContainersProps">OptionalNextjsContainersProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersConstructOverrides.property.nextjsDistributionProps">nextjsDistributionProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps">OptionalNextjsDistributionProps</a></code> | *No description.* |

---

##### `nextjsBuildProps`<sup>Optional</sup> <a name="nextjsBuildProps" id="cdk-nextjs.NextjsGlobalContainersConstructOverrides.property.nextjsBuildProps"></a>

```typescript
public readonly nextjsBuildProps: OptionalNextjsBuildProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsBuildProps">OptionalNextjsBuildProps</a>

---

##### `nextjsCacheProps`<sup>Optional</sup> <a name="nextjsCacheProps" id="cdk-nextjs.NextjsGlobalContainersConstructOverrides.property.nextjsCacheProps"></a>

```typescript
public readonly nextjsCacheProps: OptionalNextjsCacheProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsCacheProps">OptionalNextjsCacheProps</a>

---

##### `nextjsPostDeployProps`<sup>Optional</sup> <a name="nextjsPostDeployProps" id="cdk-nextjs.NextjsGlobalContainersConstructOverrides.property.nextjsPostDeployProps"></a>

```typescript
public readonly nextjsPostDeployProps: OptionalNextjsPostDeployProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsPostDeployProps">OptionalNextjsPostDeployProps</a>

---

##### `nextjsStaticAssetsProps`<sup>Optional</sup> <a name="nextjsStaticAssetsProps" id="cdk-nextjs.NextjsGlobalContainersConstructOverrides.property.nextjsStaticAssetsProps"></a>

```typescript
public readonly nextjsStaticAssetsProps: NextjsStaticAssetsProps;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssetsProps">NextjsStaticAssetsProps</a>

---

##### `nextjsContainersProps`<sup>Optional</sup> <a name="nextjsContainersProps" id="cdk-nextjs.NextjsGlobalContainersConstructOverrides.property.nextjsContainersProps"></a>

```typescript
public readonly nextjsContainersProps: OptionalNextjsContainersProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsContainersProps">OptionalNextjsContainersProps</a>

---

##### `nextjsDistributionProps`<sup>Optional</sup> <a name="nextjsDistributionProps" id="cdk-nextjs.NextjsGlobalContainersConstructOverrides.property.nextjsDistributionProps"></a>

```typescript
public readonly nextjsDistributionProps: OptionalNextjsDistributionProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsDistributionProps">OptionalNextjsDistributionProps</a>

---

### NextjsGlobalContainersOverrides <a name="NextjsGlobalContainersOverrides" id="cdk-nextjs.NextjsGlobalContainersOverrides"></a>

Overrides for `NextjsGlobalContainers`.

Overrides are lower level than
props and are passed directly to CDK Constructs giving you more control. It's
recommended to use caution and review source code so you know how they're used.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsGlobalContainersOverrides.Initializer"></a>

```typescript
import { NextjsGlobalContainersOverrides } from 'cdk-nextjs'

const nextjsGlobalContainersOverrides: NextjsGlobalContainersOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersOverrides.property.nextjsCache">nextjsCache</a></code> | <code><a href="#cdk-nextjs.NextjsCacheOverrides">NextjsCacheOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersOverrides.property.nextjsPostDeploy">nextjsPostDeploy</a></code> | <code><a href="#cdk-nextjs.NextjsPostDeployOverrides">NextjsPostDeployOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersOverrides.property.nextjsStaticAssets">nextjsStaticAssets</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssetsOverrides">NextjsStaticAssetsOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersOverrides.property.nextjsContainers">nextjsContainers</a></code> | <code><a href="#cdk-nextjs.NextjsContainersOverrides">NextjsContainersOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersOverrides.property.nextjsDistribution">nextjsDistribution</a></code> | <code><a href="#cdk-nextjs.NextjsDistributionOverrides">NextjsDistributionOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersOverrides.property.nextjsGlobalContainers">nextjsGlobalContainers</a></code> | <code><a href="#cdk-nextjs.NextjsGlobalContainersConstructOverrides">NextjsGlobalContainersConstructOverrides</a></code> | *No description.* |

---

##### `nextjsCache`<sup>Optional</sup> <a name="nextjsCache" id="cdk-nextjs.NextjsGlobalContainersOverrides.property.nextjsCache"></a>

```typescript
public readonly nextjsCache: NextjsCacheOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsCacheOverrides">NextjsCacheOverrides</a>

---

##### `nextjsPostDeploy`<sup>Optional</sup> <a name="nextjsPostDeploy" id="cdk-nextjs.NextjsGlobalContainersOverrides.property.nextjsPostDeploy"></a>

```typescript
public readonly nextjsPostDeploy: NextjsPostDeployOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsPostDeployOverrides">NextjsPostDeployOverrides</a>

---

##### `nextjsStaticAssets`<sup>Optional</sup> <a name="nextjsStaticAssets" id="cdk-nextjs.NextjsGlobalContainersOverrides.property.nextjsStaticAssets"></a>

```typescript
public readonly nextjsStaticAssets: NextjsStaticAssetsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssetsOverrides">NextjsStaticAssetsOverrides</a>

---

##### `nextjsContainers`<sup>Optional</sup> <a name="nextjsContainers" id="cdk-nextjs.NextjsGlobalContainersOverrides.property.nextjsContainers"></a>

```typescript
public readonly nextjsContainers: NextjsContainersOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsContainersOverrides">NextjsContainersOverrides</a>

---

##### `nextjsDistribution`<sup>Optional</sup> <a name="nextjsDistribution" id="cdk-nextjs.NextjsGlobalContainersOverrides.property.nextjsDistribution"></a>

```typescript
public readonly nextjsDistribution: NextjsDistributionOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsDistributionOverrides">NextjsDistributionOverrides</a>

---

##### `nextjsGlobalContainers`<sup>Optional</sup> <a name="nextjsGlobalContainers" id="cdk-nextjs.NextjsGlobalContainersOverrides.property.nextjsGlobalContainers"></a>

```typescript
public readonly nextjsGlobalContainers: NextjsGlobalContainersConstructOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsGlobalContainersConstructOverrides">NextjsGlobalContainersConstructOverrides</a>

---

### NextjsGlobalContainersProps <a name="NextjsGlobalContainersProps" id="cdk-nextjs.NextjsGlobalContainersProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsGlobalContainersProps.Initializer"></a>

```typescript
import { NextjsGlobalContainersProps } from 'cdk-nextjs'

const nextjsGlobalContainersProps: NextjsGlobalContainersProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.buildDirectory">buildDirectory</a></code> | <code>string</code> | Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. This is where {@link NextjsBaseProps.buildCommand} is run. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.basePath">basePath</a></code> | <code>string</code> | Prefix to the URI path the app will be served at. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.buildCommand">buildCommand</a></code> | <code>string</code> | Command to generate optimized version of your Next.js app in container; |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for cache storage. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | Bring your own DynamoDB table for revalidation metadata. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.skipBuild">skipBuild</a></code> | <code>boolean</code> | Skips running `next build`. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for static assets. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.vpc">vpc</a></code> | <code>aws-cdk-lib.aws_ec2.IVpc</code> | Bring your own VPC. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.healthCheckPath">healthCheckPath</a></code> | <code>string</code> | Path to API Route Handler that returns HTTP 200 to ensure compute health. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.alb">alb</a></code> | <code>aws-cdk-lib.aws_elasticloadbalancingv2.IApplicationLoadBalancer</code> | Bring your own Application Load Balancer. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.distribution">distribution</a></code> | <code>aws-cdk-lib.aws_cloudfront.Distribution</code> | Bring your own distribution. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.dynamicBehaviors">dynamicBehaviors</a></code> | <code><a href="#cdk-nextjs.NextjsDynamicBehavior">NextjsDynamicBehavior</a>[]</code> | Behaviors of your own that send a path to the Next.js server like the default behavior, with some of its options changed: a shorter cache for `detail/*`, say. Patterns are relative to the app, prefixed with the `basePath` if there is one. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.ecsCluster">ecsCluster</a></code> | <code>aws-cdk-lib.aws_ecs.ICluster</code> | Bring your own ECS cluster. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.invalidateCdnOnRevalidate">invalidateCdnOnRevalidate</a></code> | <code>boolean</code> | Whether on-demand revalidation (`revalidateTag`, `revalidatePath` and the Pages Router's `res.revalidate()`) creates CloudFront invalidations for the pages it touches. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsGlobalContainersOverrides">NextjsGlobalContainersOverrides</a></code> | Override props of any construct. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.viewerRequestFunctionCode">viewerRequestFunctionCode</a></code> | <code>aws-cdk-lib.aws_cloudfront.FunctionCode</code> | CloudFront Function code run first on every viewer request, static assets included — HTTP Basic auth on a pre-launch site, say. |
| <code><a href="#cdk-nextjs.NextjsGlobalContainersProps.property.viewerRequestKeyValueStore">viewerRequestKeyValueStore</a></code> | <code>aws-cdk-lib.aws_cloudfront.IKeyValueStore</code> | A CloudFront KeyValueStore `viewerRequestFunctionCode` can read with `cf.kvs()`, so credentials stay out of the template. |

---

##### `buildDirectory`<sup>Required</sup> <a name="buildDirectory" id="cdk-nextjs.NextjsGlobalContainersProps.property.buildDirectory"></a>

```typescript
public readonly buildDirectory: string;
```

- *Type:* string

Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. This is where {@link NextjsBaseProps.buildCommand} is run.

---

*Example*

```typescript
join(import.meta.dirname, "..", "web") or "/path/to/nextjs/app"
```


##### `basePath`<sup>Optional</sup> <a name="basePath" id="cdk-nextjs.NextjsGlobalContainersProps.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string

Prefix to the URI path the app will be served at.

Also namespaces the
static assets in S3, so it doubles as a way to host multiple apps or
branches out of one bucket.

How this relates to the `basePath` in your app's `next.config.js` depends
on the construct, and synth fails on a combination that can't serve the
app:

- `NextjsGlobalFunctions`/`NextjsGlobalWebFunctions`/`NextjsGlobalContainers`: leave this unset and it
  follows your app's `basePath`, which is what you want — CloudFront serves
  static assets from S3 using the request path as the object key, so the two
  have to be identical and a mismatch 404s all of them. Setting a different
  value throws.
- `NextjsRegionalFunctions`: leave this unset and it follows your app's
  `basePath` minus the prefix API Gateway strips before matching resources —
  the stage (`deployOptions.stageName`, default `prod`), or the base path
  mapping of a custom domain set in `restApiProps.domainName`. So
  `basePath: "/prod"` mounts at the root, `"/prod/base"` under `base`, and
  `"/docs"` behind a custom domain mapped at the root under `docs`. On the
  execute-api endpoint an app `basePath` that doesn't start with the stage
  warns, since its links will miss the stage. If you set this, the app's
  `basePath` must end with it. A domain attached later with
  `addDomainName()` is not seen at synth; set this explicitly then — to
  `"/"` when that domain's base path mapping strips your app's whole
  `basePath`, which mounts every resource at the root.
- `NextjsRegionalContainers`: only namespaces the S3 bucket. The ALB sends
  every path to the container, which serves its own static assets, so this
  is unconstrained.

---

*Example*

```typescript
"/my-base-path"
```


##### `buildCommand`<sup>Optional</sup> <a name="buildCommand" id="cdk-nextjs.NextjsGlobalContainersProps.property.buildCommand"></a>

```typescript
public readonly buildCommand: string;
```

- *Type:* string
- *Default:* "npm run build"

Command to generate optimized version of your Next.js app in container;

---

##### `cacheBucket`<sup>Optional</sup> <a name="cacheBucket" id="cdk-nextjs.NextjsGlobalContainersProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for cache storage.

When provided, cdk-nextjs
will use this bucket instead of creating a new one.

The bucket must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes every object under a top-level prefix other than
the current `buildId/`, which includes every other deployment's cache.

---

##### `revalidationTable`<sup>Optional</sup> <a name="revalidationTable" id="cdk-nextjs.NextjsGlobalContainersProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

Bring your own DynamoDB table for revalidation metadata.

When provided,
cdk-nextjs will use this table instead of creating a new one. The table
must have `pk` (String) as partition key and `sk` (String) as sort key.
Enable TTL on its `ttl` attribute too: each tag revalidation writes a
revalidation log row that expires through it, and without TTL those rows
accumulate.

The table must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes the entries of the build it last recorded in the
table, which with a shared table is another deployment's live build.

---

##### `skipBuild`<sup>Optional</sup> <a name="skipBuild" id="cdk-nextjs.NextjsGlobalContainersProps.property.skipBuild"></a>

```typescript
public readonly skipBuild: boolean;
```

- *Type:* boolean
- *Default:* false

Skips running `next build`.

If `true`, you are responsible for running
`next build` before this construct is synthesized.

---

##### `staticAssetsBucket`<sup>Optional</sup> <a name="staticAssetsBucket" id="cdk-nextjs.NextjsGlobalContainersProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for static assets.

When provided, cdk-nextjs
will deploy static assets to this bucket instead of creating a new one.

Unlike `cacheBucket`, this one can be shared, but only between deployments
with different `basePath`s (so different S3 key prefixes). Pruning only
touches `<basePath>/_next/`, so it leaves the others' assets alone. Two
deployments under the same prefix overwrite each other's `public/` files
and prune each other's `_next/` assets once they are past the prune
TTL (30 days by default).

---

##### `vpc`<sup>Optional</sup> <a name="vpc" id="cdk-nextjs.NextjsGlobalContainersProps.property.vpc"></a>

```typescript
public readonly vpc: IVpc;
```

- *Type:* aws-cdk-lib.aws_ec2.IVpc

Bring your own VPC.

If provided, will be passed via overrides to the ECS Cluster (for container-based constructs)
or to the Lambda function (for function-based constructs).
If not provided, ECS Cluster will create a VPC automatically for containers,
and Lambda functions will run outside a VPC.

---

##### `healthCheckPath`<sup>Required</sup> <a name="healthCheckPath" id="cdk-nextjs.NextjsGlobalContainersProps.property.healthCheckPath"></a>

```typescript
public readonly healthCheckPath: string;
```

- *Type:* string

Path to API Route Handler that returns HTTP 200 to ensure compute health.

Used by the ALB target group and the ECS container health check, both of
which have to be able to tell a running task from a wedged one.

Give the path as your app routes it, without your app's `basePath` —
cdk-nextjs adds that prefix, since both checks hit the app directly.

---

*Example*

```typescript
// api/health/route.ts
import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json("");
}
```


##### `alb`<sup>Optional</sup> <a name="alb" id="cdk-nextjs.NextjsGlobalContainersProps.property.alb"></a>

```typescript
public readonly alb: IApplicationLoadBalancer;
```

- *Type:* aws-cdk-lib.aws_elasticloadbalancingv2.IApplicationLoadBalancer

Bring your own Application Load Balancer.

When provided, it is passed
directly to `ApplicationLoadBalancedFargateService`. If the ALB already
has a listener on port 80, call `removeAutoCreatedListener()` after
construction to avoid deployment failures.

---

##### `distribution`<sup>Optional</sup> <a name="distribution" id="cdk-nextjs.NextjsGlobalContainersProps.property.distribution"></a>

```typescript
public readonly distribution: Distribution;
```

- *Type:* aws-cdk-lib.aws_cloudfront.Distribution

Bring your own distribution.

Can be used with `basePath` to host multiple
apps on the same CloudFront distribution.

---

##### `dynamicBehaviors`<sup>Optional</sup> <a name="dynamicBehaviors" id="cdk-nextjs.NextjsGlobalContainersProps.property.dynamicBehaviors"></a>

```typescript
public readonly dynamicBehaviors: NextjsDynamicBehavior[];
```

- *Type:* <a href="#cdk-nextjs.NextjsDynamicBehavior">NextjsDynamicBehavior</a>[]
- *Default:* none

Behaviors of your own that send a path to the Next.js server like the default behavior, with some of its options changed: a shorter cache for `detail/*`, say. Patterns are relative to the app, prefixed with the `basePath` if there is one.

> [NextjsDistributionProps.dynamicBehaviors *](NextjsDistributionProps.dynamicBehaviors *)

---

##### `ecsCluster`<sup>Optional</sup> <a name="ecsCluster" id="cdk-nextjs.NextjsGlobalContainersProps.property.ecsCluster"></a>

```typescript
public readonly ecsCluster: ICluster;
```

- *Type:* aws-cdk-lib.aws_ecs.ICluster

Bring your own ECS cluster.

When provided, cdk-nextjs will skip creating
a new cluster and VPC gateway endpoints.

---

##### `invalidateCdnOnRevalidate`<sup>Optional</sup> <a name="invalidateCdnOnRevalidate" id="cdk-nextjs.NextjsGlobalContainersProps.property.invalidateCdnOnRevalidate"></a>

```typescript
public readonly invalidateCdnOnRevalidate: boolean;
```

- *Type:* boolean
- *Default:* true

Whether on-demand revalidation (`revalidateTag`, `revalidatePath` and the Pages Router's `res.revalidate()`) creates CloudFront invalidations for the pages it touches.

Set to `false` when pages change too often to purge one by one: thousands
a day run past CloudFront's free 1,000 paths a month and its 15 wildcard
paths in progress, and a rejected invalidation is retried as `/*`. Cap
those pages' edge TTL instead (a short `s-maxage`, or a behavior with a
low `maxTtl`), so the edge picks up the revalidated page when its copy
expires. Revalidation still reaches every instance's origin cache, and
the invalidation after each deploy still runs.

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsGlobalContainersProps.property.overrides"></a>

```typescript
public readonly overrides: NextjsGlobalContainersOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsGlobalContainersOverrides">NextjsGlobalContainersOverrides</a>

Override props of any construct.

---

##### `viewerRequestFunctionCode`<sup>Optional</sup> <a name="viewerRequestFunctionCode" id="cdk-nextjs.NextjsGlobalContainersProps.property.viewerRequestFunctionCode"></a>

```typescript
public readonly viewerRequestFunctionCode: FunctionCode;
```

- *Type:* aws-cdk-lib.aws_cloudfront.FunctionCode
- *Default:* none

CloudFront Function code run first on every viewer request, static assets included — HTTP Basic auth on a pre-launch site, say.

It must define
`viewerRequest(event)`, as a function or a `var`/`let`/`const`.

> [NextjsDistributionProps.viewerRequestFunctionCode *](NextjsDistributionProps.viewerRequestFunctionCode *)

---

##### `viewerRequestKeyValueStore`<sup>Optional</sup> <a name="viewerRequestKeyValueStore" id="cdk-nextjs.NextjsGlobalContainersProps.property.viewerRequestKeyValueStore"></a>

```typescript
public readonly viewerRequestKeyValueStore: IKeyValueStore;
```

- *Type:* aws-cdk-lib.aws_cloudfront.IKeyValueStore
- *Default:* none

A CloudFront KeyValueStore `viewerRequestFunctionCode` can read with `cf.kvs()`, so credentials stay out of the template.

> [NextjsDistributionProps.viewerRequestKeyValueStore *](NextjsDistributionProps.viewerRequestKeyValueStore *)

---

### NextjsGlobalFunctionsConstructOverrides <a name="NextjsGlobalFunctionsConstructOverrides" id="cdk-nextjs.NextjsGlobalFunctionsConstructOverrides"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsGlobalFunctionsConstructOverrides.Initializer"></a>

```typescript
import { NextjsGlobalFunctionsConstructOverrides } from 'cdk-nextjs'

const nextjsGlobalFunctionsConstructOverrides: NextjsGlobalFunctionsConstructOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsConstructOverrides.property.nextjsBuildProps">nextjsBuildProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsBuildProps">OptionalNextjsBuildProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsConstructOverrides.property.nextjsCacheProps">nextjsCacheProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsCacheProps">OptionalNextjsCacheProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsConstructOverrides.property.nextjsPostDeployProps">nextjsPostDeployProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsPostDeployProps">OptionalNextjsPostDeployProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsConstructOverrides.property.nextjsStaticAssetsProps">nextjsStaticAssetsProps</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssetsProps">NextjsStaticAssetsProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsConstructOverrides.property.nextjsDistributionProps">nextjsDistributionProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps">OptionalNextjsDistributionProps</a></code> | *No description.* |

---

##### `nextjsBuildProps`<sup>Optional</sup> <a name="nextjsBuildProps" id="cdk-nextjs.NextjsGlobalFunctionsConstructOverrides.property.nextjsBuildProps"></a>

```typescript
public readonly nextjsBuildProps: OptionalNextjsBuildProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsBuildProps">OptionalNextjsBuildProps</a>

---

##### `nextjsCacheProps`<sup>Optional</sup> <a name="nextjsCacheProps" id="cdk-nextjs.NextjsGlobalFunctionsConstructOverrides.property.nextjsCacheProps"></a>

```typescript
public readonly nextjsCacheProps: OptionalNextjsCacheProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsCacheProps">OptionalNextjsCacheProps</a>

---

##### `nextjsPostDeployProps`<sup>Optional</sup> <a name="nextjsPostDeployProps" id="cdk-nextjs.NextjsGlobalFunctionsConstructOverrides.property.nextjsPostDeployProps"></a>

```typescript
public readonly nextjsPostDeployProps: OptionalNextjsPostDeployProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsPostDeployProps">OptionalNextjsPostDeployProps</a>

---

##### `nextjsStaticAssetsProps`<sup>Optional</sup> <a name="nextjsStaticAssetsProps" id="cdk-nextjs.NextjsGlobalFunctionsConstructOverrides.property.nextjsStaticAssetsProps"></a>

```typescript
public readonly nextjsStaticAssetsProps: NextjsStaticAssetsProps;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssetsProps">NextjsStaticAssetsProps</a>

---

##### `nextjsDistributionProps`<sup>Optional</sup> <a name="nextjsDistributionProps" id="cdk-nextjs.NextjsGlobalFunctionsConstructOverrides.property.nextjsDistributionProps"></a>

```typescript
public readonly nextjsDistributionProps: OptionalNextjsDistributionProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsDistributionProps">OptionalNextjsDistributionProps</a>

---

### NextjsGlobalFunctionsOverrides <a name="NextjsGlobalFunctionsOverrides" id="cdk-nextjs.NextjsGlobalFunctionsOverrides"></a>

Overrides for `NextjsGlobalFunctions`.

Overrides are lower level than
props and are passed directly to CDK Constructs giving you more control. It's
recommended to use caution and review source code so you know how they're used.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsGlobalFunctionsOverrides.Initializer"></a>

```typescript
import { NextjsGlobalFunctionsOverrides } from 'cdk-nextjs'

const nextjsGlobalFunctionsOverrides: NextjsGlobalFunctionsOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsOverrides.property.nextjsCache">nextjsCache</a></code> | <code><a href="#cdk-nextjs.NextjsCacheOverrides">NextjsCacheOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsOverrides.property.nextjsPostDeploy">nextjsPostDeploy</a></code> | <code><a href="#cdk-nextjs.NextjsPostDeployOverrides">NextjsPostDeployOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsOverrides.property.nextjsStaticAssets">nextjsStaticAssets</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssetsOverrides">NextjsStaticAssetsOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsOverrides.property.nextjsDistribution">nextjsDistribution</a></code> | <code><a href="#cdk-nextjs.NextjsDistributionOverrides">NextjsDistributionOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsOverrides.property.nextjsFunctions">nextjsFunctions</a></code> | <code><a href="#cdk-nextjs.NextjsFunctionsOverrides">NextjsFunctionsOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsOverrides.property.nextjsGlobalFunctions">nextjsGlobalFunctions</a></code> | <code><a href="#cdk-nextjs.NextjsGlobalFunctionsConstructOverrides">NextjsGlobalFunctionsConstructOverrides</a></code> | *No description.* |

---

##### `nextjsCache`<sup>Optional</sup> <a name="nextjsCache" id="cdk-nextjs.NextjsGlobalFunctionsOverrides.property.nextjsCache"></a>

```typescript
public readonly nextjsCache: NextjsCacheOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsCacheOverrides">NextjsCacheOverrides</a>

---

##### `nextjsPostDeploy`<sup>Optional</sup> <a name="nextjsPostDeploy" id="cdk-nextjs.NextjsGlobalFunctionsOverrides.property.nextjsPostDeploy"></a>

```typescript
public readonly nextjsPostDeploy: NextjsPostDeployOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsPostDeployOverrides">NextjsPostDeployOverrides</a>

---

##### `nextjsStaticAssets`<sup>Optional</sup> <a name="nextjsStaticAssets" id="cdk-nextjs.NextjsGlobalFunctionsOverrides.property.nextjsStaticAssets"></a>

```typescript
public readonly nextjsStaticAssets: NextjsStaticAssetsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssetsOverrides">NextjsStaticAssetsOverrides</a>

---

##### `nextjsDistribution`<sup>Optional</sup> <a name="nextjsDistribution" id="cdk-nextjs.NextjsGlobalFunctionsOverrides.property.nextjsDistribution"></a>

```typescript
public readonly nextjsDistribution: NextjsDistributionOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsDistributionOverrides">NextjsDistributionOverrides</a>

---

##### `nextjsFunctions`<sup>Optional</sup> <a name="nextjsFunctions" id="cdk-nextjs.NextjsGlobalFunctionsOverrides.property.nextjsFunctions"></a>

```typescript
public readonly nextjsFunctions: NextjsFunctionsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsFunctionsOverrides">NextjsFunctionsOverrides</a>

---

##### `nextjsGlobalFunctions`<sup>Optional</sup> <a name="nextjsGlobalFunctions" id="cdk-nextjs.NextjsGlobalFunctionsOverrides.property.nextjsGlobalFunctions"></a>

```typescript
public readonly nextjsGlobalFunctions: NextjsGlobalFunctionsConstructOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsGlobalFunctionsConstructOverrides">NextjsGlobalFunctionsConstructOverrides</a>

---

### NextjsGlobalFunctionsProps <a name="NextjsGlobalFunctionsProps" id="cdk-nextjs.NextjsGlobalFunctionsProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsGlobalFunctionsProps.Initializer"></a>

```typescript
import { NextjsGlobalFunctionsProps } from 'cdk-nextjs'

const nextjsGlobalFunctionsProps: NextjsGlobalFunctionsProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.buildDirectory">buildDirectory</a></code> | <code>string</code> | Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. This is where {@link NextjsBaseProps.buildCommand} is run. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.basePath">basePath</a></code> | <code>string</code> | Prefix to the URI path the app will be served at. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.buildCommand">buildCommand</a></code> | <code>string</code> | Command to generate optimized version of your Next.js app in container; |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for cache storage. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | Bring your own DynamoDB table for revalidation metadata. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.skipBuild">skipBuild</a></code> | <code>boolean</code> | Skips running `next build`. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for static assets. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.vpc">vpc</a></code> | <code>aws-cdk-lib.aws_ec2.IVpc</code> | Bring your own VPC. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.distribution">distribution</a></code> | <code>aws-cdk-lib.aws_cloudfront.Distribution</code> | Bring your own distribution. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.dynamicBehaviors">dynamicBehaviors</a></code> | <code><a href="#cdk-nextjs.NextjsDynamicBehavior">NextjsDynamicBehavior</a>[]</code> | Behaviors of your own that send a path to the Next.js server like the default behavior, with some of its options changed: a shorter cache for `detail/*`, say. Patterns are relative to the app, prefixed with the `basePath` if there is one. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.functionGroups">functionGroups</a></code> | <code><a href="#cdk-nextjs.NextjsFunctionGroup">NextjsFunctionGroup</a>[]</code> | Package sets of routes into separate Lambda functions, each fronted by its own CloudFront behaviors. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.invalidateCdnOnRevalidate">invalidateCdnOnRevalidate</a></code> | <code>boolean</code> | Whether on-demand revalidation (`revalidateTag`, `revalidatePath` and the Pages Router's `res.revalidate()`) creates CloudFront invalidations for the pages it touches. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsGlobalFunctionsOverrides">NextjsGlobalFunctionsOverrides</a></code> | Override props of any construct. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.viewerRequestFunctionCode">viewerRequestFunctionCode</a></code> | <code>aws-cdk-lib.aws_cloudfront.FunctionCode</code> | CloudFront Function code run first on every viewer request, static assets included — HTTP Basic auth on a pre-launch site, say. |
| <code><a href="#cdk-nextjs.NextjsGlobalFunctionsProps.property.viewerRequestKeyValueStore">viewerRequestKeyValueStore</a></code> | <code>aws-cdk-lib.aws_cloudfront.IKeyValueStore</code> | A CloudFront KeyValueStore `viewerRequestFunctionCode` can read with `cf.kvs()`, so credentials stay out of the template. |

---

##### `buildDirectory`<sup>Required</sup> <a name="buildDirectory" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.buildDirectory"></a>

```typescript
public readonly buildDirectory: string;
```

- *Type:* string

Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. This is where {@link NextjsBaseProps.buildCommand} is run.

---

*Example*

```typescript
join(import.meta.dirname, "..", "web") or "/path/to/nextjs/app"
```


##### `basePath`<sup>Optional</sup> <a name="basePath" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string

Prefix to the URI path the app will be served at.

Also namespaces the
static assets in S3, so it doubles as a way to host multiple apps or
branches out of one bucket.

How this relates to the `basePath` in your app's `next.config.js` depends
on the construct, and synth fails on a combination that can't serve the
app:

- `NextjsGlobalFunctions`/`NextjsGlobalWebFunctions`/`NextjsGlobalContainers`: leave this unset and it
  follows your app's `basePath`, which is what you want — CloudFront serves
  static assets from S3 using the request path as the object key, so the two
  have to be identical and a mismatch 404s all of them. Setting a different
  value throws.
- `NextjsRegionalFunctions`: leave this unset and it follows your app's
  `basePath` minus the prefix API Gateway strips before matching resources —
  the stage (`deployOptions.stageName`, default `prod`), or the base path
  mapping of a custom domain set in `restApiProps.domainName`. So
  `basePath: "/prod"` mounts at the root, `"/prod/base"` under `base`, and
  `"/docs"` behind a custom domain mapped at the root under `docs`. On the
  execute-api endpoint an app `basePath` that doesn't start with the stage
  warns, since its links will miss the stage. If you set this, the app's
  `basePath` must end with it. A domain attached later with
  `addDomainName()` is not seen at synth; set this explicitly then — to
  `"/"` when that domain's base path mapping strips your app's whole
  `basePath`, which mounts every resource at the root.
- `NextjsRegionalContainers`: only namespaces the S3 bucket. The ALB sends
  every path to the container, which serves its own static assets, so this
  is unconstrained.

---

*Example*

```typescript
"/my-base-path"
```


##### `buildCommand`<sup>Optional</sup> <a name="buildCommand" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.buildCommand"></a>

```typescript
public readonly buildCommand: string;
```

- *Type:* string
- *Default:* "npm run build"

Command to generate optimized version of your Next.js app in container;

---

##### `cacheBucket`<sup>Optional</sup> <a name="cacheBucket" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for cache storage.

When provided, cdk-nextjs
will use this bucket instead of creating a new one.

The bucket must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes every object under a top-level prefix other than
the current `buildId/`, which includes every other deployment's cache.

---

##### `revalidationTable`<sup>Optional</sup> <a name="revalidationTable" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

Bring your own DynamoDB table for revalidation metadata.

When provided,
cdk-nextjs will use this table instead of creating a new one. The table
must have `pk` (String) as partition key and `sk` (String) as sort key.
Enable TTL on its `ttl` attribute too: each tag revalidation writes a
revalidation log row that expires through it, and without TTL those rows
accumulate.

The table must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes the entries of the build it last recorded in the
table, which with a shared table is another deployment's live build.

---

##### `skipBuild`<sup>Optional</sup> <a name="skipBuild" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.skipBuild"></a>

```typescript
public readonly skipBuild: boolean;
```

- *Type:* boolean
- *Default:* false

Skips running `next build`.

If `true`, you are responsible for running
`next build` before this construct is synthesized.

---

##### `staticAssetsBucket`<sup>Optional</sup> <a name="staticAssetsBucket" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for static assets.

When provided, cdk-nextjs
will deploy static assets to this bucket instead of creating a new one.

Unlike `cacheBucket`, this one can be shared, but only between deployments
with different `basePath`s (so different S3 key prefixes). Pruning only
touches `<basePath>/_next/`, so it leaves the others' assets alone. Two
deployments under the same prefix overwrite each other's `public/` files
and prune each other's `_next/` assets once they are past the prune
TTL (30 days by default).

---

##### `vpc`<sup>Optional</sup> <a name="vpc" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.vpc"></a>

```typescript
public readonly vpc: IVpc;
```

- *Type:* aws-cdk-lib.aws_ec2.IVpc

Bring your own VPC.

If provided, will be passed via overrides to the ECS Cluster (for container-based constructs)
or to the Lambda function (for function-based constructs).
If not provided, ECS Cluster will create a VPC automatically for containers,
and Lambda functions will run outside a VPC.

---

##### `distribution`<sup>Optional</sup> <a name="distribution" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.distribution"></a>

```typescript
public readonly distribution: Distribution;
```

- *Type:* aws-cdk-lib.aws_cloudfront.Distribution

Bring your own distribution.

Can be used with `basePath` to host multiple
apps on the same CloudFront distribution.

---

##### `dynamicBehaviors`<sup>Optional</sup> <a name="dynamicBehaviors" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.dynamicBehaviors"></a>

```typescript
public readonly dynamicBehaviors: NextjsDynamicBehavior[];
```

- *Type:* <a href="#cdk-nextjs.NextjsDynamicBehavior">NextjsDynamicBehavior</a>[]
- *Default:* none

Behaviors of your own that send a path to the Next.js server like the default behavior, with some of its options changed: a shorter cache for `detail/*`, say. Patterns are relative to the app, prefixed with the `basePath` if there is one.

> [NextjsDistributionProps.dynamicBehaviors *](NextjsDistributionProps.dynamicBehaviors *)

---

##### `functionGroups`<sup>Optional</sup> <a name="functionGroups" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.functionGroups"></a>

```typescript
public readonly functionGroups: NextjsFunctionGroup[];
```

- *Type:* <a href="#cdk-nextjs.NextjsFunctionGroup">NextjsFunctionGroup</a>[]
- *Default:* one function serves every route

Package sets of routes into separate Lambda functions, each fronted by its own CloudFront behaviors.

Reach for this when a single function exceeds Lambda's 250 MB unzipped
limit — cdk-nextjs throws at synth with the measured size when it does. It is
not a performance or isolation feature: every group ships the same Next.js
runtime, so splitting only moves route-local code.

> [NextjsFunctionGroup for the pattern grammar and its limits.](NextjsFunctionGroup for the pattern grammar and its limits.)

---

##### `invalidateCdnOnRevalidate`<sup>Optional</sup> <a name="invalidateCdnOnRevalidate" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.invalidateCdnOnRevalidate"></a>

```typescript
public readonly invalidateCdnOnRevalidate: boolean;
```

- *Type:* boolean
- *Default:* true

Whether on-demand revalidation (`revalidateTag`, `revalidatePath` and the Pages Router's `res.revalidate()`) creates CloudFront invalidations for the pages it touches.

Set to `false` when pages change too often to purge one by one: thousands
a day run past CloudFront's free 1,000 paths a month and its 15 wildcard
paths in progress, and a rejected invalidation is retried as `/*`. Cap
those pages' edge TTL instead (a short `s-maxage`, or a behavior with a
low `maxTtl`), so the edge picks up the revalidated page when its copy
expires. Revalidation still reaches every instance's origin cache, and
the invalidation after each deploy still runs.

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.overrides"></a>

```typescript
public readonly overrides: NextjsGlobalFunctionsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsGlobalFunctionsOverrides">NextjsGlobalFunctionsOverrides</a>

Override props of any construct.

---

##### `viewerRequestFunctionCode`<sup>Optional</sup> <a name="viewerRequestFunctionCode" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.viewerRequestFunctionCode"></a>

```typescript
public readonly viewerRequestFunctionCode: FunctionCode;
```

- *Type:* aws-cdk-lib.aws_cloudfront.FunctionCode
- *Default:* none

CloudFront Function code run first on every viewer request, static assets included — HTTP Basic auth on a pre-launch site, say.

It must define
`viewerRequest(event)`, as a function or a `var`/`let`/`const`.

> [NextjsDistributionProps.viewerRequestFunctionCode *](NextjsDistributionProps.viewerRequestFunctionCode *)

---

##### `viewerRequestKeyValueStore`<sup>Optional</sup> <a name="viewerRequestKeyValueStore" id="cdk-nextjs.NextjsGlobalFunctionsProps.property.viewerRequestKeyValueStore"></a>

```typescript
public readonly viewerRequestKeyValueStore: IKeyValueStore;
```

- *Type:* aws-cdk-lib.aws_cloudfront.IKeyValueStore
- *Default:* none

A CloudFront KeyValueStore `viewerRequestFunctionCode` can read with `cf.kvs()`, so credentials stay out of the template.

> [NextjsDistributionProps.viewerRequestKeyValueStore *](NextjsDistributionProps.viewerRequestKeyValueStore *)

---

### NextjsGlobalWebFunctionsConstructOverrides <a name="NextjsGlobalWebFunctionsConstructOverrides" id="cdk-nextjs.NextjsGlobalWebFunctionsConstructOverrides"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsGlobalWebFunctionsConstructOverrides.Initializer"></a>

```typescript
import { NextjsGlobalWebFunctionsConstructOverrides } from 'cdk-nextjs'

const nextjsGlobalWebFunctionsConstructOverrides: NextjsGlobalWebFunctionsConstructOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsConstructOverrides.property.nextjsBuildProps">nextjsBuildProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsBuildProps">OptionalNextjsBuildProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsConstructOverrides.property.nextjsCacheProps">nextjsCacheProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsCacheProps">OptionalNextjsCacheProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsConstructOverrides.property.nextjsPostDeployProps">nextjsPostDeployProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsPostDeployProps">OptionalNextjsPostDeployProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsConstructOverrides.property.nextjsStaticAssetsProps">nextjsStaticAssetsProps</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssetsProps">NextjsStaticAssetsProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsConstructOverrides.property.nextjsDistributionProps">nextjsDistributionProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps">OptionalNextjsDistributionProps</a></code> | *No description.* |

---

##### `nextjsBuildProps`<sup>Optional</sup> <a name="nextjsBuildProps" id="cdk-nextjs.NextjsGlobalWebFunctionsConstructOverrides.property.nextjsBuildProps"></a>

```typescript
public readonly nextjsBuildProps: OptionalNextjsBuildProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsBuildProps">OptionalNextjsBuildProps</a>

---

##### `nextjsCacheProps`<sup>Optional</sup> <a name="nextjsCacheProps" id="cdk-nextjs.NextjsGlobalWebFunctionsConstructOverrides.property.nextjsCacheProps"></a>

```typescript
public readonly nextjsCacheProps: OptionalNextjsCacheProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsCacheProps">OptionalNextjsCacheProps</a>

---

##### `nextjsPostDeployProps`<sup>Optional</sup> <a name="nextjsPostDeployProps" id="cdk-nextjs.NextjsGlobalWebFunctionsConstructOverrides.property.nextjsPostDeployProps"></a>

```typescript
public readonly nextjsPostDeployProps: OptionalNextjsPostDeployProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsPostDeployProps">OptionalNextjsPostDeployProps</a>

---

##### `nextjsStaticAssetsProps`<sup>Optional</sup> <a name="nextjsStaticAssetsProps" id="cdk-nextjs.NextjsGlobalWebFunctionsConstructOverrides.property.nextjsStaticAssetsProps"></a>

```typescript
public readonly nextjsStaticAssetsProps: NextjsStaticAssetsProps;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssetsProps">NextjsStaticAssetsProps</a>

---

##### `nextjsDistributionProps`<sup>Optional</sup> <a name="nextjsDistributionProps" id="cdk-nextjs.NextjsGlobalWebFunctionsConstructOverrides.property.nextjsDistributionProps"></a>

```typescript
public readonly nextjsDistributionProps: OptionalNextjsDistributionProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsDistributionProps">OptionalNextjsDistributionProps</a>

---

### NextjsGlobalWebFunctionsOverrides <a name="NextjsGlobalWebFunctionsOverrides" id="cdk-nextjs.NextjsGlobalWebFunctionsOverrides"></a>

Overrides for `NextjsGlobalWebFunctions`.

Overrides are lower level than
props and are passed directly to CDK Constructs giving you more control. It's
recommended to use caution and review source code so you know how they're used.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsGlobalWebFunctionsOverrides.Initializer"></a>

```typescript
import { NextjsGlobalWebFunctionsOverrides } from 'cdk-nextjs'

const nextjsGlobalWebFunctionsOverrides: NextjsGlobalWebFunctionsOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsOverrides.property.nextjsCache">nextjsCache</a></code> | <code><a href="#cdk-nextjs.NextjsCacheOverrides">NextjsCacheOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsOverrides.property.nextjsPostDeploy">nextjsPostDeploy</a></code> | <code><a href="#cdk-nextjs.NextjsPostDeployOverrides">NextjsPostDeployOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsOverrides.property.nextjsStaticAssets">nextjsStaticAssets</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssetsOverrides">NextjsStaticAssetsOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsOverrides.property.nextjsDistribution">nextjsDistribution</a></code> | <code><a href="#cdk-nextjs.NextjsDistributionOverrides">NextjsDistributionOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsOverrides.property.nextjsGlobalWebFunctions">nextjsGlobalWebFunctions</a></code> | <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsConstructOverrides">NextjsGlobalWebFunctionsConstructOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsOverrides.property.nextjsWebFunctions">nextjsWebFunctions</a></code> | <code><a href="#cdk-nextjs.NextjsWebFunctionsOverrides">NextjsWebFunctionsOverrides</a></code> | *No description.* |

---

##### `nextjsCache`<sup>Optional</sup> <a name="nextjsCache" id="cdk-nextjs.NextjsGlobalWebFunctionsOverrides.property.nextjsCache"></a>

```typescript
public readonly nextjsCache: NextjsCacheOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsCacheOverrides">NextjsCacheOverrides</a>

---

##### `nextjsPostDeploy`<sup>Optional</sup> <a name="nextjsPostDeploy" id="cdk-nextjs.NextjsGlobalWebFunctionsOverrides.property.nextjsPostDeploy"></a>

```typescript
public readonly nextjsPostDeploy: NextjsPostDeployOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsPostDeployOverrides">NextjsPostDeployOverrides</a>

---

##### `nextjsStaticAssets`<sup>Optional</sup> <a name="nextjsStaticAssets" id="cdk-nextjs.NextjsGlobalWebFunctionsOverrides.property.nextjsStaticAssets"></a>

```typescript
public readonly nextjsStaticAssets: NextjsStaticAssetsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssetsOverrides">NextjsStaticAssetsOverrides</a>

---

##### `nextjsDistribution`<sup>Optional</sup> <a name="nextjsDistribution" id="cdk-nextjs.NextjsGlobalWebFunctionsOverrides.property.nextjsDistribution"></a>

```typescript
public readonly nextjsDistribution: NextjsDistributionOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsDistributionOverrides">NextjsDistributionOverrides</a>

---

##### `nextjsGlobalWebFunctions`<sup>Optional</sup> <a name="nextjsGlobalWebFunctions" id="cdk-nextjs.NextjsGlobalWebFunctionsOverrides.property.nextjsGlobalWebFunctions"></a>

```typescript
public readonly nextjsGlobalWebFunctions: NextjsGlobalWebFunctionsConstructOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsGlobalWebFunctionsConstructOverrides">NextjsGlobalWebFunctionsConstructOverrides</a>

---

##### `nextjsWebFunctions`<sup>Optional</sup> <a name="nextjsWebFunctions" id="cdk-nextjs.NextjsGlobalWebFunctionsOverrides.property.nextjsWebFunctions"></a>

```typescript
public readonly nextjsWebFunctions: NextjsWebFunctionsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsWebFunctionsOverrides">NextjsWebFunctionsOverrides</a>

---

### NextjsGlobalWebFunctionsProps <a name="NextjsGlobalWebFunctionsProps" id="cdk-nextjs.NextjsGlobalWebFunctionsProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.Initializer"></a>

```typescript
import { NextjsGlobalWebFunctionsProps } from 'cdk-nextjs'

const nextjsGlobalWebFunctionsProps: NextjsGlobalWebFunctionsProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.buildDirectory">buildDirectory</a></code> | <code>string</code> | Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. This is where {@link NextjsBaseProps.buildCommand} is run. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.basePath">basePath</a></code> | <code>string</code> | Prefix to the URI path the app will be served at. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.buildCommand">buildCommand</a></code> | <code>string</code> | Command to generate optimized version of your Next.js app in container; |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for cache storage. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | Bring your own DynamoDB table for revalidation metadata. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.skipBuild">skipBuild</a></code> | <code>boolean</code> | Skips running `next build`. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for static assets. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.vpc">vpc</a></code> | <code>aws-cdk-lib.aws_ec2.IVpc</code> | Bring your own VPC. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.distribution">distribution</a></code> | <code>aws-cdk-lib.aws_cloudfront.Distribution</code> | Bring your own distribution. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.dynamicBehaviors">dynamicBehaviors</a></code> | <code><a href="#cdk-nextjs.NextjsDynamicBehavior">NextjsDynamicBehavior</a>[]</code> | Behaviors of your own that send a path to the Next.js server like the default behavior, with some of its options changed: a shorter cache for `detail/*`, say. Patterns are relative to the app, prefixed with the `basePath` if there is one. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.functionGroups">functionGroups</a></code> | <code><a href="#cdk-nextjs.NextjsWebFunctionGroup">NextjsWebFunctionGroup</a>[]</code> | Package sets of routes into separate Web Functions, each fronted by its own CloudFront behaviors. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.invalidateCdnOnRevalidate">invalidateCdnOnRevalidate</a></code> | <code>boolean</code> | Whether on-demand revalidation (`revalidateTag`, `revalidatePath` and the Pages Router's `res.revalidate()`) creates CloudFront invalidations for the pages it touches. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsOverrides">NextjsGlobalWebFunctionsOverrides</a></code> | Override props of any construct. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.viewerRequestFunctionCode">viewerRequestFunctionCode</a></code> | <code>aws-cdk-lib.aws_cloudfront.FunctionCode</code> | CloudFront Function code run first on every viewer request, static assets included — HTTP Basic auth on a pre-launch site, say. |
| <code><a href="#cdk-nextjs.NextjsGlobalWebFunctionsProps.property.viewerRequestKeyValueStore">viewerRequestKeyValueStore</a></code> | <code>aws-cdk-lib.aws_cloudfront.IKeyValueStore</code> | A CloudFront KeyValueStore `viewerRequestFunctionCode` can read with `cf.kvs()`, so credentials stay out of the template. |

---

##### `buildDirectory`<sup>Required</sup> <a name="buildDirectory" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.buildDirectory"></a>

```typescript
public readonly buildDirectory: string;
```

- *Type:* string

Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. This is where {@link NextjsBaseProps.buildCommand} is run.

---

*Example*

```typescript
join(import.meta.dirname, "..", "web") or "/path/to/nextjs/app"
```


##### `basePath`<sup>Optional</sup> <a name="basePath" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string

Prefix to the URI path the app will be served at.

Also namespaces the
static assets in S3, so it doubles as a way to host multiple apps or
branches out of one bucket.

How this relates to the `basePath` in your app's `next.config.js` depends
on the construct, and synth fails on a combination that can't serve the
app:

- `NextjsGlobalFunctions`/`NextjsGlobalWebFunctions`/`NextjsGlobalContainers`: leave this unset and it
  follows your app's `basePath`, which is what you want — CloudFront serves
  static assets from S3 using the request path as the object key, so the two
  have to be identical and a mismatch 404s all of them. Setting a different
  value throws.
- `NextjsRegionalFunctions`: leave this unset and it follows your app's
  `basePath` minus the prefix API Gateway strips before matching resources —
  the stage (`deployOptions.stageName`, default `prod`), or the base path
  mapping of a custom domain set in `restApiProps.domainName`. So
  `basePath: "/prod"` mounts at the root, `"/prod/base"` under `base`, and
  `"/docs"` behind a custom domain mapped at the root under `docs`. On the
  execute-api endpoint an app `basePath` that doesn't start with the stage
  warns, since its links will miss the stage. If you set this, the app's
  `basePath` must end with it. A domain attached later with
  `addDomainName()` is not seen at synth; set this explicitly then — to
  `"/"` when that domain's base path mapping strips your app's whole
  `basePath`, which mounts every resource at the root.
- `NextjsRegionalContainers`: only namespaces the S3 bucket. The ALB sends
  every path to the container, which serves its own static assets, so this
  is unconstrained.

---

*Example*

```typescript
"/my-base-path"
```


##### `buildCommand`<sup>Optional</sup> <a name="buildCommand" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.buildCommand"></a>

```typescript
public readonly buildCommand: string;
```

- *Type:* string
- *Default:* "npm run build"

Command to generate optimized version of your Next.js app in container;

---

##### `cacheBucket`<sup>Optional</sup> <a name="cacheBucket" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for cache storage.

When provided, cdk-nextjs
will use this bucket instead of creating a new one.

The bucket must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes every object under a top-level prefix other than
the current `buildId/`, which includes every other deployment's cache.

---

##### `revalidationTable`<sup>Optional</sup> <a name="revalidationTable" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

Bring your own DynamoDB table for revalidation metadata.

When provided,
cdk-nextjs will use this table instead of creating a new one. The table
must have `pk` (String) as partition key and `sk` (String) as sort key.
Enable TTL on its `ttl` attribute too: each tag revalidation writes a
revalidation log row that expires through it, and without TTL those rows
accumulate.

The table must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes the entries of the build it last recorded in the
table, which with a shared table is another deployment's live build.

---

##### `skipBuild`<sup>Optional</sup> <a name="skipBuild" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.skipBuild"></a>

```typescript
public readonly skipBuild: boolean;
```

- *Type:* boolean
- *Default:* false

Skips running `next build`.

If `true`, you are responsible for running
`next build` before this construct is synthesized.

---

##### `staticAssetsBucket`<sup>Optional</sup> <a name="staticAssetsBucket" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for static assets.

When provided, cdk-nextjs
will deploy static assets to this bucket instead of creating a new one.

Unlike `cacheBucket`, this one can be shared, but only between deployments
with different `basePath`s (so different S3 key prefixes). Pruning only
touches `<basePath>/_next/`, so it leaves the others' assets alone. Two
deployments under the same prefix overwrite each other's `public/` files
and prune each other's `_next/` assets once they are past the prune
TTL (30 days by default).

---

##### `vpc`<sup>Optional</sup> <a name="vpc" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.vpc"></a>

```typescript
public readonly vpc: IVpc;
```

- *Type:* aws-cdk-lib.aws_ec2.IVpc

Bring your own VPC.

If provided, will be passed via overrides to the ECS Cluster (for container-based constructs)
or to the Lambda function (for function-based constructs).
If not provided, ECS Cluster will create a VPC automatically for containers,
and Lambda functions will run outside a VPC.

---

##### `distribution`<sup>Optional</sup> <a name="distribution" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.distribution"></a>

```typescript
public readonly distribution: Distribution;
```

- *Type:* aws-cdk-lib.aws_cloudfront.Distribution

Bring your own distribution.

Can be used with `basePath` to host multiple
apps on the same CloudFront distribution. It must be in this construct's
stack: its ARN scopes the Web Functions' resource-based policy, and it
reads their endpoints' domains, so another stack would be a cycle.

---

##### `dynamicBehaviors`<sup>Optional</sup> <a name="dynamicBehaviors" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.dynamicBehaviors"></a>

```typescript
public readonly dynamicBehaviors: NextjsDynamicBehavior[];
```

- *Type:* <a href="#cdk-nextjs.NextjsDynamicBehavior">NextjsDynamicBehavior</a>[]
- *Default:* none

Behaviors of your own that send a path to the Next.js server like the default behavior, with some of its options changed: a shorter cache for `detail/*`, say. Patterns are relative to the app, prefixed with the `basePath` if there is one.

> [NextjsDistributionProps.dynamicBehaviors *](NextjsDistributionProps.dynamicBehaviors *)

---

##### `functionGroups`<sup>Optional</sup> <a name="functionGroups" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.functionGroups"></a>

```typescript
public readonly functionGroups: NextjsWebFunctionGroup[];
```

- *Type:* <a href="#cdk-nextjs.NextjsWebFunctionGroup">NextjsWebFunctionGroup</a>[]
- *Default:* one function serves every route

Package sets of routes into separate Web Functions, each fronted by its own CloudFront behaviors.

A Web Function's package can be 512 MB unzipped, so this is rarely
needed for size; cdk-nextjs throws at synth with the measured size when a
function is over it.

> [NextjsWebFunctionGroup for the pattern grammar and its limits.](NextjsWebFunctionGroup for the pattern grammar and its limits.)

---

##### `invalidateCdnOnRevalidate`<sup>Optional</sup> <a name="invalidateCdnOnRevalidate" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.invalidateCdnOnRevalidate"></a>

```typescript
public readonly invalidateCdnOnRevalidate: boolean;
```

- *Type:* boolean
- *Default:* true

Whether on-demand revalidation (`revalidateTag`, `revalidatePath` and the Pages Router's `res.revalidate()`) creates CloudFront invalidations for the pages it touches.

Set to `false` when pages change too often to purge one by one: thousands
a day run past CloudFront's free 1,000 paths a month and its 15 wildcard
paths in progress, and a rejected invalidation is retried as `/*`. Cap
those pages' edge TTL instead (a short `s-maxage`, or a behavior with a
low `maxTtl`), so the edge picks up the revalidated page when its copy
expires. Revalidation still reaches every instance's origin cache, and
the invalidation after each deploy still runs.

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.overrides"></a>

```typescript
public readonly overrides: NextjsGlobalWebFunctionsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsGlobalWebFunctionsOverrides">NextjsGlobalWebFunctionsOverrides</a>

Override props of any construct.

---

##### `viewerRequestFunctionCode`<sup>Optional</sup> <a name="viewerRequestFunctionCode" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.viewerRequestFunctionCode"></a>

```typescript
public readonly viewerRequestFunctionCode: FunctionCode;
```

- *Type:* aws-cdk-lib.aws_cloudfront.FunctionCode
- *Default:* none

CloudFront Function code run first on every viewer request, static assets included — HTTP Basic auth on a pre-launch site, say.

It must define
`viewerRequest(event)`, as a function or a `var`/`let`/`const`.

> [NextjsDistributionProps.viewerRequestFunctionCode *](NextjsDistributionProps.viewerRequestFunctionCode *)

---

##### `viewerRequestKeyValueStore`<sup>Optional</sup> <a name="viewerRequestKeyValueStore" id="cdk-nextjs.NextjsGlobalWebFunctionsProps.property.viewerRequestKeyValueStore"></a>

```typescript
public readonly viewerRequestKeyValueStore: IKeyValueStore;
```

- *Type:* aws-cdk-lib.aws_cloudfront.IKeyValueStore
- *Default:* none

A CloudFront KeyValueStore `viewerRequestFunctionCode` can read with `cf.kvs()`, so credentials stay out of the template.

> [NextjsDistributionProps.viewerRequestKeyValueStore *](NextjsDistributionProps.viewerRequestKeyValueStore *)

---

### NextjsPostDeployOverrides <a name="NextjsPostDeployOverrides" id="cdk-nextjs.NextjsPostDeployOverrides"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsPostDeployOverrides.Initializer"></a>

```typescript
import { NextjsPostDeployOverrides } from 'cdk-nextjs'

const nextjsPostDeployOverrides: NextjsPostDeployOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsPostDeployOverrides.property.customResourceProperties">customResourceProperties</a></code> | <code><a href="#cdk-nextjs.OptionalPostDeployCustomResourceProperties">OptionalPostDeployCustomResourceProperties</a></code> | Properties passed into custom resource that are passed to Lambda event handler. |
| <code><a href="#cdk-nextjs.NextjsPostDeployOverrides.property.customResourceProps">customResourceProps</a></code> | <code><a href="#cdk-nextjs.OptionalCustomResourceProps">OptionalCustomResourceProps</a></code> | Props that define the custom resource. |
| <code><a href="#cdk-nextjs.NextjsPostDeployOverrides.property.functionProps">functionProps</a></code> | <code><a href="#cdk-nextjs.OptionalFunctionProps">OptionalFunctionProps</a></code> | *No description.* |

---

##### `customResourceProperties`<sup>Optional</sup> <a name="customResourceProperties" id="cdk-nextjs.NextjsPostDeployOverrides.property.customResourceProperties"></a>

```typescript
public readonly customResourceProperties: OptionalPostDeployCustomResourceProperties;
```

- *Type:* <a href="#cdk-nextjs.OptionalPostDeployCustomResourceProperties">OptionalPostDeployCustomResourceProperties</a>

Properties passed into custom resource that are passed to Lambda event handler.

---

##### `customResourceProps`<sup>Optional</sup> <a name="customResourceProps" id="cdk-nextjs.NextjsPostDeployOverrides.property.customResourceProps"></a>

```typescript
public readonly customResourceProps: OptionalCustomResourceProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalCustomResourceProps">OptionalCustomResourceProps</a>

Props that define the custom resource.

---

##### `functionProps`<sup>Optional</sup> <a name="functionProps" id="cdk-nextjs.NextjsPostDeployOverrides.property.functionProps"></a>

```typescript
public readonly functionProps: OptionalFunctionProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalFunctionProps">OptionalFunctionProps</a>

---

### NextjsPostDeployProps <a name="NextjsPostDeployProps" id="cdk-nextjs.NextjsPostDeployProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsPostDeployProps.Initializer"></a>

```typescript
import { NextjsPostDeployProps } from 'cdk-nextjs'

const nextjsPostDeployProps: NextjsPostDeployProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsPostDeployProps.property.buildId">buildId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsPostDeployProps.property.basePath">basePath</a></code> | <code>string</code> | The app's `basePath`. |
| <code><a href="#cdk-nextjs.NextjsPostDeployProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Cache bucket for cleaning up old BUILD_ID prefixed objects. |
| <code><a href="#cdk-nextjs.NextjsPostDeployProps.property.debug">debug</a></code> | <code>boolean</code> | If true, logs details in custom resource lambda. |
| <code><a href="#cdk-nextjs.NextjsPostDeployProps.property.distribution">distribution</a></code> | <code>aws-cdk-lib.aws_cloudfront.IDistribution</code> | CloudFront Distribution to invalidate. |
| <code><a href="#cdk-nextjs.NextjsPostDeployProps.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsPostDeployOverrides">NextjsPostDeployOverrides</a></code> | Override props for every construct. |
| <code><a href="#cdk-nextjs.NextjsPostDeployProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | DynamoDB table for cleaning up old BUILD_ID prefixed revalidation entries. |
| <code><a href="#cdk-nextjs.NextjsPostDeployProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Required for `NextjsType.GlobalFunctions`, `NextjsType.GlobalWebFunctions` and `NextjsType.GlobalContainers`. |
| <code><a href="#cdk-nextjs.NextjsPostDeployProps.property.staticAssetsKeyPrefix">staticAssetsKeyPrefix</a></code> | <code>string</code> | S3 key prefix the static assets were uploaded under (`NextjsStaticAssets.keyPrefix`). Scopes pruning to this app's objects, so that apps or branches sharing one bucket under different `basePath`s don't prune each other's assets. |

---

##### `buildId`<sup>Required</sup> <a name="buildId" id="cdk-nextjs.NextjsPostDeployProps.property.buildId"></a>

```typescript
public readonly buildId: string;
```

- *Type:* string

---

##### `basePath`<sup>Optional</sup> <a name="basePath" id="cdk-nextjs.NextjsPostDeployProps.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string
- *Default:* the whole distribution (`/*`)

The app's `basePath`.

Scopes the deploy's CloudFront invalidation to the
app's URIs, so a deploy doesn't flush other apps on the same distribution.

---

##### `cacheBucket`<sup>Optional</sup> <a name="cacheBucket" id="cdk-nextjs.NextjsPostDeployProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Cache bucket for cleaning up old BUILD_ID prefixed objects.

---

##### `debug`<sup>Optional</sup> <a name="debug" id="cdk-nextjs.NextjsPostDeployProps.property.debug"></a>

```typescript
public readonly debug: boolean;
```

- *Type:* boolean
- *Default:* true

If true, logs details in custom resource lambda.

---

##### `distribution`<sup>Optional</sup> <a name="distribution" id="cdk-nextjs.NextjsPostDeployProps.property.distribution"></a>

```typescript
public readonly distribution: IDistribution;
```

- *Type:* aws-cdk-lib.aws_cloudfront.IDistribution

CloudFront Distribution to invalidate.

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsPostDeployProps.property.overrides"></a>

```typescript
public readonly overrides: NextjsPostDeployOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsPostDeployOverrides">NextjsPostDeployOverrides</a>

Override props for every construct.

---

##### `revalidationTable`<sup>Optional</sup> <a name="revalidationTable" id="cdk-nextjs.NextjsPostDeployProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

DynamoDB table for cleaning up old BUILD_ID prefixed revalidation entries.

---

##### `staticAssetsBucket`<sup>Optional</sup> <a name="staticAssetsBucket" id="cdk-nextjs.NextjsPostDeployProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Required for `NextjsType.GlobalFunctions`, `NextjsType.GlobalWebFunctions` and `NextjsType.GlobalContainers`.

---

##### `staticAssetsKeyPrefix`<sup>Optional</sup> <a name="staticAssetsKeyPrefix" id="cdk-nextjs.NextjsPostDeployProps.property.staticAssetsKeyPrefix"></a>

```typescript
public readonly staticAssetsKeyPrefix: string;
```

- *Type:* string

S3 key prefix the static assets were uploaded under (`NextjsStaticAssets.keyPrefix`). Scopes pruning to this app's objects, so that apps or branches sharing one bucket under different `basePath`s don't prune each other's assets.

---

### NextjsRegionalContainersConstructOverrides <a name="NextjsRegionalContainersConstructOverrides" id="cdk-nextjs.NextjsRegionalContainersConstructOverrides"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsRegionalContainersConstructOverrides.Initializer"></a>

```typescript
import { NextjsRegionalContainersConstructOverrides } from 'cdk-nextjs'

const nextjsRegionalContainersConstructOverrides: NextjsRegionalContainersConstructOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersConstructOverrides.property.nextjsBuildProps">nextjsBuildProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsBuildProps">OptionalNextjsBuildProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersConstructOverrides.property.nextjsCacheProps">nextjsCacheProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsCacheProps">OptionalNextjsCacheProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersConstructOverrides.property.nextjsPostDeployProps">nextjsPostDeployProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsPostDeployProps">OptionalNextjsPostDeployProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersConstructOverrides.property.nextjsStaticAssetsProps">nextjsStaticAssetsProps</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssetsProps">NextjsStaticAssetsProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersConstructOverrides.property.nextjsContainerProps">nextjsContainerProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsContainersProps">OptionalNextjsContainersProps</a></code> | *No description.* |

---

##### `nextjsBuildProps`<sup>Optional</sup> <a name="nextjsBuildProps" id="cdk-nextjs.NextjsRegionalContainersConstructOverrides.property.nextjsBuildProps"></a>

```typescript
public readonly nextjsBuildProps: OptionalNextjsBuildProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsBuildProps">OptionalNextjsBuildProps</a>

---

##### `nextjsCacheProps`<sup>Optional</sup> <a name="nextjsCacheProps" id="cdk-nextjs.NextjsRegionalContainersConstructOverrides.property.nextjsCacheProps"></a>

```typescript
public readonly nextjsCacheProps: OptionalNextjsCacheProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsCacheProps">OptionalNextjsCacheProps</a>

---

##### `nextjsPostDeployProps`<sup>Optional</sup> <a name="nextjsPostDeployProps" id="cdk-nextjs.NextjsRegionalContainersConstructOverrides.property.nextjsPostDeployProps"></a>

```typescript
public readonly nextjsPostDeployProps: OptionalNextjsPostDeployProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsPostDeployProps">OptionalNextjsPostDeployProps</a>

---

##### `nextjsStaticAssetsProps`<sup>Optional</sup> <a name="nextjsStaticAssetsProps" id="cdk-nextjs.NextjsRegionalContainersConstructOverrides.property.nextjsStaticAssetsProps"></a>

```typescript
public readonly nextjsStaticAssetsProps: NextjsStaticAssetsProps;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssetsProps">NextjsStaticAssetsProps</a>

---

##### `nextjsContainerProps`<sup>Optional</sup> <a name="nextjsContainerProps" id="cdk-nextjs.NextjsRegionalContainersConstructOverrides.property.nextjsContainerProps"></a>

```typescript
public readonly nextjsContainerProps: OptionalNextjsContainersProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsContainersProps">OptionalNextjsContainersProps</a>

---

### NextjsRegionalContainersOverrides <a name="NextjsRegionalContainersOverrides" id="cdk-nextjs.NextjsRegionalContainersOverrides"></a>

Overrides for `NextjsRegionalContainers`.

Overrides are lower level than
props and are passed directly to CDK Constructs giving you more control. It's
recommended to use caution and review source code so you know how they're used.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsRegionalContainersOverrides.Initializer"></a>

```typescript
import { NextjsRegionalContainersOverrides } from 'cdk-nextjs'

const nextjsRegionalContainersOverrides: NextjsRegionalContainersOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersOverrides.property.nextjsCache">nextjsCache</a></code> | <code><a href="#cdk-nextjs.NextjsCacheOverrides">NextjsCacheOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersOverrides.property.nextjsPostDeploy">nextjsPostDeploy</a></code> | <code><a href="#cdk-nextjs.NextjsPostDeployOverrides">NextjsPostDeployOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersOverrides.property.nextjsStaticAssets">nextjsStaticAssets</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssetsOverrides">NextjsStaticAssetsOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersOverrides.property.nextjsContainers">nextjsContainers</a></code> | <code><a href="#cdk-nextjs.NextjsContainersOverrides">NextjsContainersOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersOverrides.property.nextjsRegionalContainers">nextjsRegionalContainers</a></code> | <code><a href="#cdk-nextjs.NextjsRegionalContainersConstructOverrides">NextjsRegionalContainersConstructOverrides</a></code> | *No description.* |

---

##### `nextjsCache`<sup>Optional</sup> <a name="nextjsCache" id="cdk-nextjs.NextjsRegionalContainersOverrides.property.nextjsCache"></a>

```typescript
public readonly nextjsCache: NextjsCacheOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsCacheOverrides">NextjsCacheOverrides</a>

---

##### `nextjsPostDeploy`<sup>Optional</sup> <a name="nextjsPostDeploy" id="cdk-nextjs.NextjsRegionalContainersOverrides.property.nextjsPostDeploy"></a>

```typescript
public readonly nextjsPostDeploy: NextjsPostDeployOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsPostDeployOverrides">NextjsPostDeployOverrides</a>

---

##### `nextjsStaticAssets`<sup>Optional</sup> <a name="nextjsStaticAssets" id="cdk-nextjs.NextjsRegionalContainersOverrides.property.nextjsStaticAssets"></a>

```typescript
public readonly nextjsStaticAssets: NextjsStaticAssetsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssetsOverrides">NextjsStaticAssetsOverrides</a>

---

##### `nextjsContainers`<sup>Optional</sup> <a name="nextjsContainers" id="cdk-nextjs.NextjsRegionalContainersOverrides.property.nextjsContainers"></a>

```typescript
public readonly nextjsContainers: NextjsContainersOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsContainersOverrides">NextjsContainersOverrides</a>

---

##### `nextjsRegionalContainers`<sup>Optional</sup> <a name="nextjsRegionalContainers" id="cdk-nextjs.NextjsRegionalContainersOverrides.property.nextjsRegionalContainers"></a>

```typescript
public readonly nextjsRegionalContainers: NextjsRegionalContainersConstructOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsRegionalContainersConstructOverrides">NextjsRegionalContainersConstructOverrides</a>

---

### NextjsRegionalContainersProps <a name="NextjsRegionalContainersProps" id="cdk-nextjs.NextjsRegionalContainersProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsRegionalContainersProps.Initializer"></a>

```typescript
import { NextjsRegionalContainersProps } from 'cdk-nextjs'

const nextjsRegionalContainersProps: NextjsRegionalContainersProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersProps.property.buildDirectory">buildDirectory</a></code> | <code>string</code> | Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. This is where {@link NextjsBaseProps.buildCommand} is run. |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersProps.property.basePath">basePath</a></code> | <code>string</code> | Prefix to the URI path the app will be served at. |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersProps.property.buildCommand">buildCommand</a></code> | <code>string</code> | Command to generate optimized version of your Next.js app in container; |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for cache storage. |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | Bring your own DynamoDB table for revalidation metadata. |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersProps.property.skipBuild">skipBuild</a></code> | <code>boolean</code> | Skips running `next build`. |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for static assets. |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersProps.property.vpc">vpc</a></code> | <code>aws-cdk-lib.aws_ec2.IVpc</code> | Bring your own VPC. |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersProps.property.healthCheckPath">healthCheckPath</a></code> | <code>string</code> | Path to API Route Handler that returns HTTP 200 to ensure compute health. |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersProps.property.alb">alb</a></code> | <code>aws-cdk-lib.aws_elasticloadbalancingv2.IApplicationLoadBalancer</code> | Bring your own Application Load Balancer. |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersProps.property.ecsCluster">ecsCluster</a></code> | <code>aws-cdk-lib.aws_ecs.ICluster</code> | Bring your own ECS cluster. |
| <code><a href="#cdk-nextjs.NextjsRegionalContainersProps.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsRegionalContainersOverrides">NextjsRegionalContainersOverrides</a></code> | Override props of any construct. |

---

##### `buildDirectory`<sup>Required</sup> <a name="buildDirectory" id="cdk-nextjs.NextjsRegionalContainersProps.property.buildDirectory"></a>

```typescript
public readonly buildDirectory: string;
```

- *Type:* string

Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. This is where {@link NextjsBaseProps.buildCommand} is run.

---

*Example*

```typescript
join(import.meta.dirname, "..", "web") or "/path/to/nextjs/app"
```


##### `basePath`<sup>Optional</sup> <a name="basePath" id="cdk-nextjs.NextjsRegionalContainersProps.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string

Prefix to the URI path the app will be served at.

Also namespaces the
static assets in S3, so it doubles as a way to host multiple apps or
branches out of one bucket.

How this relates to the `basePath` in your app's `next.config.js` depends
on the construct, and synth fails on a combination that can't serve the
app:

- `NextjsGlobalFunctions`/`NextjsGlobalWebFunctions`/`NextjsGlobalContainers`: leave this unset and it
  follows your app's `basePath`, which is what you want — CloudFront serves
  static assets from S3 using the request path as the object key, so the two
  have to be identical and a mismatch 404s all of them. Setting a different
  value throws.
- `NextjsRegionalFunctions`: leave this unset and it follows your app's
  `basePath` minus the prefix API Gateway strips before matching resources —
  the stage (`deployOptions.stageName`, default `prod`), or the base path
  mapping of a custom domain set in `restApiProps.domainName`. So
  `basePath: "/prod"` mounts at the root, `"/prod/base"` under `base`, and
  `"/docs"` behind a custom domain mapped at the root under `docs`. On the
  execute-api endpoint an app `basePath` that doesn't start with the stage
  warns, since its links will miss the stage. If you set this, the app's
  `basePath` must end with it. A domain attached later with
  `addDomainName()` is not seen at synth; set this explicitly then — to
  `"/"` when that domain's base path mapping strips your app's whole
  `basePath`, which mounts every resource at the root.
- `NextjsRegionalContainers`: only namespaces the S3 bucket. The ALB sends
  every path to the container, which serves its own static assets, so this
  is unconstrained.

---

*Example*

```typescript
"/my-base-path"
```


##### `buildCommand`<sup>Optional</sup> <a name="buildCommand" id="cdk-nextjs.NextjsRegionalContainersProps.property.buildCommand"></a>

```typescript
public readonly buildCommand: string;
```

- *Type:* string
- *Default:* "npm run build"

Command to generate optimized version of your Next.js app in container;

---

##### `cacheBucket`<sup>Optional</sup> <a name="cacheBucket" id="cdk-nextjs.NextjsRegionalContainersProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for cache storage.

When provided, cdk-nextjs
will use this bucket instead of creating a new one.

The bucket must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes every object under a top-level prefix other than
the current `buildId/`, which includes every other deployment's cache.

---

##### `revalidationTable`<sup>Optional</sup> <a name="revalidationTable" id="cdk-nextjs.NextjsRegionalContainersProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

Bring your own DynamoDB table for revalidation metadata.

When provided,
cdk-nextjs will use this table instead of creating a new one. The table
must have `pk` (String) as partition key and `sk` (String) as sort key.
Enable TTL on its `ttl` attribute too: each tag revalidation writes a
revalidation log row that expires through it, and without TTL those rows
accumulate.

The table must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes the entries of the build it last recorded in the
table, which with a shared table is another deployment's live build.

---

##### `skipBuild`<sup>Optional</sup> <a name="skipBuild" id="cdk-nextjs.NextjsRegionalContainersProps.property.skipBuild"></a>

```typescript
public readonly skipBuild: boolean;
```

- *Type:* boolean
- *Default:* false

Skips running `next build`.

If `true`, you are responsible for running
`next build` before this construct is synthesized.

---

##### `staticAssetsBucket`<sup>Optional</sup> <a name="staticAssetsBucket" id="cdk-nextjs.NextjsRegionalContainersProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for static assets.

When provided, cdk-nextjs
will deploy static assets to this bucket instead of creating a new one.

Unlike `cacheBucket`, this one can be shared, but only between deployments
with different `basePath`s (so different S3 key prefixes). Pruning only
touches `<basePath>/_next/`, so it leaves the others' assets alone. Two
deployments under the same prefix overwrite each other's `public/` files
and prune each other's `_next/` assets once they are past the prune
TTL (30 days by default).

---

##### `vpc`<sup>Optional</sup> <a name="vpc" id="cdk-nextjs.NextjsRegionalContainersProps.property.vpc"></a>

```typescript
public readonly vpc: IVpc;
```

- *Type:* aws-cdk-lib.aws_ec2.IVpc

Bring your own VPC.

If provided, will be passed via overrides to the ECS Cluster (for container-based constructs)
or to the Lambda function (for function-based constructs).
If not provided, ECS Cluster will create a VPC automatically for containers,
and Lambda functions will run outside a VPC.

---

##### `healthCheckPath`<sup>Required</sup> <a name="healthCheckPath" id="cdk-nextjs.NextjsRegionalContainersProps.property.healthCheckPath"></a>

```typescript
public readonly healthCheckPath: string;
```

- *Type:* string

Path to API Route Handler that returns HTTP 200 to ensure compute health.

Used by the ALB target group and the ECS container health check, both of
which have to be able to tell a running task from a wedged one.

Give the path as your app routes it, without your app's `basePath` —
cdk-nextjs adds that prefix, since both checks hit the app directly.

---

*Example*

```typescript
// api/health/route.ts
import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json("");
}
```


##### `alb`<sup>Optional</sup> <a name="alb" id="cdk-nextjs.NextjsRegionalContainersProps.property.alb"></a>

```typescript
public readonly alb: IApplicationLoadBalancer;
```

- *Type:* aws-cdk-lib.aws_elasticloadbalancingv2.IApplicationLoadBalancer

Bring your own Application Load Balancer.

When provided, it is passed
directly to `ApplicationLoadBalancedFargateService`. If the ALB already
has a listener on port 80, call `removeAutoCreatedListener()` after
construction to avoid deployment failures.

---

##### `ecsCluster`<sup>Optional</sup> <a name="ecsCluster" id="cdk-nextjs.NextjsRegionalContainersProps.property.ecsCluster"></a>

```typescript
public readonly ecsCluster: ICluster;
```

- *Type:* aws-cdk-lib.aws_ecs.ICluster

Bring your own ECS cluster.

When provided, cdk-nextjs will skip creating
a new cluster and VPC gateway endpoints.

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsRegionalContainersProps.property.overrides"></a>

```typescript
public readonly overrides: NextjsRegionalContainersOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsRegionalContainersOverrides">NextjsRegionalContainersOverrides</a>

Override props of any construct.

---

### NextjsRegionalFunctionsConstructOverrides <a name="NextjsRegionalFunctionsConstructOverrides" id="cdk-nextjs.NextjsRegionalFunctionsConstructOverrides"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsRegionalFunctionsConstructOverrides.Initializer"></a>

```typescript
import { NextjsRegionalFunctionsConstructOverrides } from 'cdk-nextjs'

const nextjsRegionalFunctionsConstructOverrides: NextjsRegionalFunctionsConstructOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsConstructOverrides.property.nextjsBuildProps">nextjsBuildProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsBuildProps">OptionalNextjsBuildProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsConstructOverrides.property.nextjsCacheProps">nextjsCacheProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsCacheProps">OptionalNextjsCacheProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsConstructOverrides.property.nextjsPostDeployProps">nextjsPostDeployProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsPostDeployProps">OptionalNextjsPostDeployProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsConstructOverrides.property.nextjsStaticAssetsProps">nextjsStaticAssetsProps</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssetsProps">NextjsStaticAssetsProps</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsConstructOverrides.property.nextjsApiProps">nextjsApiProps</a></code> | <code><a href="#cdk-nextjs.OptionalNextjsApiProps">OptionalNextjsApiProps</a></code> | *No description.* |

---

##### `nextjsBuildProps`<sup>Optional</sup> <a name="nextjsBuildProps" id="cdk-nextjs.NextjsRegionalFunctionsConstructOverrides.property.nextjsBuildProps"></a>

```typescript
public readonly nextjsBuildProps: OptionalNextjsBuildProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsBuildProps">OptionalNextjsBuildProps</a>

---

##### `nextjsCacheProps`<sup>Optional</sup> <a name="nextjsCacheProps" id="cdk-nextjs.NextjsRegionalFunctionsConstructOverrides.property.nextjsCacheProps"></a>

```typescript
public readonly nextjsCacheProps: OptionalNextjsCacheProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsCacheProps">OptionalNextjsCacheProps</a>

---

##### `nextjsPostDeployProps`<sup>Optional</sup> <a name="nextjsPostDeployProps" id="cdk-nextjs.NextjsRegionalFunctionsConstructOverrides.property.nextjsPostDeployProps"></a>

```typescript
public readonly nextjsPostDeployProps: OptionalNextjsPostDeployProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsPostDeployProps">OptionalNextjsPostDeployProps</a>

---

##### `nextjsStaticAssetsProps`<sup>Optional</sup> <a name="nextjsStaticAssetsProps" id="cdk-nextjs.NextjsRegionalFunctionsConstructOverrides.property.nextjsStaticAssetsProps"></a>

```typescript
public readonly nextjsStaticAssetsProps: NextjsStaticAssetsProps;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssetsProps">NextjsStaticAssetsProps</a>

---

##### `nextjsApiProps`<sup>Optional</sup> <a name="nextjsApiProps" id="cdk-nextjs.NextjsRegionalFunctionsConstructOverrides.property.nextjsApiProps"></a>

```typescript
public readonly nextjsApiProps: OptionalNextjsApiProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalNextjsApiProps">OptionalNextjsApiProps</a>

---

### NextjsRegionalFunctionsOverrides <a name="NextjsRegionalFunctionsOverrides" id="cdk-nextjs.NextjsRegionalFunctionsOverrides"></a>

Overrides for `NextjsRegionalFunctions`.

Overrides are lower level than
props and are passed directly to CDK Constructs giving you more control. It's
recommended to use caution and review source code so you know how they're used.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsRegionalFunctionsOverrides.Initializer"></a>

```typescript
import { NextjsRegionalFunctionsOverrides } from 'cdk-nextjs'

const nextjsRegionalFunctionsOverrides: NextjsRegionalFunctionsOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsOverrides.property.nextjsCache">nextjsCache</a></code> | <code><a href="#cdk-nextjs.NextjsCacheOverrides">NextjsCacheOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsOverrides.property.nextjsPostDeploy">nextjsPostDeploy</a></code> | <code><a href="#cdk-nextjs.NextjsPostDeployOverrides">NextjsPostDeployOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsOverrides.property.nextjsStaticAssets">nextjsStaticAssets</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssetsOverrides">NextjsStaticAssetsOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsOverrides.property.nextjsApi">nextjsApi</a></code> | <code><a href="#cdk-nextjs.NextjsApiOverrides">NextjsApiOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsOverrides.property.nextjsFunctions">nextjsFunctions</a></code> | <code><a href="#cdk-nextjs.NextjsFunctionsOverrides">NextjsFunctionsOverrides</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsOverrides.property.nextjsRegionalFunctions">nextjsRegionalFunctions</a></code> | <code><a href="#cdk-nextjs.NextjsRegionalFunctionsConstructOverrides">NextjsRegionalFunctionsConstructOverrides</a></code> | *No description.* |

---

##### `nextjsCache`<sup>Optional</sup> <a name="nextjsCache" id="cdk-nextjs.NextjsRegionalFunctionsOverrides.property.nextjsCache"></a>

```typescript
public readonly nextjsCache: NextjsCacheOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsCacheOverrides">NextjsCacheOverrides</a>

---

##### `nextjsPostDeploy`<sup>Optional</sup> <a name="nextjsPostDeploy" id="cdk-nextjs.NextjsRegionalFunctionsOverrides.property.nextjsPostDeploy"></a>

```typescript
public readonly nextjsPostDeploy: NextjsPostDeployOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsPostDeployOverrides">NextjsPostDeployOverrides</a>

---

##### `nextjsStaticAssets`<sup>Optional</sup> <a name="nextjsStaticAssets" id="cdk-nextjs.NextjsRegionalFunctionsOverrides.property.nextjsStaticAssets"></a>

```typescript
public readonly nextjsStaticAssets: NextjsStaticAssetsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssetsOverrides">NextjsStaticAssetsOverrides</a>

---

##### `nextjsApi`<sup>Optional</sup> <a name="nextjsApi" id="cdk-nextjs.NextjsRegionalFunctionsOverrides.property.nextjsApi"></a>

```typescript
public readonly nextjsApi: NextjsApiOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsApiOverrides">NextjsApiOverrides</a>

---

##### `nextjsFunctions`<sup>Optional</sup> <a name="nextjsFunctions" id="cdk-nextjs.NextjsRegionalFunctionsOverrides.property.nextjsFunctions"></a>

```typescript
public readonly nextjsFunctions: NextjsFunctionsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsFunctionsOverrides">NextjsFunctionsOverrides</a>

---

##### `nextjsRegionalFunctions`<sup>Optional</sup> <a name="nextjsRegionalFunctions" id="cdk-nextjs.NextjsRegionalFunctionsOverrides.property.nextjsRegionalFunctions"></a>

```typescript
public readonly nextjsRegionalFunctions: NextjsRegionalFunctionsConstructOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsRegionalFunctionsConstructOverrides">NextjsRegionalFunctionsConstructOverrides</a>

---

### NextjsRegionalFunctionsProps <a name="NextjsRegionalFunctionsProps" id="cdk-nextjs.NextjsRegionalFunctionsProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsRegionalFunctionsProps.Initializer"></a>

```typescript
import { NextjsRegionalFunctionsProps } from 'cdk-nextjs'

const nextjsRegionalFunctionsProps: NextjsRegionalFunctionsProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsProps.property.buildDirectory">buildDirectory</a></code> | <code>string</code> | Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. This is where {@link NextjsBaseProps.buildCommand} is run. |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsProps.property.basePath">basePath</a></code> | <code>string</code> | Prefix to the URI path the app will be served at. |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsProps.property.buildCommand">buildCommand</a></code> | <code>string</code> | Command to generate optimized version of your Next.js app in container; |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for cache storage. |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | Bring your own DynamoDB table for revalidation metadata. |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsProps.property.skipBuild">skipBuild</a></code> | <code>boolean</code> | Skips running `next build`. |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for static assets. |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsProps.property.vpc">vpc</a></code> | <code>aws-cdk-lib.aws_ec2.IVpc</code> | Bring your own VPC. |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsProps.property.functionGroups">functionGroups</a></code> | <code><a href="#cdk-nextjs.NextjsFunctionGroup">NextjsFunctionGroup</a>[]</code> | Package sets of routes into separate Lambda functions, each fronted by its own API Gateway resources. |
| <code><a href="#cdk-nextjs.NextjsRegionalFunctionsProps.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsRegionalFunctionsOverrides">NextjsRegionalFunctionsOverrides</a></code> | Override props of any construct. |

---

##### `buildDirectory`<sup>Required</sup> <a name="buildDirectory" id="cdk-nextjs.NextjsRegionalFunctionsProps.property.buildDirectory"></a>

```typescript
public readonly buildDirectory: string;
```

- *Type:* string

Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. This is where {@link NextjsBaseProps.buildCommand} is run.

---

*Example*

```typescript
join(import.meta.dirname, "..", "web") or "/path/to/nextjs/app"
```


##### `basePath`<sup>Optional</sup> <a name="basePath" id="cdk-nextjs.NextjsRegionalFunctionsProps.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string

Prefix to the URI path the app will be served at.

Also namespaces the
static assets in S3, so it doubles as a way to host multiple apps or
branches out of one bucket.

How this relates to the `basePath` in your app's `next.config.js` depends
on the construct, and synth fails on a combination that can't serve the
app:

- `NextjsGlobalFunctions`/`NextjsGlobalWebFunctions`/`NextjsGlobalContainers`: leave this unset and it
  follows your app's `basePath`, which is what you want — CloudFront serves
  static assets from S3 using the request path as the object key, so the two
  have to be identical and a mismatch 404s all of them. Setting a different
  value throws.
- `NextjsRegionalFunctions`: leave this unset and it follows your app's
  `basePath` minus the prefix API Gateway strips before matching resources —
  the stage (`deployOptions.stageName`, default `prod`), or the base path
  mapping of a custom domain set in `restApiProps.domainName`. So
  `basePath: "/prod"` mounts at the root, `"/prod/base"` under `base`, and
  `"/docs"` behind a custom domain mapped at the root under `docs`. On the
  execute-api endpoint an app `basePath` that doesn't start with the stage
  warns, since its links will miss the stage. If you set this, the app's
  `basePath` must end with it. A domain attached later with
  `addDomainName()` is not seen at synth; set this explicitly then — to
  `"/"` when that domain's base path mapping strips your app's whole
  `basePath`, which mounts every resource at the root.
- `NextjsRegionalContainers`: only namespaces the S3 bucket. The ALB sends
  every path to the container, which serves its own static assets, so this
  is unconstrained.

---

*Example*

```typescript
"/my-base-path"
```


##### `buildCommand`<sup>Optional</sup> <a name="buildCommand" id="cdk-nextjs.NextjsRegionalFunctionsProps.property.buildCommand"></a>

```typescript
public readonly buildCommand: string;
```

- *Type:* string
- *Default:* "npm run build"

Command to generate optimized version of your Next.js app in container;

---

##### `cacheBucket`<sup>Optional</sup> <a name="cacheBucket" id="cdk-nextjs.NextjsRegionalFunctionsProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for cache storage.

When provided, cdk-nextjs
will use this bucket instead of creating a new one.

The bucket must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes every object under a top-level prefix other than
the current `buildId/`, which includes every other deployment's cache.

---

##### `revalidationTable`<sup>Optional</sup> <a name="revalidationTable" id="cdk-nextjs.NextjsRegionalFunctionsProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

Bring your own DynamoDB table for revalidation metadata.

When provided,
cdk-nextjs will use this table instead of creating a new one. The table
must have `pk` (String) as partition key and `sk` (String) as sort key.
Enable TTL on its `ttl` attribute too: each tag revalidation writes a
revalidation log row that expires through it, and without TTL those rows
accumulate.

The table must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes the entries of the build it last recorded in the
table, which with a shared table is another deployment's live build.

---

##### `skipBuild`<sup>Optional</sup> <a name="skipBuild" id="cdk-nextjs.NextjsRegionalFunctionsProps.property.skipBuild"></a>

```typescript
public readonly skipBuild: boolean;
```

- *Type:* boolean
- *Default:* false

Skips running `next build`.

If `true`, you are responsible for running
`next build` before this construct is synthesized.

---

##### `staticAssetsBucket`<sup>Optional</sup> <a name="staticAssetsBucket" id="cdk-nextjs.NextjsRegionalFunctionsProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for static assets.

When provided, cdk-nextjs
will deploy static assets to this bucket instead of creating a new one.

Unlike `cacheBucket`, this one can be shared, but only between deployments
with different `basePath`s (so different S3 key prefixes). Pruning only
touches `<basePath>/_next/`, so it leaves the others' assets alone. Two
deployments under the same prefix overwrite each other's `public/` files
and prune each other's `_next/` assets once they are past the prune
TTL (30 days by default).

---

##### `vpc`<sup>Optional</sup> <a name="vpc" id="cdk-nextjs.NextjsRegionalFunctionsProps.property.vpc"></a>

```typescript
public readonly vpc: IVpc;
```

- *Type:* aws-cdk-lib.aws_ec2.IVpc

Bring your own VPC.

If provided, will be passed via overrides to the ECS Cluster (for container-based constructs)
or to the Lambda function (for function-based constructs).
If not provided, ECS Cluster will create a VPC automatically for containers,
and Lambda functions will run outside a VPC.

---

##### `functionGroups`<sup>Optional</sup> <a name="functionGroups" id="cdk-nextjs.NextjsRegionalFunctionsProps.property.functionGroups"></a>

```typescript
public readonly functionGroups: NextjsFunctionGroup[];
```

- *Type:* <a href="#cdk-nextjs.NextjsFunctionGroup">NextjsFunctionGroup</a>[]
- *Default:* one function serves every route

Package sets of routes into separate Lambda functions, each fronted by its own API Gateway resources.

Reach for this when a single function exceeds Lambda's 250 MB unzipped
limit — cdk-nextjs throws at synth with the measured size when it does. It is
not a performance or isolation feature: every group ships the same Next.js
runtime, so splitting only moves route-local code.

> [NextjsFunctionGroup for the pattern grammar and its limits. API Gateway
could express more than CloudFront can, but the grammar is deliberately the
same in both so switching deployment type never regroups routes.](NextjsFunctionGroup for the pattern grammar and its limits. API Gateway
could express more than CloudFront can, but the grammar is deliberately the
same in both so switching deployment type never regroups routes.)

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsRegionalFunctionsProps.property.overrides"></a>

```typescript
public readonly overrides: NextjsRegionalFunctionsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsRegionalFunctionsOverrides">NextjsRegionalFunctionsOverrides</a>

Override props of any construct.

---

### NextjsStaticAssetsOverrides <a name="NextjsStaticAssetsOverrides" id="cdk-nextjs.NextjsStaticAssetsOverrides"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsStaticAssetsOverrides.Initializer"></a>

```typescript
import { NextjsStaticAssetsOverrides } from 'cdk-nextjs'

const nextjsStaticAssetsOverrides: NextjsStaticAssetsOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsStaticAssetsOverrides.property.bucketDeploymentProps">bucketDeploymentProps</a></code> | <code>aws-cdk-lib.aws_s3_deployment.BucketDeploymentProps</code> | Applied to every upload (`public/`, `_next/static/` and `_next/static/service-worker/`), except that the two `_next/static` uploads always keep the `Cache-Control` Next.js sends for them. So a `cacheControl` here sets the header for `public/` files only, while anything else, such as a `distribution` to invalidate, applies to each upload in turn. |
| <code><a href="#cdk-nextjs.NextjsStaticAssetsOverrides.property.bucketProps">bucketProps</a></code> | <code>aws-cdk-lib.aws_s3.BucketProps</code> | *No description.* |

---

##### `bucketDeploymentProps`<sup>Optional</sup> <a name="bucketDeploymentProps" id="cdk-nextjs.NextjsStaticAssetsOverrides.property.bucketDeploymentProps"></a>

```typescript
public readonly bucketDeploymentProps: BucketDeploymentProps;
```

- *Type:* aws-cdk-lib.aws_s3_deployment.BucketDeploymentProps

Applied to every upload (`public/`, `_next/static/` and `_next/static/service-worker/`), except that the two `_next/static` uploads always keep the `Cache-Control` Next.js sends for them. So a `cacheControl` here sets the header for `public/` files only, while anything else, such as a `distribution` to invalidate, applies to each upload in turn.

`sources` and `destinationBucket`, which the type requires, are ignored:
the uploads are always the build's assets, to the bucket CloudFront and
API Gateway read from (pass `bucket` to bring your own). `prune: true` and
`retainOnDelete: false` are rejected, since each would break the other
uploads.

---

##### `bucketProps`<sup>Optional</sup> <a name="bucketProps" id="cdk-nextjs.NextjsStaticAssetsOverrides.property.bucketProps"></a>

```typescript
public readonly bucketProps: BucketProps;
```

- *Type:* aws-cdk-lib.aws_s3.BucketProps

---

### NextjsStaticAssetsProps <a name="NextjsStaticAssetsProps" id="cdk-nextjs.NextjsStaticAssetsProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsStaticAssetsProps.Initializer"></a>

```typescript
import { NextjsStaticAssetsProps } from 'cdk-nextjs'

const nextjsStaticAssetsProps: NextjsStaticAssetsProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsStaticAssetsProps.property.buildDirectory">buildDirectory</a></code> | <code>string</code> | Directory where the Next.js application is located. This should contain the .next directory and other build artifacts. |
| <code><a href="#cdk-nextjs.NextjsStaticAssetsProps.property.buildId">buildId</a></code> | <code>string</code> | Build ID from NextjsBuild to track asset versions. |
| <code><a href="#cdk-nextjs.NextjsStaticAssetsProps.property.basePath">basePath</a></code> | <code>string</code> | Prefix to the URI path the app will be served at. |
| <code><a href="#cdk-nextjs.NextjsStaticAssetsProps.property.bucket">bucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for static assets. |
| <code><a href="#cdk-nextjs.NextjsStaticAssetsProps.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsStaticAssetsOverrides">NextjsStaticAssetsOverrides</a></code> | *No description.* |

---

##### `buildDirectory`<sup>Required</sup> <a name="buildDirectory" id="cdk-nextjs.NextjsStaticAssetsProps.property.buildDirectory"></a>

```typescript
public readonly buildDirectory: string;
```

- *Type:* string

Directory where the Next.js application is located. This should contain the .next directory and other build artifacts.

---

##### `buildId`<sup>Required</sup> <a name="buildId" id="cdk-nextjs.NextjsStaticAssetsProps.property.buildId"></a>

```typescript
public readonly buildId: string;
```

- *Type:* string

Build ID from NextjsBuild to track asset versions.

---

##### `basePath`<sup>Optional</sup> <a name="basePath" id="cdk-nextjs.NextjsStaticAssetsProps.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string

Prefix to the URI path the app will be served at.

---

*Example*

```typescript
"/my-base-path"
```


##### `bucket`<sup>Optional</sup> <a name="bucket" id="cdk-nextjs.NextjsStaticAssetsProps.property.bucket"></a>

```typescript
public readonly bucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for static assets.

When provided, cdk-nextjs
will skip creating a new bucket and deploy assets to this bucket instead.
Can be shared only between deployments with different `basePath`s (S3 key
prefixes): pruning is scoped to `<basePath>/_next/`, but two deployments
under the same prefix overwrite each other's `public/` files and prune each
other's older `_next/` assets.

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsStaticAssetsProps.property.overrides"></a>

```typescript
public readonly overrides: NextjsStaticAssetsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsStaticAssetsOverrides">NextjsStaticAssetsOverrides</a>

---

### NextjsWebFunctionGroup <a name="NextjsWebFunctionGroup" id="cdk-nextjs.NextjsWebFunctionGroup"></a>

A set of routes to package into their own Web Function.

The same pattern
grammar and limits as `NextjsFunctionGroup`; only the overrides differ.

A Web Function's package can be 512 MB unzipped, twice an Event Function's,
and memory is fixed at 2 GB, so a group is rarely needed for size and can't
be sized differently. Its overrides can still give it its own timeout,
concurrency per environment or environment variables.

> [NextjsFunctionGroup](NextjsFunctionGroup)

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsWebFunctionGroup.Initializer"></a>

```typescript
import { NextjsWebFunctionGroup } from 'cdk-nextjs'

const nextjsWebFunctionGroup: NextjsWebFunctionGroup = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsWebFunctionGroup.property.name">name</a></code> | <code>string</code> | Group name. |
| <code><a href="#cdk-nextjs.NextjsWebFunctionGroup.property.routes">routes</a></code> | <code>string[]</code> | Path patterns this group owns; |
| <code><a href="#cdk-nextjs.NextjsWebFunctionGroup.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsWebFunctionsOverrides">NextjsWebFunctionsOverrides</a></code> | Per-group overrides, merged over the construct-wide `overrides`. |

---

##### `name`<sup>Required</sup> <a name="name" id="cdk-nextjs.NextjsWebFunctionGroup.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Group name.

Becomes a construct id and part of the Web Function name, so
it must match `/^[a-zA-Z0-9-]+$/`. `default` is reserved.

---

##### `routes`<sup>Required</sup> <a name="routes" id="cdk-nextjs.NextjsWebFunctionGroup.property.routes"></a>

```typescript
public readonly routes: string[];
```

- *Type:* string[]

Path patterns this group owns;

see `NextjsFunctionGroup`.

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsWebFunctionGroup.property.overrides"></a>

```typescript
public readonly overrides: NextjsWebFunctionsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsWebFunctionsOverrides">NextjsWebFunctionsOverrides</a>

Per-group overrides, merged over the construct-wide `overrides`.

---

### NextjsWebFunctionGroupResources <a name="NextjsWebFunctionGroupResources" id="cdk-nextjs.NextjsWebFunctionGroupResources"></a>

One deployed function group: its Web Function, its endpoint, its routes.

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsWebFunctionGroupResources.Initializer"></a>

```typescript
import { NextjsWebFunctionGroupResources } from 'cdk-nextjs'

const nextjsWebFunctionGroupResources: NextjsWebFunctionGroupResources = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsWebFunctionGroupResources.property.endpoint">endpoint</a></code> | <code>aws-cdk-lib.aws_lambda.WebFunctionEndpoint</code> | The IAM-authorized endpoint CloudFront reaches the function through. |
| <code><a href="#cdk-nextjs.NextjsWebFunctionGroupResources.property.name">name</a></code> | <code>string</code> | Group name; |
| <code><a href="#cdk-nextjs.NextjsWebFunctionGroupResources.property.role">role</a></code> | <code>aws-cdk-lib.aws_iam.IRole</code> | The Web Function's execution role. |
| <code><a href="#cdk-nextjs.NextjsWebFunctionGroupResources.property.routes">routes</a></code> | <code>string[]</code> | Route templates packaged into this function, as the adapter assigned them. |
| <code><a href="#cdk-nextjs.NextjsWebFunctionGroupResources.property.webFunction">webFunction</a></code> | <code>aws-cdk-lib.aws_lambda.WebFunction</code> | *No description.* |

---

##### `endpoint`<sup>Required</sup> <a name="endpoint" id="cdk-nextjs.NextjsWebFunctionGroupResources.property.endpoint"></a>

```typescript
public readonly endpoint: WebFunctionEndpoint;
```

- *Type:* aws-cdk-lib.aws_lambda.WebFunctionEndpoint

The IAM-authorized endpoint CloudFront reaches the function through.

---

##### `name`<sup>Required</sup> <a name="name" id="cdk-nextjs.NextjsWebFunctionGroupResources.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Group name;

`default` for the implicit catch-all group.

---

##### `role`<sup>Required</sup> <a name="role" id="cdk-nextjs.NextjsWebFunctionGroupResources.property.role"></a>

```typescript
public readonly role: IRole;
```

- *Type:* aws-cdk-lib.aws_iam.IRole

The Web Function's execution role.

---

##### `routes`<sup>Required</sup> <a name="routes" id="cdk-nextjs.NextjsWebFunctionGroupResources.property.routes"></a>

```typescript
public readonly routes: string[];
```

- *Type:* string[]

Route templates packaged into this function, as the adapter assigned them.

Empty for the default group is normal in a heavily split app.

---

##### `webFunction`<sup>Required</sup> <a name="webFunction" id="cdk-nextjs.NextjsWebFunctionGroupResources.property.webFunction"></a>

```typescript
public readonly webFunction: WebFunction;
```

- *Type:* aws-cdk-lib.aws_lambda.WebFunction

---

### NextjsWebFunctionsOverrides <a name="NextjsWebFunctionsOverrides" id="cdk-nextjs.NextjsWebFunctionsOverrides"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsWebFunctionsOverrides.Initializer"></a>

```typescript
import { NextjsWebFunctionsOverrides } from 'cdk-nextjs'

const nextjsWebFunctionsOverrides: NextjsWebFunctionsOverrides = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsWebFunctionsOverrides.property.webFunctionProps">webFunctionProps</a></code> | <code><a href="#cdk-nextjs.OptionalWebFunctionProps">OptionalWebFunctionProps</a></code> | Props for the Web Function, with its default endpoint's settings under `defaultEndpoint`, as on the `WebFunction` construct. |

---

##### `webFunctionProps`<sup>Optional</sup> <a name="webFunctionProps" id="cdk-nextjs.NextjsWebFunctionsOverrides.property.webFunctionProps"></a>

```typescript
public readonly webFunctionProps: OptionalWebFunctionProps;
```

- *Type:* <a href="#cdk-nextjs.OptionalWebFunctionProps">OptionalWebFunctionProps</a>

Props for the Web Function, with its default endpoint's settings under `defaultEndpoint`, as on the `WebFunction` construct.

Construct-wide (`NextjsWebFunctionsProps.overrides`), these apply to every
function group's Web Function, except the props that identify one
function: `webFunctionName`, `code` and `entryPoint` apply to the `default`
group only, as on `NextjsFunctionsOverrides.functionProps`. Set those per
group, in the group's own `overrides`.

Two props can't be changed, since CloudFront could no longer reach the
function safely: `defaultEndpointAuth` stays `IAM_AUTH`, and
`defaultEndpoint.endpointLocation` stays `homeRegion()`. Synth fails on
an override that asks for anything else.

---

### NextjsWebFunctionsProps <a name="NextjsWebFunctionsProps" id="cdk-nextjs.NextjsWebFunctionsProps"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.NextjsWebFunctionsProps.Initializer"></a>

```typescript
import { NextjsWebFunctionsProps } from 'cdk-nextjs'

const nextjsWebFunctionsProps: NextjsWebFunctionsProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.NextjsWebFunctionsProps.property.buildId">buildId</a></code> | <code>string</code> | Build ID for cache key prefixing. |
| <code><a href="#cdk-nextjs.NextjsWebFunctionsProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | S3 bucket for cache storage. |
| <code><a href="#cdk-nextjs.NextjsWebFunctionsProps.property.nextjsType">nextjsType</a></code> | <code><a href="#cdk-nextjs.NextjsType">NextjsType</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsWebFunctionsProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | DynamoDB table for revalidation metadata. |
| <code><a href="#cdk-nextjs.NextjsWebFunctionsProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | S3 bucket holding `.next/static` and `public`. On every type but `NextjsRegionalContainers` the runtime reads it: its image optimizer fetches the bytes of every non-absolute `<Image>` from S3, since they are deliberately not in the deployment package, and so does a rewrite that lands on a `public/` file. `NextjsRegionalContainers` carries both in its image, so it gets neither the bucket's environment nor read access to it. Read access is scoped to `staticAssetsKeyPrefix`. |
| <code><a href="#cdk-nextjs.NextjsWebFunctionsProps.property.staticAssetsKeyPrefix">staticAssetsKeyPrefix</a></code> | <code>string</code> | Key prefix the assets were uploaded under, so the image optimizer can rebuild the same keys. |
| <code><a href="#cdk-nextjs.NextjsWebFunctionsProps.property.deploymentRoots">deploymentRoots</a></code> | <code><a href="#cdk-nextjs.NextjsDeploymentRoot">NextjsDeploymentRoot</a>[]</code> | The staged deployment roots, one per function group, `default` among them. |
| <code><a href="#cdk-nextjs.NextjsWebFunctionsProps.property.functionGroups">functionGroups</a></code> | <code><a href="#cdk-nextjs.NextjsWebFunctionGroup">NextjsWebFunctionGroup</a>[]</code> | Per-group configuration, keyed by name against {@link deploymentRoots}. |
| <code><a href="#cdk-nextjs.NextjsWebFunctionsProps.property.overrides">overrides</a></code> | <code><a href="#cdk-nextjs.NextjsWebFunctionsOverrides">NextjsWebFunctionsOverrides</a></code> | *No description.* |

---

##### `buildId`<sup>Required</sup> <a name="buildId" id="cdk-nextjs.NextjsWebFunctionsProps.property.buildId"></a>

```typescript
public readonly buildId: string;
```

- *Type:* string

Build ID for cache key prefixing.

---

##### `cacheBucket`<sup>Required</sup> <a name="cacheBucket" id="cdk-nextjs.NextjsWebFunctionsProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

S3 bucket for cache storage.

---

##### `nextjsType`<sup>Required</sup> <a name="nextjsType" id="cdk-nextjs.NextjsWebFunctionsProps.property.nextjsType"></a>

```typescript
public readonly nextjsType: NextjsType;
```

- *Type:* <a href="#cdk-nextjs.NextjsType">NextjsType</a>

---

##### `revalidationTable`<sup>Required</sup> <a name="revalidationTable" id="cdk-nextjs.NextjsWebFunctionsProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

DynamoDB table for revalidation metadata.

---

##### `staticAssetsBucket`<sup>Required</sup> <a name="staticAssetsBucket" id="cdk-nextjs.NextjsWebFunctionsProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

S3 bucket holding `.next/static` and `public`. On every type but `NextjsRegionalContainers` the runtime reads it: its image optimizer fetches the bytes of every non-absolute `<Image>` from S3, since they are deliberately not in the deployment package, and so does a rewrite that lands on a `public/` file. `NextjsRegionalContainers` carries both in its image, so it gets neither the bucket's environment nor read access to it. Read access is scoped to `staticAssetsKeyPrefix`.

---

##### `staticAssetsKeyPrefix`<sup>Optional</sup> <a name="staticAssetsKeyPrefix" id="cdk-nextjs.NextjsWebFunctionsProps.property.staticAssetsKeyPrefix"></a>

```typescript
public readonly staticAssetsKeyPrefix: string;
```

- *Type:* string

Key prefix the assets were uploaded under, so the image optimizer can rebuild the same keys.

> [NextjsStaticAssets.keyPrefix](NextjsStaticAssets.keyPrefix)

---

##### `deploymentRoots`<sup>Required</sup> <a name="deploymentRoots" id="cdk-nextjs.NextjsWebFunctionsProps.property.deploymentRoots"></a>

```typescript
public readonly deploymentRoots: NextjsDeploymentRoot[];
```

- *Type:* <a href="#cdk-nextjs.NextjsDeploymentRoot">NextjsDeploymentRoot</a>[]

The staged deployment roots, one per function group, `default` among them.

> [NextjsBuild.deploymentRoots](NextjsBuild.deploymentRoots)

---

##### `functionGroups`<sup>Optional</sup> <a name="functionGroups" id="cdk-nextjs.NextjsWebFunctionsProps.property.functionGroups"></a>

```typescript
public readonly functionGroups: NextjsWebFunctionGroup[];
```

- *Type:* <a href="#cdk-nextjs.NextjsWebFunctionGroup">NextjsWebFunctionGroup</a>[]

Per-group configuration, keyed by name against {@link deploymentRoots}.

Routes come from the build; this only carries `overrides`.

---

##### `overrides`<sup>Optional</sup> <a name="overrides" id="cdk-nextjs.NextjsWebFunctionsProps.property.overrides"></a>

```typescript
public readonly overrides: NextjsWebFunctionsOverrides;
```

- *Type:* <a href="#cdk-nextjs.NextjsWebFunctionsOverrides">NextjsWebFunctionsOverrides</a>

---

### OptionalApplicationLoadBalancedTaskImageOptions <a name="OptionalApplicationLoadBalancedTaskImageOptions" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions"></a>

OptionalApplicationLoadBalancedTaskImageOptions.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.Initializer"></a>

```typescript
import { OptionalApplicationLoadBalancedTaskImageOptions } from 'cdk-nextjs'

const optionalApplicationLoadBalancedTaskImageOptions: OptionalApplicationLoadBalancedTaskImageOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.command">command</a></code> | <code>string[]</code> | The command that's passed to the container. |
| <code><a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.containerName">containerName</a></code> | <code>string</code> | The container name value to be specified in the task definition. |
| <code><a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.containerPort">containerPort</a></code> | <code>number</code> | The port number on the container that is bound to the user-specified or automatically assigned host port. |
| <code><a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.dockerLabels">dockerLabels</a></code> | <code>{[ key: string ]: string}</code> | A key/value map of labels to add to the container. |
| <code><a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.enableLogging">enableLogging</a></code> | <code>boolean</code> | Flag to indicate whether to enable logging. |
| <code><a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.entryPoint">entryPoint</a></code> | <code>string[]</code> | The entry point that's passed to the container. |
| <code><a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.environment">environment</a></code> | <code>{[ key: string ]: string}</code> | The environment variables to pass to the container. |
| <code><a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.executionRole">executionRole</a></code> | <code>aws-cdk-lib.aws_iam.IRole</code> | The name of the task execution IAM role that grants the Amazon ECS container agent permission to call AWS APIs on your behalf. |
| <code><a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.family">family</a></code> | <code>string</code> | The name of a family that this task definition is registered to. |
| <code><a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.image">image</a></code> | <code>aws-cdk-lib.aws_ecs.ContainerImage</code> | The image used to start a container. |
| <code><a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.logDriver">logDriver</a></code> | <code>aws-cdk-lib.aws_ecs.LogDriver</code> | The log driver to use. |
| <code><a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.secrets">secrets</a></code> | <code>{[ key: string ]: aws-cdk-lib.aws_ecs.Secret}</code> | The secret to expose to the container as an environment variable. |
| <code><a href="#cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.taskRole">taskRole</a></code> | <code>aws-cdk-lib.aws_iam.IRole</code> | The name of the task IAM role that grants containers in the task permission to call AWS APIs on your behalf. |

---

##### `command`<sup>Optional</sup> <a name="command" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.command"></a>

```typescript
public readonly command: string[];
```

- *Type:* string[]
- *Default:* none

The command that's passed to the container.

If there are multiple arguments, make sure that each argument is a separated string in the array.

This parameter maps to `Cmd` in the [Create a container](https://docs.docker.com/engine/api/v1.38/#operation/ContainerCreate) section
of the [Docker Remote API](https://docs.docker.com/engine/api/v1.38/) and the `COMMAND` parameter to
[docker run](https://docs.docker.com/engine/reference/commandline/run/).

For more information about the Docker `CMD` parameter, see https://docs.docker.com/engine/reference/builder/#cmd.

---

##### `containerName`<sup>Optional</sup> <a name="containerName" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.containerName"></a>

```typescript
public readonly containerName: string;
```

- *Type:* string
- *Default:* none

The container name value to be specified in the task definition.

---

##### `containerPort`<sup>Optional</sup> <a name="containerPort" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.containerPort"></a>

```typescript
public readonly containerPort: number;
```

- *Type:* number
- *Default:* 80

The port number on the container that is bound to the user-specified or automatically assigned host port.

If you are using containers in a task with the awsvpc or host network mode, exposed ports should be specified using containerPort.
If you are using containers in a task with the bridge network mode and you specify a container port and not a host port,
your container automatically receives a host port in the ephemeral port range.

Port mappings that are automatically assigned in this way do not count toward the 100 reserved ports limit of a container instance.

For more information, see
[hostPort](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PortMapping.html#ECS-Type-PortMapping-hostPort).

---

##### `dockerLabels`<sup>Optional</sup> <a name="dockerLabels" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.dockerLabels"></a>

```typescript
public readonly dockerLabels: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* No labels.

A key/value map of labels to add to the container.

---

##### `enableLogging`<sup>Optional</sup> <a name="enableLogging" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.enableLogging"></a>

```typescript
public readonly enableLogging: boolean;
```

- *Type:* boolean
- *Default:* true

Flag to indicate whether to enable logging.

---

##### `entryPoint`<sup>Optional</sup> <a name="entryPoint" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.entryPoint"></a>

```typescript
public readonly entryPoint: string[];
```

- *Type:* string[]
- *Default:* none

The entry point that's passed to the container.

This parameter maps to `Entrypoint` in the [Create a container](https://docs.docker.com/engine/api/v1.38/#operation/ContainerCreate) section
of the [Docker Remote API](https://docs.docker.com/engine/api/v1.38/) and the `--entrypoint` option to
[docker run](https://docs.docker.com/engine/reference/commandline/run/).

For more information about the Docker `ENTRYPOINT` parameter, see https://docs.docker.com/engine/reference/builder/#entrypoint.

---

##### `environment`<sup>Optional</sup> <a name="environment" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.environment"></a>

```typescript
public readonly environment: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* No environment variables.

The environment variables to pass to the container.

---

##### `executionRole`<sup>Optional</sup> <a name="executionRole" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.executionRole"></a>

```typescript
public readonly executionRole: IRole;
```

- *Type:* aws-cdk-lib.aws_iam.IRole
- *Default:* No value

The name of the task execution IAM role that grants the Amazon ECS container agent permission to call AWS APIs on your behalf.

---

##### `family`<sup>Optional</sup> <a name="family" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.family"></a>

```typescript
public readonly family: string;
```

- *Type:* string
- *Default:* Automatically generated name.

The name of a family that this task definition is registered to.

A family groups multiple versions of a task definition.

---

##### `image`<sup>Optional</sup> <a name="image" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.image"></a>

```typescript
public readonly image: ContainerImage;
```

- *Type:* aws-cdk-lib.aws_ecs.ContainerImage
- *Default:* none

The image used to start a container.

Image or taskDefinition must be specified, not both.

---

##### `logDriver`<sup>Optional</sup> <a name="logDriver" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.logDriver"></a>

```typescript
public readonly logDriver: LogDriver;
```

- *Type:* aws-cdk-lib.aws_ecs.LogDriver
- *Default:* AwsLogDriver if enableLogging is true

The log driver to use.

---

##### `secrets`<sup>Optional</sup> <a name="secrets" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.secrets"></a>

```typescript
public readonly secrets: {[ key: string ]: Secret};
```

- *Type:* {[ key: string ]: aws-cdk-lib.aws_ecs.Secret}
- *Default:* No secret environment variables.

The secret to expose to the container as an environment variable.

---

##### `taskRole`<sup>Optional</sup> <a name="taskRole" id="cdk-nextjs.OptionalApplicationLoadBalancedTaskImageOptions.property.taskRole"></a>

```typescript
public readonly taskRole: IRole;
```

- *Type:* aws-cdk-lib.aws_iam.IRole
- *Default:* A task role is automatically created for you.

The name of the task IAM role that grants containers in the task permission to call AWS APIs on your behalf.

---

### OptionalCloudFrontFunctionProps <a name="OptionalCloudFrontFunctionProps" id="cdk-nextjs.OptionalCloudFrontFunctionProps"></a>

OptionalCloudFrontFunctionProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalCloudFrontFunctionProps.Initializer"></a>

```typescript
import { OptionalCloudFrontFunctionProps } from 'cdk-nextjs'

const optionalCloudFrontFunctionProps: OptionalCloudFrontFunctionProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalCloudFrontFunctionProps.property.autoPublish">autoPublish</a></code> | <code>boolean</code> | A flag that determines whether to automatically publish the function to the LIVE stage when it’s created. |
| <code><a href="#cdk-nextjs.OptionalCloudFrontFunctionProps.property.code">code</a></code> | <code>aws-cdk-lib.aws_cloudfront.FunctionCode</code> | The source code of the function. |
| <code><a href="#cdk-nextjs.OptionalCloudFrontFunctionProps.property.comment">comment</a></code> | <code>string</code> | A comment to describe the function. |
| <code><a href="#cdk-nextjs.OptionalCloudFrontFunctionProps.property.functionName">functionName</a></code> | <code>string</code> | A name to identify the function. |
| <code><a href="#cdk-nextjs.OptionalCloudFrontFunctionProps.property.keyValueStore">keyValueStore</a></code> | <code>aws-cdk-lib.interfaces.aws_cloudfront.IKeyValueStoreRef</code> | The Key Value Store to associate with this function. |
| <code><a href="#cdk-nextjs.OptionalCloudFrontFunctionProps.property.runtime">runtime</a></code> | <code>aws-cdk-lib.aws_cloudfront.FunctionRuntime</code> | The runtime environment for the function. |

---

##### `autoPublish`<sup>Optional</sup> <a name="autoPublish" id="cdk-nextjs.OptionalCloudFrontFunctionProps.property.autoPublish"></a>

```typescript
public readonly autoPublish: boolean;
```

- *Type:* boolean
- *Default:* true

A flag that determines whether to automatically publish the function to the LIVE stage when it’s created.

---

##### `code`<sup>Optional</sup> <a name="code" id="cdk-nextjs.OptionalCloudFrontFunctionProps.property.code"></a>

```typescript
public readonly code: FunctionCode;
```

- *Type:* aws-cdk-lib.aws_cloudfront.FunctionCode

The source code of the function.

---

##### `comment`<sup>Optional</sup> <a name="comment" id="cdk-nextjs.OptionalCloudFrontFunctionProps.property.comment"></a>

```typescript
public readonly comment: string;
```

- *Type:* string
- *Default:* same as `functionName`

A comment to describe the function.

---

##### `functionName`<sup>Optional</sup> <a name="functionName" id="cdk-nextjs.OptionalCloudFrontFunctionProps.property.functionName"></a>

```typescript
public readonly functionName: string;
```

- *Type:* string
- *Default:* generated from the `id`

A name to identify the function.

---

##### `keyValueStore`<sup>Optional</sup> <a name="keyValueStore" id="cdk-nextjs.OptionalCloudFrontFunctionProps.property.keyValueStore"></a>

```typescript
public readonly keyValueStore: IKeyValueStoreRef;
```

- *Type:* aws-cdk-lib.interfaces.aws_cloudfront.IKeyValueStoreRef
- *Default:* no key value store is associated

The Key Value Store to associate with this function.

In order to associate a Key Value Store, the `runtime` must be
`cloudfront-js-2.0` or newer.

---

##### `runtime`<sup>Optional</sup> <a name="runtime" id="cdk-nextjs.OptionalCloudFrontFunctionProps.property.runtime"></a>

```typescript
public readonly runtime: FunctionRuntime;
```

- *Type:* aws-cdk-lib.aws_cloudfront.FunctionRuntime
- *Default:* FunctionRuntime.JS_2_0 if `keyValueStore` is specified or the `@aws-cdk/aws-cloudfront:defaultFunctionRuntimeV2_0` feature flag is enabled; otherwise, FunctionRuntime.JS_1_0.

The runtime environment for the function.

---

### OptionalClusterProps <a name="OptionalClusterProps" id="cdk-nextjs.OptionalClusterProps"></a>

OptionalClusterProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalClusterProps.Initializer"></a>

```typescript
import { OptionalClusterProps } from 'cdk-nextjs'

const optionalClusterProps: OptionalClusterProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalClusterProps.property.capacity">capacity</a></code> | <code>aws-cdk-lib.aws_ecs.AddCapacityOptions</code> | The ec2 capacity to add to the cluster. |
| <code><a href="#cdk-nextjs.OptionalClusterProps.property.clusterName">clusterName</a></code> | <code>string</code> | The name for the cluster. |
| <code><a href="#cdk-nextjs.OptionalClusterProps.property.containerInsights">containerInsights</a></code> | <code>boolean</code> | If true CloudWatch Container Insights will be enabled for the cluster. |
| <code><a href="#cdk-nextjs.OptionalClusterProps.property.containerInsightsV2">containerInsightsV2</a></code> | <code>aws-cdk-lib.aws_ecs.ContainerInsights</code> | The CloudWatch Container Insights configuration for the cluster. |
| <code><a href="#cdk-nextjs.OptionalClusterProps.property.defaultCloudMapNamespace">defaultCloudMapNamespace</a></code> | <code>aws-cdk-lib.aws_ecs.CloudMapNamespaceOptions</code> | The service discovery namespace created in this cluster. |
| <code><a href="#cdk-nextjs.OptionalClusterProps.property.enableFargateCapacityProviders">enableFargateCapacityProviders</a></code> | <code>boolean</code> | Whether to enable Fargate Capacity Providers. |
| <code><a href="#cdk-nextjs.OptionalClusterProps.property.executeCommandConfiguration">executeCommandConfiguration</a></code> | <code>aws-cdk-lib.aws_ecs.ExecuteCommandConfiguration</code> | The execute command configuration for the cluster. |
| <code><a href="#cdk-nextjs.OptionalClusterProps.property.managedStorageConfiguration">managedStorageConfiguration</a></code> | <code>aws-cdk-lib.aws_ecs.ManagedStorageConfiguration</code> | Encryption configuration for ECS Managed storage. |
| <code><a href="#cdk-nextjs.OptionalClusterProps.property.vpc">vpc</a></code> | <code>aws-cdk-lib.aws_ec2.IVpc</code> | The VPC where your ECS instances will be running or your ENIs will be deployed. |

---

##### `capacity`<sup>Optional</sup> <a name="capacity" id="cdk-nextjs.OptionalClusterProps.property.capacity"></a>

```typescript
public readonly capacity: AddCapacityOptions;
```

- *Type:* aws-cdk-lib.aws_ecs.AddCapacityOptions
- *Default:* no EC2 capacity will be added, you can use `addCapacity` to add capacity later.

The ec2 capacity to add to the cluster.

---

##### `clusterName`<sup>Optional</sup> <a name="clusterName" id="cdk-nextjs.OptionalClusterProps.property.clusterName"></a>

```typescript
public readonly clusterName: string;
```

- *Type:* string
- *Default:* CloudFormation-generated name

The name for the cluster.

---

##### ~~`containerInsights`~~<sup>Optional</sup> <a name="containerInsights" id="cdk-nextjs.OptionalClusterProps.property.containerInsights"></a>

- *Deprecated:* See {@link containerInsightsV2 }

```typescript
public readonly containerInsights: boolean;
```

- *Type:* boolean
- *Default:* Container Insights will be disabled for this cluster.

If true CloudWatch Container Insights will be enabled for the cluster.

---

##### `containerInsightsV2`<sup>Optional</sup> <a name="containerInsightsV2" id="cdk-nextjs.OptionalClusterProps.property.containerInsightsV2"></a>

```typescript
public readonly containerInsightsV2: ContainerInsights;
```

- *Type:* aws-cdk-lib.aws_ecs.ContainerInsights
- *Default:* {@link ContainerInsights.DISABLED } This may be overridden by ECS account level settings.

The CloudWatch Container Insights configuration for the cluster.

---

##### `defaultCloudMapNamespace`<sup>Optional</sup> <a name="defaultCloudMapNamespace" id="cdk-nextjs.OptionalClusterProps.property.defaultCloudMapNamespace"></a>

```typescript
public readonly defaultCloudMapNamespace: CloudMapNamespaceOptions;
```

- *Type:* aws-cdk-lib.aws_ecs.CloudMapNamespaceOptions
- *Default:* no service discovery namespace created, you can use `addDefaultCloudMapNamespace` to add a default service discovery namespace later.

The service discovery namespace created in this cluster.

---

##### `enableFargateCapacityProviders`<sup>Optional</sup> <a name="enableFargateCapacityProviders" id="cdk-nextjs.OptionalClusterProps.property.enableFargateCapacityProviders"></a>

```typescript
public readonly enableFargateCapacityProviders: boolean;
```

- *Type:* boolean
- *Default:* false

Whether to enable Fargate Capacity Providers.

---

##### `executeCommandConfiguration`<sup>Optional</sup> <a name="executeCommandConfiguration" id="cdk-nextjs.OptionalClusterProps.property.executeCommandConfiguration"></a>

```typescript
public readonly executeCommandConfiguration: ExecuteCommandConfiguration;
```

- *Type:* aws-cdk-lib.aws_ecs.ExecuteCommandConfiguration
- *Default:* no configuration will be provided.

The execute command configuration for the cluster.

---

##### `managedStorageConfiguration`<sup>Optional</sup> <a name="managedStorageConfiguration" id="cdk-nextjs.OptionalClusterProps.property.managedStorageConfiguration"></a>

```typescript
public readonly managedStorageConfiguration: ManagedStorageConfiguration;
```

- *Type:* aws-cdk-lib.aws_ecs.ManagedStorageConfiguration
- *Default:* no encryption will be applied.

Encryption configuration for ECS Managed storage.

---

##### `vpc`<sup>Optional</sup> <a name="vpc" id="cdk-nextjs.OptionalClusterProps.property.vpc"></a>

```typescript
public readonly vpc: IVpc;
```

- *Type:* aws-cdk-lib.aws_ec2.IVpc
- *Default:* creates a new VPC with two AZs

The VPC where your ECS instances will be running or your ENIs will be deployed.

---

### OptionalCustomResourceProps <a name="OptionalCustomResourceProps" id="cdk-nextjs.OptionalCustomResourceProps"></a>

OptionalCustomResourceProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalCustomResourceProps.Initializer"></a>

```typescript
import { OptionalCustomResourceProps } from 'cdk-nextjs'

const optionalCustomResourceProps: OptionalCustomResourceProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalCustomResourceProps.property.pascalCaseProperties">pascalCaseProperties</a></code> | <code>boolean</code> | Convert all property keys to pascal case. |
| <code><a href="#cdk-nextjs.OptionalCustomResourceProps.property.properties">properties</a></code> | <code>{[ key: string ]: any}</code> | Properties to pass to the Lambda. |
| <code><a href="#cdk-nextjs.OptionalCustomResourceProps.property.removalPolicy">removalPolicy</a></code> | <code>aws-cdk-lib.RemovalPolicy</code> | The policy to apply when this resource is removed from the application. |
| <code><a href="#cdk-nextjs.OptionalCustomResourceProps.property.resourceType">resourceType</a></code> | <code>string</code> | For custom resources, you can specify AWS::CloudFormation::CustomResource (the default) as the resource type, or you can specify your own resource type name. |
| <code><a href="#cdk-nextjs.OptionalCustomResourceProps.property.serviceTimeout">serviceTimeout</a></code> | <code>aws-cdk-lib.Duration</code> | The maximum time that can elapse before a custom resource operation times out. |
| <code><a href="#cdk-nextjs.OptionalCustomResourceProps.property.serviceToken">serviceToken</a></code> | <code>string</code> | The ARN of the provider which implements this custom resource type. |

---

##### `pascalCaseProperties`<sup>Optional</sup> <a name="pascalCaseProperties" id="cdk-nextjs.OptionalCustomResourceProps.property.pascalCaseProperties"></a>

```typescript
public readonly pascalCaseProperties: boolean;
```

- *Type:* boolean
- *Default:* false

Convert all property keys to pascal case.

---

##### `properties`<sup>Optional</sup> <a name="properties" id="cdk-nextjs.OptionalCustomResourceProps.property.properties"></a>

```typescript
public readonly properties: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}
- *Default:* No properties.

Properties to pass to the Lambda.

Values in this `properties` dictionary can possibly overwrite other values in `CustomResourceProps`
E.g. `ServiceToken` and `ServiceTimeout`
It is recommended to avoid using same keys that exist in `CustomResourceProps`

---

##### `removalPolicy`<sup>Optional</sup> <a name="removalPolicy" id="cdk-nextjs.OptionalCustomResourceProps.property.removalPolicy"></a>

```typescript
public readonly removalPolicy: RemovalPolicy;
```

- *Type:* aws-cdk-lib.RemovalPolicy
- *Default:* cdk.RemovalPolicy.Destroy

The policy to apply when this resource is removed from the application.

---

##### `resourceType`<sup>Optional</sup> <a name="resourceType" id="cdk-nextjs.OptionalCustomResourceProps.property.resourceType"></a>

```typescript
public readonly resourceType: string;
```

- *Type:* string
- *Default:* AWS::CloudFormation::CustomResource

For custom resources, you can specify AWS::CloudFormation::CustomResource (the default) as the resource type, or you can specify your own resource type name.

For example, you can use "Custom::MyCustomResourceTypeName".

Custom resource type names must begin with "Custom::" and can include
alphanumeric characters and the following characters: _@-. You can specify
a custom resource type name up to a maximum length of 60 characters. You
cannot change the type during an update.

Using your own resource type names helps you quickly differentiate the
types of custom resources in your stack. For example, if you had two custom
resources that conduct two different ping tests, you could name their type
as Custom::PingTester to make them easily identifiable as ping testers
(instead of using AWS::CloudFormation::CustomResource).

---

##### `serviceTimeout`<sup>Optional</sup> <a name="serviceTimeout" id="cdk-nextjs.OptionalCustomResourceProps.property.serviceTimeout"></a>

```typescript
public readonly serviceTimeout: Duration;
```

- *Type:* aws-cdk-lib.Duration
- *Default:* Duration.seconds(3600)

The maximum time that can elapse before a custom resource operation times out.

The value must be between 1 second and 3600 seconds.

Maps to [ServiceTimeout](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-cloudformation-customresource.html#cfn-cloudformation-customresource-servicetimeout) property for the `AWS::CloudFormation::CustomResource` resource

A token can be specified for this property, but it must be specified with `Duration.seconds()`.

---

##### `serviceToken`<sup>Optional</sup> <a name="serviceToken" id="cdk-nextjs.OptionalCustomResourceProps.property.serviceToken"></a>

```typescript
public readonly serviceToken: string;
```

- *Type:* string

The ARN of the provider which implements this custom resource type.

You can implement a provider by listening to raw AWS CloudFormation events
and specify the ARN of an SNS topic (`topic.topicArn`) or the ARN of an AWS
Lambda function (`lambda.functionArn`) or use the CDK's custom [resource
provider framework] which makes it easier to implement robust providers.

[resource provider framework]:
https://docs.aws.amazon.com/cdk/api/latest/docs/custom-resources-readme.html

Provider framework:

```ts
// use the provider framework from aws-cdk/custom-resources:
const provider = new customresources.Provider(this, 'ResourceProvider', {
  onEventHandler,
  isCompleteHandler, // optional
});

new CustomResource(this, 'MyResource', {
  serviceToken: provider.serviceToken,
});
```

AWS Lambda function (not recommended to use AWS Lambda Functions directly,
see the module README):

```ts
// invoke an AWS Lambda function when a lifecycle event occurs:
new CustomResource(this, 'MyResource', {
  serviceToken: myFunction.functionArn,
});
```

SNS topic (not recommended to use AWS Lambda Functions directly, see the
module README):

```ts
// publish lifecycle events to an SNS topic:
new CustomResource(this, 'MyResource', {
  serviceToken: myTopic.topicArn,
});
```

Maps to [ServiceToken](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-cloudformation-customresource.html#cfn-cloudformation-customresource-servicetoken) property for the `AWS::CloudFormation::CustomResource` resource

---

### OptionalDistributionProps <a name="OptionalDistributionProps" id="cdk-nextjs.OptionalDistributionProps"></a>

OptionalDistributionProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalDistributionProps.Initializer"></a>

```typescript
import { OptionalDistributionProps } from 'cdk-nextjs'

const optionalDistributionProps: OptionalDistributionProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.additionalBehaviors">additionalBehaviors</a></code> | <code>{[ key: string ]: aws-cdk-lib.aws_cloudfront.BehaviorOptions}</code> | Additional behaviors for the distribution, mapped by the pathPattern that specifies which requests to apply the behavior to. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.certificate">certificate</a></code> | <code>aws-cdk-lib.interfaces.aws_certificatemanager.ICertificateRef</code> | A certificate to associate with the distribution. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.comment">comment</a></code> | <code>string</code> | Any comments you want to include about the distribution. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.defaultBehavior">defaultBehavior</a></code> | <code>aws-cdk-lib.aws_cloudfront.BehaviorOptions</code> | The default behavior for the distribution. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.defaultRootObject">defaultRootObject</a></code> | <code>string</code> | The object that you want CloudFront to request from your origin (for example, index.html) when a viewer requests the root URL for your distribution. If no default object is set, the request goes to the origin's root (e.g., example.com/). |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.domainNames">domainNames</a></code> | <code>string[]</code> | Alternative domain names for this distribution. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.enabled">enabled</a></code> | <code>boolean</code> | Enable or disable the distribution. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.enableIpv6">enableIpv6</a></code> | <code>boolean</code> | Whether CloudFront will respond to IPv6 DNS requests with an IPv6 address. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.enableLogging">enableLogging</a></code> | <code>boolean</code> | Enable access logging for the distribution. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.errorResponses">errorResponses</a></code> | <code>aws-cdk-lib.aws_cloudfront.ErrorResponse[]</code> | How CloudFront should handle requests that are not successful (e.g., PageNotFound). |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.geoRestriction">geoRestriction</a></code> | <code>aws-cdk-lib.aws_cloudfront.GeoRestriction</code> | Controls the countries in which your content is distributed. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.httpVersion">httpVersion</a></code> | <code>aws-cdk-lib.aws_cloudfront.HttpVersion</code> | The HTTP version(s) to enable on the distribution. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.logBucket">logBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | The Amazon S3 bucket to store the access logs in. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.logFilePrefix">logFilePrefix</a></code> | <code>string</code> | An optional string that you want CloudFront to prefix to the access log filenames for this distribution. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.logIncludesCookies">logIncludesCookies</a></code> | <code>boolean</code> | Specifies whether you want CloudFront to include cookies in access logs. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.minimumProtocolVersion">minimumProtocolVersion</a></code> | <code>aws-cdk-lib.aws_cloudfront.SecurityPolicyProtocol</code> | The minimum version of the SSL protocol that you want CloudFront to use for HTTPS connections. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.priceClass">priceClass</a></code> | <code>aws-cdk-lib.aws_cloudfront.PriceClass</code> | The price class that corresponds with the maximum price that you want to pay for CloudFront service. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.publishAdditionalMetrics">publishAdditionalMetrics</a></code> | <code>boolean</code> | Whether to enable additional CloudWatch metrics. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.sslSupportMethod">sslSupportMethod</a></code> | <code>aws-cdk-lib.aws_cloudfront.SSLMethod</code> | The SSL method CloudFront will use for your distribution. |
| <code><a href="#cdk-nextjs.OptionalDistributionProps.property.webAclId">webAclId</a></code> | <code>string</code> | Unique identifier that specifies the AWS WAF web ACL to associate with this CloudFront distribution. |

---

##### `additionalBehaviors`<sup>Optional</sup> <a name="additionalBehaviors" id="cdk-nextjs.OptionalDistributionProps.property.additionalBehaviors"></a>

```typescript
public readonly additionalBehaviors: {[ key: string ]: BehaviorOptions};
```

- *Type:* {[ key: string ]: aws-cdk-lib.aws_cloudfront.BehaviorOptions}
- *Default:* no additional behaviors are added.

Additional behaviors for the distribution, mapped by the pathPattern that specifies which requests to apply the behavior to.

---

##### `certificate`<sup>Optional</sup> <a name="certificate" id="cdk-nextjs.OptionalDistributionProps.property.certificate"></a>

```typescript
public readonly certificate: ICertificateRef;
```

- *Type:* aws-cdk-lib.interfaces.aws_certificatemanager.ICertificateRef
- *Default:* the CloudFront wildcard certificate (*.cloudfront.net) will be used.

A certificate to associate with the distribution.

The certificate must be located in N. Virginia (us-east-1).

---

##### `comment`<sup>Optional</sup> <a name="comment" id="cdk-nextjs.OptionalDistributionProps.property.comment"></a>

```typescript
public readonly comment: string;
```

- *Type:* string
- *Default:* no comment

Any comments you want to include about the distribution.

---

##### `defaultBehavior`<sup>Optional</sup> <a name="defaultBehavior" id="cdk-nextjs.OptionalDistributionProps.property.defaultBehavior"></a>

```typescript
public readonly defaultBehavior: BehaviorOptions;
```

- *Type:* aws-cdk-lib.aws_cloudfront.BehaviorOptions

The default behavior for the distribution.

---

##### `defaultRootObject`<sup>Optional</sup> <a name="defaultRootObject" id="cdk-nextjs.OptionalDistributionProps.property.defaultRootObject"></a>

```typescript
public readonly defaultRootObject: string;
```

- *Type:* string
- *Default:* no default root object

The object that you want CloudFront to request from your origin (for example, index.html) when a viewer requests the root URL for your distribution. If no default object is set, the request goes to the origin's root (e.g., example.com/).

---

##### `domainNames`<sup>Optional</sup> <a name="domainNames" id="cdk-nextjs.OptionalDistributionProps.property.domainNames"></a>

```typescript
public readonly domainNames: string[];
```

- *Type:* string[]
- *Default:* The distribution will only support the default generated name (e.g., d111111abcdef8.cloudfront.net)

Alternative domain names for this distribution.

If you want to use your own domain name, such as www.example.com, instead of the cloudfront.net domain name,
you can add an alternate domain name to your distribution. If you attach a certificate to the distribution,
you should add (at least one of) the domain names of the certificate to this list.

When you want to move a domain name between distributions, you can associate a certificate without specifying any domain names.
For more information, see the _Moving an alternate domain name to a different distribution_ section in the README.

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="cdk-nextjs.OptionalDistributionProps.property.enabled"></a>

```typescript
public readonly enabled: boolean;
```

- *Type:* boolean
- *Default:* true

Enable or disable the distribution.

---

##### `enableIpv6`<sup>Optional</sup> <a name="enableIpv6" id="cdk-nextjs.OptionalDistributionProps.property.enableIpv6"></a>

```typescript
public readonly enableIpv6: boolean;
```

- *Type:* boolean
- *Default:* true

Whether CloudFront will respond to IPv6 DNS requests with an IPv6 address.

If you specify false, CloudFront responds to IPv6 DNS requests with the DNS response code NOERROR and with no IP addresses.
This allows viewers to submit a second request, for an IPv4 address for your distribution.

---

##### `enableLogging`<sup>Optional</sup> <a name="enableLogging" id="cdk-nextjs.OptionalDistributionProps.property.enableLogging"></a>

```typescript
public readonly enableLogging: boolean;
```

- *Type:* boolean
- *Default:* false, unless `logBucket` is specified.

Enable access logging for the distribution.

---

##### `errorResponses`<sup>Optional</sup> <a name="errorResponses" id="cdk-nextjs.OptionalDistributionProps.property.errorResponses"></a>

```typescript
public readonly errorResponses: ErrorResponse[];
```

- *Type:* aws-cdk-lib.aws_cloudfront.ErrorResponse[]
- *Default:* No custom error responses.

How CloudFront should handle requests that are not successful (e.g., PageNotFound).

---

##### `geoRestriction`<sup>Optional</sup> <a name="geoRestriction" id="cdk-nextjs.OptionalDistributionProps.property.geoRestriction"></a>

```typescript
public readonly geoRestriction: GeoRestriction;
```

- *Type:* aws-cdk-lib.aws_cloudfront.GeoRestriction
- *Default:* No geographic restrictions

Controls the countries in which your content is distributed.

---

##### `httpVersion`<sup>Optional</sup> <a name="httpVersion" id="cdk-nextjs.OptionalDistributionProps.property.httpVersion"></a>

```typescript
public readonly httpVersion: HttpVersion;
```

- *Type:* aws-cdk-lib.aws_cloudfront.HttpVersion
- *Default:* HttpVersion.HTTP2

The HTTP version(s) to enable on the distribution.

For viewers and CloudFront to use HTTP/2, viewers must support TLS 1.2 or later, and must support Server Name Indication (SNI).
For viewers and CloudFront to use HTTP/3, viewers must support TLS 1.3 and Server Name Indication (SNI).

---

##### `logBucket`<sup>Optional</sup> <a name="logBucket" id="cdk-nextjs.OptionalDistributionProps.property.logBucket"></a>

```typescript
public readonly logBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket
- *Default:* A bucket is created if `enableLogging` is true

The Amazon S3 bucket to store the access logs in.

Make sure to set `objectOwnership` to `s3.ObjectOwnership.OBJECT_WRITER` in your custom bucket.

---

##### `logFilePrefix`<sup>Optional</sup> <a name="logFilePrefix" id="cdk-nextjs.OptionalDistributionProps.property.logFilePrefix"></a>

```typescript
public readonly logFilePrefix: string;
```

- *Type:* string
- *Default:* no prefix

An optional string that you want CloudFront to prefix to the access log filenames for this distribution.

---

##### `logIncludesCookies`<sup>Optional</sup> <a name="logIncludesCookies" id="cdk-nextjs.OptionalDistributionProps.property.logIncludesCookies"></a>

```typescript
public readonly logIncludesCookies: boolean;
```

- *Type:* boolean
- *Default:* false

Specifies whether you want CloudFront to include cookies in access logs.

---

##### `minimumProtocolVersion`<sup>Optional</sup> <a name="minimumProtocolVersion" id="cdk-nextjs.OptionalDistributionProps.property.minimumProtocolVersion"></a>

```typescript
public readonly minimumProtocolVersion: SecurityPolicyProtocol;
```

- *Type:* aws-cdk-lib.aws_cloudfront.SecurityPolicyProtocol
- *Default:* SecurityPolicyProtocol.TLS_V1_2_2021 if the '@aws-cdk/aws-cloudfront:defaultSecurityPolicyTLSv1.2_2021' feature flag is set; otherwise, SecurityPolicyProtocol.TLS_V1_2_2019.

The minimum version of the SSL protocol that you want CloudFront to use for HTTPS connections.

CloudFront serves your objects only to browsers or devices that support at
least the SSL version that you specify.

---

##### `priceClass`<sup>Optional</sup> <a name="priceClass" id="cdk-nextjs.OptionalDistributionProps.property.priceClass"></a>

```typescript
public readonly priceClass: PriceClass;
```

- *Type:* aws-cdk-lib.aws_cloudfront.PriceClass
- *Default:* PriceClass.PRICE_CLASS_ALL

The price class that corresponds with the maximum price that you want to pay for CloudFront service.

If you specify PriceClass_All, CloudFront responds to requests for your objects from all CloudFront edge locations.
If you specify a price class other than PriceClass_All, CloudFront serves your objects from the CloudFront edge location
that has the lowest latency among the edge locations in your price class.

---

##### `publishAdditionalMetrics`<sup>Optional</sup> <a name="publishAdditionalMetrics" id="cdk-nextjs.OptionalDistributionProps.property.publishAdditionalMetrics"></a>

```typescript
public readonly publishAdditionalMetrics: boolean;
```

- *Type:* boolean
- *Default:* false

Whether to enable additional CloudWatch metrics.

---

##### `sslSupportMethod`<sup>Optional</sup> <a name="sslSupportMethod" id="cdk-nextjs.OptionalDistributionProps.property.sslSupportMethod"></a>

```typescript
public readonly sslSupportMethod: SSLMethod;
```

- *Type:* aws-cdk-lib.aws_cloudfront.SSLMethod
- *Default:* SSLMethod.SNI

The SSL method CloudFront will use for your distribution.

Server Name Indication (SNI) - is an extension to the TLS computer networking protocol by which a client indicates
which hostname it is attempting to connect to at the start of the handshaking process. This allows a server to present
multiple certificates on the same IP address and TCP port number and hence allows multiple secure (HTTPS) websites
(or any other service over TLS) to be served by the same IP address without requiring all those sites to use the same certificate.

CloudFront can use SNI to host multiple distributions on the same IP - which a large majority of clients will support.

If your clients cannot support SNI however - CloudFront can use dedicated IPs for your distribution - but there is a prorated monthly charge for
using this feature. By default, we use SNI - but you can optionally enable dedicated IPs (VIP).

See the CloudFront SSL for more details about pricing : https://aws.amazon.com/cloudfront/custom-ssl-domains/

---

##### `webAclId`<sup>Optional</sup> <a name="webAclId" id="cdk-nextjs.OptionalDistributionProps.property.webAclId"></a>

```typescript
public readonly webAclId: string;
```

- *Type:* string
- *Default:* No AWS Web Application Firewall web access control list (web ACL).

Unique identifier that specifies the AWS WAF web ACL to associate with this CloudFront distribution.

To specify a web ACL created using the latest version of AWS WAF, use the ACL ARN, for example
`arn:aws:wafv2:us-east-1:123456789012:global/webacl/ExampleWebACL/473e64fd-f30b-4765-81a0-62ad96dd167a`.
To specify a web ACL created using AWS WAF Classic, use the ACL ID, for example `473e64fd-f30b-4765-81a0-62ad96dd167a`.

---

### OptionalDockerImageAssetProps <a name="OptionalDockerImageAssetProps" id="cdk-nextjs.OptionalDockerImageAssetProps"></a>

OptionalDockerImageAssetProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalDockerImageAssetProps.Initializer"></a>

```typescript
import { OptionalDockerImageAssetProps } from 'cdk-nextjs'

const optionalDockerImageAssetProps: OptionalDockerImageAssetProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.assetName">assetName</a></code> | <code>string</code> | Unique identifier of the docker image asset and its potential revisions. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.buildArgs">buildArgs</a></code> | <code>{[ key: string ]: string}</code> | Build args to pass to the `docker build` command. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.buildContexts">buildContexts</a></code> | <code>{[ key: string ]: string}</code> | Build contexts to pass to the `docker build` command. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.buildSecrets">buildSecrets</a></code> | <code>{[ key: string ]: string}</code> | Build secrets. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.buildSsh">buildSsh</a></code> | <code>string</code> | SSH agent socket or keys to pass to the `docker build` command. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.cacheDisabled">cacheDisabled</a></code> | <code>boolean</code> | Disable the cache and pass `--no-cache` to the `docker build` command. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.cacheFrom">cacheFrom</a></code> | <code>aws-cdk-lib.aws_ecr_assets.DockerCacheOption[]</code> | Cache from options to pass to the `docker build` command. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.cacheTo">cacheTo</a></code> | <code>aws-cdk-lib.aws_ecr_assets.DockerCacheOption</code> | Cache to options to pass to the `docker build` command. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.directory">directory</a></code> | <code>string</code> | The directory where the Dockerfile is stored. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.displayName">displayName</a></code> | <code>string</code> | A display name for this asset. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.exclude">exclude</a></code> | <code>string[]</code> | File paths matching the patterns will be excluded. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.extraHash">extraHash</a></code> | <code>string</code> | Extra information to encode into the fingerprint (e.g. build instructions and other inputs). |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.file">file</a></code> | <code>string</code> | Path to the Dockerfile (relative to the directory). |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.followSymlinks">followSymlinks</a></code> | <code>aws-cdk-lib.SymlinkFollowMode</code> | A strategy for how to handle symlinks. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.ignoreMode">ignoreMode</a></code> | <code>aws-cdk-lib.IgnoreMode</code> | The ignore behavior to use for `exclude` patterns. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.invalidation">invalidation</a></code> | <code>aws-cdk-lib.aws_ecr_assets.DockerImageAssetInvalidationOptions</code> | Options to control which parameters are used to invalidate the asset hash. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.networkMode">networkMode</a></code> | <code>aws-cdk-lib.aws_ecr_assets.NetworkMode</code> | Networking mode for the RUN commands during build. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.outputs">outputs</a></code> | <code>string[]</code> | Outputs to pass to the `docker build` command. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.platform">platform</a></code> | <code>aws-cdk-lib.aws_ecr_assets.Platform</code> | Platform to build for. |
| <code><a href="#cdk-nextjs.OptionalDockerImageAssetProps.property.target">target</a></code> | <code>string</code> | Docker target to build to. |

---

##### `assetName`<sup>Optional</sup> <a name="assetName" id="cdk-nextjs.OptionalDockerImageAssetProps.property.assetName"></a>

```typescript
public readonly assetName: string;
```

- *Type:* string
- *Default:* no asset name

Unique identifier of the docker image asset and its potential revisions.

Required if using AppScopedStagingSynthesizer.

---

##### `buildArgs`<sup>Optional</sup> <a name="buildArgs" id="cdk-nextjs.OptionalDockerImageAssetProps.property.buildArgs"></a>

```typescript
public readonly buildArgs: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* no build args are passed

Build args to pass to the `docker build` command.

Since Docker build arguments are resolved before deployment, keys and
values cannot refer to unresolved tokens (such as `lambda.functionArn` or
`queue.queueUrl`).

---

##### `buildContexts`<sup>Optional</sup> <a name="buildContexts" id="cdk-nextjs.OptionalDockerImageAssetProps.property.buildContexts"></a>

```typescript
public readonly buildContexts: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* no additional build contexts

Build contexts to pass to the `docker build` command.

Build contexts can be used to specify additional directories or images
to use during the build. Each entry specifies a named build context
and its source (a directory path, a URL, or a docker image).

Since Docker build contexts are resolved before deployment, keys and
values cannot refer to unresolved tokens (such as `lambda.functionArn` or
`queue.queueUrl`).

---

##### `buildSecrets`<sup>Optional</sup> <a name="buildSecrets" id="cdk-nextjs.OptionalDockerImageAssetProps.property.buildSecrets"></a>

```typescript
public readonly buildSecrets: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* no build secrets

Build secrets.

Docker BuildKit must be enabled to use build secrets.

---

##### `buildSsh`<sup>Optional</sup> <a name="buildSsh" id="cdk-nextjs.OptionalDockerImageAssetProps.property.buildSsh"></a>

```typescript
public readonly buildSsh: string;
```

- *Type:* string
- *Default:* no --ssh flag

SSH agent socket or keys to pass to the `docker build` command.

Docker BuildKit must be enabled to use the ssh flag

---

##### `cacheDisabled`<sup>Optional</sup> <a name="cacheDisabled" id="cdk-nextjs.OptionalDockerImageAssetProps.property.cacheDisabled"></a>

```typescript
public readonly cacheDisabled: boolean;
```

- *Type:* boolean
- *Default:* cache is used

Disable the cache and pass `--no-cache` to the `docker build` command.

---

##### `cacheFrom`<sup>Optional</sup> <a name="cacheFrom" id="cdk-nextjs.OptionalDockerImageAssetProps.property.cacheFrom"></a>

```typescript
public readonly cacheFrom: DockerCacheOption[];
```

- *Type:* aws-cdk-lib.aws_ecr_assets.DockerCacheOption[]
- *Default:* no cache from options are passed to the build command

Cache from options to pass to the `docker build` command.

---

##### `cacheTo`<sup>Optional</sup> <a name="cacheTo" id="cdk-nextjs.OptionalDockerImageAssetProps.property.cacheTo"></a>

```typescript
public readonly cacheTo: DockerCacheOption;
```

- *Type:* aws-cdk-lib.aws_ecr_assets.DockerCacheOption
- *Default:* no cache to options are passed to the build command

Cache to options to pass to the `docker build` command.

---

##### `directory`<sup>Optional</sup> <a name="directory" id="cdk-nextjs.OptionalDockerImageAssetProps.property.directory"></a>

```typescript
public readonly directory: string;
```

- *Type:* string

The directory where the Dockerfile is stored.

Any directory inside with a name that matches the CDK output folder (cdk.out by default) will be excluded from the asset

---

##### `displayName`<sup>Optional</sup> <a name="displayName" id="cdk-nextjs.OptionalDockerImageAssetProps.property.displayName"></a>

```typescript
public readonly displayName: string;
```

- *Type:* string
- *Default:* Stack-relative construct path

A display name for this asset.

If supplied, the display name will be used in locations where the asset
identifier is printed, like in the CLI progress information. If the same
asset is added multiple times, the display name of the first occurrence is
used.

If `assetName` is given, it will also be used as the default `displayName`.
Otherwise, the default is the construct path of the ImageAsset construct,
with respect to the enclosing stack. If the asset is produced by a
construct helper function (such as `lambda.Code.fromAssetImage()`), this
will look like `MyFunction/AssetImage`.

We use the stack-relative construct path so that in the common case where
you have multiple stacks with the same asset, we won't show something like
`/MyBetaStack/MyFunction/Code` when you are actually deploying to
production.

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="cdk-nextjs.OptionalDockerImageAssetProps.property.exclude"></a>

```typescript
public readonly exclude: string[];
```

- *Type:* string[]
- *Default:* nothing is excluded

File paths matching the patterns will be excluded.

See `ignoreMode` to set the matching behavior.
Has no effect on Assets bundled using the `bundling` property.

---

##### `extraHash`<sup>Optional</sup> <a name="extraHash" id="cdk-nextjs.OptionalDockerImageAssetProps.property.extraHash"></a>

```typescript
public readonly extraHash: string;
```

- *Type:* string
- *Default:* hash is only based on source content

Extra information to encode into the fingerprint (e.g. build instructions and other inputs).

---

##### `file`<sup>Optional</sup> <a name="file" id="cdk-nextjs.OptionalDockerImageAssetProps.property.file"></a>

```typescript
public readonly file: string;
```

- *Type:* string
- *Default:* 'Dockerfile'

Path to the Dockerfile (relative to the directory).

---

##### `followSymlinks`<sup>Optional</sup> <a name="followSymlinks" id="cdk-nextjs.OptionalDockerImageAssetProps.property.followSymlinks"></a>

```typescript
public readonly followSymlinks: SymlinkFollowMode;
```

- *Type:* aws-cdk-lib.SymlinkFollowMode
- *Default:* SymlinkFollowMode.NEVER

A strategy for how to handle symlinks.

---

##### `ignoreMode`<sup>Optional</sup> <a name="ignoreMode" id="cdk-nextjs.OptionalDockerImageAssetProps.property.ignoreMode"></a>

```typescript
public readonly ignoreMode: IgnoreMode;
```

- *Type:* aws-cdk-lib.IgnoreMode
- *Default:* IgnoreMode.GLOB

The ignore behavior to use for `exclude` patterns.

---

##### `invalidation`<sup>Optional</sup> <a name="invalidation" id="cdk-nextjs.OptionalDockerImageAssetProps.property.invalidation"></a>

```typescript
public readonly invalidation: DockerImageAssetInvalidationOptions;
```

- *Type:* aws-cdk-lib.aws_ecr_assets.DockerImageAssetInvalidationOptions
- *Default:* hash all parameters

Options to control which parameters are used to invalidate the asset hash.

---

##### `networkMode`<sup>Optional</sup> <a name="networkMode" id="cdk-nextjs.OptionalDockerImageAssetProps.property.networkMode"></a>

```typescript
public readonly networkMode: NetworkMode;
```

- *Type:* aws-cdk-lib.aws_ecr_assets.NetworkMode
- *Default:* no networking mode specified (the default networking mode `NetworkMode.DEFAULT` will be used)

Networking mode for the RUN commands during build.

Support docker API 1.25+.

---

##### `outputs`<sup>Optional</sup> <a name="outputs" id="cdk-nextjs.OptionalDockerImageAssetProps.property.outputs"></a>

```typescript
public readonly outputs: string[];
```

- *Type:* string[]
- *Default:* no outputs are passed to the build command (default outputs are used)

Outputs to pass to the `docker build` command.

---

##### `platform`<sup>Optional</sup> <a name="platform" id="cdk-nextjs.OptionalDockerImageAssetProps.property.platform"></a>

```typescript
public readonly platform: Platform;
```

- *Type:* aws-cdk-lib.aws_ecr_assets.Platform
- *Default:* no platform specified (the current machine architecture will be used)

Platform to build for.

_Requires Docker Buildx_.

---

##### `target`<sup>Optional</sup> <a name="target" id="cdk-nextjs.OptionalDockerImageAssetProps.property.target"></a>

```typescript
public readonly target: string;
```

- *Type:* string
- *Default:* no target

Docker target to build to.

---

### OptionalEdgeFunctionProps <a name="OptionalEdgeFunctionProps" id="cdk-nextjs.OptionalEdgeFunctionProps"></a>

OptionalEdgeFunctionProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalEdgeFunctionProps.Initializer"></a>

```typescript
import { OptionalEdgeFunctionProps } from 'cdk-nextjs'

const optionalEdgeFunctionProps: OptionalEdgeFunctionProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.adotInstrumentation">adotInstrumentation</a></code> | <code>aws-cdk-lib.aws_lambda.AdotInstrumentationConfig</code> | Specify the configuration of AWS Distro for OpenTelemetry (ADOT) instrumentation. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.allowAllIpv6Outbound">allowAllIpv6Outbound</a></code> | <code>boolean</code> | Whether to allow the Lambda to send all ipv6 network traffic. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.allowAllOutbound">allowAllOutbound</a></code> | <code>boolean</code> | Whether to allow the Lambda to send all network traffic (except ipv6). |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.allowPublicSubnet">allowPublicSubnet</a></code> | <code>boolean</code> | Lambda Functions in a public subnet can NOT access the internet. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.applicationLogLevel">applicationLogLevel</a></code> | <code>string</code> | Sets the application log level for the function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.applicationLogLevelV2">applicationLogLevelV2</a></code> | <code>aws-cdk-lib.aws_lambda.ApplicationLogLevel</code> | Sets the application log level for the function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.architecture">architecture</a></code> | <code>aws-cdk-lib.aws_lambda.Architecture</code> | The system architectures compatible with this lambda function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.code">code</a></code> | <code>aws-cdk-lib.aws_lambda.Code</code> | The source code of your Lambda function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.codeSigningConfig">codeSigningConfig</a></code> | <code>aws-cdk-lib.interfaces.aws_lambda.ICodeSigningConfigRef</code> | Code signing config associated with this function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.currentVersionOptions">currentVersionOptions</a></code> | <code>aws-cdk-lib.aws_lambda.VersionOptions</code> | Options for the `lambda.Version` resource automatically created by the `fn.currentVersion` method. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.deadLetterQueue">deadLetterQueue</a></code> | <code>aws-cdk-lib.aws_sqs.IQueue</code> | The SQS queue to use if DLQ is enabled. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.deadLetterQueueEnabled">deadLetterQueueEnabled</a></code> | <code>boolean</code> | Enabled DLQ. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.deadLetterTopic">deadLetterTopic</a></code> | <code>aws-cdk-lib.aws_sns.ITopic</code> | The SNS topic to use as a DLQ. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.description">description</a></code> | <code>string</code> | A description of the function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.durableConfig">durableConfig</a></code> | <code>aws-cdk-lib.aws_lambda.DurableConfig</code> | The durable configuration for the function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.environment">environment</a></code> | <code>{[ key: string ]: string}</code> | Key-value pairs that Lambda caches and makes available for your Lambda functions. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.environmentEncryption">environmentEncryption</a></code> | <code>aws-cdk-lib.interfaces.aws_kms.IKeyRef</code> | The AWS KMS key that's used to encrypt your function's environment variables. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.ephemeralStorageSize">ephemeralStorageSize</a></code> | <code>aws-cdk-lib.Size</code> | The size of the function’s /tmp directory in MiB. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.events">events</a></code> | <code>aws-cdk-lib.aws_lambda.IEventSource[]</code> | Event sources for this function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.filesystem">filesystem</a></code> | <code>aws-cdk-lib.aws_lambda.FileSystem</code> | The filesystem configuration for the lambda function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.functionName">functionName</a></code> | <code>string</code> | A name for the function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.handler">handler</a></code> | <code>string</code> | The name of the method within your code that Lambda calls to execute your function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.initialPolicy">initialPolicy</a></code> | <code>aws-cdk-lib.aws_iam.PolicyStatement[]</code> | Initial policy statements to add to the created Lambda Role. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.insightsVersion">insightsVersion</a></code> | <code>aws-cdk-lib.aws_lambda.LambdaInsightsVersion</code> | Specify the version of CloudWatch Lambda insights to use for monitoring. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.ipv6AllowedForDualStack">ipv6AllowedForDualStack</a></code> | <code>boolean</code> | Allows outbound IPv6 traffic on VPC functions that are connected to dual-stack subnets. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.layers">layers</a></code> | <code>aws-cdk-lib.aws_lambda.ILayerVersion[]</code> | A list of layers to add to the function's execution environment. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.logFormat">logFormat</a></code> | <code>string</code> | Sets the logFormat for the function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.loggingFormat">loggingFormat</a></code> | <code>aws-cdk-lib.aws_lambda.LoggingFormat</code> | Sets the loggingFormat for the function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.logGroup">logGroup</a></code> | <code>aws-cdk-lib.interfaces.aws_logs.ILogGroupRef</code> | The log group the function sends logs to. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.logRemovalPolicy">logRemovalPolicy</a></code> | <code>aws-cdk-lib.RemovalPolicy</code> | Determine the removal policy of the log group that is auto-created by this construct. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.logRetention">logRetention</a></code> | <code>aws-cdk-lib.aws_logs.RetentionDays</code> | The number of days log events are kept in CloudWatch Logs. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.logRetentionRetryOptions">logRetentionRetryOptions</a></code> | <code>aws-cdk-lib.aws_lambda.LogRetentionRetryOptions</code> | When log retention is specified, a custom resource attempts to create the CloudWatch log group. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.logRetentionRole">logRetentionRole</a></code> | <code>aws-cdk-lib.aws_iam.IRole</code> | The IAM role for the Lambda function associated with the custom resource that sets the retention policy. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.maxEventAge">maxEventAge</a></code> | <code>aws-cdk-lib.Duration</code> | The maximum age of a request that Lambda sends to a function for processing. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.memorySize">memorySize</a></code> | <code>number</code> | The amount of memory, in MB, that is allocated to your Lambda function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.onFailure">onFailure</a></code> | <code>aws-cdk-lib.aws_lambda.IDestination</code> | The destination for failed invocations. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.onSuccess">onSuccess</a></code> | <code>aws-cdk-lib.aws_lambda.IDestination</code> | The destination for successful invocations. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.paramsAndSecrets">paramsAndSecrets</a></code> | <code>aws-cdk-lib.aws_lambda.ParamsAndSecretsLayerVersion</code> | Specify the configuration of Parameters and Secrets Extension. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.profiling">profiling</a></code> | <code>boolean</code> | Enable profiling. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.profilingGroup">profilingGroup</a></code> | <code>aws-cdk-lib.aws_codeguruprofiler.IProfilingGroup</code> | Profiling Group. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.recursiveLoop">recursiveLoop</a></code> | <code>aws-cdk-lib.aws_lambda.RecursiveLoop</code> | Sets the Recursive Loop Protection for Lambda Function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.reservedConcurrentExecutions">reservedConcurrentExecutions</a></code> | <code>number</code> | The maximum of concurrent executions you want to reserve for the function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.retryAttempts">retryAttempts</a></code> | <code>number</code> | The maximum number of times to retry when the function returns an error. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.role">role</a></code> | <code>aws-cdk-lib.aws_iam.IRole</code> | Lambda execution role. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.runtime">runtime</a></code> | <code>aws-cdk-lib.aws_lambda.Runtime</code> | The runtime environment for the Lambda function that you are uploading. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.runtimeManagementMode">runtimeManagementMode</a></code> | <code>aws-cdk-lib.aws_lambda.RuntimeManagementMode</code> | Sets the runtime management configuration for a function's version. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.securityGroups">securityGroups</a></code> | <code>aws-cdk-lib.aws_ec2.ISecurityGroup[]</code> | The list of security groups to associate with the Lambda's network interfaces. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.snapStart">snapStart</a></code> | <code>aws-cdk-lib.aws_lambda.SnapStartConf</code> | Enable SnapStart for Lambda Function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.stackId">stackId</a></code> | <code>string</code> | The stack ID of Lambda@Edge function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.systemLogLevel">systemLogLevel</a></code> | <code>string</code> | Sets the system log level for the function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.systemLogLevelV2">systemLogLevelV2</a></code> | <code>aws-cdk-lib.aws_lambda.SystemLogLevel</code> | Sets the system log level for the function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.tenancyConfig">tenancyConfig</a></code> | <code>aws-cdk-lib.aws_lambda.TenancyConfig</code> | The tenancy configuration for the function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.timeout">timeout</a></code> | <code>aws-cdk-lib.Duration</code> | The function execution time (in seconds) after which Lambda terminates the function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.tracing">tracing</a></code> | <code>aws-cdk-lib.aws_lambda.Tracing</code> | Enable AWS X-Ray Tracing for Lambda Function. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.vpc">vpc</a></code> | <code>aws-cdk-lib.aws_ec2.IVpc</code> | VPC network to place Lambda network interfaces. |
| <code><a href="#cdk-nextjs.OptionalEdgeFunctionProps.property.vpcSubnets">vpcSubnets</a></code> | <code>aws-cdk-lib.aws_ec2.SubnetSelection</code> | Where to place the network interfaces within the VPC. |

---

##### `adotInstrumentation`<sup>Optional</sup> <a name="adotInstrumentation" id="cdk-nextjs.OptionalEdgeFunctionProps.property.adotInstrumentation"></a>

```typescript
public readonly adotInstrumentation: AdotInstrumentationConfig;
```

- *Type:* aws-cdk-lib.aws_lambda.AdotInstrumentationConfig
- *Default:* No ADOT instrumentation

Specify the configuration of AWS Distro for OpenTelemetry (ADOT) instrumentation.

---

##### `allowAllIpv6Outbound`<sup>Optional</sup> <a name="allowAllIpv6Outbound" id="cdk-nextjs.OptionalEdgeFunctionProps.property.allowAllIpv6Outbound"></a>

```typescript
public readonly allowAllIpv6Outbound: boolean;
```

- *Type:* boolean
- *Default:* false

Whether to allow the Lambda to send all ipv6 network traffic.

If set to true, there will only be a single egress rule which allows all
outbound ipv6 traffic. If set to false, you must individually add traffic rules to allow the
Lambda to connect to network targets using ipv6.

Do not specify this property if the `securityGroups` or `securityGroup` property is set.
Instead, configure `allowAllIpv6Outbound` directly on the security group.

---

##### `allowAllOutbound`<sup>Optional</sup> <a name="allowAllOutbound" id="cdk-nextjs.OptionalEdgeFunctionProps.property.allowAllOutbound"></a>

```typescript
public readonly allowAllOutbound: boolean;
```

- *Type:* boolean
- *Default:* true

Whether to allow the Lambda to send all network traffic (except ipv6).

If set to false, you must individually add traffic rules to allow the
Lambda to connect to network targets.

Do not specify this property if the `securityGroups` or `securityGroup` property is set.
Instead, configure `allowAllOutbound` directly on the security group.

---

##### `allowPublicSubnet`<sup>Optional</sup> <a name="allowPublicSubnet" id="cdk-nextjs.OptionalEdgeFunctionProps.property.allowPublicSubnet"></a>

```typescript
public readonly allowPublicSubnet: boolean;
```

- *Type:* boolean
- *Default:* false

Lambda Functions in a public subnet can NOT access the internet.

Use this property to acknowledge this limitation and still place the function in a public subnet.

---

##### ~~`applicationLogLevel`~~<sup>Optional</sup> <a name="applicationLogLevel" id="cdk-nextjs.OptionalEdgeFunctionProps.property.applicationLogLevel"></a>

- *Deprecated:* Use `applicationLogLevelV2` as a property instead.

```typescript
public readonly applicationLogLevel: string;
```

- *Type:* string
- *Default:* "INFO"

Sets the application log level for the function.

---

##### `applicationLogLevelV2`<sup>Optional</sup> <a name="applicationLogLevelV2" id="cdk-nextjs.OptionalEdgeFunctionProps.property.applicationLogLevelV2"></a>

```typescript
public readonly applicationLogLevelV2: ApplicationLogLevel;
```

- *Type:* aws-cdk-lib.aws_lambda.ApplicationLogLevel
- *Default:* ApplicationLogLevel.INFO

Sets the application log level for the function.

---

##### `architecture`<sup>Optional</sup> <a name="architecture" id="cdk-nextjs.OptionalEdgeFunctionProps.property.architecture"></a>

```typescript
public readonly architecture: Architecture;
```

- *Type:* aws-cdk-lib.aws_lambda.Architecture
- *Default:* Architecture.X86_64

The system architectures compatible with this lambda function.

---

##### `code`<sup>Optional</sup> <a name="code" id="cdk-nextjs.OptionalEdgeFunctionProps.property.code"></a>

```typescript
public readonly code: Code;
```

- *Type:* aws-cdk-lib.aws_lambda.Code

The source code of your Lambda function.

You can point to a file in an
Amazon Simple Storage Service (Amazon S3) bucket or specify your source
code as inline text.

---

##### `codeSigningConfig`<sup>Optional</sup> <a name="codeSigningConfig" id="cdk-nextjs.OptionalEdgeFunctionProps.property.codeSigningConfig"></a>

```typescript
public readonly codeSigningConfig: ICodeSigningConfigRef;
```

- *Type:* aws-cdk-lib.interfaces.aws_lambda.ICodeSigningConfigRef
- *Default:* Not Sign the Code

Code signing config associated with this function.

---

##### `currentVersionOptions`<sup>Optional</sup> <a name="currentVersionOptions" id="cdk-nextjs.OptionalEdgeFunctionProps.property.currentVersionOptions"></a>

```typescript
public readonly currentVersionOptions: VersionOptions;
```

- *Type:* aws-cdk-lib.aws_lambda.VersionOptions
- *Default:* default options as described in `VersionOptions`

Options for the `lambda.Version` resource automatically created by the `fn.currentVersion` method.

---

##### `deadLetterQueue`<sup>Optional</sup> <a name="deadLetterQueue" id="cdk-nextjs.OptionalEdgeFunctionProps.property.deadLetterQueue"></a>

```typescript
public readonly deadLetterQueue: IQueue;
```

- *Type:* aws-cdk-lib.aws_sqs.IQueue
- *Default:* SQS queue with 14 day retention period if `deadLetterQueueEnabled` is `true`

The SQS queue to use if DLQ is enabled.

If SNS topic is desired, specify `deadLetterTopic` property instead.

---

##### `deadLetterQueueEnabled`<sup>Optional</sup> <a name="deadLetterQueueEnabled" id="cdk-nextjs.OptionalEdgeFunctionProps.property.deadLetterQueueEnabled"></a>

```typescript
public readonly deadLetterQueueEnabled: boolean;
```

- *Type:* boolean
- *Default:* false unless `deadLetterQueue` is set, which implies DLQ is enabled.

Enabled DLQ.

If `deadLetterQueue` is undefined,
an SQS queue with default options will be defined for your Function.

---

##### `deadLetterTopic`<sup>Optional</sup> <a name="deadLetterTopic" id="cdk-nextjs.OptionalEdgeFunctionProps.property.deadLetterTopic"></a>

```typescript
public readonly deadLetterTopic: ITopic;
```

- *Type:* aws-cdk-lib.aws_sns.ITopic
- *Default:* no SNS topic

The SNS topic to use as a DLQ.

Note that if `deadLetterQueueEnabled` is set to `true`, an SQS queue will be created
rather than an SNS topic. Using an SNS topic as a DLQ requires this property to be set explicitly.

---

##### `description`<sup>Optional</sup> <a name="description" id="cdk-nextjs.OptionalEdgeFunctionProps.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string
- *Default:* No description.

A description of the function.

---

##### `durableConfig`<sup>Optional</sup> <a name="durableConfig" id="cdk-nextjs.OptionalEdgeFunctionProps.property.durableConfig"></a>

```typescript
public readonly durableConfig: DurableConfig;
```

- *Type:* aws-cdk-lib.aws_lambda.DurableConfig
- *Default:* No durable configuration

The durable configuration for the function.

If durability is added to an existing function, a resource replacement will be triggered.
See the 'durableConfig' section in the module README for more details.

---

##### `environment`<sup>Optional</sup> <a name="environment" id="cdk-nextjs.OptionalEdgeFunctionProps.property.environment"></a>

```typescript
public readonly environment: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* No environment variables.

Key-value pairs that Lambda caches and makes available for your Lambda functions.

Use environment variables to apply configuration changes, such
as test and production environment configurations, without changing your
Lambda function source code.

---

##### `environmentEncryption`<sup>Optional</sup> <a name="environmentEncryption" id="cdk-nextjs.OptionalEdgeFunctionProps.property.environmentEncryption"></a>

```typescript
public readonly environmentEncryption: IKeyRef;
```

- *Type:* aws-cdk-lib.interfaces.aws_kms.IKeyRef
- *Default:* AWS Lambda creates and uses an AWS managed customer master key (CMK).

The AWS KMS key that's used to encrypt your function's environment variables.

---

##### `ephemeralStorageSize`<sup>Optional</sup> <a name="ephemeralStorageSize" id="cdk-nextjs.OptionalEdgeFunctionProps.property.ephemeralStorageSize"></a>

```typescript
public readonly ephemeralStorageSize: Size;
```

- *Type:* aws-cdk-lib.Size
- *Default:* 512 MiB

The size of the function’s /tmp directory in MiB.

---

##### `events`<sup>Optional</sup> <a name="events" id="cdk-nextjs.OptionalEdgeFunctionProps.property.events"></a>

```typescript
public readonly events: IEventSource[];
```

- *Type:* aws-cdk-lib.aws_lambda.IEventSource[]
- *Default:* No event sources.

Event sources for this function.

You can also add event sources using `addEventSource`.

---

##### `filesystem`<sup>Optional</sup> <a name="filesystem" id="cdk-nextjs.OptionalEdgeFunctionProps.property.filesystem"></a>

```typescript
public readonly filesystem: FileSystem;
```

- *Type:* aws-cdk-lib.aws_lambda.FileSystem
- *Default:* will not mount any filesystem

The filesystem configuration for the lambda function.

---

##### `functionName`<sup>Optional</sup> <a name="functionName" id="cdk-nextjs.OptionalEdgeFunctionProps.property.functionName"></a>

```typescript
public readonly functionName: string;
```

- *Type:* string
- *Default:* AWS CloudFormation generates a unique physical ID and uses that ID for the function's name. For more information, see Name Type.

A name for the function.

---

##### `handler`<sup>Optional</sup> <a name="handler" id="cdk-nextjs.OptionalEdgeFunctionProps.property.handler"></a>

```typescript
public readonly handler: string;
```

- *Type:* string

The name of the method within your code that Lambda calls to execute your function.

The format includes the file name. It can also include
namespaces and other qualifiers, depending on the runtime.
For more information, see https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html.

Use `Handler.FROM_IMAGE` when defining a function from a Docker image.

NOTE: If you specify your source code as inline text by specifying the
ZipFile property within the Code property, specify index.function_name as
the handler.

---

##### `initialPolicy`<sup>Optional</sup> <a name="initialPolicy" id="cdk-nextjs.OptionalEdgeFunctionProps.property.initialPolicy"></a>

```typescript
public readonly initialPolicy: PolicyStatement[];
```

- *Type:* aws-cdk-lib.aws_iam.PolicyStatement[]
- *Default:* No policy statements are added to the created Lambda role.

Initial policy statements to add to the created Lambda Role.

You can call `addToRolePolicy` to the created lambda to add statements post creation.

---

##### `insightsVersion`<sup>Optional</sup> <a name="insightsVersion" id="cdk-nextjs.OptionalEdgeFunctionProps.property.insightsVersion"></a>

```typescript
public readonly insightsVersion: LambdaInsightsVersion;
```

- *Type:* aws-cdk-lib.aws_lambda.LambdaInsightsVersion
- *Default:* No Lambda Insights

Specify the version of CloudWatch Lambda insights to use for monitoring.

---

##### `ipv6AllowedForDualStack`<sup>Optional</sup> <a name="ipv6AllowedForDualStack" id="cdk-nextjs.OptionalEdgeFunctionProps.property.ipv6AllowedForDualStack"></a>

```typescript
public readonly ipv6AllowedForDualStack: boolean;
```

- *Type:* boolean
- *Default:* false

Allows outbound IPv6 traffic on VPC functions that are connected to dual-stack subnets.

Only used if 'vpc' is supplied.

---

##### `layers`<sup>Optional</sup> <a name="layers" id="cdk-nextjs.OptionalEdgeFunctionProps.property.layers"></a>

```typescript
public readonly layers: ILayerVersion[];
```

- *Type:* aws-cdk-lib.aws_lambda.ILayerVersion[]
- *Default:* No layers.

A list of layers to add to the function's execution environment.

You can configure your Lambda function to pull in
additional code during initialization in the form of layers. Layers are packages of libraries or other dependencies
that can be used by multiple functions.

---

##### ~~`logFormat`~~<sup>Optional</sup> <a name="logFormat" id="cdk-nextjs.OptionalEdgeFunctionProps.property.logFormat"></a>

- *Deprecated:* Use `loggingFormat` as a property instead.

```typescript
public readonly logFormat: string;
```

- *Type:* string
- *Default:* "Text"

Sets the logFormat for the function.

---

##### `loggingFormat`<sup>Optional</sup> <a name="loggingFormat" id="cdk-nextjs.OptionalEdgeFunctionProps.property.loggingFormat"></a>

```typescript
public readonly loggingFormat: LoggingFormat;
```

- *Type:* aws-cdk-lib.aws_lambda.LoggingFormat
- *Default:* LoggingFormat.TEXT

Sets the loggingFormat for the function.

---

##### `logGroup`<sup>Optional</sup> <a name="logGroup" id="cdk-nextjs.OptionalEdgeFunctionProps.property.logGroup"></a>

```typescript
public readonly logGroup: ILogGroupRef;
```

- *Type:* aws-cdk-lib.interfaces.aws_logs.ILogGroupRef
- *Default:* `/aws/lambda/${this.functionName}` - default log group created by Lambda

The log group the function sends logs to.

By default, Lambda functions send logs to an automatically created default log group named /aws/lambda/\<function name\>.
However you cannot change the properties of this auto-created log group using the AWS CDK, e.g. you cannot set a different log retention.

Use the `logGroup` property to create a fully customizable LogGroup ahead of time, and instruct the Lambda function to send logs to it.

Providing a user-controlled log group was rolled out to commercial regions on 2023-11-16.
If you are deploying to another type of region, please check regional availability first.

---

##### ~~`logRemovalPolicy`~~<sup>Optional</sup> <a name="logRemovalPolicy" id="cdk-nextjs.OptionalEdgeFunctionProps.property.logRemovalPolicy"></a>

- *Deprecated:* use `logGroup` instead

```typescript
public readonly logRemovalPolicy: RemovalPolicy;
```

- *Type:* aws-cdk-lib.RemovalPolicy
- *Default:* RemovalPolicy.Retain

Determine the removal policy of the log group that is auto-created by this construct.

Normally you want to retain the log group so you can diagnose issues
from logs even after a deployment that no longer includes the log group.
In that case, use the normal date-based retention policy to age out your
logs.

---

##### ~~`logRetention`~~<sup>Optional</sup> <a name="logRetention" id="cdk-nextjs.OptionalEdgeFunctionProps.property.logRetention"></a>

- *Deprecated:* use `logGroup` instead

```typescript
public readonly logRetention: RetentionDays;
```

- *Type:* aws-cdk-lib.aws_logs.RetentionDays
- *Default:* logs.RetentionDays.INFINITE

The number of days log events are kept in CloudWatch Logs.

When updating
this property, unsetting it doesn't remove the log retention policy. To
remove the retention policy, set the value to `INFINITE`.

This is a legacy API and we strongly recommend you move away from it if you can.
Instead create a fully customizable log group with `logs.LogGroup` and use the `logGroup` property
to instruct the Lambda function to send logs to it.
Migrating from `logRetention` to `logGroup` will cause the name of the log group to change.
Users and code and referencing the name verbatim will have to adjust.

In AWS CDK code, you can access the log group name directly from the LogGroup construct:
```ts
import * as logs from 'aws-cdk-lib/aws-logs';

declare const myLogGroup: logs.LogGroup;
myLogGroup.logGroupName;
```

---

##### `logRetentionRetryOptions`<sup>Optional</sup> <a name="logRetentionRetryOptions" id="cdk-nextjs.OptionalEdgeFunctionProps.property.logRetentionRetryOptions"></a>

```typescript
public readonly logRetentionRetryOptions: LogRetentionRetryOptions;
```

- *Type:* aws-cdk-lib.aws_lambda.LogRetentionRetryOptions
- *Default:* Default AWS SDK retry options.

When log retention is specified, a custom resource attempts to create the CloudWatch log group.

These options control the retry policy when interacting with CloudWatch APIs.

This is a legacy API and we strongly recommend you migrate to `logGroup` if you can.
`logGroup` allows you to create a fully customizable log group and instruct the Lambda function to send logs to it.

---

##### `logRetentionRole`<sup>Optional</sup> <a name="logRetentionRole" id="cdk-nextjs.OptionalEdgeFunctionProps.property.logRetentionRole"></a>

```typescript
public readonly logRetentionRole: IRole;
```

- *Type:* aws-cdk-lib.aws_iam.IRole
- *Default:* A new role is created.

The IAM role for the Lambda function associated with the custom resource that sets the retention policy.

This is a legacy API and we strongly recommend you migrate to `logGroup` if you can.
`logGroup` allows you to create a fully customizable log group and instruct the Lambda function to send logs to it.

---

##### `maxEventAge`<sup>Optional</sup> <a name="maxEventAge" id="cdk-nextjs.OptionalEdgeFunctionProps.property.maxEventAge"></a>

```typescript
public readonly maxEventAge: Duration;
```

- *Type:* aws-cdk-lib.Duration
- *Default:* Duration.hours(6)

The maximum age of a request that Lambda sends to a function for processing.

Minimum: 60 seconds
Maximum: 6 hours

---

##### `memorySize`<sup>Optional</sup> <a name="memorySize" id="cdk-nextjs.OptionalEdgeFunctionProps.property.memorySize"></a>

```typescript
public readonly memorySize: number;
```

- *Type:* number
- *Default:* 128

The amount of memory, in MB, that is allocated to your Lambda function.

Lambda uses this value to proportionally allocate the amount of CPU
power. For more information, see Resource Model in the AWS Lambda
Developer Guide.

---

##### `onFailure`<sup>Optional</sup> <a name="onFailure" id="cdk-nextjs.OptionalEdgeFunctionProps.property.onFailure"></a>

```typescript
public readonly onFailure: IDestination;
```

- *Type:* aws-cdk-lib.aws_lambda.IDestination
- *Default:* no destination

The destination for failed invocations.

---

##### `onSuccess`<sup>Optional</sup> <a name="onSuccess" id="cdk-nextjs.OptionalEdgeFunctionProps.property.onSuccess"></a>

```typescript
public readonly onSuccess: IDestination;
```

- *Type:* aws-cdk-lib.aws_lambda.IDestination
- *Default:* no destination

The destination for successful invocations.

---

##### `paramsAndSecrets`<sup>Optional</sup> <a name="paramsAndSecrets" id="cdk-nextjs.OptionalEdgeFunctionProps.property.paramsAndSecrets"></a>

```typescript
public readonly paramsAndSecrets: ParamsAndSecretsLayerVersion;
```

- *Type:* aws-cdk-lib.aws_lambda.ParamsAndSecretsLayerVersion
- *Default:* No Parameters and Secrets Extension

Specify the configuration of Parameters and Secrets Extension.

---

##### `profiling`<sup>Optional</sup> <a name="profiling" id="cdk-nextjs.OptionalEdgeFunctionProps.property.profiling"></a>

```typescript
public readonly profiling: boolean;
```

- *Type:* boolean
- *Default:* No profiling.

Enable profiling.

---

##### `profilingGroup`<sup>Optional</sup> <a name="profilingGroup" id="cdk-nextjs.OptionalEdgeFunctionProps.property.profilingGroup"></a>

```typescript
public readonly profilingGroup: IProfilingGroup;
```

- *Type:* aws-cdk-lib.aws_codeguruprofiler.IProfilingGroup
- *Default:* A new profiling group will be created if `profiling` is set.

Profiling Group.

---

##### `recursiveLoop`<sup>Optional</sup> <a name="recursiveLoop" id="cdk-nextjs.OptionalEdgeFunctionProps.property.recursiveLoop"></a>

```typescript
public readonly recursiveLoop: RecursiveLoop;
```

- *Type:* aws-cdk-lib.aws_lambda.RecursiveLoop
- *Default:* RecursiveLoop.Terminate

Sets the Recursive Loop Protection for Lambda Function.

It lets Lambda detect and terminate unintended recursive loops.

---

##### `reservedConcurrentExecutions`<sup>Optional</sup> <a name="reservedConcurrentExecutions" id="cdk-nextjs.OptionalEdgeFunctionProps.property.reservedConcurrentExecutions"></a>

```typescript
public readonly reservedConcurrentExecutions: number;
```

- *Type:* number
- *Default:* No specific limit - account limit.

The maximum of concurrent executions you want to reserve for the function.

---

##### `retryAttempts`<sup>Optional</sup> <a name="retryAttempts" id="cdk-nextjs.OptionalEdgeFunctionProps.property.retryAttempts"></a>

```typescript
public readonly retryAttempts: number;
```

- *Type:* number
- *Default:* 2

The maximum number of times to retry when the function returns an error.

Minimum: 0
Maximum: 2

---

##### `role`<sup>Optional</sup> <a name="role" id="cdk-nextjs.OptionalEdgeFunctionProps.property.role"></a>

```typescript
public readonly role: IRole;
```

- *Type:* aws-cdk-lib.aws_iam.IRole
- *Default:* A unique role will be generated for this lambda function. Both supplied and generated roles can always be changed by calling `addToRolePolicy`.

Lambda execution role.

This is the role that will be assumed by the function upon execution.
It controls the permissions that the function will have. The Role must
be assumable by the 'lambda.amazonaws.com' service principal.

The default Role automatically has permissions granted for Lambda execution. If you
provide a Role, you must add the relevant AWS managed policies yourself.

The relevant managed policies are "service-role/AWSLambdaBasicExecutionRole" and
"service-role/AWSLambdaVPCAccessExecutionRole".

---

##### `runtime`<sup>Optional</sup> <a name="runtime" id="cdk-nextjs.OptionalEdgeFunctionProps.property.runtime"></a>

```typescript
public readonly runtime: Runtime;
```

- *Type:* aws-cdk-lib.aws_lambda.Runtime

The runtime environment for the Lambda function that you are uploading.

For valid values, see the Runtime property in the AWS Lambda Developer
Guide.

Use `Runtime.FROM_IMAGE` when defining a function from a Docker image.

---

##### `runtimeManagementMode`<sup>Optional</sup> <a name="runtimeManagementMode" id="cdk-nextjs.OptionalEdgeFunctionProps.property.runtimeManagementMode"></a>

```typescript
public readonly runtimeManagementMode: RuntimeManagementMode;
```

- *Type:* aws-cdk-lib.aws_lambda.RuntimeManagementMode
- *Default:* Auto

Sets the runtime management configuration for a function's version.

---

##### `securityGroups`<sup>Optional</sup> <a name="securityGroups" id="cdk-nextjs.OptionalEdgeFunctionProps.property.securityGroups"></a>

```typescript
public readonly securityGroups: ISecurityGroup[];
```

- *Type:* aws-cdk-lib.aws_ec2.ISecurityGroup[]
- *Default:* If the function is placed within a VPC and a security group is not specified, either by this or securityGroup prop, a dedicated security group will be created for this function.

The list of security groups to associate with the Lambda's network interfaces.

Only used if 'vpc' is supplied.

---

##### `snapStart`<sup>Optional</sup> <a name="snapStart" id="cdk-nextjs.OptionalEdgeFunctionProps.property.snapStart"></a>

```typescript
public readonly snapStart: SnapStartConf;
```

- *Type:* aws-cdk-lib.aws_lambda.SnapStartConf
- *Default:* No snapstart

Enable SnapStart for Lambda Function.

SnapStart is currently supported for Java 11, Java 17, Python 3.12, Python 3.13, and .NET 8 runtime,
as well as container image (OCI) deployments.

---

##### `stackId`<sup>Optional</sup> <a name="stackId" id="cdk-nextjs.OptionalEdgeFunctionProps.property.stackId"></a>

```typescript
public readonly stackId: string;
```

- *Type:* string
- *Default:* `edge-lambda-stack-${region}`

The stack ID of Lambda@Edge function.

---

##### ~~`systemLogLevel`~~<sup>Optional</sup> <a name="systemLogLevel" id="cdk-nextjs.OptionalEdgeFunctionProps.property.systemLogLevel"></a>

- *Deprecated:* Use `systemLogLevelV2` as a property instead.

```typescript
public readonly systemLogLevel: string;
```

- *Type:* string
- *Default:* "INFO"

Sets the system log level for the function.

---

##### `systemLogLevelV2`<sup>Optional</sup> <a name="systemLogLevelV2" id="cdk-nextjs.OptionalEdgeFunctionProps.property.systemLogLevelV2"></a>

```typescript
public readonly systemLogLevelV2: SystemLogLevel;
```

- *Type:* aws-cdk-lib.aws_lambda.SystemLogLevel
- *Default:* SystemLogLevel.INFO

Sets the system log level for the function.

---

##### `tenancyConfig`<sup>Optional</sup> <a name="tenancyConfig" id="cdk-nextjs.OptionalEdgeFunctionProps.property.tenancyConfig"></a>

```typescript
public readonly tenancyConfig: TenancyConfig;
```

- *Type:* aws-cdk-lib.aws_lambda.TenancyConfig
- *Default:* Tenant isolation is not enabled

The tenancy configuration for the function.

---

##### `timeout`<sup>Optional</sup> <a name="timeout" id="cdk-nextjs.OptionalEdgeFunctionProps.property.timeout"></a>

```typescript
public readonly timeout: Duration;
```

- *Type:* aws-cdk-lib.Duration
- *Default:* Duration.seconds(3)

The function execution time (in seconds) after which Lambda terminates the function.

Because the execution time affects cost, set this value
based on the function's expected execution time.

---

##### `tracing`<sup>Optional</sup> <a name="tracing" id="cdk-nextjs.OptionalEdgeFunctionProps.property.tracing"></a>

```typescript
public readonly tracing: Tracing;
```

- *Type:* aws-cdk-lib.aws_lambda.Tracing
- *Default:* Tracing.Disabled

Enable AWS X-Ray Tracing for Lambda Function.

---

##### `vpc`<sup>Optional</sup> <a name="vpc" id="cdk-nextjs.OptionalEdgeFunctionProps.property.vpc"></a>

```typescript
public readonly vpc: IVpc;
```

- *Type:* aws-cdk-lib.aws_ec2.IVpc
- *Default:* Function is not placed within a VPC.

VPC network to place Lambda network interfaces.

Specify this if the Lambda function needs to access resources in a VPC.
This is required when `vpcSubnets` is specified.

---

##### `vpcSubnets`<sup>Optional</sup> <a name="vpcSubnets" id="cdk-nextjs.OptionalEdgeFunctionProps.property.vpcSubnets"></a>

```typescript
public readonly vpcSubnets: SubnetSelection;
```

- *Type:* aws-cdk-lib.aws_ec2.SubnetSelection
- *Default:* the Vpc default strategy if not specified

Where to place the network interfaces within the VPC.

This requires `vpc` to be specified in order for interfaces to actually be
placed in the subnets. If `vpc` is not specify, this will raise an error.

Note: Internet access for Lambda Functions requires a NAT Gateway, so picking
public subnets is not allowed (unless `allowPublicSubnet` is set to `true`).

---

### OptionalFunctionProps <a name="OptionalFunctionProps" id="cdk-nextjs.OptionalFunctionProps"></a>

OptionalFunctionProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalFunctionProps.Initializer"></a>

```typescript
import { OptionalFunctionProps } from 'cdk-nextjs'

const optionalFunctionProps: OptionalFunctionProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.adotInstrumentation">adotInstrumentation</a></code> | <code>aws-cdk-lib.aws_lambda.AdotInstrumentationConfig</code> | Specify the configuration of AWS Distro for OpenTelemetry (ADOT) instrumentation. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.allowAllIpv6Outbound">allowAllIpv6Outbound</a></code> | <code>boolean</code> | Whether to allow the Lambda to send all ipv6 network traffic. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.allowAllOutbound">allowAllOutbound</a></code> | <code>boolean</code> | Whether to allow the Lambda to send all network traffic (except ipv6). |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.allowPublicSubnet">allowPublicSubnet</a></code> | <code>boolean</code> | Lambda Functions in a public subnet can NOT access the internet. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.applicationLogLevel">applicationLogLevel</a></code> | <code>string</code> | Sets the application log level for the function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.applicationLogLevelV2">applicationLogLevelV2</a></code> | <code>aws-cdk-lib.aws_lambda.ApplicationLogLevel</code> | Sets the application log level for the function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.architecture">architecture</a></code> | <code>aws-cdk-lib.aws_lambda.Architecture</code> | The system architectures compatible with this lambda function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.code">code</a></code> | <code>aws-cdk-lib.aws_lambda.Code</code> | The source code of your Lambda function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.codeSigningConfig">codeSigningConfig</a></code> | <code>aws-cdk-lib.interfaces.aws_lambda.ICodeSigningConfigRef</code> | Code signing config associated with this function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.currentVersionOptions">currentVersionOptions</a></code> | <code>aws-cdk-lib.aws_lambda.VersionOptions</code> | Options for the `lambda.Version` resource automatically created by the `fn.currentVersion` method. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.deadLetterQueue">deadLetterQueue</a></code> | <code>aws-cdk-lib.aws_sqs.IQueue</code> | The SQS queue to use if DLQ is enabled. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.deadLetterQueueEnabled">deadLetterQueueEnabled</a></code> | <code>boolean</code> | Enabled DLQ. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.deadLetterTopic">deadLetterTopic</a></code> | <code>aws-cdk-lib.aws_sns.ITopic</code> | The SNS topic to use as a DLQ. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.description">description</a></code> | <code>string</code> | A description of the function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.durableConfig">durableConfig</a></code> | <code>aws-cdk-lib.aws_lambda.DurableConfig</code> | The durable configuration for the function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.environment">environment</a></code> | <code>{[ key: string ]: string}</code> | Key-value pairs that Lambda caches and makes available for your Lambda functions. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.environmentEncryption">environmentEncryption</a></code> | <code>aws-cdk-lib.interfaces.aws_kms.IKeyRef</code> | The AWS KMS key that's used to encrypt your function's environment variables. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.ephemeralStorageSize">ephemeralStorageSize</a></code> | <code>aws-cdk-lib.Size</code> | The size of the function’s /tmp directory in MiB. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.events">events</a></code> | <code>aws-cdk-lib.aws_lambda.IEventSource[]</code> | Event sources for this function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.filesystem">filesystem</a></code> | <code>aws-cdk-lib.aws_lambda.FileSystem</code> | The filesystem configuration for the lambda function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.functionName">functionName</a></code> | <code>string</code> | A name for the function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.handler">handler</a></code> | <code>string</code> | The name of the method within your code that Lambda calls to execute your function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.initialPolicy">initialPolicy</a></code> | <code>aws-cdk-lib.aws_iam.PolicyStatement[]</code> | Initial policy statements to add to the created Lambda Role. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.insightsVersion">insightsVersion</a></code> | <code>aws-cdk-lib.aws_lambda.LambdaInsightsVersion</code> | Specify the version of CloudWatch Lambda insights to use for monitoring. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.ipv6AllowedForDualStack">ipv6AllowedForDualStack</a></code> | <code>boolean</code> | Allows outbound IPv6 traffic on VPC functions that are connected to dual-stack subnets. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.layers">layers</a></code> | <code>aws-cdk-lib.aws_lambda.ILayerVersion[]</code> | A list of layers to add to the function's execution environment. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.logFormat">logFormat</a></code> | <code>string</code> | Sets the logFormat for the function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.loggingFormat">loggingFormat</a></code> | <code>aws-cdk-lib.aws_lambda.LoggingFormat</code> | Sets the loggingFormat for the function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.logGroup">logGroup</a></code> | <code>aws-cdk-lib.interfaces.aws_logs.ILogGroupRef</code> | The log group the function sends logs to. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.logRemovalPolicy">logRemovalPolicy</a></code> | <code>aws-cdk-lib.RemovalPolicy</code> | Determine the removal policy of the log group that is auto-created by this construct. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.logRetention">logRetention</a></code> | <code>aws-cdk-lib.aws_logs.RetentionDays</code> | The number of days log events are kept in CloudWatch Logs. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.logRetentionRetryOptions">logRetentionRetryOptions</a></code> | <code>aws-cdk-lib.aws_lambda.LogRetentionRetryOptions</code> | When log retention is specified, a custom resource attempts to create the CloudWatch log group. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.logRetentionRole">logRetentionRole</a></code> | <code>aws-cdk-lib.aws_iam.IRole</code> | The IAM role for the Lambda function associated with the custom resource that sets the retention policy. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.maxEventAge">maxEventAge</a></code> | <code>aws-cdk-lib.Duration</code> | The maximum age of a request that Lambda sends to a function for processing. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.memorySize">memorySize</a></code> | <code>number</code> | The amount of memory, in MB, that is allocated to your Lambda function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.onFailure">onFailure</a></code> | <code>aws-cdk-lib.aws_lambda.IDestination</code> | The destination for failed invocations. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.onSuccess">onSuccess</a></code> | <code>aws-cdk-lib.aws_lambda.IDestination</code> | The destination for successful invocations. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.paramsAndSecrets">paramsAndSecrets</a></code> | <code>aws-cdk-lib.aws_lambda.ParamsAndSecretsLayerVersion</code> | Specify the configuration of Parameters and Secrets Extension. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.profiling">profiling</a></code> | <code>boolean</code> | Enable profiling. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.profilingGroup">profilingGroup</a></code> | <code>aws-cdk-lib.aws_codeguruprofiler.IProfilingGroup</code> | Profiling Group. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.recursiveLoop">recursiveLoop</a></code> | <code>aws-cdk-lib.aws_lambda.RecursiveLoop</code> | Sets the Recursive Loop Protection for Lambda Function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.reservedConcurrentExecutions">reservedConcurrentExecutions</a></code> | <code>number</code> | The maximum of concurrent executions you want to reserve for the function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.retryAttempts">retryAttempts</a></code> | <code>number</code> | The maximum number of times to retry when the function returns an error. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.role">role</a></code> | <code>aws-cdk-lib.aws_iam.IRole</code> | Lambda execution role. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.runtime">runtime</a></code> | <code>aws-cdk-lib.aws_lambda.Runtime</code> | The runtime environment for the Lambda function that you are uploading. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.runtimeManagementMode">runtimeManagementMode</a></code> | <code>aws-cdk-lib.aws_lambda.RuntimeManagementMode</code> | Sets the runtime management configuration for a function's version. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.securityGroups">securityGroups</a></code> | <code>aws-cdk-lib.aws_ec2.ISecurityGroup[]</code> | The list of security groups to associate with the Lambda's network interfaces. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.snapStart">snapStart</a></code> | <code>aws-cdk-lib.aws_lambda.SnapStartConf</code> | Enable SnapStart for Lambda Function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.systemLogLevel">systemLogLevel</a></code> | <code>string</code> | Sets the system log level for the function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.systemLogLevelV2">systemLogLevelV2</a></code> | <code>aws-cdk-lib.aws_lambda.SystemLogLevel</code> | Sets the system log level for the function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.tenancyConfig">tenancyConfig</a></code> | <code>aws-cdk-lib.aws_lambda.TenancyConfig</code> | The tenancy configuration for the function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.timeout">timeout</a></code> | <code>aws-cdk-lib.Duration</code> | The function execution time (in seconds) after which Lambda terminates the function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.tracing">tracing</a></code> | <code>aws-cdk-lib.aws_lambda.Tracing</code> | Enable AWS X-Ray Tracing for Lambda Function. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.vpc">vpc</a></code> | <code>aws-cdk-lib.aws_ec2.IVpc</code> | VPC network to place Lambda network interfaces. |
| <code><a href="#cdk-nextjs.OptionalFunctionProps.property.vpcSubnets">vpcSubnets</a></code> | <code>aws-cdk-lib.aws_ec2.SubnetSelection</code> | Where to place the network interfaces within the VPC. |

---

##### `adotInstrumentation`<sup>Optional</sup> <a name="adotInstrumentation" id="cdk-nextjs.OptionalFunctionProps.property.adotInstrumentation"></a>

```typescript
public readonly adotInstrumentation: AdotInstrumentationConfig;
```

- *Type:* aws-cdk-lib.aws_lambda.AdotInstrumentationConfig
- *Default:* No ADOT instrumentation

Specify the configuration of AWS Distro for OpenTelemetry (ADOT) instrumentation.

---

##### `allowAllIpv6Outbound`<sup>Optional</sup> <a name="allowAllIpv6Outbound" id="cdk-nextjs.OptionalFunctionProps.property.allowAllIpv6Outbound"></a>

```typescript
public readonly allowAllIpv6Outbound: boolean;
```

- *Type:* boolean
- *Default:* false

Whether to allow the Lambda to send all ipv6 network traffic.

If set to true, there will only be a single egress rule which allows all
outbound ipv6 traffic. If set to false, you must individually add traffic rules to allow the
Lambda to connect to network targets using ipv6.

Do not specify this property if the `securityGroups` or `securityGroup` property is set.
Instead, configure `allowAllIpv6Outbound` directly on the security group.

---

##### `allowAllOutbound`<sup>Optional</sup> <a name="allowAllOutbound" id="cdk-nextjs.OptionalFunctionProps.property.allowAllOutbound"></a>

```typescript
public readonly allowAllOutbound: boolean;
```

- *Type:* boolean
- *Default:* true

Whether to allow the Lambda to send all network traffic (except ipv6).

If set to false, you must individually add traffic rules to allow the
Lambda to connect to network targets.

Do not specify this property if the `securityGroups` or `securityGroup` property is set.
Instead, configure `allowAllOutbound` directly on the security group.

---

##### `allowPublicSubnet`<sup>Optional</sup> <a name="allowPublicSubnet" id="cdk-nextjs.OptionalFunctionProps.property.allowPublicSubnet"></a>

```typescript
public readonly allowPublicSubnet: boolean;
```

- *Type:* boolean
- *Default:* false

Lambda Functions in a public subnet can NOT access the internet.

Use this property to acknowledge this limitation and still place the function in a public subnet.

---

##### ~~`applicationLogLevel`~~<sup>Optional</sup> <a name="applicationLogLevel" id="cdk-nextjs.OptionalFunctionProps.property.applicationLogLevel"></a>

- *Deprecated:* Use `applicationLogLevelV2` as a property instead.

```typescript
public readonly applicationLogLevel: string;
```

- *Type:* string
- *Default:* "INFO"

Sets the application log level for the function.

---

##### `applicationLogLevelV2`<sup>Optional</sup> <a name="applicationLogLevelV2" id="cdk-nextjs.OptionalFunctionProps.property.applicationLogLevelV2"></a>

```typescript
public readonly applicationLogLevelV2: ApplicationLogLevel;
```

- *Type:* aws-cdk-lib.aws_lambda.ApplicationLogLevel
- *Default:* ApplicationLogLevel.INFO

Sets the application log level for the function.

---

##### `architecture`<sup>Optional</sup> <a name="architecture" id="cdk-nextjs.OptionalFunctionProps.property.architecture"></a>

```typescript
public readonly architecture: Architecture;
```

- *Type:* aws-cdk-lib.aws_lambda.Architecture
- *Default:* Architecture.X86_64

The system architectures compatible with this lambda function.

---

##### `code`<sup>Optional</sup> <a name="code" id="cdk-nextjs.OptionalFunctionProps.property.code"></a>

```typescript
public readonly code: Code;
```

- *Type:* aws-cdk-lib.aws_lambda.Code

The source code of your Lambda function.

You can point to a file in an
Amazon Simple Storage Service (Amazon S3) bucket or specify your source
code as inline text.

---

##### `codeSigningConfig`<sup>Optional</sup> <a name="codeSigningConfig" id="cdk-nextjs.OptionalFunctionProps.property.codeSigningConfig"></a>

```typescript
public readonly codeSigningConfig: ICodeSigningConfigRef;
```

- *Type:* aws-cdk-lib.interfaces.aws_lambda.ICodeSigningConfigRef
- *Default:* Not Sign the Code

Code signing config associated with this function.

---

##### `currentVersionOptions`<sup>Optional</sup> <a name="currentVersionOptions" id="cdk-nextjs.OptionalFunctionProps.property.currentVersionOptions"></a>

```typescript
public readonly currentVersionOptions: VersionOptions;
```

- *Type:* aws-cdk-lib.aws_lambda.VersionOptions
- *Default:* default options as described in `VersionOptions`

Options for the `lambda.Version` resource automatically created by the `fn.currentVersion` method.

---

##### `deadLetterQueue`<sup>Optional</sup> <a name="deadLetterQueue" id="cdk-nextjs.OptionalFunctionProps.property.deadLetterQueue"></a>

```typescript
public readonly deadLetterQueue: IQueue;
```

- *Type:* aws-cdk-lib.aws_sqs.IQueue
- *Default:* SQS queue with 14 day retention period if `deadLetterQueueEnabled` is `true`

The SQS queue to use if DLQ is enabled.

If SNS topic is desired, specify `deadLetterTopic` property instead.

---

##### `deadLetterQueueEnabled`<sup>Optional</sup> <a name="deadLetterQueueEnabled" id="cdk-nextjs.OptionalFunctionProps.property.deadLetterQueueEnabled"></a>

```typescript
public readonly deadLetterQueueEnabled: boolean;
```

- *Type:* boolean
- *Default:* false unless `deadLetterQueue` is set, which implies DLQ is enabled.

Enabled DLQ.

If `deadLetterQueue` is undefined,
an SQS queue with default options will be defined for your Function.

---

##### `deadLetterTopic`<sup>Optional</sup> <a name="deadLetterTopic" id="cdk-nextjs.OptionalFunctionProps.property.deadLetterTopic"></a>

```typescript
public readonly deadLetterTopic: ITopic;
```

- *Type:* aws-cdk-lib.aws_sns.ITopic
- *Default:* no SNS topic

The SNS topic to use as a DLQ.

Note that if `deadLetterQueueEnabled` is set to `true`, an SQS queue will be created
rather than an SNS topic. Using an SNS topic as a DLQ requires this property to be set explicitly.

---

##### `description`<sup>Optional</sup> <a name="description" id="cdk-nextjs.OptionalFunctionProps.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string
- *Default:* No description.

A description of the function.

---

##### `durableConfig`<sup>Optional</sup> <a name="durableConfig" id="cdk-nextjs.OptionalFunctionProps.property.durableConfig"></a>

```typescript
public readonly durableConfig: DurableConfig;
```

- *Type:* aws-cdk-lib.aws_lambda.DurableConfig
- *Default:* No durable configuration

The durable configuration for the function.

If durability is added to an existing function, a resource replacement will be triggered.
See the 'durableConfig' section in the module README for more details.

---

##### `environment`<sup>Optional</sup> <a name="environment" id="cdk-nextjs.OptionalFunctionProps.property.environment"></a>

```typescript
public readonly environment: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* No environment variables.

Key-value pairs that Lambda caches and makes available for your Lambda functions.

Use environment variables to apply configuration changes, such
as test and production environment configurations, without changing your
Lambda function source code.

---

##### `environmentEncryption`<sup>Optional</sup> <a name="environmentEncryption" id="cdk-nextjs.OptionalFunctionProps.property.environmentEncryption"></a>

```typescript
public readonly environmentEncryption: IKeyRef;
```

- *Type:* aws-cdk-lib.interfaces.aws_kms.IKeyRef
- *Default:* AWS Lambda creates and uses an AWS managed customer master key (CMK).

The AWS KMS key that's used to encrypt your function's environment variables.

---

##### `ephemeralStorageSize`<sup>Optional</sup> <a name="ephemeralStorageSize" id="cdk-nextjs.OptionalFunctionProps.property.ephemeralStorageSize"></a>

```typescript
public readonly ephemeralStorageSize: Size;
```

- *Type:* aws-cdk-lib.Size
- *Default:* 512 MiB

The size of the function’s /tmp directory in MiB.

---

##### `events`<sup>Optional</sup> <a name="events" id="cdk-nextjs.OptionalFunctionProps.property.events"></a>

```typescript
public readonly events: IEventSource[];
```

- *Type:* aws-cdk-lib.aws_lambda.IEventSource[]
- *Default:* No event sources.

Event sources for this function.

You can also add event sources using `addEventSource`.

---

##### `filesystem`<sup>Optional</sup> <a name="filesystem" id="cdk-nextjs.OptionalFunctionProps.property.filesystem"></a>

```typescript
public readonly filesystem: FileSystem;
```

- *Type:* aws-cdk-lib.aws_lambda.FileSystem
- *Default:* will not mount any filesystem

The filesystem configuration for the lambda function.

---

##### `functionName`<sup>Optional</sup> <a name="functionName" id="cdk-nextjs.OptionalFunctionProps.property.functionName"></a>

```typescript
public readonly functionName: string;
```

- *Type:* string
- *Default:* AWS CloudFormation generates a unique physical ID and uses that ID for the function's name. For more information, see Name Type.

A name for the function.

---

##### `handler`<sup>Optional</sup> <a name="handler" id="cdk-nextjs.OptionalFunctionProps.property.handler"></a>

```typescript
public readonly handler: string;
```

- *Type:* string

The name of the method within your code that Lambda calls to execute your function.

The format includes the file name. It can also include
namespaces and other qualifiers, depending on the runtime.
For more information, see https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html.

Use `Handler.FROM_IMAGE` when defining a function from a Docker image.

NOTE: If you specify your source code as inline text by specifying the
ZipFile property within the Code property, specify index.function_name as
the handler.

---

##### `initialPolicy`<sup>Optional</sup> <a name="initialPolicy" id="cdk-nextjs.OptionalFunctionProps.property.initialPolicy"></a>

```typescript
public readonly initialPolicy: PolicyStatement[];
```

- *Type:* aws-cdk-lib.aws_iam.PolicyStatement[]
- *Default:* No policy statements are added to the created Lambda role.

Initial policy statements to add to the created Lambda Role.

You can call `addToRolePolicy` to the created lambda to add statements post creation.

---

##### `insightsVersion`<sup>Optional</sup> <a name="insightsVersion" id="cdk-nextjs.OptionalFunctionProps.property.insightsVersion"></a>

```typescript
public readonly insightsVersion: LambdaInsightsVersion;
```

- *Type:* aws-cdk-lib.aws_lambda.LambdaInsightsVersion
- *Default:* No Lambda Insights

Specify the version of CloudWatch Lambda insights to use for monitoring.

---

##### `ipv6AllowedForDualStack`<sup>Optional</sup> <a name="ipv6AllowedForDualStack" id="cdk-nextjs.OptionalFunctionProps.property.ipv6AllowedForDualStack"></a>

```typescript
public readonly ipv6AllowedForDualStack: boolean;
```

- *Type:* boolean
- *Default:* false

Allows outbound IPv6 traffic on VPC functions that are connected to dual-stack subnets.

Only used if 'vpc' is supplied.

---

##### `layers`<sup>Optional</sup> <a name="layers" id="cdk-nextjs.OptionalFunctionProps.property.layers"></a>

```typescript
public readonly layers: ILayerVersion[];
```

- *Type:* aws-cdk-lib.aws_lambda.ILayerVersion[]
- *Default:* No layers.

A list of layers to add to the function's execution environment.

You can configure your Lambda function to pull in
additional code during initialization in the form of layers. Layers are packages of libraries or other dependencies
that can be used by multiple functions.

---

##### ~~`logFormat`~~<sup>Optional</sup> <a name="logFormat" id="cdk-nextjs.OptionalFunctionProps.property.logFormat"></a>

- *Deprecated:* Use `loggingFormat` as a property instead.

```typescript
public readonly logFormat: string;
```

- *Type:* string
- *Default:* "Text"

Sets the logFormat for the function.

---

##### `loggingFormat`<sup>Optional</sup> <a name="loggingFormat" id="cdk-nextjs.OptionalFunctionProps.property.loggingFormat"></a>

```typescript
public readonly loggingFormat: LoggingFormat;
```

- *Type:* aws-cdk-lib.aws_lambda.LoggingFormat
- *Default:* LoggingFormat.TEXT

Sets the loggingFormat for the function.

---

##### `logGroup`<sup>Optional</sup> <a name="logGroup" id="cdk-nextjs.OptionalFunctionProps.property.logGroup"></a>

```typescript
public readonly logGroup: ILogGroupRef;
```

- *Type:* aws-cdk-lib.interfaces.aws_logs.ILogGroupRef
- *Default:* `/aws/lambda/${this.functionName}` - default log group created by Lambda

The log group the function sends logs to.

By default, Lambda functions send logs to an automatically created default log group named /aws/lambda/\<function name\>.
However you cannot change the properties of this auto-created log group using the AWS CDK, e.g. you cannot set a different log retention.

Use the `logGroup` property to create a fully customizable LogGroup ahead of time, and instruct the Lambda function to send logs to it.

Providing a user-controlled log group was rolled out to commercial regions on 2023-11-16.
If you are deploying to another type of region, please check regional availability first.

---

##### ~~`logRemovalPolicy`~~<sup>Optional</sup> <a name="logRemovalPolicy" id="cdk-nextjs.OptionalFunctionProps.property.logRemovalPolicy"></a>

- *Deprecated:* use `logGroup` instead

```typescript
public readonly logRemovalPolicy: RemovalPolicy;
```

- *Type:* aws-cdk-lib.RemovalPolicy
- *Default:* RemovalPolicy.Retain

Determine the removal policy of the log group that is auto-created by this construct.

Normally you want to retain the log group so you can diagnose issues
from logs even after a deployment that no longer includes the log group.
In that case, use the normal date-based retention policy to age out your
logs.

---

##### ~~`logRetention`~~<sup>Optional</sup> <a name="logRetention" id="cdk-nextjs.OptionalFunctionProps.property.logRetention"></a>

- *Deprecated:* use `logGroup` instead

```typescript
public readonly logRetention: RetentionDays;
```

- *Type:* aws-cdk-lib.aws_logs.RetentionDays
- *Default:* logs.RetentionDays.INFINITE

The number of days log events are kept in CloudWatch Logs.

When updating
this property, unsetting it doesn't remove the log retention policy. To
remove the retention policy, set the value to `INFINITE`.

This is a legacy API and we strongly recommend you move away from it if you can.
Instead create a fully customizable log group with `logs.LogGroup` and use the `logGroup` property
to instruct the Lambda function to send logs to it.
Migrating from `logRetention` to `logGroup` will cause the name of the log group to change.
Users and code and referencing the name verbatim will have to adjust.

In AWS CDK code, you can access the log group name directly from the LogGroup construct:
```ts
import * as logs from 'aws-cdk-lib/aws-logs';

declare const myLogGroup: logs.LogGroup;
myLogGroup.logGroupName;
```

---

##### `logRetentionRetryOptions`<sup>Optional</sup> <a name="logRetentionRetryOptions" id="cdk-nextjs.OptionalFunctionProps.property.logRetentionRetryOptions"></a>

```typescript
public readonly logRetentionRetryOptions: LogRetentionRetryOptions;
```

- *Type:* aws-cdk-lib.aws_lambda.LogRetentionRetryOptions
- *Default:* Default AWS SDK retry options.

When log retention is specified, a custom resource attempts to create the CloudWatch log group.

These options control the retry policy when interacting with CloudWatch APIs.

This is a legacy API and we strongly recommend you migrate to `logGroup` if you can.
`logGroup` allows you to create a fully customizable log group and instruct the Lambda function to send logs to it.

---

##### `logRetentionRole`<sup>Optional</sup> <a name="logRetentionRole" id="cdk-nextjs.OptionalFunctionProps.property.logRetentionRole"></a>

```typescript
public readonly logRetentionRole: IRole;
```

- *Type:* aws-cdk-lib.aws_iam.IRole
- *Default:* A new role is created.

The IAM role for the Lambda function associated with the custom resource that sets the retention policy.

This is a legacy API and we strongly recommend you migrate to `logGroup` if you can.
`logGroup` allows you to create a fully customizable log group and instruct the Lambda function to send logs to it.

---

##### `maxEventAge`<sup>Optional</sup> <a name="maxEventAge" id="cdk-nextjs.OptionalFunctionProps.property.maxEventAge"></a>

```typescript
public readonly maxEventAge: Duration;
```

- *Type:* aws-cdk-lib.Duration
- *Default:* Duration.hours(6)

The maximum age of a request that Lambda sends to a function for processing.

Minimum: 60 seconds
Maximum: 6 hours

---

##### `memorySize`<sup>Optional</sup> <a name="memorySize" id="cdk-nextjs.OptionalFunctionProps.property.memorySize"></a>

```typescript
public readonly memorySize: number;
```

- *Type:* number
- *Default:* 128

The amount of memory, in MB, that is allocated to your Lambda function.

Lambda uses this value to proportionally allocate the amount of CPU
power. For more information, see Resource Model in the AWS Lambda
Developer Guide.

---

##### `onFailure`<sup>Optional</sup> <a name="onFailure" id="cdk-nextjs.OptionalFunctionProps.property.onFailure"></a>

```typescript
public readonly onFailure: IDestination;
```

- *Type:* aws-cdk-lib.aws_lambda.IDestination
- *Default:* no destination

The destination for failed invocations.

---

##### `onSuccess`<sup>Optional</sup> <a name="onSuccess" id="cdk-nextjs.OptionalFunctionProps.property.onSuccess"></a>

```typescript
public readonly onSuccess: IDestination;
```

- *Type:* aws-cdk-lib.aws_lambda.IDestination
- *Default:* no destination

The destination for successful invocations.

---

##### `paramsAndSecrets`<sup>Optional</sup> <a name="paramsAndSecrets" id="cdk-nextjs.OptionalFunctionProps.property.paramsAndSecrets"></a>

```typescript
public readonly paramsAndSecrets: ParamsAndSecretsLayerVersion;
```

- *Type:* aws-cdk-lib.aws_lambda.ParamsAndSecretsLayerVersion
- *Default:* No Parameters and Secrets Extension

Specify the configuration of Parameters and Secrets Extension.

---

##### `profiling`<sup>Optional</sup> <a name="profiling" id="cdk-nextjs.OptionalFunctionProps.property.profiling"></a>

```typescript
public readonly profiling: boolean;
```

- *Type:* boolean
- *Default:* No profiling.

Enable profiling.

---

##### `profilingGroup`<sup>Optional</sup> <a name="profilingGroup" id="cdk-nextjs.OptionalFunctionProps.property.profilingGroup"></a>

```typescript
public readonly profilingGroup: IProfilingGroup;
```

- *Type:* aws-cdk-lib.aws_codeguruprofiler.IProfilingGroup
- *Default:* A new profiling group will be created if `profiling` is set.

Profiling Group.

---

##### `recursiveLoop`<sup>Optional</sup> <a name="recursiveLoop" id="cdk-nextjs.OptionalFunctionProps.property.recursiveLoop"></a>

```typescript
public readonly recursiveLoop: RecursiveLoop;
```

- *Type:* aws-cdk-lib.aws_lambda.RecursiveLoop
- *Default:* RecursiveLoop.Terminate

Sets the Recursive Loop Protection for Lambda Function.

It lets Lambda detect and terminate unintended recursive loops.

---

##### `reservedConcurrentExecutions`<sup>Optional</sup> <a name="reservedConcurrentExecutions" id="cdk-nextjs.OptionalFunctionProps.property.reservedConcurrentExecutions"></a>

```typescript
public readonly reservedConcurrentExecutions: number;
```

- *Type:* number
- *Default:* No specific limit - account limit.

The maximum of concurrent executions you want to reserve for the function.

---

##### `retryAttempts`<sup>Optional</sup> <a name="retryAttempts" id="cdk-nextjs.OptionalFunctionProps.property.retryAttempts"></a>

```typescript
public readonly retryAttempts: number;
```

- *Type:* number
- *Default:* 2

The maximum number of times to retry when the function returns an error.

Minimum: 0
Maximum: 2

---

##### `role`<sup>Optional</sup> <a name="role" id="cdk-nextjs.OptionalFunctionProps.property.role"></a>

```typescript
public readonly role: IRole;
```

- *Type:* aws-cdk-lib.aws_iam.IRole
- *Default:* A unique role will be generated for this lambda function. Both supplied and generated roles can always be changed by calling `addToRolePolicy`.

Lambda execution role.

This is the role that will be assumed by the function upon execution.
It controls the permissions that the function will have. The Role must
be assumable by the 'lambda.amazonaws.com' service principal.

The default Role automatically has permissions granted for Lambda execution. If you
provide a Role, you must add the relevant AWS managed policies yourself.

The relevant managed policies are "service-role/AWSLambdaBasicExecutionRole" and
"service-role/AWSLambdaVPCAccessExecutionRole".

---

##### `runtime`<sup>Optional</sup> <a name="runtime" id="cdk-nextjs.OptionalFunctionProps.property.runtime"></a>

```typescript
public readonly runtime: Runtime;
```

- *Type:* aws-cdk-lib.aws_lambda.Runtime

The runtime environment for the Lambda function that you are uploading.

For valid values, see the Runtime property in the AWS Lambda Developer
Guide.

Use `Runtime.FROM_IMAGE` when defining a function from a Docker image.

---

##### `runtimeManagementMode`<sup>Optional</sup> <a name="runtimeManagementMode" id="cdk-nextjs.OptionalFunctionProps.property.runtimeManagementMode"></a>

```typescript
public readonly runtimeManagementMode: RuntimeManagementMode;
```

- *Type:* aws-cdk-lib.aws_lambda.RuntimeManagementMode
- *Default:* Auto

Sets the runtime management configuration for a function's version.

---

##### `securityGroups`<sup>Optional</sup> <a name="securityGroups" id="cdk-nextjs.OptionalFunctionProps.property.securityGroups"></a>

```typescript
public readonly securityGroups: ISecurityGroup[];
```

- *Type:* aws-cdk-lib.aws_ec2.ISecurityGroup[]
- *Default:* If the function is placed within a VPC and a security group is not specified, either by this or securityGroup prop, a dedicated security group will be created for this function.

The list of security groups to associate with the Lambda's network interfaces.

Only used if 'vpc' is supplied.

---

##### `snapStart`<sup>Optional</sup> <a name="snapStart" id="cdk-nextjs.OptionalFunctionProps.property.snapStart"></a>

```typescript
public readonly snapStart: SnapStartConf;
```

- *Type:* aws-cdk-lib.aws_lambda.SnapStartConf
- *Default:* No snapstart

Enable SnapStart for Lambda Function.

SnapStart is currently supported for Java 11, Java 17, Python 3.12, Python 3.13, and .NET 8 runtime,
as well as container image (OCI) deployments.

---

##### ~~`systemLogLevel`~~<sup>Optional</sup> <a name="systemLogLevel" id="cdk-nextjs.OptionalFunctionProps.property.systemLogLevel"></a>

- *Deprecated:* Use `systemLogLevelV2` as a property instead.

```typescript
public readonly systemLogLevel: string;
```

- *Type:* string
- *Default:* "INFO"

Sets the system log level for the function.

---

##### `systemLogLevelV2`<sup>Optional</sup> <a name="systemLogLevelV2" id="cdk-nextjs.OptionalFunctionProps.property.systemLogLevelV2"></a>

```typescript
public readonly systemLogLevelV2: SystemLogLevel;
```

- *Type:* aws-cdk-lib.aws_lambda.SystemLogLevel
- *Default:* SystemLogLevel.INFO

Sets the system log level for the function.

---

##### `tenancyConfig`<sup>Optional</sup> <a name="tenancyConfig" id="cdk-nextjs.OptionalFunctionProps.property.tenancyConfig"></a>

```typescript
public readonly tenancyConfig: TenancyConfig;
```

- *Type:* aws-cdk-lib.aws_lambda.TenancyConfig
- *Default:* Tenant isolation is not enabled

The tenancy configuration for the function.

---

##### `timeout`<sup>Optional</sup> <a name="timeout" id="cdk-nextjs.OptionalFunctionProps.property.timeout"></a>

```typescript
public readonly timeout: Duration;
```

- *Type:* aws-cdk-lib.Duration
- *Default:* Duration.seconds(3)

The function execution time (in seconds) after which Lambda terminates the function.

Because the execution time affects cost, set this value
based on the function's expected execution time.

---

##### `tracing`<sup>Optional</sup> <a name="tracing" id="cdk-nextjs.OptionalFunctionProps.property.tracing"></a>

```typescript
public readonly tracing: Tracing;
```

- *Type:* aws-cdk-lib.aws_lambda.Tracing
- *Default:* Tracing.Disabled

Enable AWS X-Ray Tracing for Lambda Function.

---

##### `vpc`<sup>Optional</sup> <a name="vpc" id="cdk-nextjs.OptionalFunctionProps.property.vpc"></a>

```typescript
public readonly vpc: IVpc;
```

- *Type:* aws-cdk-lib.aws_ec2.IVpc
- *Default:* Function is not placed within a VPC.

VPC network to place Lambda network interfaces.

Specify this if the Lambda function needs to access resources in a VPC.
This is required when `vpcSubnets` is specified.

---

##### `vpcSubnets`<sup>Optional</sup> <a name="vpcSubnets" id="cdk-nextjs.OptionalFunctionProps.property.vpcSubnets"></a>

```typescript
public readonly vpcSubnets: SubnetSelection;
```

- *Type:* aws-cdk-lib.aws_ec2.SubnetSelection
- *Default:* the Vpc default strategy if not specified

Where to place the network interfaces within the VPC.

This requires `vpc` to be specified in order for interfaces to actually be
placed in the subnets. If `vpc` is not specify, this will raise an error.

Note: Internet access for Lambda Functions requires a NAT Gateway, so picking
public subnets is not allowed (unless `allowPublicSubnet` is set to `true`).

---

### OptionalFunctionUrlProps <a name="OptionalFunctionUrlProps" id="cdk-nextjs.OptionalFunctionUrlProps"></a>

OptionalFunctionUrlProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalFunctionUrlProps.Initializer"></a>

```typescript
import { OptionalFunctionUrlProps } from 'cdk-nextjs'

const optionalFunctionUrlProps: OptionalFunctionUrlProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalFunctionUrlProps.property.authType">authType</a></code> | <code>aws-cdk-lib.aws_lambda.FunctionUrlAuthType</code> | The type of authentication that your function URL uses. |
| <code><a href="#cdk-nextjs.OptionalFunctionUrlProps.property.cors">cors</a></code> | <code>aws-cdk-lib.aws_lambda.FunctionUrlCorsOptions</code> | The cross-origin resource sharing (CORS) settings for your function URL. |
| <code><a href="#cdk-nextjs.OptionalFunctionUrlProps.property.function">function</a></code> | <code>aws-cdk-lib.aws_lambda.IFunction</code> | The function to which this url refers. |
| <code><a href="#cdk-nextjs.OptionalFunctionUrlProps.property.invokeMode">invokeMode</a></code> | <code>aws-cdk-lib.aws_lambda.InvokeMode</code> | The type of invocation mode that your Lambda function uses. |

---

##### `authType`<sup>Optional</sup> <a name="authType" id="cdk-nextjs.OptionalFunctionUrlProps.property.authType"></a>

```typescript
public readonly authType: FunctionUrlAuthType;
```

- *Type:* aws-cdk-lib.aws_lambda.FunctionUrlAuthType
- *Default:* FunctionUrlAuthType.AWS_IAM

The type of authentication that your function URL uses.

---

##### `cors`<sup>Optional</sup> <a name="cors" id="cdk-nextjs.OptionalFunctionUrlProps.property.cors"></a>

```typescript
public readonly cors: FunctionUrlCorsOptions;
```

- *Type:* aws-cdk-lib.aws_lambda.FunctionUrlCorsOptions
- *Default:* No CORS configuration.

The cross-origin resource sharing (CORS) settings for your function URL.

---

##### `function`<sup>Optional</sup> <a name="function" id="cdk-nextjs.OptionalFunctionUrlProps.property.function"></a>

```typescript
public readonly function: IFunction;
```

- *Type:* aws-cdk-lib.aws_lambda.IFunction

The function to which this url refers.

It can also be an `Alias` but not a `Version`.

---

##### `invokeMode`<sup>Optional</sup> <a name="invokeMode" id="cdk-nextjs.OptionalFunctionUrlProps.property.invokeMode"></a>

```typescript
public readonly invokeMode: InvokeMode;
```

- *Type:* aws-cdk-lib.aws_lambda.InvokeMode
- *Default:* InvokeMode.BUFFERED

The type of invocation mode that your Lambda function uses.

---

### OptionalGatewayResponseOptions <a name="OptionalGatewayResponseOptions" id="cdk-nextjs.OptionalGatewayResponseOptions"></a>

OptionalGatewayResponseOptions.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalGatewayResponseOptions.Initializer"></a>

```typescript
import { OptionalGatewayResponseOptions } from 'cdk-nextjs'

const optionalGatewayResponseOptions: OptionalGatewayResponseOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalGatewayResponseOptions.property.responseHeaders">responseHeaders</a></code> | <code>{[ key: string ]: string}</code> | Custom headers parameters for response. |
| <code><a href="#cdk-nextjs.OptionalGatewayResponseOptions.property.statusCode">statusCode</a></code> | <code>string</code> | Http status code for response. |
| <code><a href="#cdk-nextjs.OptionalGatewayResponseOptions.property.templates">templates</a></code> | <code>{[ key: string ]: string}</code> | Custom templates to get mapped as response. |

---

##### `responseHeaders`<sup>Optional</sup> <a name="responseHeaders" id="cdk-nextjs.OptionalGatewayResponseOptions.property.responseHeaders"></a>

```typescript
public readonly responseHeaders: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* no headers

Custom headers parameters for response.

---

##### `statusCode`<sup>Optional</sup> <a name="statusCode" id="cdk-nextjs.OptionalGatewayResponseOptions.property.statusCode"></a>

```typescript
public readonly statusCode: string;
```

- *Type:* string
- *Default:* standard http status code for the response type.

Http status code for response.

---

##### `templates`<sup>Optional</sup> <a name="templates" id="cdk-nextjs.OptionalGatewayResponseOptions.property.templates"></a>

```typescript
public readonly templates: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* Response from api will be returned without applying any transformation.

Custom templates to get mapped as response.

---

### OptionalNextjsApiProps <a name="OptionalNextjsApiProps" id="cdk-nextjs.OptionalNextjsApiProps"></a>

OptionalNextjsApiProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalNextjsApiProps.Initializer"></a>

```typescript
import { OptionalNextjsApiProps } from 'cdk-nextjs'

const optionalNextjsApiProps: OptionalNextjsApiProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalNextjsApiProps.property.basePath">basePath</a></code> | <code>string</code> | Optional base path for the application. |
| <code><a href="#cdk-nextjs.OptionalNextjsApiProps.property.missingRouteNotFound">missingRouteNotFound</a></code> | <code>boolean</code> | Answer 404 to a request that no resource, or no method on its resource, matches, the way `next start` answers a path it has no route for. |
| <code><a href="#cdk-nextjs.OptionalNextjsApiProps.property.publicDirEntries">publicDirEntries</a></code> | <code><a href="#cdk-nextjs.PublicDirEntry">PublicDirEntry</a>[]</code> | Path to directory of Next.js app's public directory. Used to add resources to API Gateway REST API for public directory to go directly to S3. |
| <code><a href="#cdk-nextjs.OptionalNextjsApiProps.property.redeployAfterUpdate">redeployAfterUpdate</a></code> | <code>boolean</code> | Deploy the stage again once each stack update has finished, so it serves the API as it is after the update. |
| <code><a href="#cdk-nextjs.OptionalNextjsApiProps.property.serverFunction">serverFunction</a></code> | <code>aws-cdk-lib.aws_lambda.IFunction</code> | Required if `NextjsRegionalFunctions`. |
| <code><a href="#cdk-nextjs.OptionalNextjsApiProps.property.serviceWorkerAllowed">serviceWorkerAllowed</a></code> | <code>string</code> | The `Service-Worker-Allowed` header for `_next/static/service-worker/*`, which Next.js sends so a compiled service worker can register at a scope wider than its own directory, such as `/`. S3 can't send an arbitrary header, so setting this adds a resource for those files whose integration response does. Next.js uses the app's `basePath`, or `/` for none. |
| <code><a href="#cdk-nextjs.OptionalNextjsApiProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | The S3 bucket containing static assets. |
| <code><a href="#cdk-nextjs.OptionalNextjsApiProps.property.staticAssetsKeyPrefix">staticAssetsKeyPrefix</a></code> | <code>string</code> | S3 key prefix the static assets were uploaded under, i.e. `NextjsStaticAssets.keyPrefix`, which namespaces a shared bucket. Independent of `basePath` above: that one is the URL prefix the REST API serves the app at (commonly the API Gateway stage), while this one is where the objects live in the bucket. `_next/static` and public directory requests are mapped to S3 keys directly, so they 404 unless this prefix is applied. |
| <code><a href="#cdk-nextjs.OptionalNextjsApiProps.property.vpc">vpc</a></code> | <code>aws-cdk-lib.aws_ec2.IVpc</code> | [Future] Required if `NextjsRegionalContainers`. |

---

##### `basePath`<sup>Optional</sup> <a name="basePath" id="cdk-nextjs.OptionalNextjsApiProps.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string

Optional base path for the application.

---

##### `missingRouteNotFound`<sup>Optional</sup> <a name="missingRouteNotFound" id="cdk-nextjs.OptionalNextjsApiProps.property.missingRouteNotFound"></a>

```typescript
public readonly missingRouteNotFound: boolean;
```

- *Type:* boolean
- *Default:* true

Answer 404 to a request that no resource, or no method on its resource, matches, the way `next start` answers a path it has no route for.

API Gateway calls that case `MISSING_AUTHENTICATION_TOKEN` and answers it
itself, with a 403 `{"message":"Missing Authentication Token"}` that reads
like an auth failure. With a `basePath` every path outside it is such a
request, since the resource tree starts at the base path. So is a method a
resource doesn't declare, such as a `HEAD` on the `GET`-only static assets.

The response applies to the whole REST API, so it is skipped, keeping the
403, when:
- `overrides.restApiProps.defaultMethodOptions.authorizationType` is
  `AWS_IAM`: API Gateway reports an unsigned request with this same type,
  and a 404 would hide the auth failure.
- the REST API already has a `MISSING_AUTHENTICATION_TOKEN` response, for
  example one added with `api.addGatewayResponse()`: API Gateway takes one
  response per type, and the one added by hand wins.

Customize it with `overrides.missingRouteResponseProps`.

---

##### `publicDirEntries`<sup>Optional</sup> <a name="publicDirEntries" id="cdk-nextjs.OptionalNextjsApiProps.property.publicDirEntries"></a>

```typescript
public readonly publicDirEntries: PublicDirEntry[];
```

- *Type:* <a href="#cdk-nextjs.PublicDirEntry">PublicDirEntry</a>[]

Path to directory of Next.js app's public directory. Used to add resources to API Gateway REST API for public directory to go directly to S3.

---

##### `redeployAfterUpdate`<sup>Optional</sup> <a name="redeployAfterUpdate" id="cdk-nextjs.OptionalNextjsApiProps.property.redeployAfterUpdate"></a>

```typescript
public readonly redeployAfterUpdate: boolean;
```

- *Type:* boolean
- *Default:* true

Deploy the stage again once each stack update has finished, so it serves the API as it is after the update.

CloudFormation snapshots the API into a new deployment while resources
removed from the template still exist — it deletes them only during
cleanup — so the stage keeps serving them. After removing a function
group, its routes then point at a deleted Lambda and answer 500 until the
next deployment. An EventBridge rule on this stack's `UPDATE_COMPLETE`
(and `UPDATE_ROLLBACK_COMPLETE`) invokes a small function that deploys the
stage from the live API and deletes the deployments its earlier runs made.

Ignored when `overrides.restApiProps.deploy` is `false`: there is no stage.

---

##### `serverFunction`<sup>Optional</sup> <a name="serverFunction" id="cdk-nextjs.OptionalNextjsApiProps.property.serverFunction"></a>

```typescript
public readonly serverFunction: IFunction;
```

- *Type:* aws-cdk-lib.aws_lambda.IFunction

Required if `NextjsRegionalFunctions`.

The Lambda function for server-side rendering

---

##### `serviceWorkerAllowed`<sup>Optional</sup> <a name="serviceWorkerAllowed" id="cdk-nextjs.OptionalNextjsApiProps.property.serviceWorkerAllowed"></a>

```typescript
public readonly serviceWorkerAllowed: string;
```

- *Type:* string
- *Default:* no resource; the build has no service worker

The `Service-Worker-Allowed` header for `_next/static/service-worker/*`, which Next.js sends so a compiled service worker can register at a scope wider than its own directory, such as `/`. S3 can't send an arbitrary header, so setting this adds a resource for those files whose integration response does. Next.js uses the app's `basePath`, or `/` for none.

---

##### `staticAssetsBucket`<sup>Optional</sup> <a name="staticAssetsBucket" id="cdk-nextjs.OptionalNextjsApiProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

The S3 bucket containing static assets.

---

##### `staticAssetsKeyPrefix`<sup>Optional</sup> <a name="staticAssetsKeyPrefix" id="cdk-nextjs.OptionalNextjsApiProps.property.staticAssetsKeyPrefix"></a>

```typescript
public readonly staticAssetsKeyPrefix: string;
```

- *Type:* string

S3 key prefix the static assets were uploaded under, i.e. `NextjsStaticAssets.keyPrefix`, which namespaces a shared bucket. Independent of `basePath` above: that one is the URL prefix the REST API serves the app at (commonly the API Gateway stage), while this one is where the objects live in the bucket. `_next/static` and public directory requests are mapped to S3 keys directly, so they 404 unless this prefix is applied.

---

##### `vpc`<sup>Optional</sup> <a name="vpc" id="cdk-nextjs.OptionalNextjsApiProps.property.vpc"></a>

```typescript
public readonly vpc: IVpc;
```

- *Type:* aws-cdk-lib.aws_ec2.IVpc

[Future] Required if `NextjsRegionalContainers`.

VPC to create VPC Link and ECS Service Discovery

---

### OptionalNextjsBuildProps <a name="OptionalNextjsBuildProps" id="cdk-nextjs.OptionalNextjsBuildProps"></a>

OptionalNextjsBuildProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalNextjsBuildProps.Initializer"></a>

```typescript
import { OptionalNextjsBuildProps } from 'cdk-nextjs'

const optionalNextjsBuildProps: OptionalNextjsBuildProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalNextjsBuildProps.property.buildCommand">buildCommand</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.OptionalNextjsBuildProps.property.buildDirectory">buildDirectory</a></code> | <code>string</code> | Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files. |
| <code><a href="#cdk-nextjs.OptionalNextjsBuildProps.property.nextjsType">nextjsType</a></code> | <code><a href="#cdk-nextjs.NextjsType">NextjsType</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.OptionalNextjsBuildProps.property.skipBuild">skipBuild</a></code> | <code>boolean</code> | *No description.* |

---

##### `buildCommand`<sup>Optional</sup> <a name="buildCommand" id="cdk-nextjs.OptionalNextjsBuildProps.property.buildCommand"></a>

```typescript
public readonly buildCommand: string;
```

- *Type:* string

---

##### `buildDirectory`<sup>Optional</sup> <a name="buildDirectory" id="cdk-nextjs.OptionalNextjsBuildProps.property.buildDirectory"></a>

```typescript
public readonly buildDirectory: string;
```

- *Type:* string

Directory where the Next.js application is located for local builds. This should contain the package.json and Next.js application files.

---

##### `nextjsType`<sup>Optional</sup> <a name="nextjsType" id="cdk-nextjs.OptionalNextjsBuildProps.property.nextjsType"></a>

```typescript
public readonly nextjsType: NextjsType;
```

- *Type:* <a href="#cdk-nextjs.NextjsType">NextjsType</a>

---

##### `skipBuild`<sup>Optional</sup> <a name="skipBuild" id="cdk-nextjs.OptionalNextjsBuildProps.property.skipBuild"></a>

```typescript
public readonly skipBuild: boolean;
```

- *Type:* boolean

---

### OptionalNextjsCacheProps <a name="OptionalNextjsCacheProps" id="cdk-nextjs.OptionalNextjsCacheProps"></a>

OptionalNextjsCacheProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalNextjsCacheProps.Initializer"></a>

```typescript
import { OptionalNextjsCacheProps } from 'cdk-nextjs'

const optionalNextjsCacheProps: OptionalNextjsCacheProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalNextjsCacheProps.property.buildId">buildId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.OptionalNextjsCacheProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bring your own S3 bucket for cache storage. |
| <code><a href="#cdk-nextjs.OptionalNextjsCacheProps.property.initCacheDir">initCacheDir</a></code> | <code>string</code> | Absolute path to the init cache directory. |
| <code><a href="#cdk-nextjs.OptionalNextjsCacheProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | Bring your own DynamoDB table for revalidation metadata. |

---

##### `buildId`<sup>Optional</sup> <a name="buildId" id="cdk-nextjs.OptionalNextjsCacheProps.property.buildId"></a>

```typescript
public readonly buildId: string;
```

- *Type:* string

---

##### `cacheBucket`<sup>Optional</sup> <a name="cacheBucket" id="cdk-nextjs.OptionalNextjsCacheProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bring your own S3 bucket for cache storage.

When provided, cdk-nextjs will skip creating a new bucket.
The bucket must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes every object under a top-level prefix other than
the current `buildId/`, which includes every other deployment's cache.

---

##### `initCacheDir`<sup>Optional</sup> <a name="initCacheDir" id="cdk-nextjs.OptionalNextjsCacheProps.property.initCacheDir"></a>

```typescript
public readonly initCacheDir: string;
```

- *Type:* string

Absolute path to the init cache directory.

---

##### `revalidationTable`<sup>Optional</sup> <a name="revalidationTable" id="cdk-nextjs.OptionalNextjsCacheProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

Bring your own DynamoDB table for revalidation metadata.

When provided,
cdk-nextjs will skip creating a new table. The table must have `pk` (String)
as partition key and `sk` (String) as sort key.
Enabling TTL on its `ttl` attribute is recommended: each tag revalidation
writes a revalidation log row that expires through it after 15 minutes.
Without TTL those rows are kept until a deploy replaces their build, whose
post-deploy step deletes them.

The table must be dedicated to this one deployment. Don't share it with
another deployment (another branch, stage, or app): every deploy's
post-deploy step deletes the entries of the build it last recorded in the
table, which with a shared table is another deployment's live build.

---

### OptionalNextjsContainersProps <a name="OptionalNextjsContainersProps" id="cdk-nextjs.OptionalNextjsContainersProps"></a>

OptionalNextjsContainersProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalNextjsContainersProps.Initializer"></a>

```typescript
import { OptionalNextjsContainersProps } from 'cdk-nextjs'

const optionalNextjsContainersProps: OptionalNextjsContainersProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalNextjsContainersProps.property.alb">alb</a></code> | <code>aws-cdk-lib.aws_elasticloadbalancingv2.IApplicationLoadBalancer</code> | Bring your own Application Load Balancer. |
| <code><a href="#cdk-nextjs.OptionalNextjsContainersProps.property.buildDirectory">buildDirectory</a></code> | <code>string</code> | Directory where the Next.js application is located: the Docker build context, holding the `.next` directory and other build artifacts. |
| <code><a href="#cdk-nextjs.OptionalNextjsContainersProps.property.buildId">buildId</a></code> | <code>string</code> | Build ID for cache key prefixing. |
| <code><a href="#cdk-nextjs.OptionalNextjsContainersProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | S3 bucket for cache storage. |
| <code><a href="#cdk-nextjs.OptionalNextjsContainersProps.property.ecsCluster">ecsCluster</a></code> | <code>aws-cdk-lib.aws_ecs.ICluster</code> | Bring your own ECS cluster. |
| <code><a href="#cdk-nextjs.OptionalNextjsContainersProps.property.healthCheckPath">healthCheckPath</a></code> | <code>string</code> | Path to an API Route Handler that returns HTTP 200, used by the ALB target group and the ECS container health check. |
| <code><a href="#cdk-nextjs.OptionalNextjsContainersProps.property.nextjsType">nextjsType</a></code> | <code><a href="#cdk-nextjs.NextjsType">NextjsType</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.OptionalNextjsContainersProps.property.relativeEntrypointPath">relativeEntrypointPath</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.OptionalNextjsContainersProps.property.relativeProjectDir">relativeProjectDir</a></code> | <code>string</code> | From the deployment root to the Next.js project dir, POSIX, `""` at the repo root. |
| <code><a href="#cdk-nextjs.OptionalNextjsContainersProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | DynamoDB table for revalidation metadata. |
| <code><a href="#cdk-nextjs.OptionalNextjsContainersProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | S3 bucket holding `.next/static` and `public`. On every type but `NextjsRegionalContainers` the runtime reads it: its image optimizer fetches the bytes of every non-absolute `<Image>` from S3, since they are deliberately not in the deployment package, and so does a rewrite that lands on a `public/` file. `NextjsRegionalContainers` carries both in its image, so it gets neither the bucket's environment nor read access to it. Read access is scoped to `staticAssetsKeyPrefix`. |
| <code><a href="#cdk-nextjs.OptionalNextjsContainersProps.property.staticAssetsKeyPrefix">staticAssetsKeyPrefix</a></code> | <code>string</code> | Key prefix the assets were uploaded under, so the image optimizer can rebuild the same keys. |

---

##### `alb`<sup>Optional</sup> <a name="alb" id="cdk-nextjs.OptionalNextjsContainersProps.property.alb"></a>

```typescript
public readonly alb: IApplicationLoadBalancer;
```

- *Type:* aws-cdk-lib.aws_elasticloadbalancingv2.IApplicationLoadBalancer

Bring your own Application Load Balancer.

When provided, it is passed
directly to `ApplicationLoadBalancedFargateService`. If the ALB already
has a listener on port 80, call `removeAutoCreatedListener()` after
construction to avoid deployment failures.

---

##### `buildDirectory`<sup>Optional</sup> <a name="buildDirectory" id="cdk-nextjs.OptionalNextjsContainersProps.property.buildDirectory"></a>

```typescript
public readonly buildDirectory: string;
```

- *Type:* string

Directory where the Next.js application is located: the Docker build context, holding the `.next` directory and other build artifacts.

---

##### `buildId`<sup>Optional</sup> <a name="buildId" id="cdk-nextjs.OptionalNextjsContainersProps.property.buildId"></a>

```typescript
public readonly buildId: string;
```

- *Type:* string

Build ID for cache key prefixing.

---

##### `cacheBucket`<sup>Optional</sup> <a name="cacheBucket" id="cdk-nextjs.OptionalNextjsContainersProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

S3 bucket for cache storage.

---

##### `ecsCluster`<sup>Optional</sup> <a name="ecsCluster" id="cdk-nextjs.OptionalNextjsContainersProps.property.ecsCluster"></a>

```typescript
public readonly ecsCluster: ICluster;
```

- *Type:* aws-cdk-lib.aws_ecs.ICluster

Bring your own ECS cluster.

When provided, cdk-nextjs will skip creating
a new cluster and VPC gateway endpoints. The cluster is passed directly
to `ApplicationLoadBalancedFargateService`.

---

##### `healthCheckPath`<sup>Optional</sup> <a name="healthCheckPath" id="cdk-nextjs.OptionalNextjsContainersProps.property.healthCheckPath"></a>

```typescript
public readonly healthCheckPath: string;
```

- *Type:* string

Path to an API Route Handler that returns HTTP 200, used by the ALB target group and the ECS container health check.

Both hit the app directly, so this
is the path including the app's `basePath` — the root constructs prefix their
own `healthCheckPath` prop with it.

---

##### `nextjsType`<sup>Optional</sup> <a name="nextjsType" id="cdk-nextjs.OptionalNextjsContainersProps.property.nextjsType"></a>

```typescript
public readonly nextjsType: NextjsType;
```

- *Type:* <a href="#cdk-nextjs.NextjsType">NextjsType</a>

---

##### `relativeEntrypointPath`<sup>Optional</sup> <a name="relativeEntrypointPath" id="cdk-nextjs.OptionalNextjsContainersProps.property.relativeEntrypointPath"></a>

```typescript
public readonly relativeEntrypointPath: string;
```

- *Type:* string

---

##### `relativeProjectDir`<sup>Optional</sup> <a name="relativeProjectDir" id="cdk-nextjs.OptionalNextjsContainersProps.property.relativeProjectDir"></a>

```typescript
public readonly relativeProjectDir: string;
```

- *Type:* string

From the deployment root to the Next.js project dir, POSIX, `""` at the repo root.

---

##### `revalidationTable`<sup>Optional</sup> <a name="revalidationTable" id="cdk-nextjs.OptionalNextjsContainersProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

DynamoDB table for revalidation metadata.

---

##### `staticAssetsBucket`<sup>Optional</sup> <a name="staticAssetsBucket" id="cdk-nextjs.OptionalNextjsContainersProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

S3 bucket holding `.next/static` and `public`. On every type but `NextjsRegionalContainers` the runtime reads it: its image optimizer fetches the bytes of every non-absolute `<Image>` from S3, since they are deliberately not in the deployment package, and so does a rewrite that lands on a `public/` file. `NextjsRegionalContainers` carries both in its image, so it gets neither the bucket's environment nor read access to it. Read access is scoped to `staticAssetsKeyPrefix`.

---

##### `staticAssetsKeyPrefix`<sup>Optional</sup> <a name="staticAssetsKeyPrefix" id="cdk-nextjs.OptionalNextjsContainersProps.property.staticAssetsKeyPrefix"></a>

```typescript
public readonly staticAssetsKeyPrefix: string;
```

- *Type:* string

Key prefix the assets were uploaded under, so the image optimizer can rebuild the same keys.

---

### OptionalNextjsDistributionProps <a name="OptionalNextjsDistributionProps" id="cdk-nextjs.OptionalNextjsDistributionProps"></a>

OptionalNextjsDistributionProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalNextjsDistributionProps.Initializer"></a>

```typescript
import { OptionalNextjsDistributionProps } from 'cdk-nextjs'

const optionalNextjsDistributionProps: OptionalNextjsDistributionProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.assetPrefix">assetPrefix</a></code> | <code>string</code> | The app's own `assetPrefix`. |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.assetsBucket">assetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Bucket containing static assets. |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.basePath">basePath</a></code> | <code>string</code> | URI path prefix the app is served at. |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.certificate">certificate</a></code> | <code>aws-cdk-lib.aws_certificatemanager.ICertificate</code> | Optional but only applicable for `NextjsType.GLOBAL_CONTAINERS`. |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.distribution">distribution</a></code> | <code>aws-cdk-lib.aws_cloudfront.Distribution</code> | *No description.* |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.dynamicBehaviors">dynamicBehaviors</a></code> | <code><a href="#cdk-nextjs.NextjsDynamicBehavior">NextjsDynamicBehavior</a>[]</code> | Behaviors of your own that send a path to the Next.js server like the default behavior, with some of its options changed: a shorter cache for `detail/*`, say. Each gets {@link NextjsDistribution.dynamicBehaviorOptions }, function associations and Lambda@Edge included, with the fields it sets replacing those. Those are the options cdk-nextjs builds for its dynamic behaviors, so a default behavior replaced through `overrides.distributionProps.defaultBehavior` isn't what they copy. Their patterns are relative to the app, like `functionGroups` patterns: under a `basePath`, cdk-nextjs prefixes them with it. They are added in the order given, after `_next/static*`, `_next/image*`, the `public/` entries and the `functionGroups` patterns, which CloudFront matches first, so a pattern inside one of those (`api/slow/*` under a group's `api/*`) never applies. They come before the behaviors that stand in for the default one under a `basePath`. A pattern another behavior already has is a synth error, and they count toward {@link maxCacheBehaviors}. |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.functionUrl">functionUrl</a></code> | <code>aws-cdk-lib.aws_lambda.IFunctionUrl</code> | Required if `NextjsType.GLOBAL_FUNCTIONS`. |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.loadBalancer">loadBalancer</a></code> | <code>aws-cdk-lib.aws_elasticloadbalancingv2.IApplicationLoadBalancer</code> | Required if `NextjsType.GLOBAL_CONTAINERS` or `NextjsType.REGIONAL_CONTAINERS`. |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.maxCacheBehaviors">maxCacheBehaviors</a></code> | <code>number</code> | The most cache behaviors the distribution may have, the default one included. |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.nextjsType">nextjsType</a></code> | <code><a href="#cdk-nextjs.NextjsType">NextjsType</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.publicDirEntries">publicDirEntries</a></code> | <code><a href="#cdk-nextjs.PublicDirEntry">PublicDirEntry</a>[]</code> | Entries (files/directories) within Next.js app's public directory. Used to add static behaviors to distribution. |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.serviceWorkerAllowed">serviceWorkerAllowed</a></code> | <code>string</code> | The `Service-Worker-Allowed` header for `_next/static/service-worker/*`, which Next.js sends so a compiled service worker can register at a scope wider than its own directory, such as `/`. S3 can't send an arbitrary header, so setting this adds a behavior for those files whose response headers policy does. Next.js uses the app's `basePath`, or `/` for none. |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.viewerRequestFunctionCode">viewerRequestFunctionCode</a></code> | <code>aws-cdk-lib.aws_cloudfront.FunctionCode</code> | CloudFront Function code run first on every viewer request, on every behavior cdk-nextjs adds, static assets included — HTTP Basic auth on a pre-launch site, geo-gating. |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.viewerRequestKeyValueStore">viewerRequestKeyValueStore</a></code> | <code>aws-cdk-lib.aws_cloudfront.IKeyValueStore</code> | A CloudFront KeyValueStore associated with every viewer-request function {@link viewerRequestFunctionCode} is copied into (up to three, one per kind of behavior), so values it reads — Basic auth credentials, an allowlist — live outside the CloudFormation template and change without a deploy. |
| <code><a href="#cdk-nextjs.OptionalNextjsDistributionProps.property.webFunctionEndpoint">webFunctionEndpoint</a></code> | <code>aws-cdk-lib.aws_lambda.IWebFunctionEndpoint</code> | Required if `NextjsType.GLOBAL_WEB_FUNCTIONS`. Must be an `IAM_AUTH`, home-Region endpoint: CloudFront's Origin Access Control signs requests to it, and is granted `lambda:InvokeWebFunctionEndpoint` on it. |

---

##### `assetPrefix`<sup>Optional</sup> <a name="assetPrefix" id="cdk-nextjs.OptionalNextjsDistributionProps.property.assetPrefix"></a>

```typescript
public readonly assetPrefix: string;
```

- *Type:* string
- *Default:* none; pass `NextjsBuild.nextConfigAssetPrefixPath`

The app's own `assetPrefix`.

Next.js emits `<assetPrefix>/_next/static/...`
for every bundle while the objects stay at `<basePath>/_next/static/...` in
S3, so the prefix's path gets a cache behavior of its own that rewrites it
away.

Either form is accepted: a path ("/cdn"), or an absolute URL, in which case
only its path counts ("https://cdn.example.com/cdn" behaves as "/cdn", and
"https://cdn.example.com" needs no behavior at all). An absolute prefix's path
matters because `next build` compiles a `/cdn/_next/:path+` rewrite of its
own, so `next start` serves every bundle under it — a CDN fronting this
distribution there has to be answered too.

Applied on top of `basePath`, not under it, because that is how Next.js
builds the URL.

---

##### `assetsBucket`<sup>Optional</sup> <a name="assetsBucket" id="cdk-nextjs.OptionalNextjsDistributionProps.property.assetsBucket"></a>

```typescript
public readonly assetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Bucket containing static assets.

Must be provided if you want to serve static files.

---

##### `basePath`<sup>Optional</sup> <a name="basePath" id="cdk-nextjs.OptionalNextjsDistributionProps.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string

URI path prefix the app is served at.

Surrounding slashes are normalized
away, so "/base", "base" and "/base/" all produce the same cache behaviors.

---

##### `certificate`<sup>Optional</sup> <a name="certificate" id="cdk-nextjs.OptionalNextjsDistributionProps.property.certificate"></a>

```typescript
public readonly certificate: ICertificate;
```

- *Type:* aws-cdk-lib.aws_certificatemanager.ICertificate

Optional but only applicable for `NextjsType.GLOBAL_CONTAINERS`.

---

##### `distribution`<sup>Optional</sup> <a name="distribution" id="cdk-nextjs.OptionalNextjsDistributionProps.property.distribution"></a>

```typescript
public readonly distribution: Distribution;
```

- *Type:* aws-cdk-lib.aws_cloudfront.Distribution

---

##### `dynamicBehaviors`<sup>Optional</sup> <a name="dynamicBehaviors" id="cdk-nextjs.OptionalNextjsDistributionProps.property.dynamicBehaviors"></a>

```typescript
public readonly dynamicBehaviors: NextjsDynamicBehavior[];
```

- *Type:* <a href="#cdk-nextjs.NextjsDynamicBehavior">NextjsDynamicBehavior</a>[]
- *Default:* none

Behaviors of your own that send a path to the Next.js server like the default behavior, with some of its options changed: a shorter cache for `detail/*`, say. Each gets {@link NextjsDistribution.dynamicBehaviorOptions }, function associations and Lambda@Edge included, with the fields it sets replacing those. Those are the options cdk-nextjs builds for its dynamic behaviors, so a default behavior replaced through `overrides.distributionProps.defaultBehavior` isn't what they copy. Their patterns are relative to the app, like `functionGroups` patterns: under a `basePath`, cdk-nextjs prefixes them with it. They are added in the order given, after `_next/static*`, `_next/image*`, the `public/` entries and the `functionGroups` patterns, which CloudFront matches first, so a pattern inside one of those (`api/slow/*` under a group's `api/*`) never applies. They come before the behaviors that stand in for the default one under a `basePath`. A pattern another behavior already has is a synth error, and they count toward {@link maxCacheBehaviors}.

---

##### `functionUrl`<sup>Optional</sup> <a name="functionUrl" id="cdk-nextjs.OptionalNextjsDistributionProps.property.functionUrl"></a>

```typescript
public readonly functionUrl: IFunctionUrl;
```

- *Type:* aws-cdk-lib.aws_lambda.IFunctionUrl

Required if `NextjsType.GLOBAL_FUNCTIONS`.

---

##### `loadBalancer`<sup>Optional</sup> <a name="loadBalancer" id="cdk-nextjs.OptionalNextjsDistributionProps.property.loadBalancer"></a>

```typescript
public readonly loadBalancer: IApplicationLoadBalancer;
```

- *Type:* aws-cdk-lib.aws_elasticloadbalancingv2.IApplicationLoadBalancer

Required if `NextjsType.GLOBAL_CONTAINERS` or `NextjsType.REGIONAL_CONTAINERS`.

---

##### `maxCacheBehaviors`<sup>Optional</sup> <a name="maxCacheBehaviors" id="cdk-nextjs.OptionalNextjsDistributionProps.property.maxCacheBehaviors"></a>

```typescript
public readonly maxCacheBehaviors: number;
```

- *Type:* number
- *Default:* 75 - CloudFront's default quota

The most cache behaviors the distribution may have, the default one included.

cdk-nextjs counts what it adds against this at synth, so running
out is a synth error naming what used them rather than a failed deploy.

Raise it after raising the "Cache behaviors per distribution" quota for
your account. Lower it by the behaviors a supplied {@link distribution}
(or `overrides.distributionProps`) already has, which are not counted.

---

##### `nextjsType`<sup>Optional</sup> <a name="nextjsType" id="cdk-nextjs.OptionalNextjsDistributionProps.property.nextjsType"></a>

```typescript
public readonly nextjsType: NextjsType;
```

- *Type:* <a href="#cdk-nextjs.NextjsType">NextjsType</a>

---

##### `publicDirEntries`<sup>Optional</sup> <a name="publicDirEntries" id="cdk-nextjs.OptionalNextjsDistributionProps.property.publicDirEntries"></a>

```typescript
public readonly publicDirEntries: PublicDirEntry[];
```

- *Type:* <a href="#cdk-nextjs.PublicDirEntry">PublicDirEntry</a>[]

Entries (files/directories) within Next.js app's public directory. Used to add static behaviors to distribution.

---

##### `serviceWorkerAllowed`<sup>Optional</sup> <a name="serviceWorkerAllowed" id="cdk-nextjs.OptionalNextjsDistributionProps.property.serviceWorkerAllowed"></a>

```typescript
public readonly serviceWorkerAllowed: string;
```

- *Type:* string
- *Default:* no behavior; the build has no service worker

The `Service-Worker-Allowed` header for `_next/static/service-worker/*`, which Next.js sends so a compiled service worker can register at a scope wider than its own directory, such as `/`. S3 can't send an arbitrary header, so setting this adds a behavior for those files whose response headers policy does. Next.js uses the app's `basePath`, or `/` for none.

---

##### `viewerRequestFunctionCode`<sup>Optional</sup> <a name="viewerRequestFunctionCode" id="cdk-nextjs.OptionalNextjsDistributionProps.property.viewerRequestFunctionCode"></a>

```typescript
public readonly viewerRequestFunctionCode: FunctionCode;
```

- *Type:* aws-cdk-lib.aws_cloudfront.FunctionCode
- *Default:* none

CloudFront Function code run first on every viewer request, on every behavior cdk-nextjs adds, static assets included — HTTP Basic auth on a pre-launch site, geo-gating.

It must define `viewerRequest(event)` (a function, sync or async, or a
`var`/`let`/`const`): return a response to answer the viewer, or the
request (or nothing) to carry on. It is spliced into cdk-nextjs's own
viewer-request functions, ahead of their logic, so it may not use the
name `handler`, and the combined function must fit CloudFront's 10 KB.
It runs on `cloudfront-js-2.0`, so it may be async and read
{@link viewerRequestKeyValueStore} with `cf.kvs()`. A bring-your-own
{@link distribution}'s default behavior isn't covered.

---

##### `viewerRequestKeyValueStore`<sup>Optional</sup> <a name="viewerRequestKeyValueStore" id="cdk-nextjs.OptionalNextjsDistributionProps.property.viewerRequestKeyValueStore"></a>

```typescript
public readonly viewerRequestKeyValueStore: IKeyValueStore;
```

- *Type:* aws-cdk-lib.aws_cloudfront.IKeyValueStore
- *Default:* none

A CloudFront KeyValueStore associated with every viewer-request function {@link viewerRequestFunctionCode} is copied into (up to three, one per kind of behavior), so values it reads — Basic auth credentials, an allowlist — live outside the CloudFormation template and change without a deploy.

Read it with `cf.kvs()`, no ID needed.

---

##### `webFunctionEndpoint`<sup>Optional</sup> <a name="webFunctionEndpoint" id="cdk-nextjs.OptionalNextjsDistributionProps.property.webFunctionEndpoint"></a>

```typescript
public readonly webFunctionEndpoint: IWebFunctionEndpoint;
```

- *Type:* aws-cdk-lib.aws_lambda.IWebFunctionEndpoint

Required if `NextjsType.GLOBAL_WEB_FUNCTIONS`. Must be an `IAM_AUTH`, home-Region endpoint: CloudFront's Origin Access Control signs requests to it, and is granted `lambda:InvokeWebFunctionEndpoint` on it.

---

### OptionalNextjsPostDeployProps <a name="OptionalNextjsPostDeployProps" id="cdk-nextjs.OptionalNextjsPostDeployProps"></a>

OptionalNextjsPostDeployProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalNextjsPostDeployProps.Initializer"></a>

```typescript
import { OptionalNextjsPostDeployProps } from 'cdk-nextjs'

const optionalNextjsPostDeployProps: OptionalNextjsPostDeployProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalNextjsPostDeployProps.property.basePath">basePath</a></code> | <code>string</code> | The app's `basePath`. |
| <code><a href="#cdk-nextjs.OptionalNextjsPostDeployProps.property.buildId">buildId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.OptionalNextjsPostDeployProps.property.cacheBucket">cacheBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Cache bucket for cleaning up old BUILD_ID prefixed objects. |
| <code><a href="#cdk-nextjs.OptionalNextjsPostDeployProps.property.debug">debug</a></code> | <code>boolean</code> | If true, logs details in custom resource lambda. |
| <code><a href="#cdk-nextjs.OptionalNextjsPostDeployProps.property.distribution">distribution</a></code> | <code>aws-cdk-lib.aws_cloudfront.IDistribution</code> | CloudFront Distribution to invalidate. |
| <code><a href="#cdk-nextjs.OptionalNextjsPostDeployProps.property.revalidationTable">revalidationTable</a></code> | <code>aws-cdk-lib.aws_dynamodb.ITableV2</code> | DynamoDB table for cleaning up old BUILD_ID prefixed revalidation entries. |
| <code><a href="#cdk-nextjs.OptionalNextjsPostDeployProps.property.staticAssetsBucket">staticAssetsBucket</a></code> | <code>aws-cdk-lib.aws_s3.IBucket</code> | Required for `NextjsType.GlobalFunctions`, `NextjsType.GlobalWebFunctions` and `NextjsType.GlobalContainers`. |
| <code><a href="#cdk-nextjs.OptionalNextjsPostDeployProps.property.staticAssetsKeyPrefix">staticAssetsKeyPrefix</a></code> | <code>string</code> | S3 key prefix the static assets were uploaded under (`NextjsStaticAssets.keyPrefix`). Scopes pruning to this app's objects, so that apps or branches sharing one bucket under different `basePath`s don't prune each other's assets. |

---

##### `basePath`<sup>Optional</sup> <a name="basePath" id="cdk-nextjs.OptionalNextjsPostDeployProps.property.basePath"></a>

```typescript
public readonly basePath: string;
```

- *Type:* string
- *Default:* the whole distribution (`/*`)

The app's `basePath`.

Scopes the deploy's CloudFront invalidation to the
app's URIs, so a deploy doesn't flush other apps on the same distribution.

---

##### `buildId`<sup>Optional</sup> <a name="buildId" id="cdk-nextjs.OptionalNextjsPostDeployProps.property.buildId"></a>

```typescript
public readonly buildId: string;
```

- *Type:* string

---

##### `cacheBucket`<sup>Optional</sup> <a name="cacheBucket" id="cdk-nextjs.OptionalNextjsPostDeployProps.property.cacheBucket"></a>

```typescript
public readonly cacheBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Cache bucket for cleaning up old BUILD_ID prefixed objects.

---

##### `debug`<sup>Optional</sup> <a name="debug" id="cdk-nextjs.OptionalNextjsPostDeployProps.property.debug"></a>

```typescript
public readonly debug: boolean;
```

- *Type:* boolean
- *Default:* true

If true, logs details in custom resource lambda.

---

##### `distribution`<sup>Optional</sup> <a name="distribution" id="cdk-nextjs.OptionalNextjsPostDeployProps.property.distribution"></a>

```typescript
public readonly distribution: IDistribution;
```

- *Type:* aws-cdk-lib.aws_cloudfront.IDistribution

CloudFront Distribution to invalidate.

---

##### `revalidationTable`<sup>Optional</sup> <a name="revalidationTable" id="cdk-nextjs.OptionalNextjsPostDeployProps.property.revalidationTable"></a>

```typescript
public readonly revalidationTable: ITableV2;
```

- *Type:* aws-cdk-lib.aws_dynamodb.ITableV2

DynamoDB table for cleaning up old BUILD_ID prefixed revalidation entries.

---

##### `staticAssetsBucket`<sup>Optional</sup> <a name="staticAssetsBucket" id="cdk-nextjs.OptionalNextjsPostDeployProps.property.staticAssetsBucket"></a>

```typescript
public readonly staticAssetsBucket: IBucket;
```

- *Type:* aws-cdk-lib.aws_s3.IBucket

Required for `NextjsType.GlobalFunctions`, `NextjsType.GlobalWebFunctions` and `NextjsType.GlobalContainers`.

---

##### `staticAssetsKeyPrefix`<sup>Optional</sup> <a name="staticAssetsKeyPrefix" id="cdk-nextjs.OptionalNextjsPostDeployProps.property.staticAssetsKeyPrefix"></a>

```typescript
public readonly staticAssetsKeyPrefix: string;
```

- *Type:* string

S3 key prefix the static assets were uploaded under (`NextjsStaticAssets.keyPrefix`). Scopes pruning to this app's objects, so that apps or branches sharing one bucket under different `basePath`s don't prune each other's assets.

---

### OptionalPostDeployCustomResourceProperties <a name="OptionalPostDeployCustomResourceProperties" id="cdk-nextjs.OptionalPostDeployCustomResourceProperties"></a>

OptionalPostDeployCustomResourceProperties.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalPostDeployCustomResourceProperties.Initializer"></a>

```typescript
import { OptionalPostDeployCustomResourceProperties } from 'cdk-nextjs'

const optionalPostDeployCustomResourceProperties: OptionalPostDeployCustomResourceProperties = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalPostDeployCustomResourceProperties.property.buildId">buildId</a></code> | <code>string</code> | Build ID of current deployment. |
| <code><a href="#cdk-nextjs.OptionalPostDeployCustomResourceProperties.property.cacheBucketName">cacheBucketName</a></code> | <code>string</code> | Cache bucket name for cleaning up old BUILD_ID prefixed objects. |
| <code><a href="#cdk-nextjs.OptionalPostDeployCustomResourceProperties.property.createInvalidationCommandInput">createInvalidationCommandInput</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#cdk-nextjs.OptionalPostDeployCustomResourceProperties.property.msTtl">msTtl</a></code> | <code>string</code> | Time to live in milliseconds. |
| <code><a href="#cdk-nextjs.OptionalPostDeployCustomResourceProperties.property.revalidationTableName">revalidationTableName</a></code> | <code>string</code> | DynamoDB revalidation table name for cleaning up old BUILD_ID prefixed entries. |
| <code><a href="#cdk-nextjs.OptionalPostDeployCustomResourceProperties.property.staticAssetsBucketName">staticAssetsBucketName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.OptionalPostDeployCustomResourceProperties.property.staticAssetsKeyPrefix">staticAssetsKeyPrefix</a></code> | <code>string</code> | S3 key prefix to scope static asset pruning to. |

---

##### `buildId`<sup>Optional</sup> <a name="buildId" id="cdk-nextjs.OptionalPostDeployCustomResourceProperties.property.buildId"></a>

```typescript
public readonly buildId: string;
```

- *Type:* string

Build ID of current deployment.

Used to prune cache bucket of objects
with old build ids, prune DynamoDB revalidation entries with old build ids,
and prune S3 static assets based on metadata and `msTtl`

---

##### `cacheBucketName`<sup>Optional</sup> <a name="cacheBucketName" id="cdk-nextjs.OptionalPostDeployCustomResourceProperties.property.cacheBucketName"></a>

```typescript
public readonly cacheBucketName: string;
```

- *Type:* string

Cache bucket name for cleaning up old BUILD_ID prefixed objects.

---

##### `createInvalidationCommandInput`<sup>Optional</sup> <a name="createInvalidationCommandInput" id="cdk-nextjs.OptionalPostDeployCustomResourceProperties.property.createInvalidationCommandInput"></a>

```typescript
public readonly createInvalidationCommandInput: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}
- *Default:* { distributionId: this.props.distribution?.distributionId, invalidationBatch: { callerReference: new Date().toISOString(), paths: { quantity: paths.length, items: paths, // wholeAppInvalidationPaths(basePath) }, }, }

---

##### `msTtl`<sup>Optional</sup> <a name="msTtl" id="cdk-nextjs.OptionalPostDeployCustomResourceProperties.property.msTtl"></a>

```typescript
public readonly msTtl: string;
```

- *Type:* string
- *Default:* (1000 * 60 * 60 * 24 * 30).toString()

Time to live in milliseconds.

Must be string because of CloudFormation Custom Resource limitation

---

##### `revalidationTableName`<sup>Optional</sup> <a name="revalidationTableName" id="cdk-nextjs.OptionalPostDeployCustomResourceProperties.property.revalidationTableName"></a>

```typescript
public readonly revalidationTableName: string;
```

- *Type:* string

DynamoDB revalidation table name for cleaning up old BUILD_ID prefixed entries.

---

##### `staticAssetsBucketName`<sup>Optional</sup> <a name="staticAssetsBucketName" id="cdk-nextjs.OptionalPostDeployCustomResourceProperties.property.staticAssetsBucketName"></a>

```typescript
public readonly staticAssetsBucketName: string;
```

- *Type:* string

---

##### `staticAssetsKeyPrefix`<sup>Optional</sup> <a name="staticAssetsKeyPrefix" id="cdk-nextjs.OptionalPostDeployCustomResourceProperties.property.staticAssetsKeyPrefix"></a>

```typescript
public readonly staticAssetsKeyPrefix: string;
```

- *Type:* string

S3 key prefix to scope static asset pruning to.

Only `<prefix>/_next/` is
pruned, where every build-hashed asset lives, so `public/` files and other
apps' prefixes are never touched. Empty or absent prunes `_next/` at the
bucket root.

---

### OptionalS3OriginBucketWithOACProps <a name="OptionalS3OriginBucketWithOACProps" id="cdk-nextjs.OptionalS3OriginBucketWithOACProps"></a>

OptionalS3OriginBucketWithOACProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalS3OriginBucketWithOACProps.Initializer"></a>

```typescript
import { OptionalS3OriginBucketWithOACProps } from 'cdk-nextjs'

const optionalS3OriginBucketWithOACProps: OptionalS3OriginBucketWithOACProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.connectionAttempts">connectionAttempts</a></code> | <code>number</code> | The number of times that CloudFront attempts to connect to the origin; |
| <code><a href="#cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.connectionTimeout">connectionTimeout</a></code> | <code>aws-cdk-lib.Duration</code> | The number of seconds that CloudFront waits when trying to establish a connection to the origin. |
| <code><a href="#cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.customHeaders">customHeaders</a></code> | <code>{[ key: string ]: string}</code> | A list of HTTP header names and values that CloudFront adds to requests it sends to the origin. |
| <code><a href="#cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.originAccessControl">originAccessControl</a></code> | <code>aws-cdk-lib.interfaces.aws_cloudfront.IOriginAccessControlRef</code> | An optional Origin Access Control. |
| <code><a href="#cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.originAccessControlId">originAccessControlId</a></code> | <code>string</code> | The unique identifier of an origin access control for this origin. |
| <code><a href="#cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.originAccessLevels">originAccessLevels</a></code> | <code>aws-cdk-lib.aws_cloudfront.AccessLevel[]</code> | The level of permissions granted in the bucket policy and key policy (if applicable) to the CloudFront distribution. |
| <code><a href="#cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.originId">originId</a></code> | <code>string</code> | A unique identifier for the origin. |
| <code><a href="#cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.originPath">originPath</a></code> | <code>string</code> | An optional path that CloudFront appends to the origin domain name when CloudFront requests content from the origin. |
| <code><a href="#cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.originShieldEnabled">originShieldEnabled</a></code> | <code>boolean</code> | Origin Shield is enabled by setting originShieldRegion to a valid region, after this to disable Origin Shield again you must set this flag to false. |
| <code><a href="#cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.originShieldRegion">originShieldRegion</a></code> | <code>string</code> | When you enable Origin Shield in the AWS Region that has the lowest latency to your origin, you can get better network performance. |
| <code><a href="#cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.responseCompletionTimeout">responseCompletionTimeout</a></code> | <code>aws-cdk-lib.Duration</code> | The time that a request from CloudFront to the origin can stay open and wait for a response. |

---

##### `connectionAttempts`<sup>Optional</sup> <a name="connectionAttempts" id="cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.connectionAttempts"></a>

```typescript
public readonly connectionAttempts: number;
```

- *Type:* number
- *Default:* 3

The number of times that CloudFront attempts to connect to the origin;

valid values are 1, 2, or 3 attempts.

---

##### `connectionTimeout`<sup>Optional</sup> <a name="connectionTimeout" id="cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.connectionTimeout"></a>

```typescript
public readonly connectionTimeout: Duration;
```

- *Type:* aws-cdk-lib.Duration
- *Default:* Duration.seconds(10)

The number of seconds that CloudFront waits when trying to establish a connection to the origin.

Valid values are 1-10 seconds, inclusive.

---

##### `customHeaders`<sup>Optional</sup> <a name="customHeaders" id="cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.customHeaders"></a>

```typescript
public readonly customHeaders: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* {}

A list of HTTP header names and values that CloudFront adds to requests it sends to the origin.

---

##### `originAccessControl`<sup>Optional</sup> <a name="originAccessControl" id="cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.originAccessControl"></a>

```typescript
public readonly originAccessControl: IOriginAccessControlRef;
```

- *Type:* aws-cdk-lib.interfaces.aws_cloudfront.IOriginAccessControlRef
- *Default:* an Origin Access Control will be created.

An optional Origin Access Control.

---

##### `originAccessControlId`<sup>Optional</sup> <a name="originAccessControlId" id="cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.originAccessControlId"></a>

```typescript
public readonly originAccessControlId: string;
```

- *Type:* string
- *Default:* no origin access control

The unique identifier of an origin access control for this origin.

---

##### `originAccessLevels`<sup>Optional</sup> <a name="originAccessLevels" id="cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.originAccessLevels"></a>

```typescript
public readonly originAccessLevels: AccessLevel[];
```

- *Type:* aws-cdk-lib.aws_cloudfront.AccessLevel[]
- *Default:* [AccessLevel.READ]

The level of permissions granted in the bucket policy and key policy (if applicable) to the CloudFront distribution.

---

##### `originId`<sup>Optional</sup> <a name="originId" id="cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.originId"></a>

```typescript
public readonly originId: string;
```

- *Type:* string
- *Default:* an originid will be generated for you

A unique identifier for the origin.

This value must be unique within the distribution.

---

##### `originPath`<sup>Optional</sup> <a name="originPath" id="cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.originPath"></a>

```typescript
public readonly originPath: string;
```

- *Type:* string
- *Default:* '/'

An optional path that CloudFront appends to the origin domain name when CloudFront requests content from the origin.

Must begin, but not end, with '/' (e.g., '/production/images').

---

##### `originShieldEnabled`<sup>Optional</sup> <a name="originShieldEnabled" id="cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.originShieldEnabled"></a>

```typescript
public readonly originShieldEnabled: boolean;
```

- *Type:* boolean
- *Default:* true

Origin Shield is enabled by setting originShieldRegion to a valid region, after this to disable Origin Shield again you must set this flag to false.

---

##### `originShieldRegion`<sup>Optional</sup> <a name="originShieldRegion" id="cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.originShieldRegion"></a>

```typescript
public readonly originShieldRegion: string;
```

- *Type:* string
- *Default:* origin shield not enabled

When you enable Origin Shield in the AWS Region that has the lowest latency to your origin, you can get better network performance.

---

##### `responseCompletionTimeout`<sup>Optional</sup> <a name="responseCompletionTimeout" id="cdk-nextjs.OptionalS3OriginBucketWithOACProps.property.responseCompletionTimeout"></a>

```typescript
public readonly responseCompletionTimeout: Duration;
```

- *Type:* aws-cdk-lib.Duration
- *Default:* undefined -  AWS CloudFront default is not enforcing a maximum value

The time that a request from CloudFront to the origin can stay open and wait for a response.

If the complete response isn't received from the origin by this time, CloudFront ends the connection.

Valid values are 1-3600 seconds, inclusive.

---

### OptionalVpcProps <a name="OptionalVpcProps" id="cdk-nextjs.OptionalVpcProps"></a>

OptionalVpcProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalVpcProps.Initializer"></a>

```typescript
import { OptionalVpcProps } from 'cdk-nextjs'

const optionalVpcProps: OptionalVpcProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.availabilityZones">availabilityZones</a></code> | <code>string[]</code> | Availability zones this VPC spans. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.cidr">cidr</a></code> | <code>string</code> | The CIDR range to use for the VPC, e.g. '10.0.0.0/16'. Should be a minimum of /28 and maximum size of /16. The range will be split across all subnets per Availability Zone. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.createInternetGateway">createInternetGateway</a></code> | <code>boolean</code> | If set to false then disable the creation of the default internet gateway. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.defaultInstanceTenancy">defaultInstanceTenancy</a></code> | <code>aws-cdk-lib.aws_ec2.DefaultInstanceTenancy</code> | The default tenancy of instances launched into the VPC. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.enableDnsHostnames">enableDnsHostnames</a></code> | <code>boolean</code> | Indicates whether the instances launched in the VPC get public DNS hostnames. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.enableDnsSupport">enableDnsSupport</a></code> | <code>boolean</code> | Indicates whether the DNS resolution is supported for the VPC. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.flowLogs">flowLogs</a></code> | <code>{[ key: string ]: aws-cdk-lib.aws_ec2.FlowLogOptions}</code> | Flow logs to add to this VPC. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.gatewayEndpoints">gatewayEndpoints</a></code> | <code>{[ key: string ]: aws-cdk-lib.aws_ec2.GatewayVpcEndpointOptions}</code> | Gateway endpoints to add to this VPC. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.ipAddresses">ipAddresses</a></code> | <code>aws-cdk-lib.aws_ec2.IIpAddresses</code> | The Provider to use to allocate IPv4 Space to your VPC. Options include static allocation or from a pool. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.ipProtocol">ipProtocol</a></code> | <code>aws-cdk-lib.aws_ec2.IpProtocol</code> | The protocol of the vpc. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.ipv6Addresses">ipv6Addresses</a></code> | <code>aws-cdk-lib.aws_ec2.IIpv6Addresses</code> | The Provider to use to allocate IPv6 Space to your VPC. Options include amazon provided CIDR block. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.maxAzs">maxAzs</a></code> | <code>number</code> | Define the maximum number of AZs to use in this region. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.natGatewayProvider">natGatewayProvider</a></code> | <code>aws-cdk-lib.aws_ec2.NatProvider</code> | What type of NAT provider to use. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.natGateways">natGateways</a></code> | <code>number</code> | The number of NAT Gateways/Instances to create. The type of NAT gateway or instance will be determined by the `natGatewayProvider` parameter. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.natGatewaySubnets">natGatewaySubnets</a></code> | <code>aws-cdk-lib.aws_ec2.SubnetSelection</code> | Configures the subnets which will have NAT Gateways/Instances. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.reservedAzs">reservedAzs</a></code> | <code>number</code> | Define the number of AZs to reserve. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.restrictDefaultSecurityGroup">restrictDefaultSecurityGroup</a></code> | <code>boolean</code> | If set to true then the default inbound & outbound rules will be removed from the default security group. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.subnetConfiguration">subnetConfiguration</a></code> | <code>aws-cdk-lib.aws_ec2.SubnetConfiguration[]</code> | Configure the subnets to build for each AZ. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.vpcName">vpcName</a></code> | <code>string</code> | The VPC name. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.vpnConnections">vpnConnections</a></code> | <code>{[ key: string ]: aws-cdk-lib.aws_ec2.VpnConnectionOptions}</code> | VPN connections to this VPC. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.vpnGateway">vpnGateway</a></code> | <code>boolean</code> | Indicates whether a VPN gateway should be created and attached to this VPC. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.vpnGatewayAsn">vpnGatewayAsn</a></code> | <code>number</code> | The private Autonomous System Number (ASN) for the VPN gateway. |
| <code><a href="#cdk-nextjs.OptionalVpcProps.property.vpnRoutePropagation">vpnRoutePropagation</a></code> | <code>aws-cdk-lib.aws_ec2.SubnetSelection[]</code> | Where to propagate VPN routes. |

---

##### `availabilityZones`<sup>Optional</sup> <a name="availabilityZones" id="cdk-nextjs.OptionalVpcProps.property.availabilityZones"></a>

```typescript
public readonly availabilityZones: string[];
```

- *Type:* string[]
- *Default:* a subset of AZs of the stack

Availability zones this VPC spans.

Specify this option only if you do not specify `maxAzs`.

---

##### ~~`cidr`~~<sup>Optional</sup> <a name="cidr" id="cdk-nextjs.OptionalVpcProps.property.cidr"></a>

- *Deprecated:* Use ipAddresses instead

```typescript
public readonly cidr: string;
```

- *Type:* string
- *Default:* Vpc.DEFAULT_CIDR_RANGE

The CIDR range to use for the VPC, e.g. '10.0.0.0/16'. Should be a minimum of /28 and maximum size of /16. The range will be split across all subnets per Availability Zone.

---

##### `createInternetGateway`<sup>Optional</sup> <a name="createInternetGateway" id="cdk-nextjs.OptionalVpcProps.property.createInternetGateway"></a>

```typescript
public readonly createInternetGateway: boolean;
```

- *Type:* boolean
- *Default:* true

If set to false then disable the creation of the default internet gateway.

---

##### `defaultInstanceTenancy`<sup>Optional</sup> <a name="defaultInstanceTenancy" id="cdk-nextjs.OptionalVpcProps.property.defaultInstanceTenancy"></a>

```typescript
public readonly defaultInstanceTenancy: DefaultInstanceTenancy;
```

- *Type:* aws-cdk-lib.aws_ec2.DefaultInstanceTenancy
- *Default:* DefaultInstanceTenancy.Default (shared) tenancy

The default tenancy of instances launched into the VPC.

By setting this to dedicated tenancy, instances will be launched on
hardware dedicated to a single AWS customer, unless specifically specified
at instance launch time. Please note, not all instance types are usable
with Dedicated tenancy.

---

##### `enableDnsHostnames`<sup>Optional</sup> <a name="enableDnsHostnames" id="cdk-nextjs.OptionalVpcProps.property.enableDnsHostnames"></a>

```typescript
public readonly enableDnsHostnames: boolean;
```

- *Type:* boolean
- *Default:* true

Indicates whether the instances launched in the VPC get public DNS hostnames.

If this attribute is true, instances in the VPC get public DNS hostnames,
but only if the enableDnsSupport attribute is also set to true.

---

##### `enableDnsSupport`<sup>Optional</sup> <a name="enableDnsSupport" id="cdk-nextjs.OptionalVpcProps.property.enableDnsSupport"></a>

```typescript
public readonly enableDnsSupport: boolean;
```

- *Type:* boolean
- *Default:* true

Indicates whether the DNS resolution is supported for the VPC.

If this attribute is false, the Amazon-provided DNS server in the VPC that
resolves public DNS hostnames to IP addresses is not enabled. If this
attribute is true, queries to the Amazon provided DNS server at the
169.254.169.253 IP address, or the reserved IP address at the base of the
VPC IPv4 network range plus two will succeed.

---

##### `flowLogs`<sup>Optional</sup> <a name="flowLogs" id="cdk-nextjs.OptionalVpcProps.property.flowLogs"></a>

```typescript
public readonly flowLogs: {[ key: string ]: FlowLogOptions};
```

- *Type:* {[ key: string ]: aws-cdk-lib.aws_ec2.FlowLogOptions}
- *Default:* No flow logs.

Flow logs to add to this VPC.

---

##### `gatewayEndpoints`<sup>Optional</sup> <a name="gatewayEndpoints" id="cdk-nextjs.OptionalVpcProps.property.gatewayEndpoints"></a>

```typescript
public readonly gatewayEndpoints: {[ key: string ]: GatewayVpcEndpointOptions};
```

- *Type:* {[ key: string ]: aws-cdk-lib.aws_ec2.GatewayVpcEndpointOptions}
- *Default:* None.

Gateway endpoints to add to this VPC.

---

##### `ipAddresses`<sup>Optional</sup> <a name="ipAddresses" id="cdk-nextjs.OptionalVpcProps.property.ipAddresses"></a>

```typescript
public readonly ipAddresses: IIpAddresses;
```

- *Type:* aws-cdk-lib.aws_ec2.IIpAddresses
- *Default:* ec2.IpAddresses.cidr

The Provider to use to allocate IPv4 Space to your VPC. Options include static allocation or from a pool.

Note this is specific to IPv4 addresses.

---

##### `ipProtocol`<sup>Optional</sup> <a name="ipProtocol" id="cdk-nextjs.OptionalVpcProps.property.ipProtocol"></a>

```typescript
public readonly ipProtocol: IpProtocol;
```

- *Type:* aws-cdk-lib.aws_ec2.IpProtocol
- *Default:* IpProtocol.IPV4_ONLY

The protocol of the vpc.

Options are IPv4 only or dual stack.

---

##### `ipv6Addresses`<sup>Optional</sup> <a name="ipv6Addresses" id="cdk-nextjs.OptionalVpcProps.property.ipv6Addresses"></a>

```typescript
public readonly ipv6Addresses: IIpv6Addresses;
```

- *Type:* aws-cdk-lib.aws_ec2.IIpv6Addresses
- *Default:* Ipv6Addresses.amazonProvided

The Provider to use to allocate IPv6 Space to your VPC. Options include amazon provided CIDR block.

Note this is specific to IPv6 addresses.

---

##### `maxAzs`<sup>Optional</sup> <a name="maxAzs" id="cdk-nextjs.OptionalVpcProps.property.maxAzs"></a>

```typescript
public readonly maxAzs: number;
```

- *Type:* number
- *Default:* 3

Define the maximum number of AZs to use in this region.

If the region has more AZs than you want to use (for example, because of
EIP limits), pick a lower number here. The AZs will be sorted and picked
from the start of the list.

If you pick a higher number than the number of AZs in the region, all AZs
in the region will be selected. To use "all AZs" available to your
account, use a high number (such as 99).

Be aware that environment-agnostic stacks will be created with access to
only 2 AZs, so to use more than 2 AZs, be sure to specify the account and
region on your stack.

Specify this option only if you do not specify `availabilityZones`.

---

##### `natGatewayProvider`<sup>Optional</sup> <a name="natGatewayProvider" id="cdk-nextjs.OptionalVpcProps.property.natGatewayProvider"></a>

```typescript
public readonly natGatewayProvider: NatProvider;
```

- *Type:* aws-cdk-lib.aws_ec2.NatProvider
- *Default:* NatProvider.gateway()

What type of NAT provider to use.

Select between NAT gateways or NAT instances. NAT gateways
may not be available in all AWS regions.

---

##### `natGateways`<sup>Optional</sup> <a name="natGateways" id="cdk-nextjs.OptionalVpcProps.property.natGateways"></a>

```typescript
public readonly natGateways: number;
```

- *Type:* number
- *Default:* One NAT gateway/instance per Availability Zone

The number of NAT Gateways/Instances to create. The type of NAT gateway or instance will be determined by the `natGatewayProvider` parameter.

You can set this number lower than the number of Availability Zones in your
VPC in order to save on NAT cost. Be aware you may be charged for
cross-AZ data traffic instead.

---

##### `natGatewaySubnets`<sup>Optional</sup> <a name="natGatewaySubnets" id="cdk-nextjs.OptionalVpcProps.property.natGatewaySubnets"></a>

```typescript
public readonly natGatewaySubnets: SubnetSelection;
```

- *Type:* aws-cdk-lib.aws_ec2.SubnetSelection
- *Default:* All public subnets.

Configures the subnets which will have NAT Gateways/Instances.

You can pick a specific group of subnets by specifying the group name;
the picked subnets must be public subnets.

Only necessary if you have more than one public subnet group.

---

##### `reservedAzs`<sup>Optional</sup> <a name="reservedAzs" id="cdk-nextjs.OptionalVpcProps.property.reservedAzs"></a>

```typescript
public readonly reservedAzs: number;
```

- *Type:* number
- *Default:* 0

Define the number of AZs to reserve.

When specified, the IP space is reserved for the azs but no actual
resources are provisioned.

---

##### `restrictDefaultSecurityGroup`<sup>Optional</sup> <a name="restrictDefaultSecurityGroup" id="cdk-nextjs.OptionalVpcProps.property.restrictDefaultSecurityGroup"></a>

```typescript
public readonly restrictDefaultSecurityGroup: boolean;
```

- *Type:* boolean
- *Default:* true if '@aws-cdk/aws-ec2:restrictDefaultSecurityGroup' is enabled, false otherwise

If set to true then the default inbound & outbound rules will be removed from the default security group.

---

##### `subnetConfiguration`<sup>Optional</sup> <a name="subnetConfiguration" id="cdk-nextjs.OptionalVpcProps.property.subnetConfiguration"></a>

```typescript
public readonly subnetConfiguration: SubnetConfiguration[];
```

- *Type:* aws-cdk-lib.aws_ec2.SubnetConfiguration[]
- *Default:* The VPC CIDR will be evenly divided between 1 public and 1 private subnet per AZ.

Configure the subnets to build for each AZ.

Each entry in this list configures a Subnet Group; each group will contain a
subnet for each Availability Zone.

For example, if you want 1 public subnet, 1 private subnet, and 1 isolated
subnet in each AZ provide the following:

```ts
new ec2.Vpc(this, 'VPC', {
  subnetConfiguration: [
     {
       cidrMask: 24,
       name: 'ingress',
       subnetType: ec2.SubnetType.PUBLIC,
     },
     {
       cidrMask: 24,
       name: 'application',
       subnetType: ec2.SubnetType.PRIVATE_WITH_EGRESS,
     },
     {
       cidrMask: 28,
       name: 'rds',
       subnetType: ec2.SubnetType.PRIVATE_ISOLATED,
     }
  ]
});
```

---

##### `vpcName`<sup>Optional</sup> <a name="vpcName" id="cdk-nextjs.OptionalVpcProps.property.vpcName"></a>

```typescript
public readonly vpcName: string;
```

- *Type:* string
- *Default:* this.node.path

The VPC name.

Since the VPC resource doesn't support providing a physical name, the value provided here will be recorded in the `Name` tag

---

##### `vpnConnections`<sup>Optional</sup> <a name="vpnConnections" id="cdk-nextjs.OptionalVpcProps.property.vpnConnections"></a>

```typescript
public readonly vpnConnections: {[ key: string ]: VpnConnectionOptions};
```

- *Type:* {[ key: string ]: aws-cdk-lib.aws_ec2.VpnConnectionOptions}
- *Default:* No connections.

VPN connections to this VPC.

---

##### `vpnGateway`<sup>Optional</sup> <a name="vpnGateway" id="cdk-nextjs.OptionalVpcProps.property.vpnGateway"></a>

```typescript
public readonly vpnGateway: boolean;
```

- *Type:* boolean
- *Default:* true when vpnGatewayAsn or vpnConnections is specified

Indicates whether a VPN gateway should be created and attached to this VPC.

---

##### `vpnGatewayAsn`<sup>Optional</sup> <a name="vpnGatewayAsn" id="cdk-nextjs.OptionalVpcProps.property.vpnGatewayAsn"></a>

```typescript
public readonly vpnGatewayAsn: number;
```

- *Type:* number
- *Default:* Amazon default ASN.

The private Autonomous System Number (ASN) for the VPN gateway.

---

##### `vpnRoutePropagation`<sup>Optional</sup> <a name="vpnRoutePropagation" id="cdk-nextjs.OptionalVpcProps.property.vpnRoutePropagation"></a>

```typescript
public readonly vpnRoutePropagation: SubnetSelection[];
```

- *Type:* aws-cdk-lib.aws_ec2.SubnetSelection[]
- *Default:* On the route tables associated with private subnets. If no private subnets exists, isolated subnets are used. If no isolated subnets exists, public subnets are used.

Where to propagate VPN routes.

---

### OptionalWebFunctionProps <a name="OptionalWebFunctionProps" id="cdk-nextjs.OptionalWebFunctionProps"></a>

OptionalWebFunctionProps.

#### Initializer <a name="Initializer" id="cdk-nextjs.OptionalWebFunctionProps.Initializer"></a>

```typescript
import { OptionalWebFunctionProps } from 'cdk-nextjs'

const optionalWebFunctionProps: OptionalWebFunctionProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.applicationLogLevel">applicationLogLevel</a></code> | <code>aws-cdk-lib.aws_lambda.ApplicationLogLevel</code> | The minimum log level for application logs (logs emitted by your code, e.g. `console.log()`, `console.warn()`). Only logs at this level or above will be captured in CloudWatch. For example, setting this to `INFO` will capture `console.info()` and `console.warn()` but filter out `console.debug()`. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.code">code</a></code> | <code>aws-cdk-lib.aws_lambda.WebFunctionCode</code> | The deployment package for the WebFunction. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.defaultEndpoint">defaultEndpoint</a></code> | <code>aws-cdk-lib.aws_lambda.WebFunctionDefaultEndpointOptions</code> | The other settings of the endpoint the WebFunction creates, `endpoint`. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.defaultEndpointAuth">defaultEndpointAuth</a></code> | <code>aws-cdk-lib.aws_lambda.WebFunctionAuthType</code> | The authentication type of the endpoint the WebFunction creates, `endpoint`. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.egressNetworkConnector">egressNetworkConnector</a></code> | <code>aws-cdk-lib.aws_lambda.INetworkConnector</code> | The network connector that gives the function egress into a VPC. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.entryPoint">entryPoint</a></code> | <code>string</code> | The entry file the runtime executes, relative to the root of the deployment package. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.environment">environment</a></code> | <code>{[ key: string ]: string}</code> | Key-value pairs of environment variables to pass to the WebFunction. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.kmsKey">kmsKey</a></code> | <code>aws-cdk-lib.interfaces.aws_kms.IKeyRef</code> | The KMS key used to encrypt environment variables. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.logGroup">logGroup</a></code> | <code>aws-cdk-lib.interfaces.aws_logs.ILogGroupRef</code> | The CloudWatch log group to send logs to. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.maxConcurrencyPerEnvironment">maxConcurrencyPerEnvironment</a></code> | <code>number</code> | The maximum number of concurrent requests handled by a single execution environment. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.revisionDescription">revisionDescription</a></code> | <code>string</code> | A description of the WebFunction revision. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.role">role</a></code> | <code>aws-cdk-lib.aws_iam.IRole</code> | The IAM execution role for the WebFunction. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.runtime">runtime</a></code> | <code>aws-cdk-lib.aws_lambda.WebFunctionRuntime</code> | The runtime environment for the WebFunction. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.systemLogLevel">systemLogLevel</a></code> | <code>aws-cdk-lib.aws_lambda.SystemLogLevel</code> | The minimum log level for system logs (logs emitted by the Lambda runtime, e.g. start/end/report lines and runtime errors). Only logs at this level or above will be captured in CloudWatch. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.tags">tags</a></code> | <code>{[ key: string ]: string}</code> | Tags to apply to the WebFunction. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.timeout">timeout</a></code> | <code>aws-cdk-lib.Duration</code> | The function execution time (in seconds) after which the WebFunction is terminated. |
| <code><a href="#cdk-nextjs.OptionalWebFunctionProps.property.webFunctionName">webFunctionName</a></code> | <code>string</code> | The name of the WebFunction. |

---

##### `applicationLogLevel`<sup>Optional</sup> <a name="applicationLogLevel" id="cdk-nextjs.OptionalWebFunctionProps.property.applicationLogLevel"></a>

```typescript
public readonly applicationLogLevel: ApplicationLogLevel;
```

- *Type:* aws-cdk-lib.aws_lambda.ApplicationLogLevel
- *Default:* No application log level filtering.

The minimum log level for application logs (logs emitted by your code, e.g. `console.log()`, `console.warn()`). Only logs at this level or above will be captured in CloudWatch. For example, setting this to `INFO` will capture `console.info()` and `console.warn()` but filter out `console.debug()`.

---

##### `code`<sup>Optional</sup> <a name="code" id="cdk-nextjs.OptionalWebFunctionProps.property.code"></a>

```typescript
public readonly code: WebFunctionCode;
```

- *Type:* aws-cdk-lib.aws_lambda.WebFunctionCode

The deployment package for the WebFunction.

---

##### `defaultEndpoint`<sup>Optional</sup> <a name="defaultEndpoint" id="cdk-nextjs.OptionalWebFunctionProps.property.defaultEndpoint"></a>

```typescript
public readonly defaultEndpoint: WebFunctionDefaultEndpointOptions;
```

- *Type:* aws-cdk-lib.aws_lambda.WebFunctionDefaultEndpointOptions
- *Default:* a home-Region endpoint named `prod`, with no description and no scaling or rate limit beyond your account's quotas

The other settings of the endpoint the WebFunction creates, `endpoint`.

Endpoints added with `addEndpoint()` take their own settings, auth type included.

---

##### `defaultEndpointAuth`<sup>Optional</sup> <a name="defaultEndpointAuth" id="cdk-nextjs.OptionalWebFunctionProps.property.defaultEndpointAuth"></a>

```typescript
public readonly defaultEndpointAuth: WebFunctionAuthType;
```

- *Type:* aws-cdk-lib.aws_lambda.WebFunctionAuthType

The authentication type of the endpoint the WebFunction creates, `endpoint`.

There is no default: you must choose explicitly so an endpoint is never accidentally public or
accidentally locked down. Specify `WebFunctionAuthType.IAM_AUTH` (Lambda authorizes requests with SigV4/IAM)
or `WebFunctionAuthType.APPLICATION_MANAGED` (the endpoint is public and your function handles authorization).

With `IAM_AUTH`, requests must be signed with SigV4 and carry the `X-Amz-Content-SHA256`
header, also for a request without a body; without it the endpoint returns 403 even for a
valid signature. A `MULTI_REGION` endpoint is signed with SigV4a, for the Region set `*`.

---

##### `egressNetworkConnector`<sup>Optional</sup> <a name="egressNetworkConnector" id="cdk-nextjs.OptionalWebFunctionProps.property.egressNetworkConnector"></a>

```typescript
public readonly egressNetworkConnector: INetworkConnector;
```

- *Type:* aws-cdk-lib.aws_lambda.INetworkConnector
- *Default:* no VPC egress

The network connector that gives the function egress into a VPC.

The revision pins to the connector's latest version at the time it is created. For a
connector defined in the same stack, every update to the connector therefore replaces the
revision as part of that deployment, and traffic moves to the new version with it. To hold
the function on a fixed version instead — or to use a connector from another stack, whose
changing version cannot be exported — import the version with
`NetworkConnector.fromNetworkConnectorVersionArn()`.

The connector must have been created for `NetworkConnectorComputeType.WEB_FUNCTION`, and
the endpoint must be `WebFunctionEndpointType.HOME_REGION`.

The full `INetworkConnector` is required (rather than a ref) because the revision pins to
`latestVersionArn`, which `INetworkConnectorRef` does not carry.

[disable-awslint:prefer-ref-interface]

---

##### `entryPoint`<sup>Optional</sup> <a name="entryPoint" id="cdk-nextjs.OptionalWebFunctionProps.property.entryPoint"></a>

```typescript
public readonly entryPoint: string;
```

- *Type:* string
- *Default:* the runtime's default entry point, `index.js`

The entry file the runtime executes, relative to the root of the deployment package.

Only supported for Node.js runtimes. When set, it is passed to the runtime via the reserved
`AWS_LAMBDA_NODEJS_ENTRYPOINT` environment variable. Do not set that
variable through `environment` as well.

---

##### `environment`<sup>Optional</sup> <a name="environment" id="cdk-nextjs.OptionalWebFunctionProps.property.environment"></a>

```typescript
public readonly environment: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* No environment variables.

Key-value pairs of environment variables to pass to the WebFunction.

---

##### `kmsKey`<sup>Optional</sup> <a name="kmsKey" id="cdk-nextjs.OptionalWebFunctionProps.property.kmsKey"></a>

```typescript
public readonly kmsKey: IKeyRef;
```

- *Type:* aws-cdk-lib.interfaces.aws_kms.IKeyRef
- *Default:* AWS managed key.

The KMS key used to encrypt environment variables.

The Lambda service principal is granted the key usage it needs to encrypt
and decrypt the revision's environment variables.

---

##### `logGroup`<sup>Optional</sup> <a name="logGroup" id="cdk-nextjs.OptionalWebFunctionProps.property.logGroup"></a>

```typescript
public readonly logGroup: ILogGroupRef;
```

- *Type:* aws-cdk-lib.interfaces.aws_logs.ILogGroupRef
- *Default:* A log group is created, named by CloudFormation and retained when the stack is deleted. Read its name from the `logGroup` attribute.

The CloudWatch log group to send logs to.

---

##### `maxConcurrencyPerEnvironment`<sup>Optional</sup> <a name="maxConcurrencyPerEnvironment" id="cdk-nextjs.OptionalWebFunctionProps.property.maxConcurrencyPerEnvironment"></a>

```typescript
public readonly maxConcurrencyPerEnvironment: number;
```

- *Type:* number
- *Default:* the service default of 64 is applied

The maximum number of concurrent requests handled by a single execution environment.

Must be an integer between 1 and 128. When omitted, nothing is sent and the service
applies its default.

---

##### `revisionDescription`<sup>Optional</sup> <a name="revisionDescription" id="cdk-nextjs.OptionalWebFunctionProps.property.revisionDescription"></a>

```typescript
public readonly revisionDescription: string;
```

- *Type:* string
- *Default:* No description.

A description of the WebFunction revision.

Must be 256 characters or fewer.

---

##### `role`<sup>Optional</sup> <a name="role" id="cdk-nextjs.OptionalWebFunctionProps.property.role"></a>

```typescript
public readonly role: IRole;
```

- *Type:* aws-cdk-lib.aws_iam.IRole
- *Default:* A new role with `AWSLambdaBasicExecutionRole` is created.

The IAM execution role for the WebFunction.

---

##### `runtime`<sup>Optional</sup> <a name="runtime" id="cdk-nextjs.OptionalWebFunctionProps.property.runtime"></a>

```typescript
public readonly runtime: WebFunctionRuntime;
```

- *Type:* aws-cdk-lib.aws_lambda.WebFunctionRuntime

The runtime environment for the WebFunction.

---

##### `systemLogLevel`<sup>Optional</sup> <a name="systemLogLevel" id="cdk-nextjs.OptionalWebFunctionProps.property.systemLogLevel"></a>

```typescript
public readonly systemLogLevel: SystemLogLevel;
```

- *Type:* aws-cdk-lib.aws_lambda.SystemLogLevel
- *Default:* No system log level filtering.

The minimum log level for system logs (logs emitted by the Lambda runtime, e.g. start/end/report lines and runtime errors). Only logs at this level or above will be captured in CloudWatch.

---

##### `tags`<sup>Optional</sup> <a name="tags" id="cdk-nextjs.OptionalWebFunctionProps.property.tags"></a>

```typescript
public readonly tags: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* No tags.

Tags to apply to the WebFunction.

Only the WebFunction resource carries tags. Its revision and endpoint are not
taggable, so nothing is applied to them.

---

##### `timeout`<sup>Optional</sup> <a name="timeout" id="cdk-nextjs.OptionalWebFunctionProps.property.timeout"></a>

```typescript
public readonly timeout: Duration;
```

- *Type:* aws-cdk-lib.Duration
- *Default:* Duration.seconds(30)

The function execution time (in seconds) after which the WebFunction is terminated.

Must be an integer between 3 and 900 seconds.

---

##### `webFunctionName`<sup>Optional</sup> <a name="webFunctionName" id="cdk-nextjs.OptionalWebFunctionProps.property.webFunctionName"></a>

```typescript
public readonly webFunctionName: string;
```

- *Type:* string
- *Default:* A unique name is generated by CDK.

The name of the WebFunction.

Must be 2 to 64 characters of letters, numbers, hyphens or underscores, starting and
ending with a letter or number.

---

### PostDeployCustomResourceProperties <a name="PostDeployCustomResourceProperties" id="cdk-nextjs.PostDeployCustomResourceProperties"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.PostDeployCustomResourceProperties.Initializer"></a>

```typescript
import { PostDeployCustomResourceProperties } from 'cdk-nextjs'

const postDeployCustomResourceProperties: PostDeployCustomResourceProperties = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.PostDeployCustomResourceProperties.property.buildId">buildId</a></code> | <code>string</code> | Build ID of current deployment. |
| <code><a href="#cdk-nextjs.PostDeployCustomResourceProperties.property.msTtl">msTtl</a></code> | <code>string</code> | Time to live in milliseconds. |
| <code><a href="#cdk-nextjs.PostDeployCustomResourceProperties.property.cacheBucketName">cacheBucketName</a></code> | <code>string</code> | Cache bucket name for cleaning up old BUILD_ID prefixed objects. |
| <code><a href="#cdk-nextjs.PostDeployCustomResourceProperties.property.createInvalidationCommandInput">createInvalidationCommandInput</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#cdk-nextjs.PostDeployCustomResourceProperties.property.revalidationTableName">revalidationTableName</a></code> | <code>string</code> | DynamoDB revalidation table name for cleaning up old BUILD_ID prefixed entries. |
| <code><a href="#cdk-nextjs.PostDeployCustomResourceProperties.property.staticAssetsBucketName">staticAssetsBucketName</a></code> | <code>string</code> | *No description.* |
| <code><a href="#cdk-nextjs.PostDeployCustomResourceProperties.property.staticAssetsKeyPrefix">staticAssetsKeyPrefix</a></code> | <code>string</code> | S3 key prefix to scope static asset pruning to. |

---

##### `buildId`<sup>Required</sup> <a name="buildId" id="cdk-nextjs.PostDeployCustomResourceProperties.property.buildId"></a>

```typescript
public readonly buildId: string;
```

- *Type:* string

Build ID of current deployment.

Used to prune cache bucket of objects
with old build ids, prune DynamoDB revalidation entries with old build ids,
and prune S3 static assets based on metadata and `msTtl`

---

##### `msTtl`<sup>Required</sup> <a name="msTtl" id="cdk-nextjs.PostDeployCustomResourceProperties.property.msTtl"></a>

```typescript
public readonly msTtl: string;
```

- *Type:* string
- *Default:* (1000 * 60 * 60 * 24 * 30).toString()

Time to live in milliseconds.

Must be string because of CloudFormation Custom Resource limitation

---

##### `cacheBucketName`<sup>Optional</sup> <a name="cacheBucketName" id="cdk-nextjs.PostDeployCustomResourceProperties.property.cacheBucketName"></a>

```typescript
public readonly cacheBucketName: string;
```

- *Type:* string

Cache bucket name for cleaning up old BUILD_ID prefixed objects.

---

##### `createInvalidationCommandInput`<sup>Optional</sup> <a name="createInvalidationCommandInput" id="cdk-nextjs.PostDeployCustomResourceProperties.property.createInvalidationCommandInput"></a>

```typescript
public readonly createInvalidationCommandInput: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}
- *Default:* {    distributionId: this.props.distribution?.distributionId,    invalidationBatch: {      callerReference: new Date().toISOString(),      paths: {        quantity: paths.length,        items: paths, // wholeAppInvalidationPaths(basePath)      },    },  }

> [https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/client/cloudfront/command/CreateInvalidationCommand/](https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/client/cloudfront/command/CreateInvalidationCommand/)

---

##### `revalidationTableName`<sup>Optional</sup> <a name="revalidationTableName" id="cdk-nextjs.PostDeployCustomResourceProperties.property.revalidationTableName"></a>

```typescript
public readonly revalidationTableName: string;
```

- *Type:* string

DynamoDB revalidation table name for cleaning up old BUILD_ID prefixed entries.

---

##### `staticAssetsBucketName`<sup>Optional</sup> <a name="staticAssetsBucketName" id="cdk-nextjs.PostDeployCustomResourceProperties.property.staticAssetsBucketName"></a>

```typescript
public readonly staticAssetsBucketName: string;
```

- *Type:* string

---

##### `staticAssetsKeyPrefix`<sup>Optional</sup> <a name="staticAssetsKeyPrefix" id="cdk-nextjs.PostDeployCustomResourceProperties.property.staticAssetsKeyPrefix"></a>

```typescript
public readonly staticAssetsKeyPrefix: string;
```

- *Type:* string

S3 key prefix to scope static asset pruning to.

Only `<prefix>/_next/` is
pruned, where every build-hashed asset lives, so `public/` files and other
apps' prefixes are never touched. Empty or absent prunes `_next/` at the
bucket root.

---

### PublicDirEntry <a name="PublicDirEntry" id="cdk-nextjs.PublicDirEntry"></a>

#### Initializer <a name="Initializer" id="cdk-nextjs.PublicDirEntry.Initializer"></a>

```typescript
import { PublicDirEntry } from 'cdk-nextjs'

const publicDirEntry: PublicDirEntry = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#cdk-nextjs.PublicDirEntry.property.isDirectory">isDirectory</a></code> | <code>boolean</code> | *No description.* |
| <code><a href="#cdk-nextjs.PublicDirEntry.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `isDirectory`<sup>Required</sup> <a name="isDirectory" id="cdk-nextjs.PublicDirEntry.property.isDirectory"></a>

```typescript
public readonly isDirectory: boolean;
```

- *Type:* boolean

---

##### `name`<sup>Required</sup> <a name="name" id="cdk-nextjs.PublicDirEntry.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---



## Enums <a name="Enums" id="Enums"></a>

### NextjsType <a name="NextjsType" id="cdk-nextjs.NextjsType"></a>

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#cdk-nextjs.NextjsType.GLOBAL_CONTAINERS">GLOBAL_CONTAINERS</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsType.GLOBAL_FUNCTIONS">GLOBAL_FUNCTIONS</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsType.GLOBAL_WEB_FUNCTIONS">GLOBAL_WEB_FUNCTIONS</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsType.REGIONAL_CONTAINERS">REGIONAL_CONTAINERS</a></code> | *No description.* |
| <code><a href="#cdk-nextjs.NextjsType.REGIONAL_FUNCTIONS">REGIONAL_FUNCTIONS</a></code> | *No description.* |

---

##### `GLOBAL_CONTAINERS` <a name="GLOBAL_CONTAINERS" id="cdk-nextjs.NextjsType.GLOBAL_CONTAINERS"></a>

---


##### `GLOBAL_FUNCTIONS` <a name="GLOBAL_FUNCTIONS" id="cdk-nextjs.NextjsType.GLOBAL_FUNCTIONS"></a>

---


##### `GLOBAL_WEB_FUNCTIONS` <a name="GLOBAL_WEB_FUNCTIONS" id="cdk-nextjs.NextjsType.GLOBAL_WEB_FUNCTIONS"></a>

---


##### `REGIONAL_CONTAINERS` <a name="REGIONAL_CONTAINERS" id="cdk-nextjs.NextjsType.REGIONAL_CONTAINERS"></a>

---


##### `REGIONAL_FUNCTIONS` <a name="REGIONAL_FUNCTIONS" id="cdk-nextjs.NextjsType.REGIONAL_FUNCTIONS"></a>

---

