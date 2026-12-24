# React Routing -- LLD Notes

Simple, practical notes covering routing fundamentals, SPA vs MPA, SEO,
UX, bookmarks, query parameters, protected routes, nested routes, and
common interview topics.

------------------------------------------------------------------------

## 1. What is routing?

Routing decides which page or UI should be displayed for a particular
URL.

Example:

  URL               Page
  ----------------- -----------------
  `/`               Home
  `/products`       Products
  `/products/101`   Product details
  `/login`          Login
  `/profile`        Profile

In a React application, React Router helps map URLs to components and
navigate between pages.

### Install React Router

``` bash
npm install react-router-dom
```

### Basic routing

``` jsx
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### Important components

  Component         Purpose
  ----------------- ---------------------------------------
  `BrowserRouter`   Enables browser-based routing
  `Routes`          Selects the matching route
  `Route`           Maps a URL pattern to an element
  `Link`            Navigates without a full-page reload
  `Navigate`        Redirects to another route
  `Outlet`          Renders a matching nested child route

Use `Link` for normal navigation instead of an ordinary anchor when you
want client-side navigation inside a React SPA.

------------------------------------------------------------------------

## 2. SPA vs MPA

### SPA -- Single Page Application

A single HTML document is loaded initially. Client-side JavaScript
updates the displayed page as the user navigates.

Examples include many React applications.

### MPA -- Multi Page Application

Navigation usually requests a new HTML document from the server for each
page.

  -----------------------------------------------------------------------
  Topic                   SPA                     MPA
  ----------------------- ----------------------- -----------------------
  Navigation              Usually client-side     Usually a new document
                                                  request

  Page reload             Usually no full reload  Usually reloads the
                                                  document

  Routing                 Often handled by React  Often handled by the
                          Router                  server

  SEO                     Possible; rendering and Often straightforward
                          metadata need attention with server-rendered
                                                  HTML

  Bookmarks               Supported               Supported

  Query parameters        Supported               Supported

  Back/Forward            Browser history         Browser history
                          integration             
  -----------------------------------------------------------------------

**Remember:** SEO, UX, bookmarks, query parameters, and URL
compatibility matter in both SPA and MPA applications. They are web
concepts, not React-only concepts.

------------------------------------------------------------------------

## 3. Path parameters vs query parameters

### Path parameter

Use a path parameter to identify a particular resource.

Example:

``` text
/products/101
```

React Router:

``` jsx
<Route path="/products/:productId" element={<ProductDetails />} />
```

Read it with `useParams`:

``` jsx
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { productId } = useParams();

  return <h1>Product: {productId}</h1>;
}
```

For `/products/101`, `productId` is `"101"`.

### Query parameters

Use query parameters for optional page state such as filters, sorting,
search, and pagination.

Example:

``` text
/products?category=mobile&page=2&sort=price
```

Read them with `useSearchParams`:

``` jsx
import { useSearchParams } from "react-router-dom";

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category");
  const page = searchParams.get("page");

  return (
    <div>
      <p>Category: {category}</p>
      <p>Page: {page}</p>
      <button onClick={() => setSearchParams({
        category: "mobile",
        page: "3"
      })}>
        Next page
      </button>
    </div>
  );
}
```

### Difference

  Path parameter                  Query parameter
  ------------------------------- --------------------------------
  `/products/101`                 `/products?page=2`
  Identifies a resource           Describes or modifies the view
  Often required for that route   Often optional

------------------------------------------------------------------------

## 4. Bookmarks and URL state

A bookmark saves the URL, not the React component or its in-memory
state.

Example:

``` text
/products?category=mobile&page=2
```

If a customer bookmarks this URL and opens it later, the browser opens
the same URL again.

The application should read the query parameters and restore the
selected category and page.

### Why put state in the URL?

-   Users can bookmark a filtered page.
-   Users can share the same view with another person.
-   Refreshing the page can preserve filters and pagination.
-   Back and Forward navigation can move between previous URL states.

**Good rule:** If a piece of page state should be shareable or
bookmarkable, consider representing it in the URL.

Not every state belongs in the URL. Temporary UI state such as whether a
dropdown is open can usually stay in React state.

------------------------------------------------------------------------

## 5. What if a URL changes?

Existing bookmarks, search results, shared links, and external
integrations may still use the old URL.

### Example: route path changes

Old URL:

``` text
/profile
```

New URL:

``` text
/v1/profile
```

If `/profile` is removed without a redirect, old bookmarks may lead to a
404.

For a permanent URL migration, configure a server-side HTTP 301 redirect
from the old URL to the new URL.

A React Router redirect can also help users who reach the old route
through the SPA:

``` jsx
<Route
  path="/profile"
  element={<Navigate to="/v1/profile" replace />}
