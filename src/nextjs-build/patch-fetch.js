// Patch `fetch`, `XMLHttpRequest` and `navigator.sendBeacon` to add the
// `x-amz-content-sha256` header to same-origin requests that carry a body,
// whatever the method, and to bodiless POST and PUT (see `needsHash`).
// Required by `NextjsGlobalFunctions`, whose
// server is a Lambda Function URL with `AuthType: AWS_IAM` behind a CloudFront
// origin access control: CloudFront signs the origin request with SigV4 but will
// not hash a request body, and Lambda rejects unsigned payloads. Without this
// header every server action, form submission and route handler sent a body is
// answered `403 InvalidSignatureException` before it reaches Next.js.
//
// A DELETE *with a body* is rejected whatever is sent here (measured: the
// body's hash, the empty hash, `UNSIGNED-PAYLOAD` and no header all 403), so
// it can't be fixed from the client. It is still signed like any other body,
// read first where it has to be, except that in Firefox a DELETE `Request` is
// not read to find out whether it has one (see `signFetchOrThrow`).
//
// Some requests can't be signed from here, and the README's Limitations list
// them rather than this patch working around them: anything sent before this
// runs (a native form POST before hydration), a body that can only be read
// asynchronously where the request can't wait for it (a synchronous XHR or a
// `sendBeacon` with a `Blob` or `FormData` body, or in Firefox a `keepalive`
// fetch of a `Request` with its own body), and an XHR `Document` body.
// A `keepalive` fetch with such a body waits to be signed, so it may not go
// out at all if the page unloads first.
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

const EMPTY_HASH_BYTES = new Uint8Array(0);

// Set on the wrappers below, so that a second copy of this file sharing the
// global scope leaves them in place instead of wrapping them again:
// `patchFetchInClientJs` prepends it to every entrypoint chunk, and a page can
// load more than one.
// The top-level declarations need no IIFE of their own to coexist: esbuild
// bundles this file into one (see `.projenrc.ts`), and that is what ships.
const PATCHED = Symbol.for("cdk-nextjs:patch-fetch");

// Whether a same-origin request with this (upper-cased) method gets the
// header. The one rule for `fetch`, `XMLHttpRequest` and `sendBeacon`:
//
// - Any method but GET and HEAD (which can't carry a body) when there is a
//   body.
// - With no body (or an empty string), only POST and PUT, with the empty hash:
//   AWS documents those two as needing the header. Other bodiless requests
//   are left exactly as they were, since CloudFront signs them itself.
function needsHash(method, bodiless) {
  if (method === "GET" || method === "HEAD") return false;
  return !bodiless || method === "POST" || method === "PUT";
}

// Whether a request to `url` goes to this app. Origin, not hostname: the same
// host on another port is another server, which has to allow the header in its
// CORS preflight. Resolved as `fetch` and XHR resolve it, against the
// document's base URL, which a `<base href>` can move off `location`.
function isSameOrigin(url) {
  const base = globalThis.document?.baseURI ?? location.href;
  return new URL(url, base).origin === location.origin;
}

// Whether `value` is one of `types`, by its brand rather than `instanceof`,
// so that a body made in another realm (a same-origin iframe's `Blob`) is
// still known.
function is(value, ...types) {
  const tag = Object.prototype.toString.call(value).slice(8, -1);
  return types.includes(tag);
}
const isBlob = (body) => is(body, "Blob", "File");
const isBuffer = (body) => is(body, "ArrayBuffer") || ArrayBuffer.isView(body);

// The exact bytes a body is sent as, when they can be had without waiting,
// which is what the hash has to cover; `undefined` for a `Blob`, `FormData` or
// stream, which only `readBody` can read. Anything that is not a string,
// buffer or `URLSearchParams` is sent stringified, so hash what it stringifies
// to.
function syncBytes(body) {
  if (isBlob(body) || is(body, "FormData", "ReadableStream")) return undefined;
  if (typeof body === "string") return new TextEncoder().encode(body);
  if (is(body, "ArrayBuffer")) return new Uint8Array(body);
  if (ArrayBuffer.isView(body)) {
    // A typed array or `DataView` is sent as the bytes it views.
    return new Uint8Array(body.buffer, body.byteOffset, body.byteLength);
  }
  return new TextEncoder().encode(String(body));
}

