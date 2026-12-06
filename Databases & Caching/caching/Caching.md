# Frontend Interview Notes
## Caching, Service Workers, API Caching & State Management

---

# 1. Caching — Overview

**Caching** means temporarily storing data or resources so they can be reused instead of repeatedly fetching or computing them.

### Why do we use caching?

- Reduce repeated network requests.
- Improve page and API response times.
- Reduce server load and bandwidth usage.
- Improve user experience, including on slower networks.

### Common caching layers in frontend applications

| Cache type | What it stores | Managed by |
|---|---|---|
| HTTP Cache | HTTP responses such as JS, CSS, images, fonts, and eligible API responses | Browser |
| Service Worker Cache | Responses explicitly stored using the Cache API | Developer |
| Application/API Cache | API data such as products, users, and orders | Libraries |
| In-Memory Cache | Data held in JavaScript memory | Application |
| LocalStorage | Key-value data | Browser |
| SessionStorage | Session-scoped key-value data | Browser |
| IndexedDB | Larger structured client-side data | Browser |

These caching layers can coexist.

---

# 2. HTTP Caching

**HTTP caching** is the browser's mechanism for storing HTTP responses and reusing them according to caching rules supplied by the server.

It can cache:

- Frontend resources: HTML, JavaScript, CSS, images, and fonts.
- API responses: for example, product-list responses, when caching policies allow it.

## Important HTTP headers

| Header | Purpose |
|---|---|
| `Cache-Control` | Defines caching rules and freshness duration |
| `Expires` | Gives an absolute expiration date/time |
| `ETag` | Identifies a particular version of a resource |
| `Last-Modified` | Gives the date/time the resource was last modified |

## Cache-Control examples

### max-age

```http
Cache-Control: max-age=3600
```

The response is considered fresh for 3600 seconds (one hour).

### no-cache

```http
Cache-Control: no-cache
```

The browser may store the response, but must revalidate it with the server before reusing it.

### no-store

```http
Cache-Control: no-store
```

The response should not be stored in an HTTP cache.

**Important:**

- `no-cache` does not mean don't store.
- `no-store` means don't store.

## Freshness and revalidation

- **Freshness:** Determines when a cached response can be reused without checking with the server.
- **Revalidation:** Checks with the server whether a stored response is still current.

`Cache-Control: max-age` controls freshness.

`ETag` and `Last-Modified` are validators used during revalidation.

## ETag flow

Suppose the browser previously downloaded a product page with:

```http
ETag: "version-123"
```

When the response becomes stale, the browser can send:

```http
If-None-Match: "version-123"
```

The server checks whether the resource has changed.

- If unchanged: server responds `304 Not Modified`.
- If changed: server responds `200 OK` with the latest response body.

### 304 Not Modified

The server does not resend the response body. The browser reuses its cached body.

### 200 OK

The server sends the latest response body.

## Last-Modified flow

The server may send:

```http
Last-Modified: Tue, 01 Dec 2026 10:00:00 GMT
```

Later, the browser can send:

```http
If-Modified-Since: Tue, 01 Dec 2026 10:00:00 GMT
```

The server can respond with:

- `304 Not Modified` if the resource has not changed.
- `200 OK` with the latest response if it has changed.

When both ETag and Last-Modified validators are available, browsers generally prefer ETag validation.

## What if server data changes while the cache is fresh?

Example:

1. At 10:00, the browser downloads a product list containing 3 products.
2. The response has `Cache-Control: max-age=3600`.
3. At 10:10, the server adds a fourth product.
4. At 10:15, the browser requests the same resource.

The browser may reuse the cached response because it is still fresh.

It does not automatically know that the server data changed.

To check for changes sooner, the server can use a shorter freshness duration or a revalidation policy such as:

```http
Cache-Control: no-cache
```

## Expires vs max-age

- `Expires` specifies an absolute expiration date/time.
- `max-age` specifies a relative duration in seconds.
- If both are present, `Cache-Control: max-age` takes precedence over `Expires`.

## HTTP caching — interview summary

