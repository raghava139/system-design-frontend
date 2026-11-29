# Frontend Performance & Network Optimization — Interview Notes

A focused revision guide for frontend engineers (5+ years), covering the 11 networking and browser-performance topics in the requested order.

---

## 1. Critical Rendering Path (CRP)

The **Critical Rendering Path** is the sequence of steps the browser performs to convert HTML, CSS, and JavaScript into pixels on the screen.

### Rendering steps

1. **HTML parsing** → builds the DOM (Document Object Model).
2. **CSS parsing** → builds the CSSOM (CSS Object Model).
3. **DOM + CSSOM** → builds the Render Tree.
4. **Layout** → calculates element positions and dimensions.
5. **Paint** → draws pixels.
6. **Composite** → combines layers and displays the page.

### What can block rendering?

- CSS can block rendering because the browser needs CSSOM to construct the render tree.
- A classic parser-inserted JavaScript file can block HTML parsing while it downloads and executes.
- Inline classic JavaScript blocks parsing at the point where it appears.
- Inline CSS is parsed immediately.
- JavaScript modules (`type="module"`) are deferred by default.

### Why optimize CRP?

The goal is to make important above-the-fold content appear as soon as possible, especially the Largest Contentful Paint (LCP) element.

Useful optimizations:
- Reduce render-blocking CSS and JavaScript.
- Inline only small critical CSS when appropriate.
- Defer non-critical JavaScript.
- Prioritize the LCP image or font when necessary.
- Reduce server response time and unnecessary resource dependencies.

**Interview takeaway:** CRP optimization reduces delays in the browser's path from receiving HTML/CSS/JS to displaying meaningful pixels.

---

## 2. Minimize HTTP Requests

Every unnecessary request can add network, server, and processing overhead. Reduce unnecessary requests while avoiding oversized bundles.

### Techniques

- Remove unused CSS, JavaScript, fonts, images, and third-party scripts.
- Optimize images and use appropriate dimensions/formats.
- Lazy-load below-the-fold images and non-critical resources.
- Code-split JavaScript by route or feature.
- Bundle assets strategically; avoid one huge JavaScript bundle.
- Use browser and CDN caching.
- Compress text-based resources using Brotli or Gzip.
- Avoid unnecessary redirects.
- Use resource hints for critical origins and resources.

### Important HTTP version consideration

- With HTTP/1.1, browsers commonly use a limited number of parallel TCP connections per origin.
- HTTP/2 and HTTP/3 support multiplexing, allowing multiple streams over one connection.
- Therefore, fewer requests are not automatically faster with modern HTTP. Focus on removing unnecessary work and reducing transferred bytes, not blindly combining everything.

**Interview takeaway:** Minimize unnecessary requests and payloads, but balance bundling and code splitting based on the application and HTTP version.

---

## 3. Async / Defer (Asynchronous JavaScript Loading)

JavaScript can block HTML parsing. `async` and `defer` allow external scripts to download without blocking the HTML parser during the download.

### Normal script

```html
<script src="/app.js"></script>
```

- HTML parsing pauses when the parser reaches the script.
- Browser downloads the script (if it is not already available).
- Browser executes it.
- HTML parsing resumes.

### Async

```html
<script src="/analytics.js" async></script>
```

- Downloads while HTML parsing continues.
- Executes as soon as the download completes.
- Execution can pause HTML parsing.
- Execution order is not guaranteed.
- Suitable for independent scripts, such as analytics.

### Defer

```html
<script src="/app.js" defer></script>
<script src="/vendor.js" defer></script>
```

- Downloads while HTML parsing continues.
- Executes after HTML parsing is complete.
- Deferred classic scripts execute in document order.
- Executes before `DOMContentLoaded`.
- Suitable for scripts that need the parsed DOM or depend on predictable order.

### Comparison

| Behaviour | Normal classic script | `async` | `defer` |
|---|---|---|---|
| Downloads while HTML parses | No | Yes | Yes |
| Execution | Immediately when reached and downloaded | As soon as ready | After HTML parsing |
| Can interrupt parsing | Yes | Yes, during execution | Not during parsing; executes after parsing |
| Execution order | Document order | Not guaranteed | Preserved among deferred classic scripts |
| Delays `DOMContentLoaded` | Yes, if parser is waiting | It may delay it if still running | Yes, until deferred scripts execute |

