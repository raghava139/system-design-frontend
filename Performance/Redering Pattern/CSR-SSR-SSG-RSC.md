
# React Rendering, Next.js Routers, and React Server Components

Complete frontend interview preparation notes.

Topics:
1. CSR, SSR, SSG, ISR
2. React Server Components (RSC)
3. Server Components vs Client Components
4. React Hooks in Server and Client Components
5. Hydration and RSC Payload
6. Pages Router vs App Router
7. SSR in Pages Router
8. SSR in App Router
9. Comparison tables
10. Interview questions and answers

---

# PART 1: RENDERING STRATEGIES

## 1. Client-Side Rendering (CSR)

CSR means the browser executes JavaScript to render the UI.

### Execution flow

1. Browser requests the application.
2. Server returns HTML, often with a minimal root element and JavaScript references.
3. Browser downloads JavaScript.
4. JavaScript executes.
5. React renders components.
6. Browser displays the UI.
7. API requests may fetch data and update the UI.

### Example

```jsx
import { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}
    </div>
  );
}

export default Products;
```

### Advantages

- Excellent for highly interactive applications.
- Less server-side rendering complexity.
- Supports rich client-side experiences.
- Can be hosted as static files with separate APIs.

### Disadvantages

- Initial meaningful content may take longer to appear.
- Large JavaScript bundles can affect performance.
- SEO can require additional consideration.

### Best use cases

- Admin dashboards.
- Internal enterprise applications.
- Highly interactive applications.
- Applications where SEO is not a major requirement.

---

## 2. Server-Side Rendering (SSR)

SSR means HTML is generated on the server for a request and sent to the browser.

### Execution flow

1. Browser requests a page.
2. Server fetches the required data.
3. React renders HTML on the server.
4. Server sends HTML to the browser.
5. Browser displays the HTML.
6. JavaScript loads.
7. React hydrates the page to enable interactivity.

### Example: Conceptual SSR

```jsx
function ProductPage({ product }) {
  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.price}</p>
    </div>
  );
}
```

The framework obtains the product data on the server and renders the page.

### Advantages

- Faster initial content display in many scenarios.
- SEO-friendly HTML.
- Useful for request-specific and personalized content.
- Data can be fetched on the server.

### Disadvantages

- Requires server execution.
- Server response time affects page delivery.
- More infrastructure and caching considerations.
- Hydration can still add client-side work.

### Best use cases

- Personalized dashboards that need server-rendered initial content.
- Product detail pages.
- Account pages.
- Dynamic pages with request-specific data.

---

## 3. Static Site Generation (SSG)

SSG means HTML is generated ahead of user requests, commonly at build time.

### Execution flow

1. Build process runs.
2. Data is fetched.
3. HTML pages are generated.
4. Generated HTML is deployed.
5. CDN serves the HTML to users.

### Example

```jsx
function BlogPage({ posts }) {
  return (
    <div>
      <h1>Blog</h1>

      {posts.map((post) => (
        <h2 key={post.id}>{post.title}</h2>
      ))}
    </div>
  );
}
```

The framework fetches data during the build process and generates the page.

### Advantages

- Very fast page delivery.
- Excellent CDN caching.
- SEO-friendly.
- Less runtime server work.

### Disadvantages

- Content can become stale.
- New data may require rebuilding or regeneration.
- Not ideal for highly personalized request-specific content.

### Best use cases

- Blogs.
- Documentation.
- Marketing websites.
- Landing pages.
- Static content websites.

---

## 4. Incremental Static Regeneration (ISR)

ISR allows statically generated pages to be regenerated after deployment.

Instead of rebuilding the entire website, selected pages can be regenerated.

### Execution flow

1. Page is generated.
2. Static HTML is served.
3. Revalidation period is reached.
4. A request can trigger regeneration.
5. Updated static output becomes available.

### Example: Pages Router

```jsx
export async function getStaticProps() {
  const response = await fetch(
    "https://api.example.com/products"
  );

  const products = await response.json();

  return {
    props: { products },
    revalidate: 60,
  };
}
```

This configures a revalidation interval of 60 seconds.

### Example: App Router

```jsx
const response = await fetch(
  "https://api.example.com/products",
  {
    next: { revalidate: 60 },
  }
);
```

### Advantages

- Fast static delivery.
- Content can be updated without rebuilding the entire site.
- Useful for large websites.

### Best use cases

- E-commerce product catalogues.
- News websites.
- Blogs with frequently updated content.
- Large content websites.

---

## 5. CSR vs SSR vs SSG vs ISR

