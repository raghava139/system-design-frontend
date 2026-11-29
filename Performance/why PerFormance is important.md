# Frontend System Design: Why Performance Matters

## 1. What Is Frontend Performance?

Frontend performance describes how quickly and smoothly a website loads,
displays content, and responds to user interactions.

**Example:** On a banking website, the dashboard should appear quickly,
and clicking **Transfer Money** should respond without freezing the
page.

------------------------------------------------------------------------

## 2. Why Is Performance Important?

### 2.1 User Experience (UX)

A fast, responsive application feels easy to use. Users can navigate
pages and complete tasks without unnecessary waiting.

**Example:** A user opens a banking dashboard and sees their account
balance promptly instead of staring at a blank screen.

**Frontend techniques:** Optimize images, load important content first,
reduce expensive JavaScript, and avoid blocking the main thread.

### 2.2 Productivity

When an application responds quickly, users can complete more tasks in
less time.

**Example:** In a warehouse management system (WMS), an employee scans
100 packages. If every scan causes the interface to freeze for two
seconds, the delays add up. A responsive interface lets the employee
continue scanning smoothly.

**Frontend techniques:** Keep interactions responsive, avoid unnecessary
rendering work, and provide immediate feedback while work is in
progress.

### 2.3 Customer Satisfaction

Users are more likely to trust and return to an application that feels
reliable and responsive.

**Example:** A customer checks card transactions. If the list loads
quickly and filters respond immediately, the customer has a smoother
experience. If the page repeatedly freezes, the customer may become
frustrated.

**Frontend techniques:** Show loading and error states clearly, prevent
layout shifts, and make interactions predictable.

### 2.4 Revenue and Profitability

Performance can influence whether users complete purchases or other
valuable actions. More completed transactions can increase revenue,
although performance is only one factor.

**Example:** A shopping website's checkout page is slow. Some customers
abandon the checkout before paying. Improving checkout responsiveness
may help more customers complete their orders.

**Frontend techniques:** Optimize checkout code, reduce unnecessary
network requests, and load only the resources required for the purchase
flow.

### 2.5 Operational Costs

Unnecessary requests, large assets, and inefficient processing can
consume extra bandwidth, server capacity, battery, and computing
resources.

**Example:** A dashboard sends the same API request repeatedly whenever
unrelated UI state changes. Reducing duplicate requests and caching
suitable data may lower network traffic and backend workload.

**Frontend techniques:** Cache appropriately, avoid duplicate requests,
compress assets, split code, and render only what is needed. Caching and
request reduction must respect data freshness and security requirements.

### 2.6 Competitive Advantage

When competing applications offer similar features, a faster and
smoother experience can make one product more attractive.

**Example:** Two online stores sell similar products at similar prices.
If one loads product pages quickly and has a smooth checkout while the
other is laggy, users may prefer the faster store.

**Frontend techniques:** Measure real-user performance, optimize the
slowest user journeys, and test on realistic devices and networks.

### 2.7 Google Search Ranking

Google considers page experience, including Core Web Vitals, among many
signals that can influence search visibility. Good performance does
**not** guarantee a higher ranking.

**Example:** Two pages provide similarly useful information. A page that
loads its main content promptly, responds well to interactions, and
avoids unexpected layout shifts provides a better experience. Search
ranking still depends on relevance, content quality, and other factors.

**Frontend techniques:** Optimize loading, interaction responsiveness,
and visual stability. Check results using PageSpeed Insights and
real-user data where available.

------------------------------------------------------------------------

## 3. Business Metrics

Performance is one factor that can affect user behavior. Metrics help a
business investigate what users are doing, but they do not prove that
performance caused a behavior.

### 3.1 Session Time

**Meaning:** The amount of time a user spends in a website session.

**Example:** A user spends 8 minutes browsing products on an online
store. Another user leaves after 10 seconds because the pages are slow.

**How to interpret it:** A short session is not always bad. A user might
find a phone number or account balance quickly and leave satisfied. A
long session is not always good either; the user might be stuck trying
to complete a task.

**What to do:** Compare session time with task completion, conversion,
page performance, and user feedback.

### 3.2 Bounce Rate

**Meaning:** In Google Analytics 4 (GA4), bounce rate is the percentage
of sessions that were **not engaged sessions**. An engaged session
generally lasts longer than 10 seconds, has a key event, or includes at
least two page or screen views.

**Example:** A user opens a product page, waits because it loads slowly,
and leaves without engaging. That session may count as a bounce.
However, a user who opens a page, quickly finds the required
information, and leaves can also have a short visit; the metric alone
does not tell us whether the experience was poor.

**What to do:** Examine bounce rate alongside loading performance,
engagement, conversions, and the page's purpose.

------------------------------------------------------------------------

## 4. Understanding Your Users

A website must work under different real-world conditions. Before
optimizing, understand the devices and networks people use.

### 4.1 Device