> HTTP caching allows the browser to reuse previously received HTTP responses according to server-defined rules. Cache-Control determines freshness and storage behavior, while ETag and Last-Modified help validate whether a stale response has changed.

---

# 3. Service Workers

A **Service Worker** is a JavaScript file that runs separately from the webpage and can act as a programmable intermediary between the page and the network.

It can intercept requests within its registered scope and decide whether to:

- Return a cached response.
- Fetch the resource from the network.
- Return a fallback response, such as an offline page.

A Service Worker can handle:

- Navigation/page requests.
- Static resources such as JS, CSS, images, and fonts.
- API requests.

## Pages vs files vs API requests

| Request | Meaning |
|---|---|
| `/products` | Often a frontend route or navigation request |
| `/app.js` | JavaScript resource |
| `/style.css` | CSS resource |
| `/api/products` | Usually a backend API endpoint |

In a React Single Page Application, routes such as `/products` and `/dashboard` may both be served by the same `index.html`, with React rendering the relevant screen.

All of these are HTTP requests, but they represent different types of resources.

## Basic Service Worker fetch example

```js
// service-worker.js

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request);
    })
  );
});
```

### Flow

```text
Browser Request
      |
      v
Service Worker
      |
      v
Check Cache
      |
      +------ Cache Hit ------> Return Cached Response
      |
      +------ Cache Miss -----> Fetch From Network
                                      |
                                      v
                               Return Response
```

**Note:** This minimal example does not save the network response into the cache. A production strategy may also cache suitable network responses.

## Service Worker Cache API

The Cache API lets a Service Worker store and retrieve request/response pairs.

```js
const CACHE_NAME = "app-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll([
        "/",
        "/index.html",
        "/app.js",
        "/style.css"
      ]);
    })
  );
});
```

## Service Worker lifecycle

Typical lifecycle:

```text
Page registers Service Worker
          |
          v
      Installing
          |
          v
       Installed
          |
          v
  Waiting (if an older worker
  is still controlling clients)
          |
          v
      Activating
          |
          v
       Activated
          |
          v
  Can handle fetch events
  for pages within its scope
```

### Important lifecycle events and APIs

| Event / API | Purpose |
|---|---|
| `install` | Commonly used to pre-cache resources |
| `activate` | Commonly used to remove old caches and perform cleanup |
| `fetch` | Intercepts eligible requests |
| `self.skipWaiting()` | Asks a newly installed worker to skip the waiting phase |
| `clients.claim()` | Lets an activated worker take control of eligible clients |

## Example: Cache versioning and old-cache cleanup

```js
const CACHE_NAME = "app-v2";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(["/", "/index.html"]);
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
});
```

This creates a new cache version and deletes caches whose names do not match the current version.

In a real application, scope cleanup carefully so unrelated caches are not deleted.

## What happens when JS/CSS files change?

Changing `app.js` or `style.css` alone does **not** automatically update the Service Worker script or its cache.

A common production approach:

1. Build the application.
2. The build tool generates content-hashed filenames, for example `app-a123.js`.
3. After a code change, the filename changes, for example `app-c456.js`.
4. Updated HTML or a precache manifest points to the new asset.
5. The browser discovers the updated Service Worker script when its update check detects a change.
6. The new worker can precache the new assets and clean up old cache entries.

The HTML document is commonly configured to revalidate or have a short cache lifetime so the browser can discover the latest asset filenames.

**Important:** A changed JS/CSS asset does not itself trigger a Service Worker update. The browser checks the Service Worker script for updates according to its update-check behavior.

## Common Service Worker caching strategies

| Strategy | Behavior | Useful for |
|---|---|---|
| Cache First | Check cache first; use network on a cache miss | Versioned static assets |
| Network First | Try network first; use cache if network fails | Frequently changing content |
| Stale While Revalidate | Return cached response immediately and update cache in background | Content where quick display matters |
| Network Only | Always use network | Requests that must not use this cache |
| Cache Only | Return only a cached response | Pre-cached offline resources |

## HTTP cache vs Service Worker cache