/>
```

This is a client-side navigation, not an HTTP 301 response. For
SEO-sensitive migrations, configure the server redirect as well.

### What if a query parameter name changes?

Old URL:

``` text
/products?k=10
```

New URL:

``` text
/products?x=10
```

If the new code only reads `x`, then `searchParams.get("x")` returns
`null` for the old URL.

Support both names during a migration:

``` jsx
const value =
  searchParams.get("x") ??
  searchParams.get("k");
```

If desired, normalize the old URL to the new format:

``` jsx
const [searchParams] = useSearchParams();
const navigate = useNavigate();

useEffect(() => {
  if (searchParams.has("k") && !searchParams.has("x")) {
    const params = new URLSearchParams(searchParams);

    params.set("x", params.get("k"));
    params.delete("k");

    navigate(`/products?${params.toString()}`, {
      replace: true
    });
  }
}, [searchParams, navigate]);
```

This is a client-side URL migration. It does not send an HTTP 301
response.

**Key point:** Treat public URLs and query parameter names as part of
your application's URL contract. Avoid breaking old links when changing
them.

------------------------------------------------------------------------

## 6. SEO and routing

SEO means Search Engine Optimization: making pages understandable and
discoverable by search engines.

Important routing-related considerations:

-   Give important pages meaningful, stable URLs.
-   Provide appropriate page titles and descriptions.
-   Ensure important content can be discovered and rendered by search
    engines.
-   Avoid broken URLs.
-   Use permanent redirects when URLs permanently move.
-   Use canonical URLs when multiple URLs represent the same or very
    similar content.
-   Use server-side rendering or prerendering when appropriate for
    content that needs reliable search-engine discovery.

### SPA and SEO

A SPA can be indexed, but SEO depends on how content is rendered and
exposed to crawlers. Client-side rendering may require additional care.
Server-side rendering or prerendering can help.

### MPA and SEO

MPAs often return page-specific HTML directly from the server, which can
make page content and metadata straightforward for crawlers to discover.

**Remember:** React Router alone does not guarantee SEO.

------------------------------------------------------------------------

## 7. UX considerations in routing

UX means User Experience: how easy and predictable the application feels
to use.

Useful routing-related UX practices:

-   Show a loading state while a page or its data loads.
-   Show a useful 404 page for unknown routes.
-   Preserve filters and pagination in the URL when useful.
-   Support browser Back and Forward navigation.
-   Return users to the page they originally requested after login.
-   Avoid unnecessary redirects and navigation loops.
-   Consider scroll restoration when moving between pages.
-   Show useful error states if route data cannot be loaded.

SPA navigation usually avoids a full document reload, but it still needs
good loading and error states.

------------------------------------------------------------------------

## 8. Protected routes

Protected routes restrict access to pages based on authentication or
authorization.

Example:

  Page        Access
  ----------- ---------------------
  Home        Everyone
  Products    Everyone
  Login       Everyone
  Profile     Authenticated users
  Dashboard   Authenticated users
  Admin       Admin users only

### Basic wrapper using `children`

For learning purposes, this example checks whether a token exists in
`localStorage`.

``` jsx
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const isAuthenticated = Boolean(
    localStorage.getItem("token")
  );

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
```

Use it:

``` jsx
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

### Why use a wrapper?

Without a wrapper, every protected page may repeat the same
authentication check.

A wrapper centralizes the common logic, making it easier to maintain and
update.

### Nested protected routes using `Outlet`

When many routes need the same protection, use a shared parent route.