Important:
- `async` and `defer` are for external classic scripts.
- They do not provide the same control for inline classic scripts.
- Module scripts (`type="module"`) are deferred by default.

**Interview takeaway:** Use `defer` for scripts that need the DOM or ordered execution; use `async` for independent scripts that can execute as soon as they are ready.

---

## 4. Avoid Redirection

A redirect makes the browser perform an additional request/response step before reaching the final resource. This can add latency.

### Example

A less efficient flow:

```text
Browser
  |
  | GET http://example.com
  v
Server
  |
  | 301 Redirect to https://example.com
  v
Browser
  |
  | GET https://example.com
  v
Server
  |
  | 200 OK
  v
Page
```

### Best practices

- Link directly to the final URL.
- Avoid redirect chains (A → B → C).
- Use HTTPS URLs directly.
- Update internal links when URLs change.
- Configure canonical URLs consistently.

### HSTS (HTTP Strict Transport Security)

HSTS tells the browser to use HTTPS for future requests to a domain.

Example response header:

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

- `max-age` specifies how long the browser remembers the policy, in seconds.
- `includeSubDomains` applies the policy to subdomains.
- Once the browser knows the HSTS policy, it upgrades future HTTP attempts to HTTPS without needing the server's HTTP redirect.
- On a first visit, protection applies only if the domain is already covered by the browser's HSTS preload list or another previously known policy.

**Interview takeaway:** Avoid unnecessary redirects because they add round trips. HSTS helps browsers use HTTPS directly on future visits.

---

## 5. Resource Hinting

Resource hints tell the browser to prepare a connection or resource earlier than it otherwise might.

### 5.1 DNS Prefetch

Resolves the domain name early. It does not establish TCP/TLS or download the resource.

```html
<link rel="dns-prefetch" href="//cdn.example.com">
```

Use when the page is likely to request resources from another domain.

### 5.2 Preconnect

Performs DNS lookup and attempts to establish the connection early (TCP and TLS for HTTPS). It does not download the resource itself.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
```

Use for important third-party origins. Avoid preconnecting to too many domains.

### 5.3 Preload

Fetches an important resource for the **current page** early.

```html
<link rel="preload" href="/hero.webp" as="image">
<link
  rel="preload"
  href="/fonts/site.woff2"
  as="font"
  type="font/woff2"
  crossorigin
>
```

Useful for:
- Likely LCP/hero image.
- Critical fonts.
- Important resources that would otherwise be discovered late.

Do not preload everything. Excessive preloads compete for bandwidth and can delay more important resources.

### 5.4 Prefetch

Fetches a resource that may be needed for a **future navigation**, usually at a low priority and subject to browser decisions.

```html
<link rel="prefetch" href="/dashboard.js" as="script">
```

- Commonly used for likely next-route resources.
- Fetches a resource; it does not render the entire future page.
- Routers and bundlers may provide route-based prefetching.
- `React.lazy(() => import("./Dashboard"))` alone does not guarantee prefetching.

### 5.5 Prerender

Prepares a likely future page in a hidden browsing context. The browser may fetch resources, execute scripts, and render the page before the user navigates to it.

Modern Speculation Rules API example:

```html
<script type="speculationrules">
{
  "prerender": [
    { "urls": ["/dashboard"] }
  ]
}
</script>
```

- More resource-intensive than prefetch.
- Useful only when the next navigation is highly predictable.
- Browser support and eligibility restrictions apply.

### Quick comparison

| Hint | What it prepares | Typical use |
|---|---|---|
| DNS prefetch | DNS lookup | Resolve a third-party domain |
| Preconnect | DNS + connection setup | Important third-party origin |
| Preload | Critical current-page resource | LCP image, font |
| Prefetch | Resource for possible future navigation | Next route's JS |
| Prerender | Likely future page | Highly predictable navigation |

Memory aid:
- **Preload** = fetch an important resource for this page.
- **Prefetch** = fetch a resource that may be needed later.
- **Prerender** = prepare a likely future page.

---

## 6. Fetch Priority

The `fetchpriority` attribute is a browser hint that indicates the relative priority of a resource fetch.

Values:
- `high`
- `low`
- `auto` (default behaviour)

### Example: prioritize an LCP image

```html
<img
  src="/hero.webp"
  alt="Hero"
  fetchpriority="high"
  loading="eager"
  width="1200"
  height="600"