| HTTP Cache | Service Worker Cache |
|---|---|
| Browser-managed | Developer-controlled through JavaScript |
| Follows HTTP caching headers | Uses Cache API and custom logic |
| No custom Service Worker code required | Requires a registered Service Worker for interception |
| Useful for normal resource/API response caching | Useful for offline behavior, PWAs, and custom strategies |

They can work together.

A Service Worker can intercept a request and choose to call `fetch()`. The browser's normal HTTP caching behavior may then also apply to that network request.

## When should we use each?

Use **HTTP caching** for normal website performance:

- Cache static assets.
- Cache eligible API responses using appropriate headers.

Use a **Service Worker** when you need:

- Custom request handling.
- Offline support.
- App-shell caching.
- PWA behavior.

For sensitive banking data, account details, transactions, and authentication-related responses, define strict caching rules. Do not cache sensitive data casually.

## Service Worker — interview summary

> A Service Worker is a browser-side JavaScript worker that can intercept requests within its scope. Using the Cache API, it can implement custom caching strategies and support offline experiences and PWAs.

---

# 4. API / Application-Level Caching

API caching at the application level means storing API results in the frontend application so components can reuse data without making unnecessary requests.

Examples:

- Product list.
- User profile.
- Orders.
- Dashboard information.

## Common libraries and tools

| Tool | Role |
|---|---|
| TanStack Query (formerly React Query) | Server-state management, caching, refetching, mutations |
| SWR | React data-fetching and caching library |
| Apollo Client | GraphQL client with a normalized in-memory cache |
| Axios | HTTP client; no built-in general-purpose query cache by itself |

Axios can be combined with a caching library or custom interceptors/adapters, but Axios alone is not equivalent to TanStack Query.

## Common API caching strategies

| Strategy | Behavior |
|---|---|
| Cache First | Return cached data if available; otherwise fetch and cache |
| Network First | Try the network; if it fails, fall back to cached data |
| Cache and Network / Stale While Revalidate | Show cached data immediately and fetch fresh data in the background |
| Network Only | Always fetch from the network; do not use the application cache |
| No Cache | Avoid reusing the relevant application cache; exact behavior depends on the library |

`Cache Last` is not a commonly used standard strategy name. The intended strategy may be **Network First**.

Do not confuse an application's no-cache option with the HTTP header `Cache-Control: no-cache`. They operate at different layers.

---

# 5. TanStack Query (React Query)

TanStack Query manages server state in React applications.

It provides:

- Query caching.
- Background refetching.
- Request status.
- Retries.
- Mutation support.
- Query invalidation.

## Basic setup

Install:

```bash
npm install @tanstack/react-query
```

Create a Query Client and provide it to the app:

```jsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function Root() {
  return (
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  );
}
```

## Fetching data with useQuery

```jsx
import { useQuery } from "@tanstack/react-query";

async function fetchProducts() {
  const response = await fetch("/api/products");

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

function Products() {
  const {
    data,
    isLoading,
    isFetching,
    error
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong</p>;

  return (
    <div>
      {isFetching && <p>Refreshing...</p>}

      {data.map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}
    </div>
  );
}
```

## Important terms

| Term | Meaning |
|---|---|
| `queryKey` | Unique key used to identify cached query data |
| `queryFn` | Function that fetches data |
| `staleTime` | How long data is considered fresh |
| `gcTime` | How long inactive query data remains in memory before garbage collection |
| `invalidateQueries` | Marks matching queries stale; active matching queries refetch by default |
| `refetch` | Manually triggers a query refetch |
| `isLoading` | Initial loading state when no data is available |
| `isFetching` | Indicates a fetch is currently in progress, including background refetches |

Older React Query versions used `cacheTime`; current TanStack Query versions use `gcTime`.

## staleTime vs gcTime

These are different concepts.

- `staleTime`: How long the data is considered fresh.
- `gcTime`: How long inactive cached data remains before being removed.

Example:

```jsx
useQuery({
  queryKey: ["products"],
  queryFn: fetchProducts,
  staleTime: 5 * 60 * 1000,
  gcTime: 10 * 60 * 1000
});
```

The data is considered fresh for five minutes.

Once a query becomes inactive, its cached data can remain for up to ten minutes before garbage collection, subject to the query becoming active again and other library behavior.