``` jsx
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const isAuthenticated = Boolean(
    localStorage.getItem("token")
  );

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
```

Route configuration:

``` jsx
<Routes>
  <Route path="/login" element={<Login />} />

  <Route element={<ProtectedRoute />}>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/orders" element={<Orders />} />
  </Route>
</Routes>
```

### How does it work?

1.  User visits `/dashboard`.
2.  React Router matches the child route and its parent.
3.  The parent `ProtectedRoute` checks authentication.
4.  If authenticated, `<Outlet />` renders the matching child page.
5.  If not authenticated, `<Navigate />` redirects to `/login`.

### What is a pathless route?

``` jsx
<Route element={<ProtectedRoute />}>
  ...
</Route>
```

The parent has no `path` because it groups routes under shared behavior
without adding a URL segment.

A parent route can also have a path:

``` jsx
<Route path="/dashboard" element={<ProtectedRoute />}>
  <Route path="profile" element={<Profile />} />
  <Route path="settings" element={<Settings />} />
</Route>
```

Resulting URLs:

-   `/dashboard/profile`
-   `/dashboard/settings`

### What does `replace` mean?

``` jsx
<Navigate to="/login" replace />
```

`replace` replaces the current browser history entry instead of adding a
new one.

-   Without `replace`: the redirect adds a history entry.
-   With `replace`: the current entry is replaced.

It is useful for redirects where revisiting the previous location
through Back would be confusing.

### Return to the requested page after login

If a user requests `/dashboard` but is redirected to login, a good
experience is to send them back to `/dashboard` after successful login.

Protected route:

``` jsx
import {
  Navigate,
  Outlet,
  useLocation
} from "react-router-dom";

function ProtectedRoute() {
  const isAuthenticated = Boolean(
    localStorage.getItem("token")
  );

  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  return <Outlet />;
}
```

Login component:

``` jsx
import {
  useLocation,
  useNavigate
} from "react-router-dom";

function Login() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = () => {
    // Demo only. Use a trusted authentication flow in a real app.
    localStorage.setItem("token", "sample-token");

    const redirectTo =
      location.state?.from?.pathname || "/";

    navigate(redirectTo, { replace: true });
  };

  return <button onClick={handleLogin}>Login</button>;
}
```

`state={{ from: location }}` carries the original requested location to
the login page.

### Security note

A `localStorage` token-presence check is only a learning example. It
does not prove that a token is valid or that a user is authorized. The
backend must independently authenticate requests and enforce
permissions. Never rely on frontend route protection as the only
security control.

------------------------------------------------------------------------

## 9. Role-based routes

Sometimes authentication alone is not enough.

For example:

-   Admin can access `/admin`.
-   Regular users cannot access `/admin`.

A simple illustrative role check:

``` jsx
import { Navigate, Outlet } from "react-router-dom";

function AdminRoute() {
  const userRole = "user"; // Example only

  if (userRole !== "admin") {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
```

Route configuration:

``` jsx
<Route element={<AdminRoute />}>
  <Route path="/admin" element={<AdminDashboard />} />
</Route>
```

The actual role must come from trusted application authentication state,
and the backend must enforce the same permission.

------------------------------------------------------------------------

## 10. Nested routes and layouts

Nested routes let a parent route render shared UI while `Outlet` renders
the matching child page.

Example:

``` jsx
function DashboardLayout() {
  return (
    <div>
      <Sidebar />
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
```

Route configuration:

``` jsx
<Routes>
  <Route path="/dashboard" element={<DashboardLayout />}>
    <Route index element={<DashboardHome />} />
    <Route path="profile" element={<Profile />} />
    <Route path="settings" element={<Settings />} />
  </Route>
</Routes>
```

URLs:

-   `/dashboard` → DashboardHome
-   `/dashboard/profile` → Profile
-   `/dashboard/settings` → Settings

The sidebar and header remain in the parent layout while the child
content changes.

### What is an index route?

An index route is the default child page rendered at the parent's exact
URL.

``` jsx
<Route path="/dashboard" element={<DashboardLayout />}>
  <Route index element={<DashboardHome />} />
  <Route path="profile" element={<Profile />} />
</Route>
```

