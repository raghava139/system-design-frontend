# Logging & Monitoring --- Frontend System Design and Interview Notes

## 1. Overview

**Goal:** Understand what users experience in production, detect
problems quickly, identify the cause, and reduce the impact.

The lifecycle is:

``` text
Collect (logs, metrics, traces, events)
        ↓
Monitor (dashboards, trends, thresholds)
        ↓
Alert (notify the right people)
        ↓
Investigate and prioritize
        ↓
Mitigate / fix
        ↓
Prevent recurrence
```

Logging and monitoring are related, but they are not the same:

-   **Logging:** Records individual events and useful diagnostic
    details.
-   **Metrics:** Numeric measurements aggregated over time, such as
    error rate or page-load duration.
-   **Tracing:** Follows one request or operation across multiple
    services.
-   **Monitoring:** Continuously evaluates telemetry to understand
    system health.
-   **Alerting:** Notifies a person or system when a condition needs
    attention.

## 2. Collecting data: logs and telemetry

Telemetry is the data emitted by an application and its infrastructure
so that engineers can understand how the system behaves.

### 2.1 Performance metrics

Capture measurements that describe loading speed, responsiveness, and
runtime performance.

  -----------------------------------------------------------------------
  Area                    What to measure         Example
  ----------------------- ----------------------- -----------------------
  Web Vitals              User-perceived loading, LCP, INP, CLS
                          responsiveness, and     
                          visual stability        

  Paint timings           How quickly the browser First Paint, First
                          renders content         Contentful Paint

  API performance         Request duration and    `/profile` takes 450 ms
                          failure rate            

  Feature/scenario timing Time taken to complete  Checkout takes 2.4
                          a user workflow         seconds

  Resource timing         Time spent loading      `app.js` takes 800 ms
                          scripts, stylesheets,   
                          images, and fonts       

  Runtime responsiveness  Long tasks, main-thread Scroll animation drops
                          blocking, frame rate    frames
                          where relevant          
  -----------------------------------------------------------------------

Useful Web Vitals:

-   **LCP (Largest Contentful Paint):** When the largest visible content
    element is rendered.
-   **INP (Interaction to Next Paint):** How responsive the page is to
    user interactions.
-   **CLS (Cumulative Layout Shift):** How much unexpected visual
    movement occurs.

Measure performance by page, device class, browser, geography, and
release version where appropriate. Aggregates can hide problems
affecting a smaller group of users.

### 2.2 Resource and application errors

Capture failures from both the browser and backend.

-   **HTTP 4xx:** Client/request-side errors, such as 401 Unauthorized,
    403 Forbidden, 404 Not Found, and 429 Too Many Requests.
-   **HTTP 5xx:** Server-side failures, such as 500 Internal Server
    Error and 503 Service Unavailable.
-   **API failures:** Failed requests, timeouts, unexpected response
    formats, and failed retries.
-   **Network errors:** Offline state, DNS/TLS/connectivity failures,
    aborted requests, and timeouts.
-   **Client exceptions:** Unhandled JavaScript errors, unhandled
    promise rejections, and rendering errors.
-   **Resource-loading errors:** Failed JavaScript, CSS, image, or font
    downloads.

Do not treat every 4xx as an application defect. For example, a 404 may
be expected in some flows, while a sudden increase in 401s may indicate
an authentication issue.

### 2.3 User interactions and product events

Capture meaningful interactions that help explain user journeys and
product usage:

-   Button clicks and navigation.
-   Form submissions and validation failures.
-   Search queries or filter usage, where privacy rules permit.
-   Login, logout, and session events.
-   Checkout started, payment attempted, and purchase completed.
-   Feature usage, such as enabling a card control or opening a
    dashboard.

**Example --- checkout funnel**

``` text
checkout_started       1,000 users
payment_attempted        800 users
purchase_completed       720 users
```

This helps identify where users abandon a flow. A click on "Buy" is not
proof of a purchase; record the confirmed business outcome separately.

Capture only events that answer a clear product or engineering question.
Avoid collecting passwords, payment-card data, access tokens, or
unnecessary personal information.

### 2.4 Resource utilization

Monitor the resources consumed by the application and its supporting
systems:

-   CPU utilization.
-   Memory usage and memory growth.
-   Browser main-thread activity and long tasks.
-   Backend CPU, memory, disk, and connection-pool usage.
-   Queue depth and worker utilization, where applicable.