// Read a `Blob`, `FormData` or `ReadableStream` body. `body` is what to send
// in its place, and `contentType` the header that has to go with it:
//
// - A `FormData` is encoded here, so that its boundary is known, and the
//   encoding replaces it. Its content type has to be sent, not the caller's:
//   a boundary the caller set can't match one generated here.
// - A stream can only be read once, so the bytes read replace it. It is read
//   to its end before anything is sent, so a stream that never closes is never
//   sent (see the README). A Function URL buffers the request body before it
//   invokes the function anyway, so no streaming upload is lost.
async function readBody(body) {
  if (isBlob(body)) {
    return { bytes: new Uint8Array(await body.arrayBuffer()), body };
  }
  // Via `Response`, so a `FormData`'s File/Blob parts survive as bytes.
  const encoded = new Response(body);
  const bytes = new Uint8Array(await encoded.arrayBuffer());
  return {
    bytes,
    body: bytes,
    contentType: is(body, "FormData")
      ? (encoded.headers.get("content-type") ?? undefined)
      : undefined,
  };
}

// A body whose bytes are already in hand but whose request waits on
// `sha256Async`. The real `fetch` and `send` take a body as it is when called,
// so a caller may change it straight after; send a copy of it as it was
// hashed, of the same kind, so it keeps its content type.
function deferredBody(body, bytes) {
  if (isBuffer(body)) {
    const copy = bytes.slice();
    return { bytes: copy, body: copy };
  }
  if (typeof body === "string") return { bytes, body };
  if (is(body, "URLSearchParams")) {
    return { bytes, body: new URLSearchParams(String(body)) };
  }
  return { bytes, body: String(body) };
}

// `input`, if it is a `Request`, from this realm or another (a same-origin
// iframe's).
function asRequest(input) {
  return input instanceof Request || is(input, "Request") ? input : undefined;
}

// The signal a `fetch(input, init)` follows: `init`'s, where it sets one
// (`null` included, which detaches it from the input's), else the
// `Request`'s own.
function signalOf(input, init) {
  if (init?.signal !== undefined) return init.signal;
  return asRequest(input)?.signal;
}

// `promise`, unless `signal` aborts first: the real `fetch` rejects with the
// signal's reason however far it got.
function abortable(promise, signal) {
  if (!signal) return promise;
  const reason = () =>
    ("reason" in signal ? signal.reason : undefined) ??
    new DOMException("The operation was aborted.", "AbortError");
  if (signal.aborted) return Promise.reject(reason());
  return new Promise((resolve, reject) => {
    const onAbort = () => reject(reason());
    signal.addEventListener("abort", onAbort, { once: true });
    promise
      .then(resolve, reject)
      .finally(() => signal.removeEventListener("abort", onAbort));
  });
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
    return signFetchOrThrow(input, init);
  } catch (error) {
    return Promise.reject(error);
  }
}

