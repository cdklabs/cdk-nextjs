/* eslint-disable import/no-extraneous-dependencies */
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  renameSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { App, AssetStaging, Stack } from "aws-cdk-lib";
import { Template } from "aws-cdk-lib/assertions";
import { Bucket } from "aws-cdk-lib/aws-s3";
import { BucketDeployment, CacheControl } from "aws-cdk-lib/aws-s3-deployment";
import { DISABLE_ASSET_STAGING_CONTEXT } from "aws-cdk-lib/cx-api";
import { NextjsStaticAssets } from "./nextjs-static-assets";

describe("NextjsStaticAssets", () => {
  let stack: Stack;
  let buildDirectory: string;

  beforeEach(() => {
    stack = new Stack(new App(), "TestStack");
    buildDirectory = mkdtempSync(join(tmpdir(), "nextjs-static-assets-"));
    const staticDir = join(buildDirectory, ".next", "static");
    mkdirSync(staticDir, { recursive: true });
    writeFileSync(join(staticDir, "chunk.js"), "// chunk");
  });

  afterEach(() => {
    rmSync(buildDirectory, { recursive: true, force: true });
  });

  function createStaticAssets(props: {
    basePath?: string;
    destinationKeyPrefix?: string;
  }) {
    return new NextjsStaticAssets(stack, "NextjsStaticAssets", {
      buildDirectory,
      buildId: "test-build-id",
      basePath: props.basePath,
      overrides:
        props.destinationKeyPrefix === undefined
          ? undefined
          : {
              bucketDeploymentProps: {
                destinationKeyPrefix: props.destinationKeyPrefix,
              } as any,
            },
    });
  }

  describe("keyPrefix", () => {
    it("is empty when no basePath is set", () => {
      expect(createStaticAssets({}).keyPrefix).toBe("");
    });

    it("strips surrounding slashes from basePath", () => {
      expect(createStaticAssets({ basePath: "/base/" }).keyPrefix).toBe("base");
    });

    // The override is spread last into BucketDeployment, so it decides where
    // the objects actually land. Consumers reading assets back out of the
    // bucket have to see that, not the basePath prop.
    it("reflects a destinationKeyPrefix override rather than basePath", () => {
      expect(
        createStaticAssets({
          basePath: "/base",
          destinationKeyPrefix: "branch-x",
        }).keyPrefix,
      ).toBe("branch-x");
    });

    it("is empty when an override clears the prefix", () => {
      expect(
        createStaticAssets({ basePath: "/base", destinationKeyPrefix: "" })
          .keyPrefix,
      ).toBe("");
    });

    // A JSII language binding, or a programmatically built props object, can
    // materialize an unset optional field as an explicit `undefined`. Treating
    // that as an intentional "move the assets to the bucket root" override would
    // upload them there while CloudFront still requested them under basePath,
    // failing synth with a key prefix mismatch that names neither the override
    // nor the cause.
    it("falls back to basePath when the override key is present but undefined", () => {
      const staticAssets = new NextjsStaticAssets(stack, "NextjsStaticAssets", {
        buildDirectory,
        buildId: "test-build-id",
        basePath: "/base",
        overrides: {
          bucketDeploymentProps: {
            destinationKeyPrefix: undefined,
          } as any,
        },
      });

      expect(staticAssets.keyPrefix).toBe("base");
    });
  });

  describe("Cache-Control", () => {
    const IMMUTABLE = "public, max-age=31536000, immutable";

    /** The deployment resources' properties, by construct ID. */
    function deployments(): Record<string, any> {
      const resources = Template.fromStack(stack).findResources(
        "Custom::CDKBucketDeployment",
      );
      return Object.fromEntries(
        Object.entries(resources).map(([logicalId, resource]) => [
          logicalId.match(/NextjsStaticAssets(\w+?)CustomResource/)![1],
          resource.Properties,
        ]),
      );
    }

    function writePublicFile() {
      const publicDir = join(buildDirectory, "public");
      mkdirSync(publicDir, { recursive: true });
      writeFileSync(join(publicDir, "logo.png"), "png");
    }

    // CloudFront and API Gateway serve these straight from S3, so the
    // object's metadata is the only Cache-Control a browser gets.
    it("uploads _next/static immutable and public/ without a header", () => {
      writePublicFile();
      const staticAssets = createStaticAssets({});

      expect(staticAssets.staticDeployment).toBeDefined();
      expect(staticAssets.publicDeployment).toBeDefined();
      const { Deployment: staticUpload, PublicDeployment: publicUpload } =
        deployments();
      expect(staticUpload.SystemMetadata).toEqual({
        "cache-control": IMMUTABLE,
      });
      expect(publicUpload.SystemMetadata).toBeUndefined();
      for (const upload of [staticUpload, publicUpload]) {
        expect(upload.UserMetadata).toEqual({ build_id: "test-build-id" });
      }
    });

    it("applies an overridden cacheControl to public/ files only", () => {
      writePublicFile();
      new NextjsStaticAssets(stack, "NextjsStaticAssets", {
        buildDirectory,
        buildId: "test-build-id",
        overrides: {
          bucketDeploymentProps: {
            cacheControl: [CacheControl.fromString("public, max-age=3600")],
          } as any,
        },
      });

      const { Deployment: staticUpload, PublicDeployment: publicUpload } =
        deployments();
      expect(staticUpload.SystemMetadata).toEqual({
        "cache-control": IMMUTABLE,
      });
      expect(publicUpload.SystemMetadata).toEqual({
        "cache-control": "public, max-age=3600",
      });
    });

    it("creates only the _next/static upload without a public/ directory", () => {
      const staticAssets = createStaticAssets({ basePath: "/base" });

      expect(staticAssets.publicDeployment).toBeUndefined();
      expect(staticAssets.deployment).toBe(staticAssets.staticDeployment);
      const uploads = deployments();
      expect(Object.keys(uploads)).toEqual(["Deployment"]);
      expect(uploads.Deployment.DestinationBucketKeyPrefix).toBe("base");
    });

    /**
     * Keeps the staging directories, which are otherwise removed once CDK has
     * copied them into `cdk.out`, so `stagedDir` can look inside them.
     */
    function keepStaging() {
      stack = new Stack(
        new App({ context: { [DISABLE_ASSET_STAGING_CONTEXT]: true } }),
        "TestStack",
      );
    }

    /** The directory a deployment uploads, for checking what was staged. */
    function stagedDir(deployment: BucketDeployment): string {
      // The deployment's own source asset, not the AWS CLI layer's.
      return deployment.node
        .findAll()
        .filter((c): c is AssetStaging => c instanceof AssetStaging)
        .map((c) => c.sourcePath)
        .find((path) => path.includes("nextjs-assets-"))!;
    }

    // `next start` serves the built file over a public/ one at the same path,
    // and the public/ one everywhere else.
    it("leaves out only the public/_next/static files a built file shadows", () => {
      keepStaging();
      writePublicFile();
      const shadowDir = join(buildDirectory, "public", "_next", "static");
      mkdirSync(shadowDir, { recursive: true });
      writeFileSync(join(shadowDir, "chunk.js"), "// shadowed");
      writeFileSync(join(shadowDir, "legacy.js"), "// public only");
      const staticAssets = createStaticAssets({});

      const staged = stagedDir(staticAssets.publicDeployment!);
      expect(existsSync(join(staged, "logo.png"))).toBe(true);
      expect(existsSync(join(staged, "_next", "static", "chunk.js"))).toBe(
        false,
      );
      expect(existsSync(join(staged, "_next", "static", "legacy.js"))).toBe(
        true,
      );
    });

    // Next.js and S3 keys are case-sensitive, even where the filesystem isn't.
    it("doesn't treat a public/_next/static file as shadowed by another case", () => {
      keepStaging();
      const shadowDir = join(buildDirectory, "public", "_next", "static");
      mkdirSync(shadowDir, { recursive: true });
      writeFileSync(join(shadowDir, "Chunk.js"), "// public only");
      const staticAssets = createStaticAssets({});

      const staged = stagedDir(staticAssets.publicDeployment!);
      expect(readdirSync(join(staged, "_next", "static"))).toEqual([
        "Chunk.js",
      ]);
    });

    it("uploads a .next/static/service-worker file with the other assets", () => {
      keepStaging();
      writeFileSync(
        join(buildDirectory, ".next", "static", "service-worker"),
        "// not a directory",
      );
      const staticAssets = createStaticAssets({});

      expect(staticAssets.serviceWorkerDeployment).toBeUndefined();
      const staged = stagedDir(staticAssets.staticDeployment!);
      expect(
        existsSync(join(staged, "_next", "static", "service-worker")),
      ).toBe(true);
    });

    it("uploads a public/ made only of symlinks", () => {
      const target = join(buildDirectory, "logo.png");
      writeFileSync(target, "png");
      mkdirSync(join(buildDirectory, "public"));
      symlinkSync(target, join(buildDirectory, "public", "logo.png"));
      const staticAssets = createStaticAssets({});

      expect(staticAssets.publicDeployment).toBeDefined();
    });

    // A service worker keeps its URL across builds, so Next.js serves it
    // revalidated rather than immutable.
    it("uploads service workers with max-age=0, must-revalidate", () => {
      keepStaging();
      const swDir = join(buildDirectory, ".next", "static", "service-worker");
      mkdirSync(swDir, { recursive: true });
      writeFileSync(join(swDir, "sw.js"), "// sw");
      const staticAssets = createStaticAssets({});

      const { Deployment: staticUpload, ServiceWorkerDeployment: swUpload } =
        deployments();
      expect(swUpload.SystemMetadata).toEqual({
        "cache-control": "public, max-age=0, must-revalidate",
      });
      expect(staticUpload.SystemMetadata).toEqual({
        "cache-control": IMMUTABLE,
      });
      const swStaged = stagedDir(staticAssets.serviceWorkerDeployment!);
      expect(
        existsSync(
          join(swStaged, "_next", "static", "service-worker", "sw.js"),
        ),
      ).toBe(true);
      const staticStaged = stagedDir(staticAssets.staticDeployment!);
      expect(
        existsSync(join(staticStaged, "_next", "static", "chunk.js")),
      ).toBe(true);
      expect(
        existsSync(join(staticStaged, "_next", "static", "service-worker")),
      ).toBe(false);
    });

    // A fetch-patched chunk keeps its name across a patch change.
    it("uploads revalidatedStaticFiles with max-age=0, must-revalidate", () => {
      keepStaging();
      const chunksDir = join(buildDirectory, ".next", "static", "chunks");
      mkdirSync(chunksDir, { recursive: true });
      writeFileSync(join(chunksDir, "main-app-abc.js"), "// patched");
      writeFileSync(join(chunksDir, "other.js"), "// other");
      const staticAssets = new NextjsStaticAssets(stack, "NextjsStaticAssets", {
        buildDirectory,
        buildId: "test-build-id",
        revalidatedStaticFiles: ["chunks/main-app-abc.js"],
      });

      const { Deployment: staticUpload, RevalidatedStaticDeployment: upload } =
        deployments();
      expect(upload.SystemMetadata).toEqual({
        "cache-control": "public, max-age=0, must-revalidate",
      });
      expect(staticUpload.SystemMetadata).toEqual({
        "cache-control": IMMUTABLE,
      });
      const revalidatedStaged = join(
        stagedDir(staticAssets.revalidatedStaticDeployment!),
        "_next",
        "static",
      );
      expect(readdirSync(join(revalidatedStaged, "chunks"))).toEqual([
        "main-app-abc.js",
      ]);
      expect(existsSync(join(revalidatedStaged, "chunk.js"))).toBe(false);
      const staticStaged = join(
        stagedDir(staticAssets.staticDeployment!),
        "_next",
        "static",
      );
      expect(readdirSync(join(staticStaged, "chunks"))).toEqual(["other.js"]);
      expect(existsSync(join(staticStaged, "chunk.js"))).toBe(true);
    });

    it("has no revalidated upload when there are no revalidatedStaticFiles", () => {
      const staticAssets = createStaticAssets({});

      expect(staticAssets.revalidatedStaticDeployment).toBeUndefined();
      expect(Object.keys(deployments())).toEqual(["Deployment"]);
    });

    it("stages a symlinked .next/static", () => {
      keepStaging();
      const realStatic = join(buildDirectory, "real-static");
      renameSync(join(buildDirectory, ".next", "static"), realStatic);
      symlinkSync(realStatic, join(buildDirectory, ".next", "static"));
      const staticAssets = createStaticAssets({});

      const staged = stagedDir(staticAssets.staticDeployment!);
      expect(existsSync(join(staged, "_next", "static", "chunk.js"))).toBe(
        true,
      );
    });

    // CDK uploads the files a linked directory holds, so they shadow too.
    it("treats files under a symlinked .next/static directory as shadowing", () => {
      keepStaging();
      const realChunks = join(buildDirectory, "real-chunks");
      mkdirSync(realChunks);
      writeFileSync(join(realChunks, "a.js"), "// built");
      symlinkSync(
        realChunks,
        join(buildDirectory, ".next", "static", "chunks"),
      );
      const shadowDir = join(buildDirectory, "public", "_next", "static");
      mkdirSync(join(shadowDir, "chunks"), { recursive: true });
      writeFileSync(join(shadowDir, "chunks", "a.js"), "// shadowed");
      writeFileSync(join(buildDirectory, "public", "logo.png"), "png");
      const staticAssets = createStaticAssets({});

      const staged = stagedDir(staticAssets.publicDeployment!);
      expect(
        existsSync(join(staged, "_next", "static", "chunks", "a.js")),
      ).toBe(false);
    });

    // CDK uploads a directory under every name a link gives it.
    it("treats files reached through a second name as shadowing", () => {
      keepStaging();
      const builtStatic = join(buildDirectory, ".next", "static");
      mkdirSync(join(builtStatic, "chunks"));
      writeFileSync(join(builtStatic, "chunks", "a.js"), "// built");
      symlinkSync(join(builtStatic, "chunks"), join(builtStatic, "alias"));
      const shadowDir = join(buildDirectory, "public", "_next", "static");
      mkdirSync(join(shadowDir, "alias"), { recursive: true });
      writeFileSync(join(shadowDir, "alias", "a.js"), "// shadowed");
      writeFileSync(join(buildDirectory, "public", "logo.png"), "png");
      const staticAssets = createStaticAssets({});

      const staged = stagedDir(staticAssets.publicDeployment!);
      expect(existsSync(join(staged, "_next", "static", "alias", "a.js"))).toBe(
        false,
      );
    });

    it("leaves out a shadowed file under a symlinked public/ directory", () => {
      keepStaging();
      const linked = join(buildDirectory, "linked-static");
      mkdirSync(linked);
      writeFileSync(join(linked, "chunk.js"), "// shadowed");
      writeFileSync(join(linked, "legacy.js"), "// public only");
      mkdirSync(join(buildDirectory, "public", "_next"), { recursive: true });
      symlinkSync(linked, join(buildDirectory, "public", "_next", "static"));
      const staticAssets = createStaticAssets({});

      const staged = stagedDir(staticAssets.publicDeployment!);
      expect(existsSync(join(staged, "_next", "static", "chunk.js"))).toBe(
        false,
      );
      expect(existsSync(join(staged, "_next", "static", "legacy.js"))).toBe(
        true,
      );
    });

    it("lists a .next/static holding a link loop", () => {
      const builtStatic = join(buildDirectory, ".next", "static");
      symlinkSync(join(builtStatic, "loop"), join(builtStatic, "loop"));
      writePublicFile();

      expect(() => createStaticAssets({})).not.toThrow(/ELOOP/);
    });

    // Checks the directories this construct staged, not a before/after listing
    // of `os.tmpdir()`: jest runs other files in parallel workers, and any of
    // them that builds a `NextjsStaticAssets` (`test/root-constructs.test.ts`,
    // for one) stages `nextjs-assets-*` directories into the same temp
    // directory while this runs, which the listing counted as leaked.
    it("removes the staging directories when a deployment fails", () => {
      writePublicFile();
      const proto = NextjsStaticAssets.prototype as any;
      const stageDirectory = proto.stageDirectory;
      const staged: string[] = [];
      jest.spyOn(proto, "stageDirectory").mockImplementation(function (
        this: unknown,
        ...args: unknown[]
      ) {
        const dir = stageDirectory.apply(this, args);
        if (dir) staged.push(dir);
        return dir;
      });
      jest.spyOn(proto, "createDeployment").mockImplementation(() => {
        throw new Error("deployment failed");
      });
      try {
        expect(() => createStaticAssets({})).toThrow("deployment failed");
      } finally {
        jest.restoreAllMocks();
      }

      // `.next/static` and `public`, both staged before the first deployment.
      expect(staged).toHaveLength(2);
      expect(staged.filter((dir) => existsSync(dir))).toEqual([]);
    });

    it("removes its staging directories once CDK has copied them", () => {
      writePublicFile();
      const staticAssets = createStaticAssets({});

      for (const upload of [
        staticAssets.staticDeployment!,
        staticAssets.publicDeployment!,
      ]) {
        expect(existsSync(stagedDir(upload))).toBe(false);
      }
    });

    // The asset manifest then points at the staging directory itself.
    it("keeps them when asset staging is disabled", () => {
      keepStaging();
      const staticAssets = createStaticAssets({});

      expect(existsSync(stagedDir(staticAssets.staticDeployment!))).toBe(true);
    });

    it("falls back to the public/ upload for a build without .next/static", () => {
      rmSync(join(buildDirectory, ".next"), { recursive: true, force: true });
      writePublicFile();
      const staticAssets = createStaticAssets({});

      expect(staticAssets.staticDeployment).toBeUndefined();
      expect(staticAssets.deployment).toBe(staticAssets.publicDeployment);
      expect(Object.keys(deployments())).toEqual(["PublicDeployment"]);
    });
  });

  describe("bucketDeploymentProps that would break the other uploads", () => {
    function withOverrides(bucketDeploymentProps: object) {
      return () =>
        new NextjsStaticAssets(stack, "NextjsStaticAssets", {
          buildDirectory,
          buildId: "test-build-id",
          overrides: { bucketDeploymentProps: bucketDeploymentProps as any },
        });
    }

    it("rejects prune: true", () => {
      expect(withOverrides({ prune: true })).toThrow(/`prune: true`/);
    });

    // CDK's Update path deletes the old prefix without checking the bucket's
    // owner, racing the other uploads, so no bucket is safe.
    it("rejects retainOnDelete: false", () => {
      expect(withOverrides({ retainOnDelete: false })).toThrow(
        /`retainOnDelete: false`/,
      );
    });

    // The type requires both, so a typed caller always passes them.
    it("ignores sources and destinationBucket", () => {
      const other = Bucket.fromBucketName(stack, "Other", "other");
      new NextjsStaticAssets(stack, "NextjsStaticAssets", {
        buildDirectory,
        buildId: "test-build-id",
        overrides: {
          bucketDeploymentProps: {
            sources: [],
            destinationBucket: other,
            cacheControl: [CacheControl.fromString("public, max-age=60")],
          },
        },
      });

      const [upload] = Object.values(
        Template.fromStack(stack).findResources("Custom::CDKBucketDeployment"),
      );
      expect(upload.Properties.SourceObjectKeys).toHaveLength(1);
      expect(JSON.stringify(upload.Properties.DestinationBucketName)).toContain(
        "NextjsStaticAssetsBucket",
      );
    });

    // A JSII binding can materialize an unset field as an explicit undefined.
    it("allows the fields when they are explicitly undefined", () => {
      expect(
        withOverrides({ prune: undefined, sources: undefined }),
      ).not.toThrow();
      // Not CDK's default `prune: true`, nor a deployment with no sources.
      const [upload] = Object.values(
        Template.fromStack(stack).findResources("Custom::CDKBucketDeployment"),
      );
      expect(upload.Properties.Prune).toBe(false);
      expect(upload.Properties.SourceObjectKeys).toHaveLength(1);
    });
  });
});
