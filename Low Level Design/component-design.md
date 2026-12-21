# React Component Design & LLD — Quick Notes

## 1. Core principles of good component design

### Modular
**Meaning:** Divide an application into smaller, focused, independent units.

- Keep related UI and logic together.
- Separate unrelated responsibilities.
- Organize code by feature or responsibility.

Example structure:

```text
src/
├── components/
│   ├── Header.jsx
│   ├── ProductCard.jsx
│   └── ProductList.jsx
├── features/
│   └── cart/
│       ├── Cart.jsx
│       └── cartUtils.js
├── hooks/
│   └── useProducts.js
└── App.jsx
```

**Benefit:** Changes in one module are less likely to affect unrelated parts of the application.

### Reusable
**Meaning:** Build components that can be used in multiple places with different data or behavior supplied through props.

```jsx
function Button({ label, onClick }) {
  return <button onClick={onClick}>{label}</button>;
}

function App() {
  return (
    <>
      <Button label="Login" />
      <Button label="Sign up" />
      <Button label="Checkout" />
    </>
  );
}
```

**Benefit:** Reduces duplication and helps maintain a consistent UI.

### Readable
**Meaning:** Write code that another developer can understand easily.

Prefer descriptive names, clear component boundaries, and straightforward logic.

```jsx
function ProductList({ products }) {
  return (
    <div>
      {products.map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}
    </div>
  );
}
```

**Benefit:** Makes collaboration, debugging, and maintenance easier.

### Testable
**Meaning:** Design components and functions so they can be tested independently.

Keep pure business logic separate when that makes it easier to test.

```js
export function calculateTotal(price, quantity) {
  return price * quantity;
}
```

Example test using Jest or Vitest:

```js
test("calculates product total", () => {
  expect(calculateTotal(100, 2)).toBe(200);
});
```

**Benefit:** Helps catch regressions and makes changes safer.

---

## 2. Component composition (composition layer)

**Component design** asks: Which components should we create, and what is each component responsible for?

**Composition** asks: How do we combine those components to build a page or larger UI?

Example:

```jsx
function ProductPage() {
  return (
    <>
      <Header />
      <main className="layout">
        <FilterSidebar />
        <ProductList />
      </main>
      <Footer />
    </>
  );
}
```

`ProductPage` composes smaller components into a complete page.

A `ProductList` can also compose multiple `ProductCard` components:

```jsx
function ProductList({ products, onAddToCart }) {
  return products.map((product) => (
    <ProductCard
      key={product.id}
      product={product}
      onAddToCart={onAddToCart}
    />
  ));
}
```

---

## 3. Higher-Order Component (HOC)

**Definition:** A Higher-Order Component is a function that takes a component and returns a new component with additional behavior.

Example: adding an authentication check.

```jsx
function withAuth(WrappedComponent) {
  return function EnhancedComponent(props) {
    const isLoggedIn = true; // Example only; use real auth state.

    if (!isLoggedIn) {
      return <h2>Please log in</h2>;
    }

    return <WrappedComponent {...props} />;
  };
}

function Dashboard() {
  return <h2>Dashboard</h2>;
}

const ProtectedDashboard = withAuth(Dashboard);
```

**Use cases:** Shared cross-cutting behavior such as permission checks, logging, or compatibility with libraries that use HOCs.

**Modern React note:** Custom hooks are often simpler when the goal is only to reuse stateful logic. HOCs are still useful in existing codebases and some libraries.

---

## 4. Single Responsibility Principle (SRP)

**Definition:** A component, function, or module should have one clear responsibility — one main reason to change.

Avoid a single page component that fetches data, filters it, manages the cart, handles checkout, and renders every UI element.

A possible separation:

```text
ProductPage/
├── ProductPage.jsx
├── ProductList.jsx
├── ProductCard.jsx
├── FilterSidebar.jsx
├── useProducts.js
└── productUtils.js
```

Example:

```jsx
function ProductPage() {
  const { products } = useProducts();

  return (
    <>
      <FilterSidebar />
      <ProductList products={products} />
    </>
  );
}
```

