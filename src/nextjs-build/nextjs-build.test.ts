/* eslint-disable import/no-extraneous-dependencies */
import { execFileSync } from "node:child_process";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { App, Stack } from "aws-cdk-lib";
import { Architecture } from "aws-cdk-lib/aws-lambda";
import {
  deploymentArchitecture,
  ImageOptimizerTargets,
  findForeignNativePackages,
  isClientEntrypointChunk,
  isPlatformBinaryPackage,
  lambdaSizeError,
  listTree,
  nativeBinaryPlatform,
  NextjsBuild,
  patchClientChunk,
  pickStagedPackage,
  platformBinaryDir,
  resolveFromNext,
  pinnedPlatformPackage,
  safeImageOptimizationEnabled,
  StagedImageOptimizers,
  storedSize,
  writePublicFileList,
} from "./nextjs-build";
import { CDK_NEXTJS_VERSION } from "../cdk-nextjs-version";
import { NextjsType } from "../constants";
import { deploymentBuildId } from "../utils/deployment-build-id";

let dir: string;

/** Where the target's `@img/sharp-*` binaries go in `root`. */
const imgDir = (root: string) => platformBinaryDir(root, "@img");

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "nextjs-build-test-"));
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

function write(path: string, content: string) {
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, content);
}

/**
 * The layout pnpm stages: `sharp`'s files in the virtual store, reached through
 * links from the app and from `next`.
 */
function stagePnpmSharp(root: string) {
  const store = join(
    root,
    "node_modules/.pnpm/sharp@0.34.5/node_modules/sharp",
  );
  write(
    join(store, "package.json"),
    JSON.stringify({ name: "sharp", main: "index.js" }),
  );
  write(
    join(store, "index.js"),
    'module.exports = require("@img/sharp-linux-x64");',
  );
  mkdirSync(join(root, "node_modules/.pnpm/next@16/node_modules"), {
    recursive: true,
  });
  symlinkSync(
    "../../sharp@0.34.5/node_modules/sharp",
    join(root, "node_modules/.pnpm/next@16/node_modules/sharp"),
  );
  mkdirSync(join(root, "apps/web/node_modules"), { recursive: true });
  symlinkSync(
    "../../../node_modules/.pnpm/sharp@0.34.5/node_modules/sharp",
    join(root, "apps/web/node_modules/sharp"),
  );
}

describe("platformBinaryDir", () => {
  it("is reachable from every copy of sharp, links kept or dereferenced", () => {
    // The zip and the image keep links, so the store copy loads; a dereferenced
    // copy resolves `@img/...` from where it sits, never from the store.
    const staged = join(dir, "staged");
    stagePnpmSharp(staged);
    const binary = join(platformBinaryDir(staged, "@img"), "sharp-linux-x64");
    write(
      join(binary, "package.json"),
      JSON.stringify({ name: "@img/sharp-linux-x64", main: "index.js" }),
    );
    write(join(binary, "index.js"), 'module.exports = "loaded";');

    const zipped = join(dir, "zipped");
    // `cp -RL`, not `cpSync`'s `dereference`, which only resolves the top-level
    // source and re-links everything under it to the original.
    execFileSync("cp", ["-RL", staged, zipped]);

    for (const root of [staged, zipped]) {
      for (const copy of [
        "apps/web/node_modules/sharp",
        "node_modules/.pnpm/next@16/node_modules/sharp",
        "node_modules/.pnpm/sharp@0.34.5/node_modules/sharp",
      ]) {
        // A real `node`, not jest's `require`, whose resolver differs from
        // Node's in how it walks up from a module.
        expect(
          execFileSync(
            process.execPath,
            ["-p", `require(${JSON.stringify(join(root, copy))})`],
            { encoding: "utf-8" },
          ).trim(),
        ).toBe("loaded");
      }
    }
  });
});

describe("isPlatformBinaryPackage", () => {
  it.each([
    ["node_modules/@img", "sharp-linux-x64", true],
    ["node_modules/@img", "sharp-linuxmusl-arm64", true],
    ["node_modules/@img", "sharp-libvips-darwin-arm64", true],
    ["apps/web/node_modules/@img", "sharp-darwin-arm64", true],
    ["node_modules/.pnpm", "@img+sharp-darwin-arm64@0.34.5", true],
    ["node_modules/.pnpm", "@img+sharp-libvips-darwin-arm64@1.2.4", true],
    [
      "node_modules/.pnpm/sharp@0.34.5/node_modules/@img",
      "sharp-linux-x64",
      true,
    ],
    // A route segment, not a package.
    [".next/server/app", "sharp-edges", false],
    // Unrelated `sharp-` dependencies.
    ["node_modules", "sharp-ico", false],
    ["node_modules/.pnpm", "sharp-phash@2.0.0", false],
    ["node_modules/.pnpm", "sharp@0.34.5", false],
    // `sharp` itself, the JS wrapper that loads the binary.
    ["node_modules", "sharp", false],
    ["node_modules/@img", "colour", false],
    // App directories that happen to share the names, outside `node_modules`.
    ["apps/web/@img", "sharp-linux-x64", false],
    ["apps/web/.pnpm", "@img+sharp-linux-x64@0.34.5", false],
    // `@next/safe-image-optimization`'s platform packages, where pnpm and npm
    // stage them.
    ["node_modules/@next", "safe-image-optimization-darwin-arm64", true],
    ["node_modules/@next", "safe-image-optimization-linux-x64-gnu", true],
    [
      "node_modules/.pnpm",
      "@next+safe-image-optimization-darwin-arm64@0.0.5",
      true,
    ],
    [
      "node_modules/.pnpm/@next+safe-image-optimization@0.0.5/node_modules/@next",
      "safe-image-optimization-darwin-arm64",
      true,
    ],
    // The JS package that loads the worker, and the rest of `@next`.
    ["node_modules/@next", "safe-image-optimization", false],
    ["node_modules/.pnpm", "@next+safe-image-optimization@0.0.5", false],
    ["node_modules/@next", "env", false],
    ["node_modules/@next", "swc-darwin-arm64", false],
    ["apps/web/@next", "safe-image-optimization-darwin-arm64", false],
    // Its wasm backend's packages, which run anywhere.
    ["node_modules/@next", "safe-image-optimization-wasm32", false],
    ["node_modules/@next", "safe-image-optimization-freebsd-wasm", false],
    ["node_modules/.pnpm", "@next+safe-image-optimization-wasm32@0.0.5", false],
    // A native worker's store entry whose peer suffix happens to say "wasm".
    [
      "node_modules/.pnpm",
      "@next+safe-image-optimization-linux-x64-gnu@0.0.5_wasm-peer@1.0.0",
      true,
    ],
  ])("%s/%s is %s", (parent, name, expected) => {
    expect(isPlatformBinaryPackage(join(dir, parent), name)).toBe(expected);
  });
});