For frontend applications, browser APIs and performance tooling can
provide useful signals, but browser JavaScript generally cannot inspect
all device-level CPU and memory details reliably across browsers. Use
supported browser measurements and backend/infrastructure monitoring for
the rest.

### 2.5 Custom events

Custom events represent business-specific actions that generic
performance metrics cannot explain.

Examples:

-   `login_succeeded`
-   `checkout_started`
-   `payment_failed`
-   `purchase_completed`
-   `card_limit_updated`

A useful event usually includes: - Event name. - Timestamp. -
Application version. - Anonymous session or user identifier, where
permitted. - Relevant non-sensitive context, such as plan type or
payment method category. - Outcome or error category.

Define event names and properties consistently so that dashboards remain
meaningful.

## 3. Tools and where they fit

  -----------------------------------------------------------------------
  Tool                                Common use
  ----------------------------------- -----------------------------------
  Google Analytics                    Product analytics, events, funnels,
                                      and user journeys

  Microsoft Clarity                   Session recordings and heatmaps for
                                      understanding user experience

  Sentry                              Frontend/backend error tracking,
                                      stack traces, releases, and
                                      performance monitoring

  LogRocket                           Session replay combined with
                                      application logs and errors

  OpenTelemetry                       Vendor-neutral instrumentation and
                                      collection of traces, metrics, and
                                      logs
  -----------------------------------------------------------------------

These tools overlap in some areas but are not interchangeable. Choose
based on the question being answered, the systems being monitored,
privacy requirements, and the team's existing observability platform.

### What does Sentry's p50, p75, p90, and p99 mean?

These are **percentiles**: they describe the distribution of observed
values, such as page-load or API response times.

Suppose 100 API requests are sorted from fastest to slowest:

-   **p50 (50th percentile):** The median. About 50% of requests
    completed at or below this value.
-   **p75 (75th percentile):** About 75% completed at or below this
    value.
-   **p90 (90th percentile):** About 90% completed at or below this
    value.
-   **p99 (99th percentile):** About 99% completed at or below this
    value; roughly the slowest 1% are above it.

Example:

  Percentile     API response time
  ------------ -------------------
  p50                       120 ms
  p75                       220 ms
  p90                       500 ms
  p99                     1,800 ms

Interpretation: - A typical request is around 120 ms. - Most requests
finish within 500 ms. - A small but important tail of requests takes
much longer.

**Why is p99 important?**

Averages can hide rare but severe slowdowns. If most users get a fast
response but a small percentage wait several seconds, the average may
still look acceptable. At high traffic volumes, that small percentage
can represent many users.

Use p50 to understand typical experience and p90/p99 to understand
slower experiences and tail latency. Always consider sample size, time
window, endpoint, device, geography, and release version. A p99
calculated from very few requests can be unstable.

## 4. Correlation ID and distributed tracing

A **correlation ID** is an identifier used to connect related logs and
operations belonging to the same user action or request.

Example: a user clicks "Place order."

``` text
Browser
  request: POST /orders
  correlation-id: abc-123
       ↓
API Gateway
  correlation-id: abc-123
       ↓
Order Service
  correlation-id: abc-123
       ↓
Payment Service
  correlation-id: abc-123
```

If the payment operation fails, engineers can search logs for `abc-123`
and follow the request across services.

Important distinctions:

-   A **correlation ID** links related events or requests.
-   A **trace ID** identifies a distributed trace.
-   A **span ID** identifies one operation within that trace.

OpenTelemetry supports distributed tracing with trace and span context
propagation. A correlation ID can be useful alongside tracing, but it is
not automatically a complete distributed trace.

Frontend considerations: - Generate or receive a request identifier and
propagate it in request headers when the backend supports it. - Include
the identifier in client-side error reports where safe. - Do not put
secrets or personal information inside IDs. - Avoid treating a user ID
as a correlation ID.

## 5. Feature flags

A **feature flag** is a runtime-controlled switch that determines
whether a feature or behavior is enabled for a user or environment.

Example:

``` js
if (flags.newCheckout) {
  return <NewCheckout />;
}

return <LegacyCheckout />;
```

### Why do companies use feature flags?

1.  **Gradual rollout:** Enable a feature for 1%, then 10%, then 50%,
    and eventually all eligible users.
2.  **Canary release:** Validate a change with a small audience before
    broad release.
3.  **Fast mitigation:** Disable a problematic feature without waiting
    for a full redeployment, if the flag system supports runtime
    changes.