function signFetchOrThrow(input, init) {
  // A `Request` carries its own method, headers and body, which `init`
  // overrides only where it sets them: `fetch(new Request(url, { method:
  // "POST", body }))` has no `init` at all.
  const request = asRequest(input);
  const method = String(init?.method ?? request?.method ?? "GET").toUpperCase();
  // A `null` body in `init` leaves a `Request`'s own in place.
  const body = init?.body;
  // Firefox has no `Request.body`, so there a `Request` that may carry a body
  // has to be read to tell. Not where waiting on the read costs more than it
  // gains: a `keepalive` request, which may be sent as the page unloads (so
  // it goes out at once, as bodiless), and a DELETE, which a body makes a 403
  // whatever is sent (see the top of this file).
  const unknownBody =
    request !== undefined &&
    !("body" in request) &&
    // `fetch` takes any `init.keepalive` it is given, `null` as false.
    !(init?.keepalive !== undefined
      ? Boolean(init.keepalive)
      : request.keepalive) &&
    !["GET", "HEAD", "DELETE"].includes(method);
  const bodyFromRequest =
    body == null &&
    request !== undefined &&
    (request.body != null || unknownBody);
  const bodiless = !bodyFromRequest && (body == null || body === "");
  if (
    !needsHash(method, bodiless) ||
    !isSameOrigin(request ? request.url : String(input))
  ) {
    return originalFetch(input, init);
  }
  const headers = new Headers(init?.headers ?? request?.headers);
  const changes = { headers };
  if (request) {
    // Any `init` given with a `Request` resets its referrer and referrer
    // policy (Fetch's `Request` constructor), so carry its own over where
    // `init` doesn't set them.
    if (init?.referrer === undefined) changes.referrer = request.referrer;
    if (init?.referrerPolicy === undefined) {
      changes.referrerPolicy = request.referrerPolicy;
    }
  }
  // A `no-cors` request drops every header that isn't CORS-safelisted, ours
  // included, without an error. A same-origin request gains nothing from
  // `no-cors`, so send it as `cors`, which for this origin needs no preflight
  // (though a redirect to another origin then needs that origin's CORS).
  const noCors = (init?.mode ?? request?.mode) === "no-cors";
  if (noCors) changes.mode = "cors";
  // The caller hashed the body itself: theirs is the one to send, though not
  // as `no-cors`, which would drop it.
  if (headers.has(CONTENT_SHA256)) {
    return originalFetch(input, noCors ? withInit(init, changes) : init);
  }

  const bytes = bodyFromRequest
    ? undefined
    : bodiless
      ? EMPTY_HASH_BYTES
      : syncBytes(body);
  // A body of no bytes (an empty buffer) is bodiless too.
  if (bytes?.length === 0 && !needsHash(method, true)) {
    return originalFetch(input, init);
  }
  if (!bytes || bytes.length > SYNC_HASH_LIMIT) {
    // Taken now, as the real `fetch` takes `init` when it is called: the
    // caller may change it for another request before this one is signed.
    const sent =
      init === undefined
        ? undefined
        : withInit(
            init,
            init.headers === undefined
              ? {}
              : { headers: new Headers(init.headers) },
          );
    let read;
    if (bodyFromRequest) {
      // Read from a clone, so the request's own body is still there to send.
      read = request
        .clone()
        .arrayBuffer()
        .then((buffer) => ({ bytes: new Uint8Array(buffer) }));
    } else {
      read = bytes ? deferredBody(body, bytes) : readBody(body);
    }
    return signAsync(input, sent, changes, read, method);
  }
  // Hashed and sent in the caller's own task: see `sha256Sync`.
  headers.set(CONTENT_SHA256, sha256Sync(bytes));
  return originalFetch(input, withInit(init, changes));
}

// Sign and send once `read` has the body's bytes, and the `body` to send in
// place of the original if it can't be sent as-is (see `readBody`).
async function signAsync(input, init, changes, read, method) {
  const signal = signalOf(input, init);
  const { bytes, body, contentType } = await abortable(
    Promise.resolve(read),
    signal,
  );
  // A body read here (a stream, a `FormData`) can't be sent again, so the
  // bytes read go in its place.
  const replaced = body !== undefined && body !== init?.body;
  // No bytes, once read (an empty `Blob` or stream, or a `Request` read only
  // to tell in Firefox, or built with an empty body): bodiless, as an
  // `init.body` of "" is.
  if (bytes.length === 0 && !needsHash(method, true)) {
    return originalFetch(input, replaced ? withInit(init, { body }) : init);
  }
  let hash;
  try {
    hash = await sha256Async(bytes);
  } catch {
    // No digest: send it unsigned, to fail as it would unpatched.
    if (!replaced) return originalFetch(input, init);
  }
  if (signal?.aborted) return abortable(Promise.resolve(), signal);
  if (contentType) changes.headers.set("content-type", contentType);
  if (hash) changes.headers.set(CONTENT_SHA256, hash);
  if (replaced) changes.body = body;
  return originalFetch(input, withInit(init, changes));
}

