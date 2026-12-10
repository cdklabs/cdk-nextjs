// Patch `fetch`/`XMLHttpRequest` to add the `x-amz-content-sha256` header to
// same-origin requests that carry a body, whatever the method: POST and PUT,
// and PATCH and DELETE too. Required by `NextjsGlobalFunctions`, whose
// server is a Lambda Function URL with `AuthType: AWS_IAM` behind a CloudFront
// origin access control: CloudFront signs the origin request with SigV4 but will
// not hash a request body, and Lambda rejects unsigned payloads. Without this
// header every server action, form submission and route handler sent a body is
// answered `403 InvalidSignatureException` before it reaches Next.js.
//
// A DELETE *with a body* is rejected whatever is sent here (measured: the
// body's hash, the empty hash, `UNSIGNED-PAYLOAD` and no header all 403), so
// it can't be fixed from the client. It is still signed: that costs nothing.
//
// Written against `globalThis`, not `window`, because the chunks this is
// prepended to do not all run on the main thread. Turbopack emits its web-worker
// bootstrap as `static/chunks/turbopack-worker-*.js`, which the entrypoint
// selector matches, and a worker has no `window` — reading `window.fetch` there
// threw `ReferenceError: window is not defined` before the worker's own module
// ran, so `new Worker(new URL(…))` never came up. `globalThis`, `location` and
// `fetch` exist in both scopes, so one patch covers both and a worker's own
// same-origin requests get signed too. `XMLHttpRequest` does not exist in every
// worker scope, hence the guard below.
//
// See src/nextjs-build/nextjs-build.ts `patchFetchInClientJs`, which prepends
// this file to the client entrypoint chunks, and
// https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-lambda.html

const CONTENT_SHA256 = "x-amz-content-sha256";

// SHA-256 in plain JS, for the bodies that can be read without waiting: a
// string, a buffer, a typed array, `URLSearchParams`. `crypto.subtle.digest` is
// async only, and waiting on it before the real call breaks two things that
// must happen before the caller's task ends: a `keepalive` fetch sent from
// `pagehide` (the page is gone by the time the digest resolves, and the request
// never goes out), and a synchronous `XMLHttpRequest` (`send` returned before
// the request was made, with `status` 0). It also covers a page served over
// plain HTTP, where there is no `crypto.subtle`.
//
// Bodies past `SYNC_HASH_LIMIT` go to `sha256Async` instead, which keeps a
// large upload from blocking the page (5 MB took ~100 ms on a laptop). The two
// cases above don't mind: browsers cap a `keepalive` body at 64 KiB, and a
// synchronous request blocks the page anyway.
//
// The round constants are the fractional parts of the cube roots of the first
// 64 primes, and the initial hash those of the square roots of the first 8
// (FIPS 180-4 §4.2.2, §5.3.3), computed rather than spelled out.
const SYNC_HASH_LIMIT = 64 * 1024;
const K = new Uint32Array(64);
const H = new Uint32Array(8);
for (let n = 2, found = 0; found < 64; n++) {
  let prime = true;
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) {
      prime = false;
      break;
    }
  }
  if (!prime) continue;
  if (found < 8) H[found] = (Math.sqrt(n) % 1) * 2 ** 32;
  K[found++] = (Math.cbrt(n) % 1) * 2 ** 32;
}

function rotr(x, n) {
  return (x >>> n) | (x << (32 - n));
}