4.  **A/B testing:** Compare different experiences with appropriate
    experiment design.
5.  **Targeting:** Enable a feature for selected environments, regions,
    accounts, or user cohorts.
6.  **Decoupled deployment and release:** Deploy code without
    immediately exposing the feature to everyone.

Feature flags should have owners, clear defaults, safe fallback
behavior, monitoring, and an expiry/review plan. Remove temporary flags
when they are no longer needed. A flag is not a replacement for
authorization or security checks.

## 6. Monitoring and alerting

Monitoring turns collected telemetry into a view of system health.

Typical monitoring areas:

  -----------------------------------------------------------------------
  Area                                Signals to monitor
  ----------------------------------- -----------------------------------
  User experience                     LCP, INP, CLS, page-load time,
                                      workflow completion

  API health                          Latency percentiles, request
                                      volume, error rate, timeout rate

  Frontend health                     JavaScript exceptions, failed
                                      resource loads, blank-screen or
                                      render failures

  Infrastructure                      CPU, memory, disk, network, queue
                                      depth

  Business health                     Checkout success, payment failure,
                                      login success, conversion

  Releases                            Error rate and performance
                                      before/after deployment
  -----------------------------------------------------------------------

### Alerting flow

``` text
Telemetry / metrics
       ↓
Define a threshold or condition
       ↓
Condition is sustained or breached
       ↓
Create an alert
       ↓
Notify the responsible team
       ↓
Investigate and respond
```

Examples of alert conditions: - API 5xx error rate rises above the
agreed limit for a sustained period. - p95 or p99 latency exceeds the
service objective. - Checkout or payment success rate drops
significantly. - A new release causes a sharp increase in JavaScript
exceptions. - Memory usage grows continuously and approaches a known
limit.

Notifications may go through email, Slack, SMS, or an on-call escalation
process.

Examples of incident/on-call tools include PagerDuty, Squadcast, and
Zenduty. Slack is a communication and collaboration tool; it can receive
alerts from monitoring systems, but it is not by itself the monitoring
system.

Good alerts should be actionable, have a clear owner, include a
dashboard or runbook link, and avoid excessive noise. Prefer alerting on
user impact and service-level objectives rather than every small metric
fluctuation.

## 7. Fixing production issues

A practical incident-response sequence:

### 7.1 Prioritize

Teams may use severity levels such as P0--P3. Exact definitions differ
by company, so agree on them within the organization.

  -----------------------------------------------------------------------
  Priority                Typical meaning         Example
  ----------------------- ----------------------- -----------------------
  P0                      Critical, widespread    Core application
                          outage or severe        unavailable for most
                          business/security       users
                          impact                  

  P1                      Major functionality     Payments failing for a
                          impaired; significant   large portion of users
                          user impact             

  P2                      Limited impact or a     One feature is degraded
                          workaround exists       for a subset of users

  P3                      Minor issue or          Small UI issue with no
                          low-impact defect       meaningful workflow
                                                  impact
  -----------------------------------------------------------------------

Prioritize using: - Number and percentage of users affected. - Business
criticality. - Severity of data, security, or financial impact. -
Whether a workaround exists. - Duration and rate of deterioration.

### 7.2 Debug

Use evidence to narrow down the cause:

1.  Confirm the user impact and reproduce the issue if possible.
2.  Check when it started and whether it aligns with a deployment or
    configuration change.
3.  Inspect dashboards for latency, error rate, and affected user
    segments.
4.  Search logs using the correlation ID or trace ID.
5.  Inspect stack traces and source-mapped production errors.
6.  Use session replay, when available and privacy-safe, to understand
    the sequence of user actions.
7.  Compare affected and unaffected browsers, devices, regions, and
    application versions.
8.  Form a hypothesis, test it, and verify the root cause.

**Source maps** map minified production JavaScript back to the original
source files and lines, making stack traces easier to understand. Upload
source maps securely to the error-monitoring platform; do not expose
sensitive source files publicly by default.

**Session replay** helps reconstruct what happened in a browser session.
Mask sensitive fields and follow consent, retention, and privacy
requirements.

### 7.3 Mitigate

The immediate goal is to reduce user impact, even before the permanent
fix is ready.

Possible actions: - Roll back the problematic release. - Disable the
affected feature using a feature flag. - Apply a safe hotfix. - Route
traffic away from an unhealthy service. - Rate-limit abusive or
excessive traffic. - Use a safe fallback or temporarily disable a
non-critical workflow.