| Parameter | CSR | SSR | SSG | ISR |
|---|---|---|---|---|
| Rendering | Browser | Server per request | Build time | Static generation with regeneration |
| Initial content | May be delayed by JS/data | Server HTML | Prebuilt HTML | Prebuilt HTML |
| SEO | Requires consideration | Strong | Strong | Strong |
| Interactivity | After JS execution | After hydration | After hydration | After hydration |
| Data freshness | Client fetch strategy | Request-time data | Build-time data | Updated through revalidation |
| Hosting | Static hosting + API | Server/runtime | CDN/static hosting | Regeneration-capable hosting |
| Common use | Dashboards | Dynamic pages | Blogs/docs | Product catalogues |

### Important distinction

SSR and SSG describe when HTML is generated.

- SSR: During a request.
- SSG: Before requests, typically during build time.
- ISR: Static generation with regeneration.
- CSR: Rendering primarily in the browser.

---

# PART 2: REACT SERVER COMPONENTS (RSC)

## 6. What are React Server Components?

React Server Components are React components that execute on the server.

Their component implementation is not shipped to the browser as client-side JavaScript.

They allow components to:

- Fetch data from APIs or databases on the server.
- Access server-side resources securely.
- Render UI without adding their implementation to the client JavaScript bundle.

**Important:** RSC is a component architecture, not a rendering strategy like SSR or SSG.

### Why do we need RSC?

Consider an e-commerce product page.

It needs to:

- Fetch product details and reviews.
- Display product information.
- Allow users to change quantity.
- Allow users to add products to their cart.

We can divide these responsibilities:

- Server Component: Fetches and displays product information.
- Client Component: Handles quantity changes, clicks, and cart interactions.

This keeps server-oriented work on the server and limits the amount of JavaScript sent to the browser.

---

## 7. Server Component Example

In Next.js App Router, components are Server Components by default unless they are part of the client module graph.

`app/products/page.jsx`

```jsx
async function ProductsPage() {
  const response = await fetch(
    "https://api.example.com/products"
  );

  const products = await response.json();

  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <div key={product.id}>
          <h2>{product.name}</h2>
          <p>₹{product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductsPage;
```

### Execution flow

1. Browser requests the page.
2. Next.js executes the Server Component on the server.
3. The component fetches product data.
4. React produces the server-rendered output and RSC payload.
5. Browser receives the response and displays the HTML.

The `ProductsPage` implementation is not shipped as browser JavaScript.

---

## 8. Client Component Example

A component that needs state, effects, event handlers, or browser APIs must be a Client Component.

`app/products/QuantitySelector.jsx`

```jsx
"use client";

import { useState } from "react";

export default function QuantitySelector() {
  const [quantity, setQuantity] = useState(1);

  return (
    <div>
      <button
        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
        disabled={quantity === 1}
      >
        -
      </button>

      <span>{quantity}</span>

      <button onClick={() => setQuantity((q) => q + 1)}>
        +
      </button>
    </div>
  );
}
```

The `"use client"` directive establishes a Client Component boundary.

Its JavaScript is included in the client bundle to provide interactivity.

**Important:** `"use client"` does not mean browser-only rendering.

During an initial page load, Client Components can also be prerendered into HTML on the server and then hydrated in the browser.

---

## 9. Combining Server and Client Components

A Server Component can render a Client Component.

`app/products/page.jsx`

```jsx
import QuantitySelector from "./QuantitySelector";

export default async function ProductsPage() {
  const response = await fetch(
    "https://api.example.com/products"
  );

  const products = await response.json();

  return (
    <main>
      <h1>Products</h1>

      {products.map((product) => (
        <article key={product.id}>
          <h2>{product.name}</h2>
          <p>₹{product.price}</p>
          <QuantitySelector />
        </article>
      ))}
    </main>
  );
}
```

### What happens?

- `ProductsPage` fetches data on the server.
- `QuantitySelector` handles interaction on the client.
- The page itself does not need to become a Client Component.

### Component composition rules

1. A Server Component can render a Client Component.
2. A Client Component cannot directly import a Server Component and execute it as a Server Component in the browser.
3. A Client Component can receive Server Component-rendered UI through supported composition patterns, such as `children`.

---

# PART 3: SERVER COMPONENTS VS CLIENT COMPONENTS

## 10. Comparison

| Feature | Server Component | Client Component |
|---|---|---|
| Component code executes | Server | Client; can also be prerendered on server |
| useState | No | Yes |
| useEffect | No | Yes |
| useReducer | No | Yes |
| Event handlers | No | Yes |
| Browser APIs | No | Yes |
| Direct database access | Can access server resources | No direct server-only access |
| Component implementation in browser JS bundle | Not shipped | Shipped |
| "use client" | Not required | Required at client boundary |