Users may access a website using a powerful desktop, an older laptop, a
mid-range phone, or a low-end smartphone. Devices differ in CPU speed,
memory, screen size, and capabilities.

**Example:** A product page with a large JavaScript bundle may load
acceptably on a powerful laptop but feel slow on an older phone.

**What to consider:** - Use responsive layouts for different screen
sizes. - Avoid unnecessarily large JavaScript bundles. - Optimize images
and fonts. - Be careful with memory-intensive components and very large
lists. - Test on representative low-end devices.

### 4.2 Network Quality

Users may have fast Wi-Fi, slow mobile data, high latency, packet loss,
or an unstable connection.

-   **Bandwidth:** How much data can be transferred per second.
-   **Latency:** How long it takes for data to travel between the client
    and server.
-   **Reliability:** How consistently the connection works.

**Example:** A page makes 30 sequential API requests. On a high-latency
mobile connection, the user may wait a long time even if each response
contains little data.

**What to consider:** - Reduce unnecessary requests. - Avoid serial
requests when independent requests can safely run in parallel. -
Compress and appropriately cache resources. - Lazy-load nonessential
content. - Show loading, retry, and error states. - Avoid downloading
large resources before they are needed.

### 4.3 CPU (Central Processing Unit)

The CPU executes JavaScript and performs many browser tasks, including
event handling, calculations, and work involved in updating the UI.

**Example:** A React component filters and sorts 50,000 records
synchronously every time a user types a character. The main thread may
be blocked, causing typing to lag.

**What to consider:** - Profile long tasks in Chrome DevTools. - Avoid
repeated expensive calculations. - Debounce suitable search input. -
Virtualize large lists. - Move suitable heavy computations to a Web
Worker. - Use React memoization tools only when measurement shows they
help.

### 4.4 GPU (Graphics Processing Unit)

The GPU helps with graphics work, such as rasterization and compositing.
The exact division of work depends on the browser, operating system, and
hardware. Not every visual task is handled entirely by the GPU.

**Example:** An animation that repeatedly changes layout-heavy
properties can cause visible jank. An animation using `transform` or
`opacity` may be easier for the browser to optimize, depending on the
page and device.

**What to consider:** - Prefer `transform` and `opacity` for many
animations when appropriate. - Avoid unnecessary visual effects and
excessive layers. - Check rendering and paint activity in browser
developer tools. - Test on actual target devices.

------------------------------------------------------------------------

## 5. How Everything Connects: A Real-World Example

Imagine a React-based shopping website.

1.  **Understand users:** Many customers use low-end phones and mobile
    data.
2.  **Measure the problem:** Product pages have slow loading and delayed
    interactions.
3.  **Find the bottleneck:** Images are oversized, JavaScript is heavy,
    and too many API requests are made.
4.  **Optimize:** Resize and compress images, split code, reduce
    unnecessary requests, and improve expensive rendering work.
5.  **Measure again:** Compare loading time, interaction responsiveness,
    layout stability, and real-user task completion.
6.  **Evaluate business impact:** Check whether users engage more often
    or complete checkout more frequently, while accounting for other
    factors.

**Flow:** Understand users → Measure performance → Identify bottlenecks
→ Optimize → Measure again → Evaluate user and business outcomes.

------------------------------------------------------------------------

## 6. Core Web Vitals: Useful Performance Measurements

  -----------------------------------------------------------------------
  Metric                  What it measures        Good target
  ----------------------- ----------------------- -----------------------
  **LCP (Largest          Loading performance:    2.5 seconds or less
  Contentful Paint)**     when the main content   
                          is likely visible       

  **INP (Interaction to   Responsiveness across   200 milliseconds or
  Next Paint)**           user interactions       less

  **CLS (Cumulative       Unexpected visual       0.1 or less
  Layout Shift)**         movement of page        
                          content                 
  -----------------------------------------------------------------------

These targets are assessed at the 75th percentile of real-user visits,
separately for mobile and desktop.

**Examples:** - **Poor LCP:** The main product image takes a long time
to appear. - **Poor INP:** Clicking **Add to Cart** causes a noticeable
delay before the page responds. - **Poor CLS:** The user tries to click
**Buy Now**, but an advertisement loads above it and shifts the button.

------------------------------------------------------------------------

## 7. Quick Revision for Interviews

### Why is frontend performance important?

It improves user experience and productivity, can increase customer
satisfaction and completed transactions, can reduce resource usage,
creates a competitive advantage, and may support search visibility.

### Which business metrics can be affected?

Session time, bounce rate, engagement, conversion rate, and task
completion. These metrics have multiple causes, so they should be
interpreted together.

### What user conditions should we understand?

-   **Device:** Screen size, CPU capability, and available memory.
-   **Network:** Bandwidth, latency, and reliability.
-   **CPU:** JavaScript execution and other main-thread work.
-   **GPU:** Graphics rendering and compositing.

### What is the key performance principle?

> Measure real-user performance, identify the bottleneck, optimize it,
> and measure again. Do not optimize blindly.