if (!originalFetch[PATCHED]) {
  signedFetch[PATCHED] = true;
  globalThis.fetch = signedFetch;
}

// `navigator.sendBeacon` can't carry a header at all, so a same-origin beacon
// is sent as the `keepalive` POST it is, with the header: the same method,
// body, content type and credentials, and it still outlives the page. Only a
// body that can be hashed in the caller's task qualifies, as the page may be
// gone by the next one; a `Blob` or `FormData` beacon goes to the real
// `sendBeacon`, unsigned. So does every beacon in a browser without `keepalive` fetches
// (Firefox before 133), where the fetch would be cancelled with the page.
// Unlike the real `sendBeacon`, this can't tell when the browser's 64 KiB
// keepalive quota is used up, so it reports `true` for a beacon the browser
// then drops.
const nav = globalThis.navigator;
if (typeof nav?.sendBeacon === "function" && !nav.sendBeacon[PATCHED]) {
  const originalSendBeacon = nav.sendBeacon;
  const supportsKeepalive = "keepalive" in Request.prototype;
  const signedSendBeacon = function sendBeacon(url, data) {
    const bytes =
      supportsKeepalive && isSameOrigin(url)
        ? data == null
          ? EMPTY_HASH_BYTES
          : syncBytes(data)
        : undefined;
    if (!bytes || bytes.length > SYNC_HASH_LIMIT) {
      return originalSendBeacon.call(nav, url, data);
    }
    originalFetch(url, {
      method: "POST",
      body: data ?? undefined,
      headers: { [CONTENT_SHA256]: sha256Sync(bytes) },
      keepalive: true,
      credentials: "include",
    }).catch(() => {});
    return true;
  };
  signedSendBeacon[PATCHED] = true;
  nav.sendBeacon = signedSendBeacon;
}