describe("pickStagedPackage", () => {
  it("returns undefined when the tree has no sharp", () => {
    expect(pickStagedPackage([])).toBeUndefined();
  });

  it("prefers the shortest path, the closest to a hoisted install", () => {
    expect(
      pickStagedPackage([
        "/r/node_modules/.pnpm/sharp@0.34.5/node_modules/sharp",
        "/r/apps/web/node_modules/sharp",
        "/r/node_modules/sharp",
      ]),
    ).toBe("/r/node_modules/sharp");
  });

  it("breaks a length tie by name, whatever order the walk found them in", () => {
    const a = "/r/node_modules/.pnpm/sharp@0.34.4/node_modules/sharp";
    const b = "/r/node_modules/.pnpm/sharp@0.34.5/node_modules/sharp";
    expect(pickStagedPackage([b, a])).toBe(a);
    expect(pickStagedPackage([a, b])).toBe(a);
  });

  // npm nests next's own `sharp` when the app's hoisted one is another version;
  // the binaries have to match the copy the image optimizer loads.
  it("picks the copy the staged next resolves, over a shorter one", () => {
    const root = join(dir, "staged");
    const hoisted = join(root, "node_modules/sharp");
    const nested = join(root, "node_modules/next/node_modules/sharp");
    for (const sharp of [hoisted, nested]) {
      write(
        join(sharp, "package.json"),
        JSON.stringify({ name: "sharp", main: "index.js" }),
      );
      write(join(sharp, "index.js"), "");
    }
    write(
      join(root, "node_modules/next/package.json"),
      JSON.stringify({ name: "next" }),
    );
    const nextSharp = resolveFromNext(join(root, "apps/web"), "sharp");
    expect(nextSharp).toBe(join(realpathSync(nested), "index.js"));
    expect(pickStagedPackage([hoisted, nested], nextSharp)).toBe(nested);
  });

  it("resolves nothing when the staged tree has no next", () => {
    expect(resolveFromNext(join(dir, "apps/web"), "sharp")).toBeUndefined();
  });
});