>
```

### Example: lower priority for a less important image

```html
<img
  src="/below-fold.webp"
  alt="Below the fold"
  fetchpriority="low"
  loading="lazy"
>
```

### Example: resource hint

```html
<link
  rel="preload"
  href="/hero.webp"
  as="image"
  fetchpriority="high"
>
```

### Important points

- `fetchpriority` is a hint, not a guarantee that the browser will use an exact priority.
- It does not itself preload a resource.
- `loading="lazy"` controls when an image is loaded; `fetchpriority` influences its relative priority.
- Do not set `high` on many resources. Prioritizing too many resources defeats the purpose.
- A likely LCP image is a common candidate for high priority.
- Avoid lazy-loading the likely LCP image.

**Interview takeaway:** `fetchpriority` helps the browser prioritize important resources, such as the LCP image, relative to other fetches.

---

## 7. HTTP 103 Early Hints

**HTTP 103 Early Hints** is an informational response that allows the server to send resource hints before the final response (such as `200 OK`) is ready.

### How it works

1. Server sends `103 Early Hints` with `Link` headers.
2. Browser can begin preconnecting or fetching the explicitly hinted resources.
3. Server sends the final response and HTML.
4. Browser can reuse compatible resources already fetched, where applicable.

### Example

```http
HTTP/1.1 103 Early Hints
Link: </styles.css>; rel=preload; as=style
Link: </hero.webp>; rel=preload; as=image
Link: <https://fonts.googleapis.com>; rel=preconnect
```

Then the final response:

```http
HTTP/1.1 200 OK
Content-Type: text/html
```

### Node.js example

```js
import http from "node:http";

const server = http.createServer((req, res) => {
  res.writeEarlyHints({
    link: [
      "</styles.css>; rel=preload; as=style",
      "</hero.webp>; rel=preload; as=image",
      "<https://fonts.googleapis.com>; rel=preconnect"
    ]
  });

  res.writeHead(200, {
    "Content-Type": "text/html"
  });

  res.end(`
    <!doctype html>
    <html>
      <head>
        <link rel="stylesheet" href="/styles.css">
      </head>
      <body>
        <h1>Hello</h1>
        <img src="/hero.webp" alt="Hero">
      </body>
    </html>
  `);
});

server.listen(3000);
```

### Important points

- Usually configured at the server, reverse proxy, or CDN—not inside a React component.
- Only resources explicitly included in the 103 response are hinted early.
- It does not automatically apply to every `<link>` tag in the final HTML.
- It can overlap resource loading with server processing and reduce resource discovery delay.
- Browser, server, and CDN support and resource eligibility matter.

### Early Hints vs Preload

- **Preload:** The browser is told to fetch a critical resource early, usually through HTML or a link header.
- **Early Hints:** The server sends `Link` hints in a 103 response before the final response is ready.

**Interview takeaway:** HTTP 103 Early Hints lets the browser start preparing critical resources before the final HTML response arrives.

---

## 8. HTTP Upgrade Methods and HTTP/1.0 vs HTTP/1.1 vs HTTP/2 vs HTTP/3

### 8.1 HTTP Upgrade

HTTP Upgrade is a mechanism for switching protocols over an existing connection. A common HTTP/1.1 example is upgrading HTTP to WebSocket.

Client request:

```http
GET /chat HTTP/1.1
Host: example.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: random-key
Sec-WebSocket-Version: 13
```

Server response when accepted:

```http
HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
```

After the handshake, the connection uses the WebSocket protocol, enabling bidirectional communication.

Browser JavaScript:

```js
const socket = new WebSocket("wss://example.com/chat");

socket.onopen = () => {
  socket.send("Hello server");
};