**Benefits:** Easier maintenance, clearer responsibilities, and simpler testing.

---

## 5. Lazy loading

**Definition:** Load a component or resource only when it is needed, rather than including all of it in the initial load.

React example:

```jsx
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  return (
    <Suspense fallback={<p>Loading dashboard...</p>}>
      <Dashboard />
    </Suspense>
  );
}
```

- `lazy()` declares a component that is loaded through a dynamic import.
- `Suspense` displays fallback UI while that component's code is loading.
- The lazy component's code is requested when React first renders it.

**Common use cases:** Routes, admin pages, analytics screens, charts, and heavy editors.

---

## 6. Code splitting

**Definition:** Divide an application's JavaScript into smaller bundles that can be loaded independently.

Without code splitting, a large amount of application code may be included in the initial JavaScript bundle.

With code splitting, the initial bundle can contain the code needed for the first screen, while other code is loaded separately when required.

Common ways to introduce code splitting:
- Dynamic `import()`.
- Route-level splitting.
- React `lazy()` with `Suspense`.
- Bundler configuration.

**Benefit:** Can reduce the amount of JavaScript needed for the initial page load.

---

## 7. Chunking

**Definition:** A chunk is an output file produced by a bundler when it divides application code into separate pieces.

Illustrative build output:

```text
dist/
├── main.js
├── dashboard-[hash].js
├── analytics-[hash].js
└── settings-[hash].js
```

Bundlers such as Vite (through Rollup or its configured build tooling) and Webpack create chunks based on imports and build configuration.

**Important distinction:**
- **Code splitting** is the technique of dividing code.
- **Chunking** is the creation of the resulting code pieces.
- **Lazy loading** is deferring the loading of a component or resource until it is needed.

These concepts often work together, but they are not identical. Code splitting does not automatically mean every chunk is lazy-loaded.

---

## 8. Suggested component line-count guidelines

There is no official or universally correct minimum or maximum line count for a React component. Use these only as rough review signals:

| Approximate lines | Guideline |
|---|---|
| 1–30 | Often a small component |
| 30–80 | Often manageable |
| 80–150 | Review whether responsibilities are mixed |
| 150–250 | Consider whether extraction would improve clarity |
| 250+ | Review carefully for separation opportunities |

Line count alone does not determine code quality. A clear 180-line component may be better than several tiny components with confusing boundaries.

Consider splitting a component when:
- It has multiple unrelated responsibilities.
- A section of UI has a clear independent purpose.
- Logic is duplicated.
- A piece of behavior can be reused.
- The component is difficult to understand or test.
- Changes to one concern frequently affect unrelated concerns.

**Interview answer:**

> I prefer small, focused components, but I don't follow a fixed line-count limit. I split components based on responsibility, complexity, reuse, and testability.

---

## 9. Quick interview revision

| Concept | Remember |
|---|---|
| Modular | Divide the application into focused units |
| Reusable | Use a component in multiple places |
| Readable | Make code easy to understand |
| Testable | Make behavior easy to verify independently |
| Composition | Combine smaller components into larger UI |
| HOC | A function that takes a component and returns an enhanced component |
| SRP | One clear responsibility per component or module |
| Lazy loading | Load code when it is needed |
| Code splitting | Divide code into independently loadable bundles |
| Chunking | The separate output pieces created by the bundler |

## 10. Practical checklist for a React LLD interview

When designing a page, ask:

- [ ] What components are needed?
- [ ] What is each component responsible for?
- [ ] Can the UI be composed from smaller components?
- [ ] Where should state live?
- [ ] What data and callbacks should be passed through props?
- [ ] Is any logic duplicated or reusable?
- [ ] Can important behavior be tested independently?
- [ ] Are large routes or components suitable for lazy loading?
- [ ] Would code splitting improve the initial load?

**Practice suggestion:** Apply these ideas in a small e-commerce project with a product listing, filters, product cards, cart, and lazy-loaded dashboard or analytics route.