describe("Sharp staging for the deployment target", () => {
  // A version no real `sharp` pins, so the tarballs seeded into the shared
  // download cache below are never mistaken for (or clobber) real ones.
  const VERSION = "0.0.0-cdk-nextjs-test";
  const cacheDir = join(tmpdir(), "cdk-nextjs-sharp-cache");
  const seeded: string[] = [];

  afterAll(() => {
    for (const file of seeded) rmSync(file, { force: true });
  });

  /** Seed the download cache so the install runs without the registry. */
  function seedCache(name: string, scope = "@img") {
    const pkg = join(dir, "tgz", name, "package");
    write(
      join(pkg, "package.json"),
      JSON.stringify({ name: `${scope}/${name}`, main: "index.js" }),
    );
    write(join(pkg, "index.js"), 'module.exports = "loaded";');
    mkdirSync(cacheDir, { recursive: true });
    const tgz = join(cacheDir, `${name}-${VERSION}.tgz`);
    execFileSync("tar", ["-czf", tgz, "-C", join(pkg, ".."), "package"]);
    seeded.push(tgz);
  }

  // Private: the methods `NextjsBuild` runs per deployment root, which only
  // touch the filesystem, so they run here without a construct.
  const build = NextjsBuild.prototype as unknown as {
    removeHostBinaries(
      root: string,
      projectDir: string,
      keep?: readonly string[],
    ): StagedImageOptimizers;
    stageImageOptimizersForTarget(
      root: { name: string; path: string },
      projectDir: string,
      targets: ImageOptimizerTargets,
    ): void;
  };

  /** Targets with `imgOptSafeMode` off, for a Functions arm64 root. */
  const sharpOnly = (sharp: string) => ({
    sharp,
    safeImageOptimization: "linux-arm64-gnu",
    safeModeEnabled: false,
  });

  /** A staged pnpm `sharp` that pins test-version binaries for `platform`. */
  function stagePinnedSharp(root: string, platform: string) {
    stagePnpmSharp(root);
    write(
      join(
        root,
        "node_modules/.pnpm/sharp@0.34.5/node_modules/sharp/package.json",
      ),
      JSON.stringify({
        name: "sharp",
        version: "0.34.5",
        optionalDependencies: {
          [`@img/sharp-${platform}`]: VERSION,
          [`@img/sharp-libvips-${platform}`]: VERSION,
        },
      }),
    );
    for (const name of [`sharp-${platform}`, `sharp-libvips-${platform}`]) {
      seedCache(name);
    }
  }

  it.each([
    ["linux-x64", "darwin-arm64"],
    ["linux-arm64", "linux-x64"],
    ["linuxmusl-arm64", "linux-x64"],
  ])(
    "replaces the host's binaries with %s ones, leaving look-alikes",
    (platform, host) => {
      const root = join(dir, "staged");
      stagePnpmSharp(root);
      const store = join(
        root,
        "node_modules/.pnpm/sharp@0.34.5/node_modules/sharp",
      );
      write(
        join(store, "package.json"),
        JSON.stringify({
          name: "sharp",
          version: "0.34.5",
          optionalDependencies: {
            [`@img/sharp-${platform}`]: VERSION,
            [`@img/sharp-libvips-${platform}`]: VERSION,
          },
        }),
      );
      // The host's binaries as pnpm stages them: in the store, linked from
      // next to `sharp`, and (hoisted) at the root.
      for (const name of [`sharp-${host}`, `sharp-libvips-${host}`]) {
        write(
          join(
            root,
            `node_modules/.pnpm/@img+${name}@0.34.5/node_modules/@img/${name}/package.json`,
          ),
          "{}",
        );
        mkdirSync(
          join(root, "node_modules/.pnpm/sharp@0.34.5/node_modules/@img"),
          { recursive: true },
        );
        symlinkSync(
          `../../../@img+${name}@0.34.5/node_modules/@img/${name}`,
          join(
            root,
            `node_modules/.pnpm/sharp@0.34.5/node_modules/@img/${name}`,
          ),
        );
        write(join(root, `node_modules/@img/${name}/package.json`), "{}");
      }
      const lookalikes = [
        "apps/web/.next/server/app/sharp-edges/page.js",
        "node_modules/.pnpm/sharp-ico@0.1.5/node_modules/sharp-ico/package.json",
        "apps/web/node_modules/sharp-ico/package.json",
      ];
      for (const file of lookalikes) write(join(root, file), "");
      for (const name of [`sharp-${platform}`, `sharp-libvips-${platform}`]) {
        seedCache(name);
      }

      const source = build.removeHostBinaries(root, join(root, "apps/web"));
      expect(source.sharp).toBe(store);
      build.stageImageOptimizersForTarget(
        { name: "default", path: root },
        join(root, "apps/web"),
        sharpOnly(platform),
      );

      expect(readdirSync(imgDir(root)).sort()).toEqual(
        [`sharp-${platform}`, `sharp-libvips-${platform}`].sort(),
      );
      expect(
        JSON.parse(
          readFileSync(
            join(imgDir(root), `sharp-${platform}/package.json`),
            "utf-8",
          ),
        ).name,
      ).toBe(`@img/sharp-${platform}`);
      // No host binary survives, dangling link or otherwise.
      expect(
        listTree(root).filter((entry) => entry.name.includes(host)),
      ).toEqual([]);
      for (const file of lookalikes) {
        expect(existsSync(join(root, file))).toBe(true);
      }
    },
  );

  it("warns and installs nothing when the build staged no sharp", () => {
    const root = join(dir, "staged");
    write(join(root, "apps/web/server.js"), "");
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    const source = build.removeHostBinaries(root, join(root, "apps/web"));
    expect(source.sharp).toBeUndefined();
    build.stageImageOptimizersForTarget(
      { name: "default", path: root },
      join(root, "apps/web"),
      sharpOnly("linux-arm64"),
    );
    expect(existsSync(imgDir(root))).toBe(false);
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('"sharp" not found'),
    );
    warn.mockRestore();
  });

  describe("@next/safe-image-optimization", () => {
    const host = "darwin-arm64";
    const target = "linux-arm64-gnu";
    const worker = `safe-image-optimization-${target}`;
    const jsPackage =
      "node_modules/.pnpm/@next+safe-image-optimization@0.0.5/node_modules/@next/safe-image-optimization";

    /**
     * The layout pnpm stages `@next/safe-image-optimization` in: the JS package
     * in the store, the host's worker package in its own store entry, linked
     * beside it, and `next`'s link to the JS package.
     */
    function stagePnpmSafeImageOptimization(root: string, hostPlatform = host) {
      const store = join(root, jsPackage);
      write(
        join(store, "package.json"),
        JSON.stringify({
          name: "@next/safe-image-optimization",
          version: "0.0.5",
          main: "index.js",
          optionalDependencies: {
            [`@next/safe-image-optimization-${hostPlatform}`]: "0.0.5",
            [`@next/${worker}`]: VERSION,
          },
        }),
      );
      write(
        join(store, "index.js"),
        `module.exports = require("@next/${worker}");`,
      );
      const hostPackage = `safe-image-optimization-${hostPlatform}`;
      const hostStore = join(
        root,
        `node_modules/.pnpm/@next+${hostPackage}@0.0.5/node_modules/@next/${hostPackage}`,
      );
      write(join(hostStore, "package.json"), "{}");
      const hostWorker = join(
        hostStore,
        `safe-image-optimization-worker.${hostPlatform}`,
      );
      writeAddon(
        hostWorker,
        hostPlatform.startsWith("darwin") ? "darwin" : "linux-arm64",
      );
      chmodSync(hostWorker, 0o755);
      symlinkSync(
        `../../../@next+${hostPackage}@0.0.5/node_modules/@next/${hostPackage}`,
        join(store, "..", hostPackage),
      );
      mkdirSync(join(root, "node_modules/.pnpm/next@16/node_modules/@next"), {
        recursive: true,
      });
      symlinkSync(
        "../../../@next+safe-image-optimization@0.0.5/node_modules/@next/safe-image-optimization",
        join(
          root,
          "node_modules/.pnpm/next@16/node_modules/@next/safe-image-optimization",
        ),
      );
      seedCache(worker, "@next");
    }

    const nextDir = (root: string) => platformBinaryDir(root, "@next");

    it("removes the host's worker and installs none when the flag is off", () => {
      const root = join(dir, "staged");
      stagePinnedSharp(root, "linux-arm64");
      stagePnpmSafeImageOptimization(root);

      build.stageImageOptimizersForTarget(
        { name: "default", path: root },
        join(root, "apps/web"),
        sharpOnly("linux-arm64"),
      );

      expect(listTree(root).filter((e) => e.name.includes(host))).toEqual([]);
      expect(existsSync(nextDir(root))).toBe(false);
      // The JS package stays: `next` requires it whatever the flag.
      expect(existsSync(join(root, jsPackage, "package.json"))).toBe(true);
      expect(findForeignNativePackages(root, "linux-arm64")).toEqual([]);
    });

    // Before cdk-nextjs staged this package, a build on the target shipped its
    // own worker, which an app using the package directly may rely on.
    it("keeps a worker for the target when the flag is off", () => {
      const root = join(dir, "staged");
      stagePinnedSharp(root, "linux-arm64");
      stagePnpmSafeImageOptimization(root, "linux-arm64-gnu");

      build.stageImageOptimizersForTarget(
        { name: "default", path: root },
        join(root, "apps/web"),
        sharpOnly("linux-arm64"),
      );

      expect(
        listTree(root)
          .filter((e) => e.name.includes("linux-arm64-gnu"))
          .map((e) => e.name)
          .sort(),
      ).toEqual([
        "@next+safe-image-optimization-linux-arm64-gnu@0.0.5",
        "safe-image-optimization-linux-arm64-gnu",
        "safe-image-optimization-linux-arm64-gnu",
        "safe-image-optimization-worker.linux-arm64-gnu",
      ]);
      expect(existsSync(nextDir(root))).toBe(false);
    });

    // A worker built on the target came from the same install as the JS
    // package, so it's kept rather than replaced, even with the flag on.
    it("keeps a worker for the target, installing none, when the flag is on", () => {
      const root = join(dir, "staged");
      stagePinnedSharp(root, "linux-arm64");
      stagePnpmSafeImageOptimization(root, "linux-arm64-gnu");

      build.stageImageOptimizersForTarget(
        { name: "default", path: root },
        join(root, "apps/web"),
        {
          sharp: "linux-arm64",
          safeImageOptimization: target,
          safeModeEnabled: true,
        },
      );

      expect(
        listTree(root).some(
          (e) => e.name === "safe-image-optimization-worker.linux-arm64-gnu",
        ),
      ).toBe(true);
      expect(existsSync(nextDir(root))).toBe(false);
    });

    it("warns and installs nothing for a platform the package doesn't pin", () => {
      const root = join(dir, "staged");
      stagePinnedSharp(root, "linux-arm64");
      stagePnpmSafeImageOptimization(root);
      const warn = jest.spyOn(console, "warn").mockImplementation(() => {});

      build.stageImageOptimizersForTarget(
        { name: "default", path: root },
        join(root, "apps/web"),
        {
          sharp: "linux-arm64",
          safeImageOptimization: "linux-riscv64-gnu",
          safeModeEnabled: true,
        },
      );

      expect(existsSync(nextDir(root))).toBe(false);
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining(
          'does not pin "@next/safe-image-optimization-linux-riscv64-gnu"',
        ),
      );
      warn.mockRestore();
    });

    // `/_next/image` doesn't use sharp under the flag.
    it("doesn't ask for sharp when the flag is on", () => {
      const root = join(dir, "staged");
      stagePnpmSafeImageOptimization(root);
      const warn = jest.spyOn(console, "warn").mockImplementation(() => {});

      build.stageImageOptimizersForTarget(
        { name: "default", path: root },
        join(root, "apps/web"),
        {
          sharp: "linux-arm64",
          safeImageOptimization: target,
          safeModeEnabled: true,
        },
      );

      expect(warn).not.toHaveBeenCalledWith(
        expect.stringContaining('"sharp" not found'),
      );
      warn.mockRestore();
    });

    it("leaves the wasm backend's packages staged", () => {
      const root = join(dir, "staged");
      stagePinnedSharp(root, "linux-arm64");
      stagePnpmSafeImageOptimization(root);
      const wasm = join(
        root,
        "node_modules/@next/safe-image-optimization-wasm32",
      );
      write(join(wasm, "package.json"), "{}");

      build.stageImageOptimizersForTarget(
        { name: "default", path: root },
        join(root, "apps/web"),
        {
          sharp: "linux-arm64",
          safeImageOptimization: target,
          safeModeEnabled: true,
        },
      );

      expect(existsSync(join(wasm, "package.json"))).toBe(true);
    });

    it("installs the pinned target worker where the store copy loads it", () => {
      const root = join(dir, "staged");
      stagePinnedSharp(root, "linux-arm64");
      stagePnpmSafeImageOptimization(root);

      build.stageImageOptimizersForTarget(
        { name: "default", path: root },
        join(root, "apps/web"),
        {
          sharp: "linux-arm64",
          safeImageOptimization: target,
          safeModeEnabled: true,
        },
      );

      expect(readdirSync(nextDir(root))).toEqual([worker]);
      expect(listTree(root).filter((e) => e.name.includes(host))).toEqual([]);
      // A real `node`, as in `platformBinaryDir`'s test: the JS package's
      // `require` of its platform package reaches the root `node_modules`.
      expect(
        execFileSync(
          process.execPath,
          ["-p", `require(${JSON.stringify(join(root, jsPackage))})`],
          { encoding: "utf-8" },
        ).trim(),
      ).toBe("loaded");
    });

    it("warns for default when the flag is on but nothing staged it", () => {
      write(join(dir, "staged/apps/web/server.js"), "");
      stagePinnedSharp(join(dir, "staged"), "linux-arm64");
      const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
      for (const name of ["api", "default"]) {
        build.stageImageOptimizersForTarget(
          { name, path: join(dir, "staged") },
          join(dir, "staged/apps/web"),
          {
            sharp: "linux-arm64",
            safeImageOptimization: target,
            safeModeEnabled: true,
          },
        );
      }
      expect(warn).toHaveBeenCalledTimes(1);
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('"@next/safe-image-optimization" is not in'),
      );
      expect(existsSync(nextDir(join(dir, "staged")))).toBe(false);
      warn.mockRestore();
    });
  });

  describe("per function group", () => {
    const platform = "linux-arm64";
    const stage = (name: string) =>
      build.stageImageOptimizersForTarget(
        { name, path: join(dir, "staged") },
        join(dir, "staged/apps/web"),
        sharpOnly(platform),
      );

    // Only `default` serves `/_next/image`, so a group without sharp is normal.
    it("installs nothing and stays quiet for a group without sharp", () => {
      write(join(dir, "staged/apps/web/server.js"), "");
      const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
      stage("api");
      expect(existsSync(imgDir(join(dir, "staged")))).toBe(false);
      expect(warn).not.toHaveBeenCalled();
      warn.mockRestore();
    });

    it("warns for default without sharp, which can't optimize images", () => {
      write(join(dir, "staged/apps/web/server.js"), "");
      const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
      stage("default");
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('"sharp" not found'),
      );
      warn.mockRestore();
    });

    it("installs the target's binaries for a group whose own routes use sharp", () => {
      stagePinnedSharp(join(dir, "staged"), platform);
      stage("api");
      expect(readdirSync(imgDir(join(dir, "staged"))).sort()).toEqual(
        [`sharp-${platform}`, `sharp-libvips-${platform}`].sort(),
      );
    });
  });
});