socket.onmessage = (event) => {
  console.log(event.data);
};
```

Important:
- `Upgrade` names the protocol the client wants to switch to.
- `Connection: Upgrade` indicates the connection-level upgrade request.
- `101 Switching Protocols` means the server accepted the switch.
- HTTP Upgrade is different from HTTP 103 Early Hints.
- WebSockets over HTTP/2 and HTTP/3 use extended CONNECT rather than the HTTP/1.1 `101` handshake.

### 8.2 HTTP version comparison

| Feature | HTTP/1.0 | HTTP/1.1 | HTTP/2 | HTTP/3 |
|---|---|---|---|---|
| Standardized | 1996 | 1997 | 2015 | 2022 |
| Transport | TCP | TCP | TCP | QUIC over UDP |
| Message format | Text-based | Text-based | Binary framing | Binary framing |
| Persistent connections | No by default | Yes | Yes | Yes |
| Multiplexing | No | No | Yes | Yes |
| Header compression | No standard mechanism | No standard mechanism | HPACK | QPACK |
| Request pipelining | No | Supported, rarely used | Not needed | Not needed |
| TCP-level HOL across streams | N/A (separate connections by default) | Connection-level effects | Yes | No TCP; QUIC avoids cross-stream transport HOL |

### HTTP/1.0

- A separate TCP connection was generally used for each request by default.
- Repeated connection setup created overhead.
- Persistent connections were not the default.

### HTTP/1.1

- Introduced persistent connections (`keep-alive` by default).
- Multiple requests can reuse a TCP connection.
- Supports pipelining, but responses must be returned in order, limiting its usefulness.
- Browsers commonly open multiple connections per origin for parallel downloads.

### HTTP/2

Major features:
1. **Multiplexing:** Multiple streams share one TCP connection.
2. **Binary framing:** Messages are divided into binary frames.
3. **HPACK:** Compresses HTTP headers.
4. **Stream prioritization:** Allows relative prioritization of resources.

Limitation:
- TCP-level head-of-line (HOL) blocking remains. Packet loss can delay delivery of data across multiple HTTP/2 streams on the same TCP connection.

### HTTP/3

Major features:
1. Uses QUIC over UDP instead of TCP.
2. Supports multiple independent streams.
3. Uses QPACK for header compression.
4. QUIC integrates transport security using TLS 1.3.
5. Avoids TCP-level head-of-line blocking between independent streams.
6. Supports connection migration and can reduce connection setup latency.

If packet loss affects one QUIC stream, other independent streams can continue progressing, subject to congestion control and available network capacity.

### Multiplexing

- HTTP/1.1: No true multiplexing on a single connection.
- HTTP/2: Multiple streams are interleaved over one TCP connection.
- HTTP/3: Multiple streams run over QUIC, with independent stream delivery.

### Head-of-line blocking

HOL blocking occurs when earlier blocked data prevents later data from being processed or delivered.

- HTTP/1.1 pipelining can experience application-level response-order blocking.
- HTTP/2 can experience TCP-level HOL blocking because all streams share one ordered TCP byte stream.
- HTTP/3 avoids cross-stream transport HOL blocking because QUIC streams are independently delivered.

**Interview question: Why HTTP/3 when HTTP/2 already supports multiplexing?**

HTTP/2 multiplexes streams over TCP. A lost TCP packet can delay data for all streams on that connection. HTTP/3 uses QUIC, which provides independent stream delivery and avoids this TCP-level cross-stream blocking.

---

## 9. Compression — Brotli / Gzip

Compression reduces the amount of data transferred between browser and server.

Two categories matter:

1. **Content/body compression:** Compresses response bodies such as HTML, CSS, JavaScript, and JSON.
2. **Header compression:** Compresses HTTP request and response headers.

### Gzip

- Widely supported general-purpose compression.
- Often offers fast compression and decompression.
- Commonly used for text-based web assets.

### Brotli

- Modern compression format.
- Often provides better compression ratios for web text assets such as HTML, CSS, and JavaScript.
- Compression cost depends on the selected quality level.

### Gzip vs Brotli

| Feature | Gzip | Brotli |
|---|---|---|
| Compression | Good | Often better for web text |
| Compression speed | Generally fast | Depends on quality; high levels can cost more CPU |
| Common use | General web compression | HTML, CSS, JS, and text assets |
| Browser support | Excellent | Excellent |

Actual compression ratio depends on content and settings.

### Example request

```http
GET /app.js HTTP/1.1
Accept-Encoding: gzip, br
```

`Accept-Encoding` advertises encodings the browser can accept.

### Example response

```http
HTTP/1.1 200 OK
Content-Encoding: br
Content-Type: application/javascript
```

`Content-Encoding: br` means the response body is Brotli-compressed. The browser decompresses it automatically.

**Interview takeaway:** Gzip and Brotli compress response bodies; Brotli often achieves better compression for web text assets.

---

## 10. HTTP Caching — Cache-Control and Validators

Caching stores previously downloaded resources so they can be reused instead of downloaded again.

Benefits:
- Faster page loads.
- Fewer network transfers.
- Reduced bandwidth.
- Reduced server load.

Important caching headers:
1. `Cache-Control`
2. `Expires`
3. `ETag`
4. `Last-Modified`

### 10.1 Cache-Control

`Cache-Control` defines caching policy: whether a response can be stored, how long it remains fresh, and whether it must be revalidated.

Example:

```http
Cache-Control: public, max-age=3600
```

The response can be stored by shared and private caches and reused while fresh for 3600 seconds (one hour).

Important directives:

| Directive | Meaning |
|---|---|
| `max-age=3600` | Fresh for 3600 seconds |
| `no-cache` | May be stored, but must be successfully revalidated before reuse |
| `no-store` | Do not store the response |
| `public` | Shared caches may store the response |
| `private` | Intended for private caches, not shared caches |
| `must-revalidate` | Once stale, must be revalidated before reuse |
| `s-maxage` | Freshness lifetime for shared caches; takes precedence over `max-age` for them |
| `immutable` | Indicates the representation will not change while fresh |

**Critical difference:**
- `no-cache` does not mean “do not cache.” It means revalidate before reuse.
- `no-store` means do not store the response.

### 10.2 Expires

`Expires` provides an absolute date/time after which the response is stale.

```http
Expires: Sun, 15 Nov 2026 12:00:00 GMT
```

- The browser can reuse the response while it is fresh.
- It uses an absolute date, so clock differences can be an issue.
- When both `Cache-Control: max-age` and `Expires` are present, `max-age` takes precedence.

### 10.3 ETag

`ETag` is a validator identifying a particular version of a resource.

First response:

```http
HTTP/1.1 200 OK
Cache-Control: no-cache
ETag: "abc123"