## 11. Hooks not available in Server Components

Server Components cannot use client-side interactive hooks such as:

- useState
- useEffect
- useLayoutEffect
- useReducer
- useRef for DOM interaction

They also cannot define browser event handlers such as `onClick`.

They cannot access browser-only APIs such as:

- window
- document
- localStorage
- sessionStorage

### What about React's use() API?

Not every React API is forbidden in Server Components.

For example, React's `use()` API can read a Promise or context in supported situations.

```jsx
import { use } from "react";

function Product({ productPromise }) {
  const product = use(productPromise);

  return <h1>{product.name}</h1>;
}
```

This is different from client-side state or effects.

---

## 12. Client Component Hooks Example

```jsx
"use client";

import {
  useState,
  useEffect,
  useReducer,
  useRef,
  useMemo,
  useCallback,
} from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const buttonRef = useRef(null);

  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]);

  return (
    <div>
      <h1>{count}</h1>

      <button
        ref={buttonRef}
        onClick={() => setCount((c) => c + 1)}
      >
        Increment
      </button>
    </div>
  );
}
```

You can use client-side hooks in Client Components.

---

# PART 4: HOW RSC WORKS INTERNALLY

## 13. RSC Execution Flow

A simplified initial page-load flow:

1. Browser requests a page.
2. Request reaches the Next.js server.
3. Server Components execute and fetch required data.
4. React creates the RSC payload.
5. Server-rendered HTML is delivered to the browser.
6. Browser displays the initial HTML.
7. Client Component JavaScript loads.
8. React hydrates Client Components to enable interactivity.

## 14. What is the RSC Payload?

The RSC payload is a serialized representation of the Server Component render result.

It contains information about:

- The rendered Server Component tree.
- Rendered output.
- References to Client Components and their modules.

It is not simply the HTML response.

## 15. What is Hydration?

Hydration is the process where React on the client attaches behavior to HTML that was already rendered on the server.

It enables:

- Event handlers.
- Client-side state.
- User interactions.
- Client-side navigation and updates.

### Example

The server generates:

```html
<button>Increment</button>
```

The browser can display this HTML immediately.

After the Client Component JavaScript loads, React hydrates the component and connects its event handler.

Now clicking the button updates the state.

### Hydration mismatch

A hydration mismatch occurs when the initial server-rendered output differs from the initial client-rendered output.

Possible causes:

- Date.now()
- Math.random()
- Different locale or timezone output.
- Browser-only values used during initial rendering.
- Invalid HTML nesting.

---

# PART 5: PAGES ROUTER VS APP ROUTER

## 16. Does Pages Router Support SSR?

**Yes. Pages Router supports Server-Side Rendering. SSR is not exclusive to App Router.**

Pages Router uses `getServerSideProps()` to fetch data on every request.

### Pages Router SSR Example

`pages/products.js`

```jsx
function ProductsPage({ products }) {
  return (
    <main>
      <h1>Products</h1>

      {products.map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}
    </main>
  );
}

export async function getServerSideProps() {
  const response = await fetch(
    "https://api.example.com/products"
  );

  const products = await response.json();

  return {
    props: { products },
  };
}

export default ProductsPage;
```

### Pages Router SSR execution flow

1. Browser requests `/products`.
2. Next.js executes `getServerSideProps()` on the server for that request.
3. Data is fetched.
4. Next.js renders the page HTML on the server.
5. HTML and serialized page props are sent to the browser.
6. React hydrates the page to make it interactive.

`getServerSideProps()` runs on the server and is not included in the browser JavaScript bundle.

---

## 17. App Router SSR

App Router uses Server Components and server-side data fetching.

`app/products/page.jsx`

```jsx
export default async function ProductsPage() {
  const response = await fetch(
    "https://api.example.com/products",
    {
      cache: "no-store",
    }
  );

  const products = await response.json();

  return (
    <main>
      <h1>Products</h1>

      {products.map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}
    </main>
  );
}
```

With `cache: "no-store"`, this fetch is not cached.

In the App Router, using uncached request-time data generally makes the route dynamically rendered. Exact behavior can vary by Next.js version and configuration.

---

## 18. Pages Router vs App Router Comparison