// Patch `XMLHttpRequest`, where there is one (a service worker has none). Its
// prototype is patched in place, rather than the constructor replaced, so the
// patch holds however the request is constructed: monitoring agents (New
// Relic's browser agent, pace.js) swap in a constructor that returns a native
// `XMLHttpRequest`, which a replaced constructor's methods never reach. State
// is kept per request in `requests`, for the same reason.
const XHR = globalThis.XMLHttpRequest;
if (typeof XHR === "function" && !XHR.prototype.send[PATCHED]) {
  const proto = XHR.prototype;
  const { open, send, setRequestHeader, abort } = proto;
  const OPENED = 1;
  // Per request, since its last `open`: `method`; `sameOrigin`; `async`;
  // `headers`, the lower-cased names the caller set (XHR appends a second
  // value to a header rather than replacing it, so setting one the caller
  // already has would send `<theirs>, <ours>`); `pending`, a send waiting on
  // its body to be hashed; and `sent`, once the real `send` has run. While a
  // send is pending, `send` and `setRequestHeader` throw as they would after
  // a real send; the `withCredentials` setter does not, and still applies.
  const requests = new WeakMap();

  const alreadySent = () =>
    new DOMException(
      "The object's state must be OPENED and send() not yet called.",
      "InvalidStateError",
    );

  const realSend = (xhr, state, body) => {
    const result = send.call(xhr, body);
    if (state) state.sent = true;
    return result;
  };

  const sendSigned = async (xhr, state, pending, read) => {
    let signed;
    try {
      const result = await read;
      signed = { ...result, hash: await sha256Async(result.bytes) };
    } catch {
      // Unreadable: send it as it is, to fail as it would unpatched.
    }
    // Re-opened or aborted while hashing.
    if (requests.get(xhr) !== state || state.pending !== pending) return;
    state.pending = undefined;
    if (!signed) return realSend(xhr, state, pending.body);
    // No bytes, once read (an empty `Blob`): bodiless.
    if (signed.bytes.length === 0 && !needsHash(state.method, true)) {
      return realSend(xhr, state, signed.body);
    }
    // A content type the caller set can't be replaced, as XHR would append
    // ours to it. Theirs goes out, as it would unpatched, where a `FormData`
    // body under a caller-set `multipart/form-data` has no boundary the
    // server can match either.
    if (signed.contentType && !state.headers.has("content-type")) {
      xhr.setRequestHeader("content-type", signed.contentType);
    }
    xhr.setRequestHeader(CONTENT_SHA256, signed.hash);
    return realSend(xhr, state, signed.body);
  };

  proto.open = function (method, url) {
    // Set before the real `open`, which fires `readystatechange` with the
    // request already OPENED: a handler that sends from there must find this
    // request's state. A throwing `open` (a bad URL or a forbidden method)
    // puts the earlier state back, leaving the request as it was.
    const previous = requests.get(this);
    let sameOrigin = false;
    try {
      sameOrigin = isSameOrigin(url);
    } catch {
      // A bad URL: the real `open` throws its own error for it.
    }
    requests.set(this, {
      method: String(method).toUpperCase(),
      sameOrigin,
      // An omitted `async` is true; an explicit `undefined` is false.
      async: arguments.length < 3 || Boolean(arguments[2]),
      headers: new Set(),
    });
    try {
      return open.apply(this, arguments);
    } catch (error) {
      if (previous) requests.set(this, previous);
      else requests.delete(this);
      throw error;
    }
  };

  proto.setRequestHeader = function (name, value) {
    // Sent, as far as the caller knows, so too late, as it is natively.
    if (requests.get(this)?.pending) throw alreadySent();
    setRequestHeader.call(this, name, value);
    requests.get(this)?.headers.add(String(name).toLowerCase());
  };

  proto.abort = function () {
    // To the caller the request was sent, so it is owed the events an abort
    // fires (`abort`, `loadend`), which an abort before the real `send` would
    // not fire. Send it, then abort it at once.
    const state = requests.get(this);
    const pending = state?.pending;
    if (pending) {
      state.pending = undefined;
      realSend(this, state, pending.body);
    }
    return abort.call(this);
  };

  proto.send = function (body) {
    const state = requests.get(this);
    if (state?.pending) throw alreadySent();
    const bodiless = body == null || body === "";
    if (
      !state ||
      // Already sent, or not open: the real `send` throws, as it should.
      state.sent ||
      this.readyState !== OPENED ||
      !state.sameOrigin ||
      !needsHash(state.method, bodiless) ||
      state.headers.has(CONTENT_SHA256) ||
      // An XHR `Document` body is serialized by rules too involved to
      // reproduce here, so it goes out unsigned (see the README).
      body?.nodeType === 9
    ) {
      return realSend(this, state, body);
    }
    // XHR has no stream bodies: it sends a stream stringified, as any other
    // object, so hash it that way rather than read it.
    const bytes = bodiless
      ? EMPTY_HASH_BYTES
      : syncBytes(is(body, "ReadableStream") ? String(body) : body);
    // A body of no bytes (an empty buffer) is bodiless too.
    if (bytes?.length === 0 && !needsHash(state.method, true)) {
      return realSend(this, state, body);
    }
    if (bytes && (bytes.length <= SYNC_HASH_LIMIT || !state.async)) {
      this.setRequestHeader(CONTENT_SHA256, sha256Sync(bytes));
      return realSend(this, state, body);
    }
    // A synchronous request can't wait for a `Blob` or `FormData` to be read,
    // so it goes out unsigned (see the README).
    if (!state.async) return realSend(this, state, body);
    const pending = { body };
    state.pending = pending;
    void sendSigned(
      this,
      state,
      pending,
      bytes ? deferredBody(body, bytes) : readBody(body),
    );
  };

  proto.send[PATCHED] = true;
}