console.log("Hello");
```

The browser stores the response body and ETag.

On a later request:

```http
GET /app.js HTTP/1.1
If-None-Match: "abc123"
```

If unchanged, the server responds:

```http
HTTP/1.1 304 Not Modified
ETag: "abc123"
```

The browser reuses its stored response body. A `304` response does not send the resource body again.

If changed, the server returns `200 OK` with the new representation and validator.

### 10.4 Last-Modified

`Last-Modified` tells the client when the server believes the representation was last modified.

First response:

```http
HTTP/1.1 200 OK
Cache-Control: no-cache
Last-Modified: Sat, 14 Nov 2026 10:00:00 GMT
```

A later conditional request:

```http
GET /app.js HTTP/1.1
If-Modified-Since: Sat, 14 Nov 2026 10:00:00 GMT
```

If unchanged, the server returns:

```http
HTTP/1.1 304 Not Modified
```

Otherwise, it returns `200 OK` with the updated resource.

### ETag vs Last-Modified

| Feature | ETag | Last-Modified |
|---|---|---|
| Based on | Resource validator/version | Modification timestamp |
| Request validator | `If-None-Match` | `If-Modified-Since` |
| Response header | `ETag` | `Last-Modified` |
| Precision | Can distinguish versions even within the same second | HTTP date precision is generally one second |
| Purpose | Validate whether representation changed | Validate whether representation changed |

When both validators are sent, `If-None-Match` takes precedence over `If-Modified-Since`.

### 10.5 Freshness vs validation

**Freshness caching:**
- Browser has a fresh cached response.
- It reuses the response without contacting the server.
- Example: `Cache-Control: max-age=3600`.

**Validation caching:**
- Cached response is stale or policy requires validation.
- Browser sends a conditional request.
- Server returns `304 Not Modified` if unchanged, or `200 OK` with a new body if changed.
- Validators include ETag and Last-Modified.

### Complete caching flow

**First visit:**
1. Browser requests `/app.js`.
2. Server responds `200 OK`, with content and caching headers such as `Cache-Control` and `ETag`.
3. Browser stores the response.

**Second visit while fresh:**
- Browser reuses the cached response.
- No request to the origin server is needed.

**After the response becomes stale:**
1. Browser sends a conditional request, such as `If-None-Match`.
2. Server checks the validator.
3. If unchanged, server returns `304 Not Modified`.
4. Browser reuses its cached body.
5. If changed, server returns `200 OK` with the new body.

### Practical caching examples

**Hashed static assets:**

```http
Cache-Control: public, max-age=31536000, immutable
```

Suitable for versioned filenames such as `app.a82f31.js`, assuming the filename changes whenever the content changes.

**HTML that should be checked for updates:**

```http
Cache-Control: no-cache
```

This allows the browser to store the HTML but revalidate it before reuse.

**Sensitive response that must not be stored:**

```http
Cache-Control: no-store
```

Use when the response should not be stored by caches.

---

## 11. Caching Using a Service Worker

A **Service Worker** is a JavaScript file that runs separately from the page and can intercept network requests. It can use the Cache Storage API to store and serve resources, enabling custom caching strategies and offline experiences.

A service worker is not the same as the browser's normal HTTP cache:
- **HTTP cache:** Primarily controlled by HTTP caching headers and browser policy.
- **Service Worker Cache Storage:** Programmatically controlled by service worker code.

### Service worker lifecycle

1. **Register:** The page registers the service worker.
2. **Install:** The service worker can pre-cache required assets.
3. **Activate:** It becomes active and can clean up old caches.
4. **Fetch:** It can intercept eligible page requests and decide whether to use cache or network.

### Register from the page

```js
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("/service-worker.js");
      console.log("Service worker registered:", registration.scope);
    } catch (error) {
      console.error("Service worker registration failed:", error);
    }
  });
}
```

### Example service worker

```js
const CACHE_NAME = "app-cache-v1";