After mitigation, verify that the error rate and user impact have
returned to acceptable levels.

### 7.4 Prevent recurrence

After resolving the incident:

-   Add unit, integration, and end-to-end tests for the failure
    scenario.
-   Add or improve linting, type checking, and static analysis.
-   Strengthen code review and release checks.
-   Add monitoring and actionable alerts for the failure signal.
-   Improve input validation, rate limiting, and security controls where
    relevant.
-   Review performance budgets and regression checks.
-   Document the root cause, timeline, impact, mitigation, and follow-up
    actions.

A blameless post-incident review focuses on system improvements rather
than assigning personal blame.

## 8. Interview questions and answer frameworks

### Q1. How do you debug live user issues?

**Answer framework:**

1.  Understand the impact: which users, feature, browser, region, and
    release are affected?
2.  Check monitoring dashboards for error rate, latency, and performance
    changes.
3.  Use Sentry or a similar tool to inspect the exception, stack trace,
    release, and affected environments.
4.  Use correlation/trace IDs to connect frontend and backend activity.
5.  Use session replay, if available and privacy-safe, to understand the
    user journey.
6.  Reproduce the issue and isolate the cause.
7.  Mitigate through rollback, feature flag, or hotfix.
8.  Verify recovery and add tests/alerts to prevent recurrence.

### Q2. What do you log?

Log events that help answer a specific debugging, reliability, security,
or product question:

-   Application errors and unhandled promise rejections.
-   API request outcomes, duration, and error category.
-   Important workflow transitions and failures.
-   Application version, environment, browser, and device category.
-   Correlation ID or trace context.
-   Relevant custom business events.

Avoid logging passwords, tokens, card data, sensitive form values, or
unnecessary personal data. Apply access controls, retention limits, and
redaction.

### Q3. What should be monitored?

Monitor four broad dimensions:

1.  **User experience:** Web Vitals, page responsiveness, workflow
    completion, and frontend errors.
2.  **Service health:** API latency percentiles, traffic, error rates,
    and availability.
3.  **Infrastructure:** CPU, memory, disk, network, queues, and
    dependencies.
4.  **Business outcomes:** Login success, checkout completion, payment
    success, and feature adoption.

The key is to connect technical signals to actual user and business
impact.

### Q4. What is the difference between logging, monitoring, and alerting?

-   Logging records what happened.
-   Monitoring evaluates the health and behavior of the system over
    time.
-   Alerting notifies the responsible people when an important condition
    requires action.

### Q5. How would you roll out a risky frontend feature?

Use a feature flag, release to a small cohort, monitor errors and
user-impact metrics, gradually increase exposure, and disable or roll
back if the agreed thresholds are breached.

## 9. Practical frontend example

Imagine a new checkout page is released.

**Collect** - `checkout_started` and `purchase_completed` events. - API
duration and status for payment requests. - JavaScript exceptions and
failed resource loads. - Web Vitals and checkout completion time. -
Application version and a request/trace identifier.

**Monitor** - Payment API p95/p99 latency. - Payment failure rate. -
Checkout completion rate. - JavaScript error rate by release. - LCP and
INP for the checkout page.

**Alert** - Payment failures exceed the agreed threshold. - Checkout
completion drops sharply. - A new release causes a significant increase
in frontend exceptions.

**Fix** - Prioritize based on user and business impact. - Inspect Sentry
stack traces and relevant backend logs. - Use the trace/correlation ID
to follow the failing request. - Disable the new checkout using a
feature flag or roll back. - Verify recovery, then ship a tested fix.

## 10. Quick revision

-   **Telemetry:** Data emitted by applications and infrastructure.
-   **Log:** A record of an event.
-   **Metric:** A numeric measurement over time.
-   **Trace:** The path of an operation across services.
-   **Correlation ID:** An identifier that links related events or
    requests.
-   **p50:** Median; half of observed values are at or below it.
-   **p99:** Tail latency; about 99% of observed values are at or below
    it.
-   **Feature flag:** A runtime switch controlling feature exposure.
-   **Source map:** Connects minified production code to original source
    locations.
-   **Session replay:** Reconstructs a browser session to help
    investigate user experience.
-   **Alert:** An actionable notification triggered by a condition.
-   **Mitigation:** A short-term action that reduces impact.
-   **Post-incident review:** A structured review that drives
    prevention.

**Remember the lifecycle: Collect → Monitor → Alert → Prioritize → Debug
→ Mitigate → Prevent.**