describe("safeImageOptimizationEnabled", () => {
  it.each([
    [{ imgOptSafeMode: { nextImage: true } }, true],
    [{ imgOptSafeMode: { nextImage: false } }, false],
    [{ imgOptSafeMode: {} }, false],
    [{ imgOptSafeMode: true }, true],
    // Truthy, which is how Next.js tests it.
    [{ imgOptSafeMode: { nextImage: 1 } }, true],
    [{ imgOptSafeMode: false }, false],
    // Next.js 16.4, which has no such flag.
    [{}, false],
    [null, false],
    [undefined, false],
  ])("%j is %s", (experimental, expected) => {
    expect(safeImageOptimizationEnabled(experimental)).toBe(expected);
  });
});

describe("pinnedPlatformPackage", () => {
  const nsio = { scope: "@next", prefix: "safe-image-optimization-" };
  const name = "safe-image-optimization-linux-x64-musl";
  const manifest = (optionalDependencies?: Record<string, string>) =>
    write(
      join(dir, "package.json"),
      JSON.stringify({
        name: "@next/safe-image-optimization",
        version: "0.0.5",
        optionalDependencies,
      }),
    );

  it("uses the version the JS package pins", () => {
    manifest({ [`@next/${name}`]: "0.0.6" });
    expect(pinnedPlatformPackage(dir, nsio, name)).toEqual({
      name,
      version: "0.0.6",
    });
  });

  it("falls back to the given version, with a warning", () => {
    manifest();
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    expect(pinnedPlatformPackage(dir, nsio, name, "0.0.4")).toEqual({
      name,
      version: "0.0.4",
    });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("does not pin"));
    warn.mockRestore();
  });

  // Rather than a bare curl 404 for a package that doesn't exist, or a synth
  // that fails where it used to serve the image unoptimized.
  it("warns and returns undefined with no pin and no fallback", () => {
    manifest({});
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    expect(pinnedPlatformPackage(dir, nsio, name)).toBeUndefined();
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining(`does not pin "@next/${name}"`),
    );
    warn.mockRestore();
  });
});