## What does staleTime: 0 mean?

```jsx
useQuery({
  queryKey: ["products"],
  queryFn: fetchProducts,
  staleTime: 0
});
```

The data becomes stale immediately after it is fetched.

It does NOT mean:

- Delete the cached data immediately.
- Never show cached data.
- Always show a loading screen.

TanStack Query can still display cached data and refetch it in the background when a refetch trigger occurs.

## Cache data with staleTime: Infinity

```jsx
useQuery({
  queryKey: ["products"],
  queryFn: fetchProducts,
  staleTime: Infinity
});
```

The data remains fresh until it is explicitly invalidated or otherwise updated.

This is useful only when the application has a clear plan for keeping the data current.

## What if server data changes while the user is viewing the app?

Suppose:

1. At 10:00, the frontend fetches 3 products.
2. The query's `staleTime` is 5 minutes.
3. At 10:02, another user adds a fourth product on the server.
4. At 10:03, the frontend uses the same query.

The frontend may still show the cached 3 products because the cached query is fresh.

TanStack Query does not automatically know that another user changed the server.

Once the query becomes stale, a configured refetch trigger can fetch the latest data.

Other ways to keep data current include:

- Invalidating the query after a successful mutation.
- Polling with `refetchInterval`.
- Refetching when the window regains focus.
- Receiving server updates through WebSockets or Server-Sent Events (SSE).
- Calling `refetch()` when appropriate.

## invalidateQueries after a mutation

If the current user adds a product, invalidate the product-list query after the mutation succeeds.

```jsx
import {
  useMutation,
  useQueryClient
} from "@tanstack/react-query";

function AddProduct() {
  const queryClient = useQueryClient();

  const addProductMutation = useMutation({
    mutationFn: createProduct,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"]
      });
    }
  });

  // Render the form and call addProductMutation.mutate(...)
}
```

Invalidation marks matching queries stale.

Active matching queries refetch by default. Inactive queries are generally marked stale and can refetch when used again, depending on configuration.

## Cache and Network / Stale While Revalidate behavior

```jsx
const { data, isLoading, isFetching } = useQuery({
  queryKey: ["products"],
  queryFn: fetchProducts,
  staleTime: 0
});
```

Typical behavior:

- If there is no cached data, the component waits for the initial request.
- If stale cached data exists, the UI can show it while a background refetch happens.
- When the new response arrives, the cache and UI update.

This resembles stale-while-revalidate behavior, but exact refetch triggers are controlled by TanStack Query settings.

## Network First with a cache fallback

TanStack Query does not expose every Service Worker caching strategy as a named built-in mode.

You can implement custom behavior in the query function, but be careful not to treat fallback data as a successful fresh network response.

Conceptually:

1. Try the network.
2. If it succeeds, use the latest result.
3. If it fails, optionally show previously cached data.
4. If neither exists, show an error.

---

# 6. In-Memory Caching

**In-memory caching** means storing data in the application's runtime memory (RAM) so it can be reused quickly without another network request or expensive computation.

## Simple JavaScript example

```js
let cachedProducts = null;

async function fetchProducts() {
  if (cachedProducts) {
    return cachedProducts;
  }

  const response = await fetch("/api/products");

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await response.json();

  cachedProducts = data;

  return data;
}
```

The first call fetches products and stores them in memory.

Later calls can reuse the stored value.

## Examples in frontend libraries

- TanStack Query stores query data in its QueryClient cache in memory by default.
- SWR maintains a cache in memory by default.
- Apollo Client provides an in-memory normalized cache.
- A JavaScript `Map` or object can also hold application data in memory.

## Characteristics

- Fast access.
- Usually temporary.
- Typically lost when the page is refreshed or the JavaScript runtime is destroyed, unless persistence is configured.
- Separate browser tabs generally have separate JavaScript memory.

## In-memory cache vs browser storage

| Storage | Lifetime / behavior |
|---|---|
| JavaScript memory | Runtime lifetime; typically lost on refresh |
| LocalStorage | Persists across browser sessions until cleared |
| SessionStorage | Usually limited to the tab's page session |
| IndexedDB | Persistent structured browser storage |
| Service Worker Cache API | Browser-managed Cache Storage, commonly used for offline resources |
| HTTP Cache | Browser-managed HTTP response cache following HTTP caching rules |