function sha256Sync(bytes) {
  // Message, a 1 bit, zeros, then the bit length as 64-bit big-endian.
  const padded = new Uint8Array((((bytes.length + 8) >> 6) + 1) << 6);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(padded.length - 8, Math.floor(bytes.length / 2 ** 29));
  view.setUint32(padded.length - 4, bytes.length << 3);

  const hash = H.slice();
  const w = new Uint32Array(64);
  for (let offset = 0; offset < padded.length; offset += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4);
    for (let i = 16; i < 64; i++) {
      const a = w[i - 15];
      const b = w[i - 2];
      w[i] =
        w[i - 16] +
        (rotr(a, 7) ^ rotr(a, 18) ^ (a >>> 3)) +
        w[i - 7] +
        (rotr(b, 17) ^ rotr(b, 19) ^ (b >>> 10));
    }
    let [a, b, c, d, e, f, g, h] = hash;
    for (let i = 0; i < 64; i++) {
      const t1 =
        h +
        (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) +
        ((e & f) ^ (~e & g)) +
        K[i] +
        w[i];
      const t2 =
        (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) +
        ((a & b) ^ (a & c) ^ (b & c));
      h = g;
      g = f;
      f = e;
      e = (d + t1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) >>> 0;
    }
    hash[0] += a;
    hash[1] += b;
    hash[2] += c;
    hash[3] += d;
    hash[4] += e;
    hash[5] += f;
    hash[6] += g;
    hash[7] += h;
  }
  return Array.from(hash, (x) => x.toString(16).padStart(8, "0")).join("");
}