describe("deploymentBuildId", () => {
  it("is Next.js's build ID when the app sets no deploymentId", () => {
    expect(
      deploymentBuildId({ buildId: "b1", config: { deploymentId: "" } }),
    ).toBe("b1");
  });

  // With `NEXT_DEPLOYMENT_ID`, Next's BUILD_ID is a constant, so without the
  // suffix every deployment would share one cache partition.
  it("is suffixed with the deploymentId when the app sets one", () => {
    expect(
      deploymentBuildId({ buildId: "b1", config: { deploymentId: "d7" } }),
    ).toBe("b1-d7");
  });
});

describe("listTree", () => {
  it("lists links without descending into them, so a cycle ends", () => {
    write(join(dir, "packages/a/index.js"), "");
    write(join(dir, "packages/b/index.js"), "");
    mkdirSync(join(dir, "packages/a/node_modules/@org"), { recursive: true });
    mkdirSync(join(dir, "packages/b/node_modules/@org"), { recursive: true });
    symlinkSync("../../../b", join(dir, "packages/a/node_modules/@org/b"));
    symlinkSync("../../../a", join(dir, "packages/b/node_modules/@org/a"));

    const files = listTree(dir)
      .filter((entry) => entry.name === "index.js")
      .map((entry) => entry.parentPath);
    expect(files.sort()).toEqual([
      join(dir, "packages/a"),
      join(dir, "packages/b"),
    ]);
  });
});

/** A `.node` file carrying just enough header to be read as `platform`. */
function writeAddon(
  path: string,
  platform: "linux-arm64" | "linux-x64" | "darwin" | "win32",
) {
  const header = Buffer.alloc(platform === "win32" ? 0x84 : 20);
  if (platform === "win32") {
    header.write("MZ", 0, "latin1");
    header.writeUInt32LE(0x80, 0x3c);
    header.write("PE\0\0", 0x80, "latin1");
  } else if (platform === "darwin") {
    header.writeUInt32BE(0xcffaedfe, 0);
  } else {
    header.writeUInt32BE(0x7f454c46, 0);
    header[5] = 1;
    header.writeUInt16LE(platform === "linux-arm64" ? 183 : 62, 18);
  }
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, header);
}

