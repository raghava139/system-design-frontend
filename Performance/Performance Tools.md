# Frontend Performance Monitoring Tools

## 1. Developer Tools (Browser DevTools)

Used to analyze and debug frontend performance directly in the browser.

### Lighthouse
- Measures website performance, accessibility, SEO, and best practices.
- Provides performance scores and improvement suggestions.
- Helps identify issues affecting Core Web Vitals.

### Network Tab
- Analyzes network requests and resource loading.
- Checks API response times, file sizes, and loading priorities.
- Helps identify slow API calls and large resources.
- Supports network throttling (3G, 4G, Slow 3G, etc.).

### Performance Tab
- Records and analyzes browser runtime performance.
- Identifies long tasks and main-thread blocking.
- Helps investigate JavaScript execution, rendering, layout, and painting.
- Useful for identifying performance bottlenecks.

## 2. Lab Data (Simulated Data)

Lab data is collected in a controlled environment using predefined device and network conditions.

Used to reproduce and debug performance issues.

- WebPageTest (https://www.webpagetest.org/)
- Lighthouse (Chrome DevTools)

## 3. Real User Monitoring (RUM)

RUM collects performance data from actual users visiting a website.

Helps understand real-world user experience across different devices, browsers, and network conditions.

### Tools

- **Chrome UX Report (CrUX)** – Real-world Chrome user experience data and Core Web Vitals.
- **PageSpeed Insights** – Combines real-user CrUX data with Lighthouse lab analysis.
  https://pagespeed.web.dev/
- **Request Metrics** – Real User Monitoring and frontend performance analysis.
  https://requestmetrics.com/
- **Microsoft Clarity** – User behavior analytics, heatmaps, and session recordings.
  https://clarity.microsoft.com/
- **New Relic** – Application Performance Monitoring (APM) and browser monitoring.
- **Sentry** – Frontend error tracking, performance monitoring, and transaction tracing.
- **Google Analytics (GA4)** – User behavior, engagement, and website analytics.

## 4. Practical Tips

### Lighthouse
- Run tests in an Incognito window to reduce interference from browser extensions.
- Dock DevTools in a separate window when needed.
- Select the correct device: Mobile or Desktop.
- Run multiple tests and compare results.
- Check Performance, Accessibility, Best Practices, and SEO scores.

### Network Tab
- Check resource loading priority:
  - Low
  - Medium
  - High
  - Highest
- Use network throttling to simulate slow connections:
  - 3G
  - 4G
  - Slow 3G
- Check:
  - Request and response time
  - File size
  - HTTP status codes
  - Waterfall timeline
  - Initiator
  - Cache behavior
- Identify slow API calls and large assets.

### Performance Tab
- Record page interactions and analyze the performance timeline.
- Check the Main thread for long-running JavaScript tasks.
- Identify scripting, rendering, layout, and painting bottlenecks.
- Look for unnecessary re-renders and expensive JavaScript execution.
- Inspect layout shifts and long tasks.
- Check the browser's rendering and frame activity.
- Use the Dock/Undock option to arrange DevTools comfortably.

## 5. Important Interview Concept

**Lab Data vs Real User Monitoring (RUM)**

| Lab Data | Real User Monitoring |
|---|---|
| Simulated environment | Actual user environment |
| Controlled conditions | Real-world conditions |
| Helps reproduce issues | Helps discover real-world issues |
| Useful for debugging | Useful for monitoring production |
| Example: Lighthouse | Example: CrUX, New Relic, Sentry |

**Remember:**
- Lab testing helps identify and reproduce performance problems.
- RUM helps understand how real users experience the application.
- Use both to measure, debug, and continuously improve frontend performance.