// For a body that had to be read asynchronously anyway (a `Blob`, a
// `FormData`, a stream), or is past `SYNC_HASH_LIMIT`: off the main thread,
// where there is a `crypto.subtle`.
async function sha256Async(bytes) {
  if (!globalThis.crypto?.subtle) return sha256Sync(bytes);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

// Whether `body` can only be read asynchronously, with `readBody`.
function needsReading(body) {
  return body instanceof Blob || body instanceof FormData;
}

// The exact bytes a body that `needsReading` is not is sent as, which is what
// the hash has to cover. Anything that is not a string, buffer or
// `URLSearchParams` is sent stringified, so hash what it stringifies to: that
// is also what XHR does with a `ReadableStream`.
function bodyBytes(body) {
  if (typeof body === "string") return new TextEncoder().encode(body);
  if (body instanceof ArrayBuffer) return new Uint8Array(body);
  if (ArrayBuffer.isView(body)) {
    // A typed array or `DataView` is sent as the bytes it views.
    return new Uint8Array(body.buffer, body.byteOffset, body.byteLength);
  }
  return new TextEncoder().encode(String(body));
}

// Read a `Blob`, `FormData` or `ReadableStream` body. `body` is what to send
// instead of the original, and `contentType` the header to send with it, when
// the original cannot be sent as-is:
//
// - A `FormData` is encoded here, so that its boundary is known, and the
//   encoding replaces it.
// - A stream can only be read once, so the bytes read replace it. A Function
//   URL buffers the request body before it invokes the function anyway, so
//   there is no streaming upload to lose.
async function readBody(body) {
  if (body instanceof Blob) {
    return { bytes: new Uint8Array(await body.arrayBuffer()), body };
  }
  // Via `Response`, so a `FormData`'s File/Blob parts survive as bytes.
  const encoded = new Response(body);
  const bytes = new Uint8Array(await encoded.arrayBuffer());
  return {
    bytes,
    body: bytes,
    contentType:
      body instanceof FormData
        ? (encoded.headers.get("content-type") ?? undefined)
        : undefined,
  };
}

// Set on the wrappers below, so that a second copy of this file sharing the
// global scope leaves them alone. `patchFetchInClientJs` prepends it to every
// entrypoint chunk, and a page can load more than one. Wrapped twice, the outer
// wrapper re-encodes a `FormData` body as a `Uint8Array` and the inner one then
// hashed *that* as JSON, overwriting the right header with a wrong one: a 403.
// The top-level declarations need no IIFE of their own to coexist: esbuild
// bundles this file into one (see `.projenrc.ts`), and that is what ships.
const PATCHED = Symbol.for("cdk-nextjs:patch-fetch");

// Whether a request with this (upper-cased) method gets signed. Any method can
// carry a body, not just POST and PUT: a PATCH or DELETE with a body was a 403.
// GET and HEAD can't (`fetch` throws if they try), and a missing method is a
// GET.
function signsMethod(method) {
  return method !== "GET" && method !== "HEAD";
}

// Whether a request to `url` goes to this app. Origin, not hostname: the same
// host on another port is another server, which has to allow the header in its
// CORS preflight.
function isSameOrigin(url) {
  return new URL(url, location.href).origin === location.origin;
}

// `RequestInit` members, read one by one: an `init` can be a `Request`, whose
// members are prototype getters that spreading it would drop.
const INIT_MEMBERS = [
  "method",
  "headers",
  "body",
  "referrer",
  "referrerPolicy",
  "mode",
  "credentials",
  "cache",
  "redirect",
  "integrity",
  "keepalive",
  "signal",
  "duplex",
  "priority",
  "window",
];

// A new `init` with `changes` applied, leaving the caller's own alone: it may be
// reused for another request, with headers edited in between.
function withInit(init, changes) {
  const copy = { ...init };
  for (const member of INIT_MEMBERS) {
    if (init?.[member] !== undefined) copy[member] = init[member];
  }
  return Object.assign(copy, changes);
}

const originalFetch = globalThis.fetch;

function signedFetch(input, init) {
  // Like the real `fetch`, report every failure through the returned promise.
  try {
    return signFetch(input, init);
  } catch (error) {
    return Promise.reject(error);
  }
}

function signFetch(input, init) {
  // A `Request` carries its own method, headers and body, which `init`
  // overrides only where it sets them: `fetch(new Request(url, { method:
  // "POST", body }))` has no `init` at all, and went out unsigned.
  const request = input instanceof Request ? input : undefined;
  const method = String(init?.method ?? request?.method ?? "GET").toUpperCase();
  if (
    !signsMethod(method) ||
    !isSameOrigin(request ? request.url : String(input))
  ) {
    return originalFetch(input, init);
  }
  const headers = new Headers(init?.headers ?? request?.headers);
  // The caller hashed the body itself: theirs is the one to send.
  if (headers.has(CONTENT_SHA256)) return originalFetch(input, init);

  // A `null` body in `init` leaves a `Request`'s own in place.
  const body = init?.body;
  const bodyFromRequest = body == null && request?.body != null;
  if (body == null && !bodyFromRequest) {
    // No body. Signing that costs only a hash of nothing, but every header
    // added is one a cross-origin preflight would have to allow and every
    // `await` one a `keepalive` request may not outlive, so only POST and PUT,
    // which AWS documents as needing the header, get the empty hash.
    if (method !== "POST" && method !== "PUT") {
      return originalFetch(input, init);
    }
    headers.set(CONTENT_SHA256, sha256Sync(new Uint8Array(0)));
    return originalFetch(input, withInit(init, { headers }));
  }
  if (bodyFromRequest) {
    // Read from a clone, so the request's own body is still there to send.
    return signAsync(
      input,
      init,
      headers,
      request
        .clone()
        .arrayBuffer()
        .then((buffer) => ({ bytes: new Uint8Array(buffer) })),
    );
  }
  if (needsReading(body) || body instanceof ReadableStream) {
    return signAsync(input, init, headers, readBody(body));
  }
  const bytes = bodyBytes(body);
  if (bytes.length > SYNC_HASH_LIMIT) {
    return signAsync(input, init, headers, Promise.resolve({ bytes }));
  }
  // Hashed and sent in the caller's own task: see `sha256Sync`.
  headers.set(CONTENT_SHA256, sha256Sync(bytes));
  return originalFetch(input, withInit(init, { headers }));
}

// Sign and send once `read` has the body's bytes, and the `body` to send in
// place of the original if it can't be sent as-is (see `readBody`).
async function signAsync(input, init, headers, read) {
  const { bytes, body, contentType } = await read;
  // A content type the caller set wins, as it would over the real `fetch`'s.
  if (contentType && !headers.has("content-type")) {
    headers.set("content-type", contentType);
  }
  headers.set(CONTENT_SHA256, await sha256Async(bytes));
  return originalFetch(
    input,
    withInit(init, body === undefined ? { headers } : { headers, body }),
  );
}

// Patch fetch
if (!originalFetch[PATCHED]) {
  signedFetch[PATCHED] = true;
  globalThis.fetch = signedFetch;
}

// Patch XMLHttpRequest, where there is one. A service worker scope has no
// `XMLHttpRequest`, and `class extends undefined` is a TypeError.
if (
  typeof globalThis.XMLHttpRequest !== "undefined" &&
  !globalThis.XMLHttpRequest[PATCHED]
) {
  const OriginalXMLHttpRequest = globalThis.XMLHttpRequest;
  const OPENED = 1;

  globalThis.XMLHttpRequest = class extends OriginalXMLHttpRequest {
    #method = "GET";
    #url = "";
    #async = true;
    // Lower-cased names of the headers the caller set since `open`: XHR
    // appends a second value to a header rather than replacing it, so setting
    // one the caller already has would send `<theirs>, <ours>`.
    #headers = new Set();
    // A send waiting on its body to be read and hashed.
    #pending;

    open(method, url) {
      this.#method = String(method).toUpperCase();
      this.#url = String(url);
      // An omitted `async` is true; an explicit `undefined` is false.
      this.#async = arguments.length < 3 || Boolean(arguments[2]);
      this.#headers = new Set();
      // A re-open drops a send still hashing, as it terminates a real one.
      this.#pending = undefined;
      return super.open(...arguments);
    }

    setRequestHeader(name, value) {
      super.setRequestHeader(name, value);
      this.#headers.add(String(name).toLowerCase());
    }

    abort() {
      // To the caller the request was sent, so it is owed the events an abort
      // fires (`abort`, `loadend`), which an abort before the real `send`
      // would not fire. Send it, then abort it at once.
      const pending = this.#pending;
      if (pending) {
        this.#pending = undefined;
        super.send(pending.body);
      }
      return super.abort();
    }

    send(body) {
      if (this.#pending) {
        throw new DOMException(
          "The object's state must be OPENED and send() not yet called.",
          "InvalidStateError",
        );
      }
      if (
        body == null ||
        body === "" ||
        !signsMethod(this.#method) ||
        this.#headers.has(CONTENT_SHA256) ||
        !isSameOrigin(this.#url) ||
        // An XHR `Document` body is serialized by rules too involved to
        // reproduce here, so it goes out as it would unpatched.
        (typeof Document !== "undefined" && body instanceof Document)
      ) {
        return super.send(body);
      }
      const bytes = needsReading(body) ? undefined : bodyBytes(body);
      if (bytes && (bytes.length <= SYNC_HASH_LIMIT || !this.#async)) {
        this.setRequestHeader(CONTENT_SHA256, sha256Sync(bytes));
        return super.send(body);
      }
      // A `Blob` or `FormData` can only be read asynchronously, which a
      // synchronous request can't wait for, and a request that isn't `OPENED`
      // has to throw now, not later: both go to the real `send` as they are.
      if (!this.#async || this.readyState !== OPENED) {
        return super.send(body);
      }
      const pending = { body };
      this.#pending = pending;
      this.#sendSigned(pending, bytes ? { bytes, body } : readBody(body));
    }

    async #sendSigned(pending, read) {
      let signed;
      try {
        signed = await read;
        signed.hash = await sha256Async(signed.bytes);
      } catch {
        // Unreadable: send it as it is, to fail as it would unpatched.
      }
      // Re-opened or aborted while hashing.
      if (this.#pending !== pending) return;
      this.#pending = undefined;
      if (!signed) return super.send(pending.body);
      // Through the same encoding as `fetch`: hashing `JSON.stringify` of a
      // `FormData` or `Blob` hashed `{}` rather than the bytes XHR sends, and
      // every such upload was a 403.
      if (signed.contentType && !this.#headers.has("content-type")) {
        this.setRequestHeader("content-type", signed.contentType);
      }
      this.setRequestHeader(CONTENT_SHA256, signed.hash);
      super.send(signed.body);
    }
  };
  globalThis.XMLHttpRequest[PATCHED] = true;
}