describe("nativeBinaryPlatform", () => {
  it.each(["linux-arm64", "linux-x64", "darwin"] as const)(
    "reads %s from the header",
    (platform) => {
      writeAddon(join(dir, "a.node"), platform);
      expect(nativeBinaryPlatform(join(dir, "a.node"))).toBe(platform);
    },
  );

  it("returns undefined for a file that isn't a binary", () => {
    write(join(dir, "a.node"), "not a binary");
    expect(nativeBinaryPlatform(join(dir, "a.node"))).toBeUndefined();
  });

  it("reads win32 from a PE header, not from a text file starting MZ", () => {
    const pe = Buffer.alloc(0x84);
    pe.write("MZ", 0, "latin1");
    pe.writeUInt32LE(0x80, 0x3c);
    pe.write("PE\0\0", 0x80, "latin1");
    writeFileSync(join(dir, "a.exe"), pe);
    expect(nativeBinaryPlatform(join(dir, "a.exe"))).toBe("win32");
    write(join(dir, "notes"), "MZ is not a binary, however long this is.");
    expect(nativeBinaryPlatform(join(dir, "notes"))).toBeUndefined();
  });

  it("returns undefined for a file it can't read", () => {
    // root reads whatever the mode says.
    if (process.getuid?.() === 0) return;
    writeAddon(join(dir, "worker"), "darwin");
    chmodSync(join(dir, "worker"), 0o111);
    try {
      expect(nativeBinaryPlatform(join(dir, "worker"))).toBeUndefined();
    } finally {
      chmodSync(join(dir, "worker"), 0o644);
    }
  });

  it("tells a universal Mach-O from a Java class file", () => {
    const header = Buffer.alloc(8);
    header.writeUInt32BE(0xcafebabe, 0);
    header.writeUInt32BE(2, 4);
    writeFileSync(join(dir, "fat"), header);
    expect(nativeBinaryPlatform(join(dir, "fat"))).toBe("darwin");
    header.writeUInt32BE(65, 4);
    writeFileSync(join(dir, "A.class"), header);
    expect(nativeBinaryPlatform(join(dir, "A.class"))).toBeUndefined();
    header.writeUInt32BE(0xcafebabf, 0);
    writeFileSync(join(dir, "fat64"), header);
    expect(nativeBinaryPlatform(join(dir, "fat64"))).toBe("darwin");
  });
});

describe("findForeignNativePackages", () => {
  const pkg = (path: string) => write(join(dir, path, "package.json"), "{}");

  it("names a package with only another platform's addon", () => {
    const glide = "node_modules/@valkey/valkey-glide-darwin-arm64";
    pkg(glide);
    writeAddon(join(dir, glide, "build/glide.node"), "darwin");

    expect(findForeignNativePackages(dir, "linux-arm64")).toEqual([glide]);
  });

  it("passes a package with the target's addon, even beside others", () => {
    pkg("node_modules/ok");
    writeAddon(join(dir, "node_modules/ok/a.node"), "linux-arm64");
    pkg("node_modules/prebuilt");
    writeAddon(
      join(dir, "node_modules/prebuilt/prebuilds/darwin-arm64/a.node"),
      "darwin",
    );
    writeAddon(
      join(dir, "node_modules/prebuilt/prebuilds/linux-arm64/a.node"),
      "linux-arm64",
    );
    write(join(dir, "node_modules/ok/notes.node"), "text");

    expect(findForeignNativePackages(dir, "linux-arm64")).toEqual([]);
  });

  // `@next/safe-image-optimization` spawns a worker executable; it has no
  // `.node` addon to find.
  it("names a package with only another platform's executable", () => {
    const nsio = "node_modules/@next/safe-image-optimization-darwin-arm64";
    pkg(nsio);
    const worker = join(
      dir,
      nsio,
      "safe-image-optimization-worker.darwin-arm64",
    );
    writeAddon(worker, "darwin");
    chmodSync(worker, 0o755);
    pkg("node_modules/ok");
    const own = join(dir, "node_modules/ok/bin/tool");
    writeAddon(own, "linux-arm64");
    chmodSync(own, 0o755);

    expect(findForeignNativePackages(dir, "linux-arm64")).toEqual([nsio]);
  });

  it("ignores a foreign binary without an executable bit or with a text name", () => {
    // Not executable, so nothing spawns it: an app's own asset, say.
    pkg("node_modules/assets");
    writeAddon(join(dir, "node_modules/assets/blob"), "darwin");
    // Executable, but named like the app's own output.
    pkg("app");
    const chunk = join(dir, "app/.next/server/chunk.js");
    writeAddon(chunk, "darwin");
    chmodSync(chunk, 0o755);
    // Executable scripts, as some packages ship every file.
    const script = join(dir, "node_modules/assets/run");
    write(script, "#!/bin/sh\n");
    chmodSync(script, 0o755);

    expect(findForeignNativePackages(dir, "linux-arm64")).toEqual([]);
  });

  it("finds executables by header on Windows, which has no executable bits", () => {
    // Read-only, but configurable.
    const platform = Object.getOwnPropertyDescriptor(process, "platform")!;
    Object.defineProperty(process, "platform", { ...platform, value: "win32" });
    try {
      const nsio = "node_modules/@next/safe-image-optimization-win32-x64-msvc";
      pkg(nsio);
      const worker = join(
        dir,
        nsio,
        "safe-image-optimization-worker.win32-x64-msvc",
      );
      writeAddon(worker, "win32");
      chmodSync(worker, 0o644);
      // Its foreign addon would name it, but its own executable is read too.
      pkg("node_modules/ok");
      writeAddon(join(dir, "node_modules/ok/a.node"), "darwin");
      const own = join(dir, "node_modules/ok/bin/tool");
      writeAddon(own, "linux-arm64");
      chmodSync(own, 0o644);
      // Still skipped by name.
      pkg("app");
      writeAddon(join(dir, "app/.next/server/chunk.js"), "win32");

      expect(findForeignNativePackages(dir, "linux-arm64")).toEqual([nsio]);
    } finally {
      Object.defineProperty(process, "platform", platform);
    }
  });

  it("tells architectures apart", () => {
    pkg("node_modules/x64");
    writeAddon(join(dir, "node_modules/x64/a.node"), "linux-x64");

    expect(findForeignNativePackages(dir, "linux-arm64")).toEqual([
      "node_modules/x64",
    ]);
  });
});

