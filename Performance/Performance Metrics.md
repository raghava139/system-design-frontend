# Web Performance — Complete Flow

## 1. Page Loading Flow

Example: User opens an e-commerce laptop product page.

**Step 1: TTFB — Time to First Byte**
- Browser sends a request to the server.
- Measures how long until the first response byte arrives.
- Example: First response byte arrives after 300 ms.

**Step 2: FP — First Paint**
- Browser performs its first visual paint.
- Example: Page background changes from white to grey.

**Step 3: FCP — First Contentful Paint**
- First actual content appears: text, logo, SVG, or image.
- Example: “Laptop Store” heading appears at 600 ms.
- Good target: ≤ 1.8 seconds.

**Step 4: LCP — Largest Contentful Paint**
- Largest eligible contentful element in the viewport appears.
- Example: Main laptop image appears at 2.4 seconds.
- Good target: ≤ 2.5 seconds.

**Remember:**
- FP = First visual paint.
- FCP = First content appears.
- LCP = Largest contentful element appears.

FCP and LCP can both involve images. FCP is about the first content; LCP is about the largest eligible contentful element.

## 2. Interaction Flow

The page is visible. The user clicks Add to Cart.

**Step 5: FID — First Input Delay (Legacy)**
- Measures the delay before the browser starts processing the first qualifying interaction.
- Example: Browser takes 80 ms to start processing the first click.
- Replaced by INP in March 2024.

**Step 6: INP — Interaction to Next Paint**
- Measures the time from a user interaction until the next visual update.
- Example: User clicks Add to Cart; the cart count updates 300 ms later.
- Good target: ≤ 200 ms.

**Remember:**
- FID = Delay before processing starts.
- INP = Time until the next visual update.

## 3. Layout Stability

**Step 7: CLS — Cumulative Layout Shift**
- Measures unexpected movement of visible page elements.
- Example: An advertisement loads and pushes the laptop details and Add to Cart button downward.
- Good target: ≤ 0.1.

**Remember:**
- INP = How quickly the page responds to an interaction.
- CLS = Whether elements move unexpectedly.
- A visual update does not automatically mean a layout shift.

## 4. Other Performance Metrics

**TBT — Total Blocking Time**
- Measures accumulated blocking time from long tasks during the measured loading period in a lab test.
- A long task takes more than 50 ms.
- Example: An 80 ms task contributes 30 ms of blocking time.
- Helps diagnose main-thread blocking that can affect responsiveness.

**Speed Index**
- Measures how quickly visible content fills in during loading.
- Lower is generally better.

**TTI — Time to Interactive**
- Older metric estimating when the page became consistently interactive.

**FMP — First Meaningful Paint**
- Older, deprecated metric intended to estimate when the primary content became visible.

TTB, Speed Index, TTI, and FMP are not current Core Web Vitals.

## 5. The Three Current Core Web Vitals

| Metric | Measures | Good target |
|---|---|---|
| LCP | Loading performance | ≤ 2.5 seconds |
| INP | Interaction responsiveness | ≤ 200 ms |
| CLS | Visual stability | ≤ 0.1 |

These thresholds are evaluated at the 75th percentile of real user experiences, separately for mobile and desktop.

## 6. Final Memory Trick

**Loading:** TTFB → FP → FCP → LCP

**Interaction:** FID (legacy) → INP

**Stability:** CLS

This is a learning sequence, not a strict timeline. Layout shifts can occur during loading, and interactions can happen at any time.

**In one sentence:** A good website loads its main content quickly, responds quickly to users, and keeps its layout stable.