const APP_SHELL = [
  "/",
  "/index.html",
  "/styles.css",
  "/app.js"
];

// Install: pre-cache the app shell.
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(APP_SHELL);
    })
  );
});

// Activate: remove older versions of this app's cache.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name.startsWith("app-cache-") && name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
});

// Fetch: cache-first example for same-origin GET requests.
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(request);
    })
  );
});
```

This is a small teaching example. A production service worker should handle failed network requests, cache versioning carefully, and choose strategies appropriate to each resource. The sample cache-first handler does not automatically add successful network responses to the cache.

### Common caching strategies

#### 1. Cache First

Try the cache first; if there is no match, use the network.

```js
const cached = await caches.match(request);

if (cached) {
  return cached;
}

return fetch(request);
```

Good for:
- Versioned static assets.
- App shell resources that change infrequently.

#### 2. Network First

Try the network first; if it fails, fall back to cache.

```js
try {
  return await fetch(request);
} catch {
  return (await caches.match(request)) ||
    new Response("Offline", {
      status: 503,
      headers: { "Content-Type": "text/plain" }
    });
}
```

Good for:
- Data that should be fresh when online.
- Some frequently updated content.

#### 3. Stale While Revalidate

Return cached content immediately if available, while fetching an updated response for the next visit.

```js
const cachedResponse = await caches.match(request);

const networkPromise = fetch(request).then(async (response) => {
  if (response.ok) {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response.clone());
  }

  return response;
});