describe("storedSize", () => {
  it("counts a link as its target path, as the zip stores it", () => {
    write(join(dir, "store/pkg/file"), "x".repeat(100));
    mkdirSync(join(dir, "a"));
    symlinkSync("../store/pkg", join(dir, "a/pkg"));

    expect(storedSize(dir)).toBe(100 + "../store/pkg".length);
  });

  it("terminates on a cycle and counts a dangling link", () => {
    write(join(dir, "a/file"), "x".repeat(10));
    symlinkSync("..", join(dir, "a/up"));
    symlinkSync("missing", join(dir, "a/dangling"));

    expect(storedSize(dir)).toBe(10 + "..".length + "missing".length);
  });
});

describe("patchClientChunk", () => {
  const chunk = "console.log('app');";

  it("prepends the patch once", () => {
    const patched = patchClientChunk(chunk, "PATCH_V1", "chunk.js")!;
    expect(patched).toMatch(/^\/\* cdk-nextjs:patch-fetch [0-9a-f]{16} \*\/\n/);
    expect(patched).toContain("PATCH_V1");
    expect(patched.endsWith(`\n${chunk}`)).toBe(true);
    expect(patchClientChunk(patched, "PATCH_V1", "chunk.js")).toBeUndefined();
  });

  it("replaces a patch from another cdk-nextjs version", () => {
    const old = patchClientChunk(chunk, "PATCH_V1", "chunk.js")!;
    const updated = patchClientChunk(old, "PATCH_V2", "chunk.js")!;

    expect(updated).toContain("PATCH_V2");
    expect(updated).not.toContain("PATCH_V1");
    expect(updated.endsWith(`\n${chunk}`)).toBe(true);
    expect(updated).toBe(patchClientChunk(chunk, "PATCH_V2", "chunk.js"));
  });

  it("refuses a patch without an end marker rather than stacking on it", () => {
    expect(() =>
      patchClientChunk(
        `/* cdk-nextjs:patch-fetch */\nOLD\n${chunk}`,
        "PATCH_V2",
        "chunk.js",
      ),
    ).toThrow(/Re-run `next build`/);
  });

  it("leaves a sloppy-mode chunk sloppy (#376)", () => {
    // A `"use strict"` opening the bundled patch would apply to the whole
    // chunk, and webpack's `main-app` assigns the undeclared `_N_E`.
    const patch = readFileSync(
      join(__dirname, "../../lib/nextjs-build/patch-fetch.js"),
      "utf-8",
    );
    const webpackChunk = "(() => { _N_E = 'runtime'; })();";
    const context: Record<string, unknown> = { fetch: () => {} };
    runInNewContext(
      patchClientChunk(webpackChunk, patch, "main-app.js")!,
      context,
    );
    expect(context._N_E).toBe("runtime");
  });
});

describe("writePublicFileList", () => {
  it("lists public/ the way the runtime lists it off disk", () => {
    // Written at synth, after the build command, so a `postbuild` file (here
    // `sitemap.xml`) is listed; a linked directory is followed.
    const publicDir = join(dir, "public");
    write(join(publicDir, "sitemap.xml"), "<urlset/>");
    write(join(publicDir, "images", "logo@2x.png"), "png");
    write(join(dir, "shared", "hello e2e.txt"), "hi");
    symlinkSync(join(dir, "shared"), join(publicDir, "static"));
    const runtimeDir = join(dir, "cdk-nextjs-runtime");
    mkdirSync(runtimeDir);
    writePublicFileList(runtimeDir, publicDir);
    expect(
      JSON.parse(readFileSync(join(runtimeDir, "public-files.json"), "utf-8")),
    ).toEqual(["images/logo@2x.png", "sitemap.xml", "static/hello e2e.txt"]);
  });

  it("writes an empty list for an app without public/", () => {
    writePublicFileList(dir, join(dir, "public"));
    expect(
      JSON.parse(readFileSync(join(dir, "public-files.json"), "utf-8")),
    ).toEqual([]);
  });
});

describe("NextjsBuild with skipBuild and no build output", () => {
  it("reports the missing adapter manifest, not a bare ENOENT", () => {
    // `GLOBAL_FUNCTIONS` patches `.next/static/chunks`, which used to be read
    // first and fail on the missing directory.
    expect(
      () =>
        new NextjsBuild(new Stack(new App(), "Stack"), "Build", {
          buildCommand: "true",
          buildDirectory: dir,
          nextjsType: NextjsType.GLOBAL_FUNCTIONS,
          skipBuild: true,
        }),
    ).toThrow(/cdk-nextjs adapter manifest not found/);
  });
});

describe("NextjsBuild with a build from another cdk-nextjs", () => {
  it("rejects a manifest stamped with a different cdk-nextjs version", () => {
    write(join(dir, ".next", "BUILD_ID"), "b1");
    write(
      join(dir, ".next", "cdk-nextjs-adapter", "manifest.json"),
      JSON.stringify({ cdkNextjsVersion: "0.6.2", buildId: "b1" }),
    );
    expect(
      () =>
        new NextjsBuild(new Stack(new App(), "Stack"), "Build", {
          buildCommand: "true",
          buildDirectory: dir,
          nextjsType: NextjsType.REGIONAL_FUNCTIONS,
          skipBuild: true,
        }),
    ).toThrow(/written by\s+cdk-nextjs 0\.6\.2/);
  });
});

