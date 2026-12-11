/* eslint-disable import/no-extraneous-dependencies */
import { createHash } from "node:crypto";

function sha256(input: string | ArrayBuffer | Uint8Array) {
  const buffer =
    typeof input === "string"
      ? Buffer.from(input)
      : Buffer.from(new Uint8Array(input));
  return createHash("sha256").update(buffer).digest("hex");
}

/**
 * Just enough of `XMLHttpRequest` for the patch: the `OPENED` check `send`
 * makes, the headers set (appended, as XHR appends a repeated one), and when
 * the real `send` and `abort` ran. `sent` resolves with the body the real
 * `send` was given, for a send the patch defers to hash its body first.
 */
class FakeXMLHttpRequest {
  readyState = 0;
  requestHeaders: Array<[string, string]> = [];
  calls: string[] = [];
  sentBody: unknown;
  sent: Promise<unknown>;
  onreadystatechange?: () => void;
  private resolveSent!: (body: unknown) => void;

  constructor() {
    this.sent = new Promise((resolve) => (this.resolveSent = resolve));
  }

  open(method: string, url: string, _async?: boolean) {
    // A forbidden method or a bad URL throws, leaving the request as it was.
    if (method === "TRACE") {
      throw new DOMException("forbidden method", "SecurityError");
    }
    new URL(url, "https://example.com/");
    this.readyState = 1;
    // A real `open` fires this synchronously, before it returns.
    this.onreadystatechange?.();
  }

  send(body?: unknown) {
    if (this.readyState !== 1 || this.calls.includes("send")) {
      throw new DOMException("not opened", "InvalidStateError");
    }
    this.calls.push("send");
    this.sentBody = body;
    this.resolveSent(body);
  }

  abort() {
    this.calls.push("abort");
    this.readyState = 0;
  }

  setRequestHeader(name: string, value: string) {
    this.requestHeaders.push([name.toLowerCase(), value]);
  }

  header(name: string) {
    return this.requestHeaders
      .filter(([header]) => header === name)
      .map(([, value]) => value);
  }
}

/** Lets a deferred (hashing) send finish, or show that it never comes. */
function settle() {
  return new Promise((resolve) => setTimeout(resolve, 50));
}

/**
 * The patch runs in a browser *and* in a web worker, where `window` does not
 * exist — so the stub goes on `globalThis`, which is what both scopes are. Tests
 * that want the main-thread scope also set `globalThis.window`, since real
 * browser code reaches the patched `fetch` through it and `window === globalThis`
 * there.
 */
function installScope({ withWindow = true, withXhr = true } = {}) {
  (global as any).location = {
    href: "https://example.com/",
    hostname: "example.com",
    origin: "https://example.com",
  };
  // A fresh subclass per scope: the patch wraps the prototype's methods in
  // place, and each test's copy of it should find them unwrapped.
  if (withXhr) {
    (global as any).XMLHttpRequest = class extends FakeXMLHttpRequest {};
  }
  if (withWindow) (global as any).window = global;
  Object.defineProperty(global, "navigator", {
    configurable: true,
    value: { sendBeacon: jest.fn(() => true) },
  });
}

function uninstallScope() {
  delete (global as any).window;
  delete (global as any).location;
  delete (global as any).XMLHttpRequest;
  delete (global as any).navigator;
  delete (global as any).document;
}