return cachedResponse || networkPromise;
```

Good for:
- Content where a fast response matters and slightly stale data is acceptable.

This simplified example starts the network request, but production code should ensure the update work is kept alive appropriately using the service worker event's `waitUntil()`.

### Service Worker vs HTTP Cache

| Feature | HTTP Cache | Service Worker Cache Storage |
|---|---|---|
| Controlled by | Browser and HTTP caching headers | Developer-written service worker code |
| API | Browser-managed | Cache Storage API |
| Custom strategies | Limited to HTTP cache semantics | Cache-first, network-first, stale-while-revalidate, etc. |
| Offline support | Not a complete offline strategy by itself | Can explicitly serve cached resources offline |
| Typical use | Reuse fresh HTTP responses | Custom offline and application caching |

### Important points

- Service workers require a secure context (HTTPS), with `localhost` treated as secure for development.
- Service workers are scoped; by default, their script location affects the scope they can control.
- They can intercept requests from controlled clients.
- Cache Storage is separate from the normal HTTP cache.
- Cache entries do not automatically expire just because an HTTP `max-age` value has passed; service worker code should manage its own cache lifecycle and freshness rules.
- Do not cache every response indiscriminately. Be careful with personalized, authenticated, and sensitive data.
- Provide cache versioning and cleanup so old assets do not remain indefinitely.

**Interview takeaway:** A service worker can intercept network requests and use Cache Storage to implement custom strategies such as cache-first, network-first, and stale-while-revalidate, enabling faster repeat visits and offline support.

---

# Final Interview Revision Sheet

| # | Topic | Remember |
|---:|---|---|
| 1 | Critical Rendering Path | DOM → CSSOM → Render Tree → Layout → Paint → Composite |
| 2 | Minimize HTTP requests | Remove unnecessary requests and bytes; bundle strategically |
| 3 | Async / Defer | `async`: execute when ready; `defer`: execute after parsing, in order |
| 4 | Avoid redirects | Redirects add round trips; link to final URLs; HSTS helps enforce HTTPS |
| 5 | Resource hints | DNS prefetch, preconnect, preload, prefetch, prerender |
| 6 | Fetch Priority | `fetchpriority="high"` can prioritize the LCP image |
| 7 | Early Hints | HTTP 103 sends resource hints before the final response |
| 8 | HTTP versions / Upgrade | HTTP/2 multiplexes over TCP; HTTP/3 uses QUIC; HTTP/1.1 can upgrade to WebSocket |
| 9 | Compression | Brotli/Gzip compress response bodies |
| 10 | HTTP caching | Cache-Control controls policy; ETag/Last-Modified validate |
| 11 | Service Worker caching | Intercepts requests and uses Cache Storage for custom strategies/offline support |

## High-Priority Interview Questions

1. Explain the Critical Rendering Path and how you optimize it.
2. How do you reduce HTTP requests without creating a huge bundle?
3. What is the difference between `async` and `defer`?
4. Why do redirects affect performance? What is HSTS?
5. Compare DNS prefetch, preconnect, preload, prefetch, and prerender.
6. What is `fetchpriority`? How would you use it for an LCP image?
7. What is HTTP 103 Early Hints? Where is it configured?
8. Compare HTTP/1.0, HTTP/1.1, HTTP/2, and HTTP/3.
9. What is HTTP Upgrade? Explain the WebSocket handshake.
10. What is multiplexing and head-of-line blocking?
11. Compare Brotli and Gzip.
12. What is the difference between `no-cache` and `no-store`?
13. Explain ETag and Last-Modified validation.
14. What is the difference between a fresh cache hit and a `so304 Not Modified` response?
15. How would you configure caching for hashed JS/CSS assets and HTML?
16. What is a service worker, and how does its lifecycle work?
17. Compare cache-first, network-first, and stale-while-revalidate.
18. How is Service Worker Cache Storage different from the browser HTTP cache?

## Suggested Study Priority

**Must know**
- Critical Rendering Path.
- Reducing requests and optimizing images/assets.
- `async` vs `defer`.
- Resource hints and fetch priority.
- HTTP/1.1 vs HTTP/2 vs HTTP/3.
- Cache-Control, ETag, Last-Modified, `no-cache` vs `no-store`.
- Service worker lifecycle and caching strategies.

**Know well**
- HSTS and redirects.
- HTTP 103 Early Hints.
- Brotli vs Gzip.
- WebSocket upgrade handshake.

**Good to know**
- Prerender and Speculation Rules.
- Detailed HPACK/QPACK internals.
- Service worker update and cache-versioning edge cases.

> **Study tip:** For each topic, be ready to explain (1) what problem it solves, (2) how it works, (3) when you would use it in a real frontend application, and (4) what trade-offs it introduces.

read the md and write the plain notepad for simple text view for future rembere notes last minute interview