| Concept | Pages Router | App Router |
|---|---|---|
| Directory | pages/ | app/ |
| SSR | getServerSideProps() | Server rendering with request-time data |
| SSG | getStaticProps() | Static prerendering |
| Dynamic SSG paths | getStaticPaths() | Dynamic segments and static params |
| ISR | revalidate in getStaticProps() | Fetch/route revalidation configuration |
| React Server Components | No RSC architecture | Yes, default |
| Client interactivity | Traditional React components | "use client" |
| Shared layouts | _app.js and custom patterns | Nested layout.js |
| Loading UI | Custom patterns and Suspense | loading.js |
| Error UI | Custom error handling | error.js and global-error.js |
| Metadata | next/head | metadata and generateMetadata |
| API endpoints | pages/api/ | app/api/.../route.js |
| Streaming | More limited/custom patterns | Built-in support with Suspense |

---

## 19. Pages Router Data Fetching

### getServerSideProps()

Fetches data on every request.

Used for SSR.

```jsx
export async function getServerSideProps() {
  const response = await fetch(
    "https://api.example.com/products"
  );

  const products = await response.json();

  return {
    props: { products },
  };
}
```

### getStaticProps()

Fetches data at build time.

Used for SSG.

```jsx
export async function getStaticProps() {
  const response = await fetch(
    "https://api.example.com/products"
  );

  const products = await response.json();

  return {
    props: { products },
  };
}
```

### getStaticPaths()

Specifies dynamic paths to prerender.

```jsx
export async function getStaticPaths() {
  return {
    paths: [
      { params: { id: "1" } },
      { params: { id: "2" } },
    ],
    fallback: false,
  };
}
```

### ISR with revalidate

```jsx
export async function getStaticProps() {
  const response = await fetch(
    "https://api.example.com/products"
  );

  const products = await response.json();

  return {
    props: { products },
    revalidate: 60,
  };
}
```

This configures a revalidation interval of 60 seconds.

---

## 20. App Router Data Fetching

App Router uses async Server Components and server-side data fetching.

### Dynamic data / no caching

```jsx
const response = await fetch(
  "https://api.example.com/products",
  {
    cache: "no-store",
  }
);
```

Requests fresh data instead of using a cached fetch response.

### Cached fetch

```jsx
const response = await fetch(
  "https://api.example.com/products",
  {
    cache: "force-cache",
  }
);
```

Opts into caching the fetch response.

### Revalidation

```jsx
const response = await fetch(
  "https://api.example.com/products",
  {
    next: {
      revalidate: 60,
    },
  }
);
```

Configures revalidation in supported Next.js versions and configurations.

**Note:** Next.js caching defaults and APIs have evolved. Always consider the version and configuration when explaining exact caching behavior.

---

# PART 6: IMPORTANT CONCEPTUAL DIFFERENCES

## 21. SSR vs RSC vs App Router

### SSR — Server-Side Rendering

A rendering strategy in which HTML is generated on the server for a request.

### RSC — React Server Components

A React component architecture in which Server Components execute on the server and their implementation is not shipped as client JavaScript.

### App Router

Next.js routing architecture built to support:

- React Server Components.
- Nested layouts.
- Streaming.
- Suspense.
- Server-side data fetching.
- Route Handlers.

### Pages Router

Next.js's earlier routing architecture.

It supports:

- SSR.
- SSG.
- ISR.

But it does not use the React Server Components architecture.

**Important interview takeaway:**

You can implement SSR without RSC.

Pages Router is a clear example because it supports SSR through `getServerSideProps()`.

---

## 22. Why RSC Does Not Mean SSR

These concepts solve different problems.

| Concept | Purpose |
|---|---|
| SSR | Determines when and where HTML is rendered |
| RSC | Determines where React components execute |
| Hydration | Adds client-side behavior to server-rendered HTML |
| CSR | Renders UI primarily in the browser |
| SSG | Generates HTML before requests |
| ISR | Regenerates static output after revalidation |

RSC can be used with server rendering and other Next.js rendering/caching behaviors.

A Server Component does not automatically mean every route is dynamically SSR-rendered on every request.

---

# PART 7: COMMON INTERVIEW QUESTIONS

## 23. RSC Interview Questions

### Q1. What are React Server Components?

React Server Components are components that execute on the server. Their component implementation is not shipped to the browser as client-side JavaScript.

### Q2. How are RSC different from SSR?

SSR is a rendering strategy that generates HTML on the server.

RSC is a component architecture that allows components to execute on the server.

### Q3. Can a Server Component render a Client Component?

Yes. A Server Component can import and render a Client Component.

### Q4. Can a Client Component import a Server Component?

Not as a way to execute it as a Server Component.

Instead, compose Server Component output from a Server Component and pass it into a Client Component through supported props such as children.

### Q5. Does "use client" mean the component renders only in the browser?