describe("patch-fetch", () => {
  let originalFetch: jest.Mock;
  let capturedInit: RequestInit | undefined;
  const realFetch = global.fetch;

  beforeEach(() => {
    jest.resetModules();
    capturedInit = undefined;

    originalFetch = jest.fn((_input: unknown, init?: RequestInit) => {
      capturedInit = init;
      return Promise.resolve(new Response("ok"));
    });
    (global as any).fetch = originalFetch;

    installScope();

    // eslint-disable-next-line @typescript-eslint/no-require-imports -- must re-execute against the fresh global stub each test
    require("./patch-fetch.js");
  });

  afterEach(() => {
    uninstallScope();
    global.fetch = realFetch;
  });

  describe("fetch", () => {
    test("hashes URLSearchParams via toString(), not JSON.stringify", async () => {
      const params = new URLSearchParams({ a: "1", b: "2" });

      await (global as any).window.fetch("https://example.com/api", {
        method: "POST",
        body: params,
      });

      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(
        sha256(params.toString()),
      );
      expect(headers.get("x-amz-content-sha256")).not.toBe(sha256("{}"));
    });

    test("hashes a plain string body", async () => {
      await (global as any).window.fetch("https://example.com/api", {
        method: "POST",
        body: "raw text body",
      });

      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(sha256("raw text body"));
    });

    test("hashes a FormData body over its exact encoded bytes and sets content-type", async () => {
      const formData = new FormData();
      formData.append("field", "value");
      formData.append(
        "file",
        new Blob(["file contents"], { type: "text/plain" }),
        "file.txt",
      );

      await (global as any).window.fetch("https://example.com/api", {
        method: "POST",
        body: formData,
      });

      // the body sent to the real fetch must be the re-encoded bytes, not the original FormData
      const sentBytes = capturedInit!.body as Uint8Array;
      expect(sentBytes).toBeInstanceOf(Uint8Array);

      const headers = capturedInit!.headers as Headers;
      const contentType = headers.get("content-type")!;
      expect(contentType).toMatch(/^multipart\/form-data; boundary=/);
      expect(headers.get("x-amz-content-sha256")).toBe(sha256(sentBytes));

      // the hashed/sent bytes must round-trip back to the original fields
      const roundTripped = await new Response(sentBytes, {
        headers: { "content-type": contentType },
      }).formData();
      expect(roundTripped.get("field")).toBe("value");
      const file = roundTripped.get("file") as File;
      expect(file.name).toBe("file.txt");
      expect(await file.text()).toBe("file contents");
    });

    test("hashes a Blob body over its raw bytes", async () => {
      const blob = new Blob(["blob contents"], { type: "text/plain" });

      await (global as any).window.fetch("https://example.com/api", {
        method: "POST",
        body: blob,
      });

      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(
        sha256(await blob.arrayBuffer()),
      );
    });

    test("hashes an ArrayBuffer body over its raw bytes", async () => {
      const buffer = new TextEncoder().encode("array buffer contents").buffer;

      await (global as any).window.fetch("https://example.com/api", {
        method: "PUT",
        body: buffer,
      });

      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(sha256(buffer));
    });

    test("hashes a typed array body over the bytes it views", async () => {
      const bytes = new TextEncoder().encode("xxtyped array contents");
      const view = bytes.subarray(2);

      await (global as any).window.fetch("https://example.com/api", {
        method: "POST",
        body: view,
      });

      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(
        sha256("typed array contents"),
      );
    });

    test("wraps fetch once when a second patched chunk loads in the same scope", async () => {
      // Every entrypoint chunk carries a copy. Wrapped twice, the outer wrapper
      // re-encoded a FormData body to bytes and the inner one overwrote the
      // right hash with one of those bytes as JSON.
      const patchedOnce = (global as any).fetch;
      const patchedXhr = (global as any).XMLHttpRequest;
      jest.resetModules();
      // eslint-disable-next-line @typescript-eslint/no-require-imports -- the second chunk's copy
      require("./patch-fetch.js");
      expect((global as any).fetch).toBe(patchedOnce);
      expect((global as any).XMLHttpRequest).toBe(patchedXhr);

      const formData = new FormData();
      formData.append("field", "value");
      await (global as any).window.fetch("https://example.com/api", {
        method: "POST",
        body: formData,
      });

      expect(originalFetch).toHaveBeenCalledTimes(1);
      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(
        sha256(capturedInit!.body as Uint8Array),
      );
    });

    test("hashes an empty byte array when no body is present", async () => {
      await (global as any).window.fetch("https://example.com/api", {
        method: "POST",
      });

      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(
        sha256(new Uint8Array(0)),
      );
    });

    test("hashes a Request's own body when init is omitted", async () => {
      const request = new Request("https://example.com/api", {
        method: "POST",
        body: "request body",
        headers: { "content-type": "text/plain" },
      });

      await (global as any).window.fetch(request);

      const [sentInput] = originalFetch.mock.calls[0];
      expect(sentInput).toBe(request);
      // The body was read from a clone, so the request still has it to send.
      expect(await (sentInput as Request).text()).toBe("request body");
      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(sha256("request body"));
      // `init.headers` replaces the request's own, so they must carry over.
      expect(headers.get("content-type")).toBe("text/plain");
    });

    test("hashes init's body over a Request's own when both are set", async () => {
      const request = new Request("https://example.com/api", {
        method: "POST",
        body: "request body",
      });

      await (global as any).window.fetch(request, { body: "init body" });

      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(sha256("init body"));
    });

    test("passes a GET Request through without hashing", async () => {
      const request = new Request("https://example.com/api");

      await (global as any).window.fetch(request);

      expect(originalFetch).toHaveBeenCalledWith(request, undefined);
    });

    test("passes through untouched when init is omitted", async () => {
      await (global as any).window.fetch("https://example.com/api");

      expect(originalFetch).toHaveBeenCalledWith(
        "https://example.com/api",
        undefined,
      );
    });

    test.each(["PATCH", "DELETE", "patch"])(
      "hashes the body of a %s request, not just POST and PUT",
      async (method) => {
        await (global as any).window.fetch("https://example.com/api", {
          method,
          body: '{"done":true}',
        });

        const headers = capturedInit!.headers as Headers;
        expect(headers.get("x-amz-content-sha256")).toBe(
          sha256('{"done":true}'),
        );
      },
    );

    test.each(["PATCH", "DELETE"])(
      "hashes a %s Request's own body when init is omitted",
      async (method) => {
        const request = new Request("https://example.com/api", {
          method,
          body: "patched",
        });

        await (global as any).window.fetch(request);

        const headers = capturedInit!.headers as Headers;
        expect(headers.get("x-amz-content-sha256")).toBe(sha256("patched"));
      },
    );

    describe("where a Request has no body getter (Firefox)", () => {
      const descriptor = Object.getOwnPropertyDescriptor(
        Request.prototype,
        "body",
      )!;
      beforeEach(() => {
        delete (Request.prototype as any).body;
      });
      afterEach(() => {
        Object.defineProperty(Request.prototype, "body", descriptor);
      });

      test.each(["POST", "PATCH"])(
        "reads a %s Request's body to sign it",
        async (method) => {
          const request = new Request("https://example.com/api", {
            method,
            body: "from firefox",
          });

          await (global as any).window.fetch(request);

          const headers = capturedInit!.headers as Headers;
          expect(headers.get("x-amz-content-sha256")).toBe(
            sha256("from firefox"),
          );
        },
      );

      test("passes a bodiless PATCH Request through once read", async () => {
        const request = new Request("https://example.com/api", {
          method: "PATCH",
        });

        await (global as any).window.fetch(request);

        expect(originalFetch).toHaveBeenCalledWith(request, undefined);
      });

      test.each([
        ["a keepalive PATCH", { method: "PATCH", keepalive: true }],
        ["a DELETE", { method: "DELETE" }],
      ])("sends %s Request at once, without reading it", (_, options) => {
        const request = new Request("https://example.com/api", options);

        void (global as any).window.fetch(request);

        expect(originalFetch).toHaveBeenCalledWith(request, undefined);
      });

      test("signs a keepalive POST Request at once, as bodiless", () => {
        void (global as any).window.fetch(
          new Request("https://example.com/api", {
            method: "POST",
            keepalive: true,
          }),
        );

        expect(originalFetch).toHaveBeenCalledTimes(1);
        const headers = capturedInit!.headers as Headers;
        expect(headers.get("x-amz-content-sha256")).toBe(sha256(""));
      });

      test("reads a keepalive Request's body when init.keepalive is null", async () => {
        const request = new Request("https://example.com/api", {
          method: "POST",
          body: "x",
          keepalive: true,
        });

        await (global as any).window.fetch(request, { keepalive: null });

        const headers = capturedInit!.headers as Headers;
        expect(headers.get("x-amz-content-sha256")).toBe(sha256("x"));
      });

      test("signs a bodiless POST Request with the empty hash", async () => {
        await (global as any).window.fetch(
          new Request("https://example.com/api", { method: "POST" }),
        );

        const headers = capturedInit!.headers as Headers;
        expect(headers.get("x-amz-content-sha256")).toBe(sha256(""));
      });
    });

    test("hashes a Blob from another realm over its bytes", async () => {
      // A same-origin iframe's `Blob` fails `instanceof Blob` here.
      const foreignBlob = {
        [Symbol.toStringTag]: "Blob",
        arrayBuffer: async () => new TextEncoder().encode("iframe").buffer,
      };

      await (global as any).window.fetch("https://example.com/api", {
        method: "POST",
        body: foreignBlob,
      });

      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(sha256("iframe"));
    });

    test("sends the bytes it hashed when a large buffer body is refilled", async () => {
      const buffer = new Uint8Array(200 * 1024).fill(1);

      const sent = (global as any).window.fetch("https://example.com/api", {
        method: "PUT",
        body: buffer,
      });
      buffer.fill(2);
      await sent;

      const body = capturedInit!.body as Uint8Array;
      expect(body.every((byte) => byte === 1)).toBe(true);
      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(sha256(body));
    });

    test("sends a large URLSearchParams body as it was when hashed", async () => {
      const params = new URLSearchParams({ big: "z".repeat(200 * 1024) });
      const hashed = params.toString();

      const sent = (global as any).window.fetch("https://example.com/api", {
        method: "POST",
        body: params,
      });
      params.append("late", "1");
      await sent;

      const body = capturedInit!.body as URLSearchParams;
      expect(body).toBeInstanceOf(URLSearchParams);
      expect(body.toString()).toBe(hashed);
      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(sha256(hashed));
    });

    test("keeps a signed Request's own referrer and referrer policy", async () => {
      const request = new Request("https://example.com/api", {
        method: "PATCH",
        body: "b",
        referrer: "",
        referrerPolicy: "no-referrer",
      });

      await (global as any).window.fetch(request);

      expect(capturedInit).toMatchObject({
        referrer: "",
        referrerPolicy: "no-referrer",
      });
      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(sha256("b"));
    });

    test("signs a Request from another realm", async () => {
      // A same-origin iframe's `Request` fails `instanceof Request` here.
      const foreignInit = { method: "POST", body: "iframe" };
      const foreign = {
        [Symbol.toStringTag]: "Request",
        url: "https://example.com/api",
        method: "POST",
        headers: new Headers(),
        body: {},
        mode: "cors",
        referrer: "about:client",
        referrerPolicy: "",
        clone: () => new Request("https://example.com/api", foreignInit),
      };

      await (global as any).window.fetch(foreign);

      expect(originalFetch.mock.calls[0][0]).toBe(foreign);
      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(sha256("iframe"));
    });

    test("sends a caller-hashed no-cors fetch as cors, so its hash survives", async () => {
      await (global as any).window.fetch("https://example.com/api", {
        method: "POST",
        mode: "no-cors",
        headers: { "x-amz-content-sha256": sha256("x") },
        body: "x",
      });

      expect(capturedInit!.mode).toBe("cors");
      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(sha256("x"));
    });

    test("leaves a DELETE with an empty buffer body untouched, as bodiless", async () => {
      const init = { method: "DELETE", body: new Uint8Array(0) };

      await (global as any).window.fetch("https://example.com/api/1", init);

      expect(capturedInit).toBe(init);
    });

    test("sends the bytes read from a stream unsigned when the digest fails", async () => {
      const digest = jest
        .spyOn(crypto.subtle, "digest")
        .mockRejectedValue(new Error("no digest"));
      try {
        await (global as any).window.fetch("https://example.com/api", {
          method: "POST",
          body: new Blob(["streamed"]).stream(),
          duplex: "half",
        });

        const sent = capturedInit!.body as Uint8Array;
        expect(Buffer.from(sent).toString()).toBe("streamed");
        const headers = capturedInit!.headers as Headers;
        expect(headers.has("x-amz-content-sha256")).toBe(false);
      } finally {
        digest.mockRestore();
      }
    });

    test("sends an init as it was when fetch was called, though signed later", async () => {
      const init: RequestInit = {
        method: "POST",
        body: new Blob(["first"]),
        headers: { "x-step": "1" },
      };

      const sent = (global as any).window.fetch("https://example.com/a", init);
      init.method = "PUT";
      (init.headers as Record<string, string>)["x-step"] = "2";
      await sent;

      expect(capturedInit!.method).toBe("POST");
      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-step")).toBe("1");
      expect(headers.get("x-amz-content-sha256")).toBe(sha256("first"));
    });

    test("leaves a DELETE with an empty Blob body unsigned, as bodiless", async () => {
      await (global as any).window.fetch("https://example.com/api/1", {
        method: "DELETE",
        body: new Blob([]),
      });

      const headers = new Headers(capturedInit!.headers);
      expect(headers.has("x-amz-content-sha256")).toBe(false);
    });

    test("sends a large stringified body as the string it hashed", async () => {
      let text = "o".repeat(200 * 1024);
      const body = { toString: () => text };

      const sent = (global as any).window.fetch("https://example.com/api", {
        method: "POST",
        body,
      });
      const hashed = text;
      text = "changed";
      await sent;

      expect(capturedInit!.body).toBe(hashed);
      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(sha256(hashed));
    });

    test("sends a body unsigned when the digest fails, as it would unpatched", async () => {
      const digest = jest
        .spyOn(crypto.subtle, "digest")
        .mockRejectedValue(new Error("no digest"));
      try {
        const init = { method: "POST", body: new Blob(["bytes"]) };
        await (global as any).window.fetch("https://example.com/api", init);

        // The caller's init as it was, without the header.
        expect(capturedInit).toEqual(init);
        expect(capturedInit!.body).toBe(init.body);
      } finally {
        digest.mockRestore();
      }
    });

    test("follows an explicit null init.signal, not the Request's", async () => {
      const controller = new AbortController();
      const request = new Request("https://example.com/api", {
        method: "POST",
        body: "x",
        signal: controller.signal,
      });

      const sent = (global as any).window.fetch(request, { signal: null });
      controller.abort();

      await expect(sent).resolves.toBeInstanceOf(Response);
    });

    test("rejects with the abort reason while a stream body is still read", async () => {
      const controller = new AbortController();
      const neverCloses = new ReadableStream({ start() {} });

      const sent = (global as any).window.fetch("https://example.com/api", {
        method: "POST",
        body: neverCloses,
        duplex: "half",
        signal: controller.signal,
      });
      controller.abort();

      await expect(sent).rejects.toMatchObject({ name: "AbortError" });
      expect(originalFetch).not.toHaveBeenCalled();
    });

    test.each(["GET", "HEAD"])(
      "passes a %s through without hashing",
      async (method) => {
        await (global as any).window.fetch("https://example.com/api", {
          method,
        });

        expect(capturedInit!.headers).toBeUndefined();
      },
    );

    test("passes through without hashing for cross-origin requests", async () => {
      await (global as any).window.fetch("https://other-origin.com/api", {
        method: "POST",
        body: "should not be hashed",
      });

      expect(capturedInit!.headers).toBeUndefined();
    });

    test("passes the same host on another port through, as another origin", async () => {
      // Cross-origin, so the header would have to be allowed by that server's
      // CORS preflight.
      await (global as any).window.fetch("https://example.com:8443/api", {
        method: "DELETE",
        body: "not ours",
      });

      expect(capturedInit!.headers).toBeUndefined();
    });

    test.each(["DELETE", "OPTIONS", "PATCH"])(
      "passes a bodiless %s through untouched, in the caller's task",
      (method) => {
        const init = { method, keepalive: true };
        // Not awaited: a `keepalive` fetch from `pagehide` has to reach the
        // real `fetch` before the page unloads, so before any `await`.
        void (global as any).window.fetch("https://example.com/api/lock", init);

        expect(originalFetch).toHaveBeenCalledWith(
          "https://example.com/api/lock",
          init,
        );
      },
    );

    test("signs a keepalive request with a body in the caller's task", () => {
      void (global as any).window.fetch("https://example.com/api/lock", {
        method: "DELETE",
        body: '{"id":42}',
        keepalive: true,
      });

      expect(originalFetch).toHaveBeenCalledTimes(1);
      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(sha256('{"id":42}'));
      expect(capturedInit!.keepalive).toBe(true);
    });

    test("keeps a hash the caller set, and leaves the request alone", async () => {
      // Not the hash of the body: what matters is that it isn't replaced.
      const headers = { "x-amz-content-sha256": "theirs" };
      const init = { method: "PATCH", headers, body: "{}" };

      await (global as any).window.fetch("https://example.com/api", init);

      expect(capturedInit).toBe(init);
      expect(init.headers).toBe(headers);
      expect(headers).toEqual({ "x-amz-content-sha256": "theirs" });
    });

    test("sends a FormData body with its encoding's content type, over the caller's", async () => {
      // A caller-set boundary can't match the encoding's, so theirs would
      // leave the server unable to parse the body.
      const formData = new FormData();
      formData.append("field", "value");

      await (global as any).window.fetch("https://example.com/api", {
        method: "POST",
        headers: { "content-type": "multipart/form-data" },
        body: formData,
      });

      const headers = capturedInit!.headers as Headers;
      const contentType = headers.get("content-type")!;
      expect(contentType).toMatch(/^multipart\/form-data; boundary=/);
      expect(
        Buffer.from(capturedInit!.body as Uint8Array).toString(),
      ).toContain(contentType.split("boundary=")[1]);
    });

    test("sends a same-origin no-cors request as cors, so the header survives", async () => {
      // A no-cors request drops headers that aren't CORS-safelisted.
      await (global as any).window.fetch("https://example.com/api", {
        method: "POST",
        mode: "no-cors",
        body: "x",
      });

      expect(capturedInit!.mode).toBe("cors");
      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(sha256("x"));
    });

    test("resolves a relative URL against the document's base URL", async () => {
      (global as any).document = { baseURI: "https://api.other.com/" };

      const init = { method: "PATCH", body: "x" };
      await (global as any).window.fetch("items/1", init);

      expect(capturedInit).toBe(init);
    });

    test("leaves the caller's init as it was, so it can be reused", async () => {
      const formData = new FormData();
      formData.append("field", "value");
      const headers = { "x-csrf": "t1" };
      const init = { method: "DELETE", headers, body: formData };

      await (global as any).window.fetch("https://example.com/api/1", init);
      headers["x-csrf"] = "t2";
      await (global as any).window.fetch("https://example.com/api/2", init);

      expect(init.headers).toBe(headers);
      expect(init.body).toBe(formData);
      const sent = originalFetch.mock.calls[1][1] as RequestInit;
      expect((sent.headers as Headers).get("x-csrf")).toBe("t2");
    });

    test("signs a stream body over the bytes it carries, and sends those", async () => {
      const stream = new Blob(["streamed contents"]).stream();

      await (global as any).window.fetch("https://example.com/api", {
        method: "PUT",
        body: stream,
        duplex: "half",
      });

      const sent = capturedInit!.body as Uint8Array;
      expect(sent).toBeInstanceOf(Uint8Array);
      expect(Buffer.from(sent).toString()).toBe("streamed contents");
      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(
        sha256("streamed contents"),
      );
    });

    test("signs a body too large to hash in the caller's task", async () => {
      const body = "x".repeat(200 * 1024);

      await (global as any).window.fetch("https://example.com/api", {
        method: "POST",
        body,
      });

      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(sha256(body));
      expect(capturedInit!.body).toBe(body);
    });

    test.each([0, 1, 55, 56, 63, 64, 65, 1000])(
      "hashes a %i-byte body as SHA-256 does",
      async (length) => {
        // Around the 56- and 64-byte padding boundaries of the in-task hash.
        const body = new Uint8Array(length).map((_, i) => (i * 31 + 7) % 256);

        await (global as any).window.fetch("https://example.com/api", {
          method: "POST",
          body,
        });

        const headers = capturedInit!.headers as Headers;
        expect(headers.get("x-amz-content-sha256")).toBe(sha256(body));
      },
    );

    test("keeps the method and body of a Request passed as init", async () => {
      const asInit = new Request("https://example.com/elsewhere", {
        method: "PUT",
        body: "from the request",
      });

      await (global as any).window.fetch("https://example.com/api", asInit);

      expect(capturedInit!.method).toBe("PUT");
      const headers = capturedInit!.headers as Headers;
      expect(headers.get("x-amz-content-sha256")).toBe(
        sha256("from the request"),
      );
    });

    test("rejects, not throws, on a URL the real fetch would reject", async () => {
      let result: Promise<unknown> | undefined;
      expect(() => {
        result = (global as any).window.fetch("http://[bad", {
          method: "POST",
          body: "x",
        });
      }).not.toThrow();
      await expect(result).rejects.toThrow();
    });
  });

  describe("XMLHttpRequest", () => {
    test("hashes URLSearchParams via toString(), not JSON.stringify", async () => {
      const params = new URLSearchParams({ a: "1", b: "2" });
      const setRequestHeader = jest.fn();

      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.setRequestHeader = setRequestHeader;
      xhr.open("POST", "https://example.com/api");
      xhr.send(params);

      expect(setRequestHeader).toHaveBeenCalledWith(
        "x-amz-content-sha256",
        sha256(params.toString()),
      );
      expect(setRequestHeader).not.toHaveBeenCalledWith(
        "x-amz-content-sha256",
        sha256("{}"),
      );
    });

    test("hashes a plain string body", async () => {
      const setRequestHeader = jest.fn();

      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.setRequestHeader = setRequestHeader;
      xhr.open("PUT", "https://example.com/api");
      xhr.send("raw text body");

      expect(setRequestHeader).toHaveBeenCalledWith(
        "x-amz-content-sha256",
        sha256("raw text body"),
      );
    });

    test.each(["PATCH", "DELETE"])(
      "hashes the body of a %s request",
      async (method) => {
        const setRequestHeader = jest.fn();

        const xhr = new (global as any).window.XMLHttpRequest();
        xhr.setRequestHeader = setRequestHeader;
        xhr.open(method, "https://example.com/api");
        xhr.send('{"done":true}');

        expect(setRequestHeader).toHaveBeenCalledWith(
          "x-amz-content-sha256",
          sha256('{"done":true}'),
        );
      },
    );

    test("does not hash for GET", async () => {
      const setRequestHeader = jest.fn();

      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.setRequestHeader = setRequestHeader;
      xhr.open("GET", "https://example.com/api");
      xhr.send("should not be hashed");

      expect(setRequestHeader).not.toHaveBeenCalled();
    });

    test("does not hash for cross-origin requests", async () => {
      const setRequestHeader = jest.fn();

      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.setRequestHeader = setRequestHeader;
      xhr.open("POST", "https://other-origin.com/api");
      xhr.send("should not be hashed");

      expect(setRequestHeader).not.toHaveBeenCalled();
    });

    test("hashes the bytes of a typed-array or Blob body, not their JSON", async () => {
      const bytes = new Uint8Array([1, 2, 3, 250]);
      for (const body of [bytes, new Blob([bytes])]) {
        const setRequestHeader = jest.fn();
        const xhr = new (global as any).window.XMLHttpRequest();
        xhr.setRequestHeader = setRequestHeader;
        xhr.open("POST", "https://example.com/api");
        xhr.send(body);
        await xhr.sent;

        expect(setRequestHeader).toHaveBeenCalledWith(
          "x-amz-content-sha256",
          sha256(bytes),
        );
      }
    });

    test("sends a FormData body as the encoding it hashed, with its boundary", async () => {
      const setRequestHeader = jest.fn();
      const form = new FormData();
      form.append("name", "value");
      form.append("file", new Blob(["file-bytes"]), "a.txt");

      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.setRequestHeader = setRequestHeader;
      xhr.open("POST", "https://example.com/api");
      xhr.send(form);
      await xhr.sent;

      const sent = xhr.sentBody as Uint8Array;
      expect(sent).toBeInstanceOf(Uint8Array);
      expect(setRequestHeader).toHaveBeenCalledWith(
        "x-amz-content-sha256",
        sha256(sent),
      );
      const contentType = setRequestHeader.mock.calls.find(
        ([name]) => name === "content-type",
      )?.[1];
      expect(contentType).toMatch(/^multipart\/form-data; boundary=/);
      expect(Buffer.from(sent).toString()).toContain(
        contentType.split("boundary=")[1],
      );
    });

    test.each([undefined, null, ""])(
      "signs a bodiless POST (%p) with the empty hash, as fetch does",
      (body) => {
        const xhr = new (global as any).window.XMLHttpRequest();
        xhr.open("POST", "https://example.com/api");
        xhr.send(body);

        expect(xhr.calls).toEqual(["send"]);
        expect(xhr.header("x-amz-content-sha256")).toEqual([sha256("")]);
      },
    );

    test("signs a request made by a constructor that returns a native XHR", () => {
      // What New Relic's browser agent and pace.js swap in, before the patch
      // runs: the instance is the native type, not a subclass's.
      jest.resetModules();
      const Native = class extends FakeXMLHttpRequest {};
      function newXHR() {
        return new Native();
      }
      newXHR.prototype = Native.prototype;
      (global as any).XMLHttpRequest = newXHR;
      // eslint-disable-next-line @typescript-eslint/no-require-imports -- re-executed against the swapped constructor
      require("./patch-fetch.js");

      const xhr = new (global as any).XMLHttpRequest();
      xhr.open("POST", "https://example.com/api");
      xhr.send("hello");

      expect(xhr.header("x-amz-content-sha256")).toEqual([sha256("hello")]);
    });

    test("keeps the caller's headers when a re-open throws", () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("POST", "https://example.com/api");
      xhr.setRequestHeader("x-amz-content-sha256", sha256("body"));
      expect(() => xhr.open("TRACE", "https://example.com/api")).toThrow(
        expect.objectContaining({ name: "SecurityError" }),
      );
      xhr.send("body");

      expect(xhr.header("x-amz-content-sha256")).toEqual([sha256("body")]);
    });

    test("keeps a send still hashing when a re-open throws", async () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("POST", "https://example.com/api");
      xhr.send(new Blob(["bytes"]));
      expect(() => xhr.open("POST", "http://[bad")).toThrow();
      await settle();

      expect(xhr.calls).toEqual(["send"]);
      expect(xhr.header("x-amz-content-sha256")).toEqual([sha256("bytes")]);
    });

    test("throws InvalidStateError on a second send while the first is in flight", () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("PATCH", "https://example.com/api");
      xhr.send();

      expect(() => xhr.send(new Blob(["b"]))).toThrow(
        expect.objectContaining({ name: "InvalidStateError" }),
      );
    });

    test("does not hash a bodiless DELETE", () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("DELETE", "https://example.com/api/1");
      xhr.send();

      expect(xhr.calls).toEqual(["send"]);
      expect(xhr.requestHeaders).toEqual([]);
    });

    test("does not hash for the same host on another port", async () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("PATCH", "https://example.com:8443/api");
      xhr.send("{}");
      await xhr.sent;

      expect(xhr.requestHeaders).toEqual([]);
    });

    test("keeps a hash the caller set, rather than appending a second", async () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("PATCH", "https://example.com/api");
      xhr.setRequestHeader("X-Amz-Content-Sha256", sha256("{}"));
      xhr.send("{}");
      await xhr.sent;

      expect(xhr.header("x-amz-content-sha256")).toEqual([sha256("{}")]);
    });

    test("keeps a content type the caller set for a FormData body", async () => {
      const form = new FormData();
      form.append("name", "value");

      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("POST", "https://example.com/api");
      xhr.setRequestHeader("content-type", "multipart/form-data; boundary=x");
      xhr.send(form);
      await xhr.sent;

      expect(xhr.header("content-type")).toEqual([
        "multipart/form-data; boundary=x",
      ]);
      expect(xhr.header("x-amz-content-sha256")).toEqual([
        sha256(xhr.sentBody as Uint8Array),
      ]);
    });

    test("forgets the caller's headers on a re-open", () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("POST", "https://example.com/api");
      xhr.setRequestHeader("x-amz-content-sha256", "stale");
      xhr.open("POST", "https://example.com/api");
      xhr.send("body");

      // The fake keeps every header set; a real XHR's `open` clears them.
      expect(xhr.header("x-amz-content-sha256")).toEqual([
        "stale",
        sha256("body"),
      ]);
    });

    test("sends a string body in the caller's task", () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("PATCH", "https://example.com/api");
      xhr.send('{"a":1}');

      expect(xhr.calls).toEqual(["send"]);
      expect(xhr.header("x-amz-content-sha256")).toEqual([sha256('{"a":1}')]);
    });

    test("signs a synchronous request before send returns", () => {
      const body = "x".repeat(200 * 1024);
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("PATCH", "https://example.com/api", false);
      xhr.send(body);

      expect(xhr.calls).toEqual(["send"]);
      expect(xhr.header("x-amz-content-sha256")).toEqual([sha256(body)]);
    });

    test("sends a synchronous request with a Blob body at once, unsigned", () => {
      const blob = new Blob(["bytes"]);
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("POST", "https://example.com/api", false);
      xhr.send(blob);

      expect(xhr.calls).toEqual(["send"]);
      expect(xhr.sentBody).toBe(blob);
      expect(xhr.requestHeaders).toEqual([]);
    });

    test("signs a body too large to hash in the caller's task", async () => {
      const body = "y".repeat(200 * 1024);
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("POST", "https://example.com/api");
      xhr.send(body);

      expect(xhr.calls).toEqual([]);
      expect(await xhr.sent).toBe(body);
      expect(xhr.header("x-amz-content-sha256")).toEqual([sha256(body)]);
    });

    test("throws InvalidStateError from send before open, as XHR does", () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      // Never opened, so the URL is empty, which resolves to this origin.
      expect(() => xhr.send(new Blob(["bytes"]))).toThrow(
        expect.objectContaining({ name: "InvalidStateError" }),
      );
    });

    test("throws InvalidStateError on a second send while the first is hashing", () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("POST", "https://example.com/api");
      xhr.send(new Blob(["bytes"]));

      expect(() => xhr.send(new Blob(["bytes"]))).toThrow(
        expect.objectContaining({ name: "InvalidStateError" }),
      );
    });

    test("aborts a send that is still hashing, with the events an abort fires", async () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("POST", "https://example.com/api");
      xhr.send(new Blob(["bytes"]));
      xhr.abort();
      await settle();

      // Sent then aborted at once, and not sent again once the hash is done.
      expect(xhr.calls).toEqual(["send", "abort"]);
    });

    test("signs a send made from the readystatechange that open fires", () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.onreadystatechange = () => xhr.send("from the handler");
      xhr.open("PATCH", "https://example.com/api");

      expect(xhr.calls).toEqual(["send"]);
      expect(xhr.header("x-amz-content-sha256")).toEqual([
        sha256("from the handler"),
      ]);
    });

    test("throws InvalidStateError from setRequestHeader while a send is hashing", () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("POST", "https://example.com/api");
      xhr.send(new Blob(["bytes"]));

      expect(() => xhr.setRequestHeader("x-late", "1")).toThrow(
        expect.objectContaining({ name: "InvalidStateError" }),
      );
    });

    test("sends a body unsigned, not with an undefined hash, when the digest fails", async () => {
      const digest = jest
        .spyOn(crypto.subtle, "digest")
        .mockRejectedValue(new Error("no digest"));
      try {
        const blob = new Blob(["bytes"]);
        const xhr = new (global as any).window.XMLHttpRequest();
        xhr.open("POST", "https://example.com/api");
        xhr.send(blob);

        expect(await xhr.sent).toBe(blob);
        expect(xhr.requestHeaders).toEqual([]);
      } finally {
        digest.mockRestore();
      }
    });

    test("hashes a stream body as the string XHR sends it as", () => {
      const stream = new ReadableStream();
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("POST", "https://example.com/api");
      xhr.send(stream);

      expect(xhr.sentBody).toBe(stream);
      expect(xhr.header("x-amz-content-sha256")).toEqual([
        sha256("[object ReadableStream]"),
      ]);
    });

    test("leaves a DELETE with an empty buffer body untouched, as bodiless", () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("DELETE", "https://example.com/api/1");
      xhr.send(new Uint8Array(0));

      expect(xhr.calls).toEqual(["send"]);
      expect(xhr.requestHeaders).toEqual([]);
    });

    test("leaves a DELETE with an empty Blob body unsigned, as bodiless", async () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("DELETE", "https://example.com/api/1");
      xhr.send(new Blob([]));
      await xhr.sent;

      expect(xhr.requestHeaders).toEqual([]);
    });

    test("sends a Document body unsigned, as it would unpatched", () => {
      const document = { nodeType: 9 };
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("POST", "https://example.com/api");
      xhr.send(document);

      expect(xhr.sentBody).toBe(document);
      expect(xhr.requestHeaders).toEqual([]);
    });

    test("drops a send that is still hashing when the request is re-opened", async () => {
      const xhr = new (global as any).window.XMLHttpRequest();
      xhr.open("POST", "https://example.com/api");
      xhr.send(new Blob(["first"]));
      xhr.open("POST", "https://example.com/api");
      xhr.send("second");
      await settle();

      expect(xhr.calls).toEqual(["send"]);
      expect(xhr.sentBody).toBe("second");
    });
  });

  describe("sendBeacon", () => {
    test("sends a same-origin beacon as a signed keepalive POST, in the caller's task", () => {
      jest.resetModules();
      installScope();
      const nativeBeacon = (global as any).navigator.sendBeacon;
      // eslint-disable-next-line @typescript-eslint/no-require-imports -- re-executed against this navigator
      require("./patch-fetch.js");

      const queued = (global as any).navigator.sendBeacon(
        "/api/vitals",
        '{"lcp":1200}',
      );

      expect(queued).toBe(true);
      expect(nativeBeacon).not.toHaveBeenCalled();
      expect(originalFetch).toHaveBeenCalledTimes(1);
      expect(originalFetch.mock.calls[0][0]).toBe("/api/vitals");
      expect(capturedInit).toMatchObject({
        method: "POST",
        body: '{"lcp":1200}',
        keepalive: true,
        credentials: "include",
        headers: { "x-amz-content-sha256": sha256('{"lcp":1200}') },
      });
    });

    test.each([
      ["a Blob body", "/api/vitals", new Blob(["b"])],
      ["a cross-origin URL", "https://other-origin.com/collect", "x"],
    ])("leaves a beacon with %s to the real sendBeacon", (_, url, data) => {
      jest.resetModules();
      installScope();
      const nativeBeacon = (global as any).navigator.sendBeacon;
      // eslint-disable-next-line @typescript-eslint/no-require-imports -- re-executed against this navigator
      require("./patch-fetch.js");

      (global as any).navigator.sendBeacon(url, data);

      expect(nativeBeacon).toHaveBeenCalledWith(url, data);
      expect(originalFetch).not.toHaveBeenCalled();
    });

    test("leaves beacons to the real sendBeacon without keepalive fetches", () => {
      // Firefox before 133, where a fetch would be cancelled with the page.
      const descriptor = Object.getOwnPropertyDescriptor(
        Request.prototype,
        "keepalive",
      )!;
      delete (Request.prototype as any).keepalive;
      try {
        jest.resetModules();
        installScope();
        const nativeBeacon = (global as any).navigator.sendBeacon;
        // eslint-disable-next-line @typescript-eslint/no-require-imports -- re-executed without keepalive
        require("./patch-fetch.js");

        (global as any).navigator.sendBeacon("/api/vitals", "x");

        expect(nativeBeacon).toHaveBeenCalledWith("/api/vitals", "x");
        expect(originalFetch).not.toHaveBeenCalled();
      } finally {
        Object.defineProperty(Request.prototype, "keepalive", descriptor);
      }
    });
  });
});

