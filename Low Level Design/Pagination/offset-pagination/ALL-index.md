# Frontend Pagination, Infinite Scroll & Virtualization

## 1. Client-Side Pagination

All data is fetched first. Display only the current page using `slice()`.

```jsx
const [currentPage, setCurrentPage] = useState(1);
const LIMIT = 10;

const totalPages = Math.ceil(products.length / LIMIT);

const startIndex = (currentPage - 1) * LIMIT;
const endIndex = startIndex + LIMIT;

const visibleProducts = products.slice(startIndex, endIndex);
```

Navigation:

```jsx
const nextPage = () => setCurrentPage(p => p + 1);
const prevPage = () => setCurrentPage(p => Math.max(1, p - 1));
```

Render:

```jsx
{visibleProducts.map(product => (
  <ProductCard key={product.id} {...product} />
))}
```

**Remember:** Client-side pagination = fetch all + `slice()`.

---

## 2. Server-Side Pagination — Offset

Fetch only the requested page from the API.

```jsx
const [products, setProducts] = useState([]);
const [currentPage, setCurrentPage] = useState(0);

const LIMIT = 10;
const offset = currentPage * LIMIT;
```

API request:

```jsx
useEffect(() => {
  const fetchProducts = async () => {
    const res = await fetch(
      `/api/products?limit=${LIMIT}&offset=${offset}`
    );

    const data = await res.json();
    setProducts(data.products);
  };

  fetchProducts();
}, [offset]);
```

Navigation:

```jsx
const nextPage = () => setCurrentPage(p => p + 1);
const prevPage = () => setCurrentPage(p => Math.max(0, p - 1));
```

**Formula:**

```js
offset = currentPage * LIMIT;
```

Page 1 = 0, Page 2 = 10, Page 3 = 20.

---

## 3. Server-Side Pagination — Cursor

Continue fetching from the last cursor returned by the API.

```jsx
const [products, setProducts] = useState([]);
const [nextCursor, setNextCursor] = useState(null);
const [hasMore, setHasMore] = useState(true);
const [isLoading, setIsLoading] = useState(false);

const LIMIT = 10;

const fetchNextPage = async () => {
  if (isLoading || !hasMore) return;

  setIsLoading(true);

  try {
    const params = new URLSearchParams({ limit: String(LIMIT) });

    if (nextCursor !== null) {
      params.set("cursor", nextCursor);
    }

    const res = await fetch(`/api/products?${params}`);
    const data = await res.json();

    setProducts(prev => [...prev, ...data.products]);
    setNextCursor(data.nextCursor);
    setHasMore(data.hasMore);
  } finally {
    setIsLoading(false);
  }
};
```

**Important frontend logic:**

```js
setProducts(prev => [...prev, ...data.products]);
```

**Remember:** Cursor pagination = send cursor + append data + update nextCursor.

The backend provides `nextCursor` and `hasMore`.

---

## 4. Infinite Scroll — Manual

Listen to the window scroll event and check whether the user is near the bottom.

```jsx
useEffect(() => {
  const handleScroll = () => {
    const isNearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 100;

    if (isNearBottom && hasMore && !isLoading) {
      fetchNextPage();
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, [hasMore, isLoading, fetchNextPage]);
```

**Formula:**

```js
window.innerHeight + window.scrollY
  >= document.documentElement.scrollHeight - threshold;
```

Remember:
- `scrollY` = how far the page has scrolled.
- `innerHeight` = viewport height.
- `scrollHeight` = total document height.
- `threshold` = how close to the bottom before fetching.

---

## 5. Infinite Scroll — Automatic (IntersectionObserver)

Observe a sentinel element placed after the list.

```jsx
const observerRef = useRef(null);

useEffect(() => {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && hasMore && !isLoading) {
      fetchNextPage();
    }
  }, {
    root: null,
    rootMargin: "100px",
    threshold: 0
  });

  const sentinel = observerRef.current;

  if (sentinel) {
    observer.observe(sentinel);
  }

  return () => observer.disconnect();
}, [hasMore, isLoading, fetchNextPage]);
```

Place sentinel after products:

```jsx
{products.map(product => (
  <ProductCard key={product.id} {...product} />
))}

<div ref={observerRef}></div>
```

Remember:
- `root: null` = browser viewport.
- `rootMargin: "100px"` = start loading before the sentinel becomes visible.
- `entry.isIntersecting` = sentinel intersects the root.
- Cleanup = `observer.disconnect()`.

---

## 6. Virtualization with Overscan

Render only visible rows plus extra rows before and after the viewport.

Assumption: Fixed-height rows.

```jsx
const ITEM_HEIGHT = 50;
const CONTAINER_HEIGHT = 300;
const OVERSCAN = 2;

const [scrollTop, setScrollTop] = useState(0);
```

### Core formulas

```jsx
const visibleCount = Math.ceil(
  CONTAINER_HEIGHT / ITEM_HEIGHT
);

const startIndex = Math.floor(
  scrollTop / ITEM_HEIGHT
);

const endIndex = startIndex + visibleCount;
```

### Overscan formulas

```jsx
const renderStart = Math.max(
  0,
  startIndex - OVERSCAN
);

const renderEnd = Math.min(
  products.length,
  endIndex + OVERSCAN
);
```

### Positioning formulas

```jsx
const totalHeight = products.length * ITEM_HEIGHT;

const offsetY = renderStart * ITEM_HEIGHT;

const visibleProducts = products.slice(
  renderStart,
  renderEnd
);
```

### Scroll handler

```jsx
const handleScroll = event => {
  setScrollTop(event.currentTarget.scrollTop);
};
```

### Render

```jsx
<div
  style={{
    height: CONTAINER_HEIGHT,
    overflowY: "auto"
  }}
  onScroll={handleScroll}
>
  <div
    style={{
      height: totalHeight,
      position: "relative"
    }}
  >
    <div style={{ transform: `translateY(${offsetY}px)` }}>
      {visibleProducts.map(product => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  </div>
</div>
```

Remember:
- `visibleCount` = number of rows fitting in viewport.
- `startIndex` = first visible row.
- `endIndex` = end of visible range.
- `renderStart` = start after overscan.
- `renderEnd` = end after overscan.
- `totalHeight` = full list height.
- `offsetY` = position of rendered rows.
- Overscan improves scrolling smoothness by rendering extra rows.

---

## Last-Minute Interview Revision

| Concept | Formula / Logic |
|---|---|
| Client pagination | `data.slice(startIndex, endIndex)` |
| Total pages | `Math.ceil(totalRecords / LIMIT)` |
| Offset pagination | `currentPage * LIMIT` |
| Cursor pagination | `nextCursor` + append records |
| Manual infinite scroll | `scrollY + innerHeight >= scrollHeight - threshold` |
| Automatic infinite scroll | `IntersectionObserver` |
| Virtualization | `scrollTop / ITEM_HEIGHT` |
| Overscan | Expand render start/end |
| Virtual list height | `data.length * ITEM_HEIGHT` |
| Virtual list position | `renderStart * ITEM_HEIGHT` |

## Important Interview Difference

- Pagination = controls how much data is fetched or displayed.
- Infinite scroll = automatically fetches more data during scrolling.
- Virtualization = controls how many DOM elements are rendered.
- Infinite scroll + virtualization = can be used together.

**Production checklist:** Loading state, error handling, duplicate-request prevention, cleanup, and stable React keys.