No. Client Components can be prerendered into HTML on the server during an initial load.

Their JavaScript is then used in the browser for hydration and interactivity.

### Q6. Can Server Components use useState?

No. Server Components cannot use client-side state hooks.

Move interactive state into a Client Component.

### Q7. Can Server Components use useEffect?

No. Effects run in the browser and are not supported in Server Components.

### Q8. What is the RSC payload?

A serialized representation of the Server Component render result, including information about the component tree and references to Client Components.

### Q9. How do RSC reduce JavaScript bundle size?

The implementation of Server Components is not sent to the browser.

Keeping server-only work in Server Components and limiting Client Component boundaries can reduce client JavaScript.

### Q10. Can Server Components access a database?

They can access server-side resources, including a database, when the application is configured securely.

Database credentials and server-only modules must not leak into the client bundle.

### Q11. What happens if a Server Component needs an onClick handler?

Extract the interactive button into a small Client Component and render it from the Server Component.

The entire page does not need to become a Client Component.

---

## 24. Pages Router and App Router Interview Questions

### Q1. Does Pages Router support SSR?

Yes. Pages Router supports SSR using `getServerSideProps()`.

### Q2. Is SSR exclusive to App Router?

No. Both Pages Router and App Router support SSR.

Their data-fetching and rendering APIs differ.

### Q3. What is the difference between getServerSideProps and an async Server Component?

- `getServerSideProps()` is a Pages Router data-fetching function.
- An async Server Component is an App Router component that can fetch data directly.

### Q4. What is the difference between getStaticProps and getServerSideProps?

- `getStaticProps()` fetches data at build time.
- `getServerSideProps()` fetches data for each request.

### Q5. What is ISR?

Incremental Static Regeneration allows statically generated pages to be regenerated after deployment.

### Q6. Which router supports React Server Components?

App Router supports the RSC architecture.

Pages Router does not use that architecture.

### Q7. Can Pages Router and App Router coexist?

Yes. A project can contain both directories during incremental migration.

Avoid defining the same URL in both routers because that creates a route conflict.

### Q8. Should an existing Pages Router project always migrate to App Router?

No. Pages Router remains supported. Migration should be based on project requirements and the benefits of App Router features.

---

# PART 8: QUICK REVISION SHEET

## 25. One-line Definitions

| Term | Remember |
|---|---|
| CSR | Browser executes JavaScript to render/update UI |
| SSR | Server generates HTML for a request |
| SSG | HTML is generated ahead of requests |
| ISR | Static output can be regenerated after revalidation |
| RSC | Server-side React component architecture |
| Server Component | Executes on server; implementation not shipped to browser |
| Client Component | Supports state, effects, events, and browser APIs |
| Hydration | React attaches client behavior to server-rendered HTML |
| RSC Payload | Serialized representation of the Server Component render result |
| Pages Router SSR | getServerSideProps() |
| App Router SSR | Server rendering with request-time data as needed |

## 26. Practical Rules to Remember

1. App Router components are Server Components by default.
2. Add `"use client"` when a component needs client-side interactivity or browser APIs.
3. Server Components cannot use useState, useEffect, or event handlers.
4. Client Components can be prerendered on the server.
5. A Server Component can render a Client Component.
6. Keep Client Component boundaries as small as practical.
7. Never expose secrets, credentials, or server-only modules to the client.
8. Pass serializable data across Server-to-Client Component boundaries.
9. Pages Router supports SSR without RSC.
10. SSR and RSC are different concepts.

## 27. One-Line Interview Answer

"Next.js Pages Router and App Router both support SSR. The key difference is that App Router introduces the React Server Components architecture, where components are Server Components by default and interactive parts are explicitly marked as Client Components using `use client`."

---

# PART 9: LEARNING CHECKLIST

- [ ] CSR
- [ ] SSR
- [ ] SSG
- [ ] ISR
- [ ] SSR vs CSR vs SSG vs ISR
- [ ] React Server Components
- [ ] Server Components vs Client Components
- [ ] useState and useEffect restrictions in Server Components
- [ ] use client directive
- [ ] Server and Client Component composition
- [ ] RSC payload
- [ ] Hydration
- [ ] Hydration mismatch
- [ ] Pages Router vs App Router
- [ ] Pages Router SSR using getServerSideProps
- [ ] Pages Router SSG using getStaticProps
- [ ] Pages Router ISR using revalidate
- [ ] App Router data fetching
- [ ] App Router caching and revalidation
- [ ] SSR vs RSC conceptual difference
- [ ] RSC interview questions
- [ ] Pages Router and App Router interview questions