/**
 * Turbopack's web-worker bootstrap is `static/chunks/turbopack-worker-*.js`,
 * which `patchFetchInClientJs`'s `turbopack-` selector matches — so this file is
 * prepended to a script that runs off the main thread. Reading `window` there
 * threw before the worker's own module could run, which took out every
 * `new Worker(new URL(…))` app (`worker-module-url`, `worker-relay-compiler`).
 */
describe("patch-fetch in a worker scope", () => {
  let originalFetch: jest.Mock;
  let capturedInit: RequestInit | undefined;
  const realFetch = global.fetch;

  beforeEach(() => {
    jest.resetModules();
    capturedInit = undefined;
    originalFetch = jest.fn((_input: unknown, init?: RequestInit) => {
      capturedInit = init;
      return Promise.resolve(new Response("ok"));
    });
    (global as any).fetch = originalFetch;
    // No `window`, and no `XMLHttpRequest`: the narrowest scope the patch can
    // land in.
    installScope({ withWindow: false, withXhr: false });
  });

  afterEach(() => {
    uninstallScope();
    global.fetch = realFetch;
  });

  test("loads without a window and still signs a same-origin POST", async () => {
    expect(() => {
      // eslint-disable-next-line @typescript-eslint/no-require-imports -- the point of the test is that requiring it does not throw
      require("./patch-fetch.js");
    }).not.toThrow();

    await global.fetch("https://example.com/api", {
      method: "POST",
      body: "worker body",
    });

    const headers = capturedInit!.headers as Headers;
    expect(headers.get("x-amz-content-sha256")).toBe(sha256("worker body"));
  });

  test("leaves XMLHttpRequest alone when the scope has none", () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- re-executed against this scope
    require("./patch-fetch.js");

    expect((global as any).XMLHttpRequest).toBeUndefined();
  });
});