describe("NextjsBuild with a build split by other functionGroups", () => {
  it("rejects a build whose groups kept their names but not their routes", () => {
    // Moving `/reports/**` into `api` keeps the group names, and a names-only
    // check let CloudFront send `reports/*` to a zip without those routes.
    write(join(dir, ".next", "BUILD_ID"), "b1");
    write(
      join(dir, ".next", "cdk-nextjs-adapter", "manifest.json"),
      JSON.stringify({
        cdkNextjsVersion: CDK_NEXTJS_VERSION,
        buildId: "b1",
        relativeProjectDir: "",
        config: { basePath: "", assetPrefix: "", trailingSlash: false },
        entrypoints: {},
        groups: { default: [], api: [] },
        functionGroups: [{ name: "api", routes: ["/api/**"] }],
      }),
    );
    expect(
      () =>
        new NextjsBuild(new Stack(new App(), "Stack"), "Build", {
          buildCommand: "true",
          buildDirectory: dir,
          nextjsType: NextjsType.REGIONAL_FUNCTIONS,
          skipBuild: true,
          functionGroups: [{ name: "api", routes: ["/api/**", "/reports/**"] }],
        }),
    ).toThrow(/build output is\s+stale/);
  });

  it("accepts a build whose groups and routes were only listed in another order", () => {
    // Only the stale check is under test: past it, the unstaged roots throw.
    write(join(dir, ".next", "BUILD_ID"), "b1");
    write(
      join(dir, ".next", "cdk-nextjs-adapter", "manifest.json"),
      JSON.stringify({
        cdkNextjsVersion: CDK_NEXTJS_VERSION,
        buildId: "b1",
        relativeProjectDir: "",
        config: { basePath: "", assetPrefix: "", trailingSlash: false },
        entrypoints: {},
        groups: { default: [], api: [], docs: [] },
        functionGroups: [
          { name: "api", routes: ["/api/**", "/reports/**"] },
          { name: "docs", routes: ["/docs/**"] },
        ],
      }),
    );
    expect(
      () =>
        new NextjsBuild(new Stack(new App(), "Stack"), "Build", {
          buildCommand: "true",
          buildDirectory: dir,
          nextjsType: NextjsType.REGIONAL_FUNCTIONS,
          skipBuild: true,
          functionGroups: [
            { name: "docs", routes: ["/docs/**"] },
            { name: "api", routes: ["/reports/**", "/api/**"] },
          ],
        }),
    ).not.toThrow(/stale/);
  });
});

describe("deploymentArchitecture", () => {
  const base = { buildCommand: "", buildDirectory: "" };
  const functions = { ...base, nextjsType: NextjsType.GLOBAL_FUNCTIONS };

  const host = process.arch.startsWith("arm") ? "arm64" : "x86_64";

  it("stages the Functions types for the synth machine unless told otherwise", () => {
    expect(deploymentArchitecture(functions).name).toBe(host);
  });

  // The point of honoring the prop: `sharp` for another architecture is only
  // a download, so the build no longer has to run where the function will.
  it("stages for the architecture asked for, not the synth machine's", () => {
    const other = host === "arm64" ? Architecture.X86_64 : Architecture.ARM_64;
    expect(deploymentArchitecture({ ...functions, architecture: other })).toBe(
      other,
    );
  });

  it("follows the synth machine for the Containers types", () => {
    const props = {
      ...base,
      nextjsType: NextjsType.REGIONAL_CONTAINERS,
      architecture:
        host === "arm64" ? Architecture.X86_64 : Architecture.ARM_64,
    };
    expect(deploymentArchitecture(props).name).toBe(host);
  });
});

describe("lambdaSizeError", () => {
  const LIMIT = 250 * 1024 * 1024;

  it("is undefined under and at Lambda's limit", () => {
    expect(lambdaSizeError("default", LIMIT - 1, false)).toBeUndefined();
    expect(lambdaSizeError("default", LIMIT, true)).toBeUndefined();
  });

  it("points an unsplit app at functionGroups one byte over", () => {
    expect(lambdaSizeError("default", LIMIT + 1, false)).toBe(
      `[cdk-nextjs] Function group "default" is 250 MB unzipped, ` +
        `over Lambda's 250 MB limit. ` +
        `Use the \`functionGroups\` prop to package routes into separate ` +
        `functions. Note that splitting only removes route-local code — ` +
        `anything reachable from a shared layout or the \`next\` runtime is ` +
        `in every group.`,
    );
  });

  it("tells a split app to split that group further", () => {
    expect(lambdaSizeError("admin", 300 * 1024 * 1024, true)).toBe(
      `[cdk-nextjs] Function group "admin" is 300 MB unzipped, ` +
        `over Lambda's 250 MB limit. ` +
        `Split its routes further, or move some of them into another group: ` +
        `the cap is per function, so the shared \`next\` closure every group ` +
        `duplicates costs nothing against any single budget.`,
    );
  });
});

describe("isClientEntrypointChunk", () => {
  it("matches webpack's and Turbopack's entrypoint scripts", () => {
    expect(isClientEntrypointChunk("main-app-0a1b2c.js")).toBe(true);
    expect(isClientEntrypointChunk("turbopack-0a1b2c.js")).toBe(true);
  });

  // Production browser source maps are JSON: a prepended script breaks them.
  it("leaves their source maps alone", () => {
    expect(isClientEntrypointChunk("main-app-0a1b2c.js.map")).toBe(false);
    expect(isClientEntrypointChunk("turbopack-0a1b2c.js.map")).toBe(false);
  });

  it("leaves other chunks alone", () => {
    expect(isClientEntrypointChunk("other.js")).toBe(false);
    expect(isClientEntrypointChunk("main-0a1b2c.js")).toBe(false);
  });
});