## Interview definition

> In-memory caching stores frequently used data in application memory so it can be reused quickly without repeatedly requesting it from the server.

---

# 7. State Management

State management is the process of storing, updating, and sharing application data so the UI stays in sync with the application's state.

## Libraries and tools

| Tool | Ecosystem | Main idea |
|---|---|---|
| Redux / Redux Toolkit | React and JavaScript apps | Centralized, predictable state updates |
| MobX | JavaScript / React | Observable, reactive state |
| Context API | Built into React | Share values across a component tree |
| Vuex | Vue | Centralized state management for Vue |
| Pinia | Vue | Recommended modern state management option for Vue |
| NgRx | Angular | Redux-inspired state management using RxJS |
| Zustand | Commonly React | Lightweight state management with minimal boilerplate |

## Redux / Redux Toolkit

Redux uses a centralized store and predictable state updates.

Main concepts:

- **Store:** Holds application state.
- **Action:** Describes what happened.
- **Reducer:** Calculates the next state.
- **Dispatch:** Sends an action to the store.
- **Selector:** Reads data from the store.
- **Middleware:** Handles extra behavior such as logging or asynchronous workflows.

Redux Toolkit is the recommended modern way to write Redux.

It reduces boilerplate and provides utilities such as:

- `configureStore`
- `createSlice`
- `createAsyncThunk`

## MobX

MobX uses observable state and reactive tracking.

- State is made observable.
- Components or reactions that use the state are tracked.
- When relevant observable data changes, dependent UI/reactions update.

It focuses on reactive state rather than Redux's explicit action/reducer pattern.

## React Context API

Context lets a parent provide a value to components deeper in the tree without passing it through every intermediate component as props.

Common examples:

- Theme.
- Locale/language.
- Authenticated-user context.

Context is a built-in React feature, not a complete replacement for every state-management library.

Be mindful of provider value changes and re-render behavior.

## Vuex and Pinia

- Vuex is a state-management library used in Vue applications.
- Pinia is the recommended modern state-management solution for current Vue applications.

These are not typical choices for a React application.

## NgRx

NgRx is a state-management library for Angular, inspired by Redux and built around RxJS.

Common concepts:

- Store.
- Actions.
- Reducers.
- Selectors.
- Effects.

## Zustand

Zustand is a lightweight state-management library commonly used with React.

Features:

- Minimal boilerplate.
- Simple store creation.
- Components subscribe to the state they need using selectors.
- Useful for shared client-side state.

Example:

```jsx
import { create } from "zustand";

const useCounterStore = create((set) => ({
  count: 0,

  increment: () => set((state) => ({
    count: state.count + 1
  }))
}));

function Counter() {
  const count = useCounterStore((state) => state.count);

  const increment = useCounterStore((state) => state.increment);

  return (
    <button onClick={increment}>
      Count: {count}
    </button>
  );
}
```

## Client state vs server state

This distinction is important in frontend interviews.

| Client State | Server State |
|---|---|
| Owned and changed by the frontend | Comes from a backend/server |
| Modal open/closed | Products |
| Selected tab | Users |
| Theme | Orders |
| Sidebar visibility | Transactions |
| Often managed by React state, Context, Redux Toolkit, Zustand | Often managed by TanStack Query, SWR, Apollo Client |

Redux or Zustand can store server data too, but libraries such as TanStack Query specialize in server-state concerns like caching, refetching, synchronization, and request status.

## Which state-management concepts should a React developer prioritize?

For React frontend interviews, prioritize:

1. **Redux Toolkit:** Store, slices, actions, reducers, selectors, middleware, async thunks, and updating state.
2. **Context API:** Provider, `useContext`, sharing values, and re-render considerations.
3. **Zustand:** Creating stores, selectors, subscriptions, and updating state.
4. **MobX:** Understand observable state and reactive updates.

Vuex/Pinia and NgRx are mainly relevant when applying for Vue or Angular roles.