Visiting `/dashboard` renders `DashboardHome` inside the parent's
`Outlet`.

------------------------------------------------------------------------

## 11. Programmatic navigation with `useNavigate`

Use `useNavigate` when navigation should happen after an action, such as
submitting a form.

``` jsx
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Perform login first.
    navigate("/dashboard");
  };

  return <button onClick={handleLogin}>Login</button>;
}
```

Use `Link` for ordinary navigation links. Use `useNavigate` for
navigation triggered by application logic.

------------------------------------------------------------------------

## 12. Dynamic routes with `useParams`

A dynamic route matches values in a URL.

``` jsx
<Route
  path="/products/:productId"
  element={<ProductDetails />}
/>
```

``` jsx
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { productId } = useParams();

  return <h1>Product ID: {productId}</h1>;
}
```

For `/products/101`, `productId` is `"101"`.

------------------------------------------------------------------------

## 13. Lazy loading routes

Lazy loading means loading a page's code only when it is needed.

It can reduce the amount of JavaScript loaded initially.

``` jsx
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Routes>
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
      </Routes>
    </Suspense>
  );
}
```

Use a loading fallback so the user gets feedback while the page code
loads.

------------------------------------------------------------------------

## 14. 404 / Not Found route

A fallback route handles URLs that do not match any defined route.

``` jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/products" element={<Products />} />
  <Route path="*" element={<NotFound />} />
</Routes>
```

The `*` route catches unmatched paths.

For an SPA, configure the web server to serve the application entry HTML
for valid client-side routes. Otherwise, refreshing or directly opening
a nested URL may produce a server 404 before React Router loads.

------------------------------------------------------------------------

## 15. BrowserRouter vs HashRouter

  -----------------------------------------------------------------------
  BrowserRouter                       HashRouter
  ----------------------------------- -----------------------------------
  Uses normal URL paths               Uses the URL hash

  Example: `/profile`                 Example: `/#/profile`

  Needs server fallback configuration Often works without server path
  for SPA routes                      rewrites

  Cleaner URLs                        Hash-based URLs
  -----------------------------------------------------------------------

Choose based on hosting and routing requirements. `BrowserRouter` is
common for production SPAs when the server is configured correctly.

------------------------------------------------------------------------

## 16. Quick interview revision

  Topic               Remember
  ------------------- -------------------------------------------------------------
  Routing             Maps URLs to UI
  SPA                 One document; client-side navigation
  MPA                 Usually a new document per page
  `Link`              Client-side navigation
  `useNavigate`       Programmatic navigation
  `useParams`         Reads dynamic path values
  `useSearchParams`   Reads and updates query parameters
  Bookmarks           Save URLs, not React state
  SEO                 Needs discoverable content, metadata, and good URL handling
  301 redirect        Permanent server-side URL redirect
  Protected route     Controls frontend page access
  Role-based route    Checks permissions or roles
  `Outlet`            Renders matching nested child
  Pathless route      Shares behavior without adding a URL segment
  `Navigate`          Declarative redirect
  `replace`           Replaces current history entry
  Index route         Default child at the parent URL
  Lazy loading        Loads page code when needed
  404 route           Handles unmatched paths
  `BrowserRouter`     Uses normal browser paths
  `HashRouter`        Uses hash-based paths

------------------------------------------------------------------------

## 17. Recommended learning order

1.  Basic routing: `BrowserRouter`, `Routes`, `Route`, `Link`
2.  SPA vs MPA
3.  Path parameters and query parameters
4.  Bookmarks and URL state
5.  URL changes, backward compatibility, and redirects
6.  SEO and UX considerations
7.  Protected routes
8.  `Navigate`, `replace`, and return-to-requested-page flow
9.  Nested routes, pathless routes, and `Outlet`
10. Role-based routes
11. Layout routes and index routes
12. `useNavigate`
13. Lazy loading
14. 404 routes and `BrowserRouter` vs `HashRouter`

**Final interview takeaway:** Routing is more than mapping a URL to a
component. A good routing design considers navigation, URL state,
browser history, bookmarks, SEO, user experience, authentication,
authorization, and maintainability.