---

# 8. Quick Comparison: Which Cache Should I Use?

| Requirement | Suitable approach |
|---|---|
| Cache JS/CSS/images/fonts using response headers | HTTP caching |
| Cache eligible API responses according to server headers | HTTP caching |
| Support offline pages or a PWA | Service Worker + Cache API |
| Define custom request caching behavior in the browser | Service Worker |
| Cache API data and refetch it in React components | TanStack Query or SWR |
| Cache GraphQL data with normalized entities | Apollo Client |
| Reuse a value during the current JavaScript runtime | In-memory cache |
| Persist small key-value data across reloads | LocalStorage |
| Persist structured client-side data | IndexedDB |

---

# 9. Interview Revision — Common Questions

### Q1. What is caching?

Caching stores previously fetched or computed data so it can be reused, improving performance and reducing repeated work or network requests.

### Q2. What is the difference between no-cache and no-store?

`no-cache` allows storage but requires revalidation before reuse.

`no-store` tells the HTTP cache not to store the response.

### Q3. What is ETag?

ETag is a server-provided identifier for a particular version of a resource. The browser can send it in `If-None-Match` to ask whether its cached copy is still valid.

### Q4. What is 304 Not Modified?

It means the resource has not changed according to the validator. The server does not resend the response body, so the browser can reuse its cached copy.

### Q5. What is a Service Worker?

A Service Worker is a browser-side JavaScript worker that can intercept requests within its scope and implement custom caching, offline support, and PWA features.

### Q6. Does a Service Worker cache only API responses?

No. It can handle navigation requests, static resources such as JS/CSS/images, and API requests within its scope.

### Q7. What is the difference between HTTP caching and Service Worker caching?

HTTP caching is browser-managed and follows HTTP caching headers.

Service Worker caching is programmable and uses the Cache API to implement custom strategies.

### Q8. Does changing a CSS file automatically update the Service Worker?

No. A changed asset does not itself trigger a Service Worker script update.

The application must make the updated assets discoverable, commonly through a new build manifest or hashed filenames, and the browser must detect an updated Service Worker script when applicable.

### Q9. What is staleTime in TanStack Query?

It defines how long cached query data is considered fresh. Once stale, it can be refetched when a configured trigger occurs.

### Q10. What is gcTime?

It defines how long inactive query data remains in the cache before garbage collection.

### Q11. Does staleTime: 0 mean the cache is disabled?

No. The data becomes stale immediately, but cached data can still be shown while a refetch happens.

### Q12. How do you update a query after adding a product?

After the mutation succeeds, invalidate the matching query:

```js
queryClient.invalidateQueries({
  queryKey: ["products"]
});
```

Active matching queries refetch by default.

### Q13. What is in-memory caching?

It stores data in the application's runtime memory for quick reuse. It is usually lost when the page's JavaScript runtime is destroyed or refreshed.

### Q14. What is the difference between client state and server state?

Client state is UI/application state owned by the frontend, such as a modal or selected tab.

Server state is data fetched from a backend, such as products or orders, and needs synchronization and caching.

### Q15. Is Axios a state-management or API-caching library?

Axios is an HTTP client. It makes HTTP requests, but does not provide a built-in general-purpose server-state query cache like TanStack Query.

---

# 10. Key Takeaways

- HTTP Cache is browser-managed and follows HTTP headers.
- Service Worker caching is developer-controlled using JavaScript and the Cache API.
- A Service Worker can intercept navigation, static asset, and API requests within its scope.
- HTTP caching and Service Worker caching can work together.
- TanStack Query, SWR, and Apollo Client manage application-level/server-state caching.
- Axios is an HTTP client, not a full query-cache solution by itself.
- `staleTime` controls freshness; `gcTime` controls retention of inactive query data.
- A server-side change is not automatically known to the frontend cache. Use invalidation, refetching, polling, or push updates when needed.
- In-memory caching stores data in the current JavaScript runtime.
- Redux Toolkit, Context API, Zustand, and MobX are relevant React state-management topics.
- Separate client state from server state when deciding how to manage data.

---

**End of Notes**