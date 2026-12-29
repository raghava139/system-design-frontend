# REAL-TIME UPDATES – FRONTEND INTERVIEW NOTES

## What are Real-Time Updates?

Real-time updates allow applications to receive or exchange new data between client and server with minimal delay, without refreshing the page.

**4 Communication Techniques:**
1. API Polling (Short Polling & Long Polling)
2. Server-Sent Events (SSE)
3. WebSockets
4. Webhooks

---

# 1. API POLLING

**Definition:** Client repeatedly sends HTTP requests to the server to check whether new data is available.

### A. SHORT POLLING

**Definition:** Client sends requests at fixed time intervals. Server responds immediately, even if no new data is available.

**Scenario – Notification Application**

1. Client requests notification count.
2. Server responds with 5 notifications.
3. Client waits 5 seconds.
4. Client sends another request.
5. Server responds with 6 notifications if a new notification arrived.

**Flow:**
```text
Client              Server
  |                     |
  |---- Request ------->|
  |<--- Response -------|
  |                     |
  |    Wait 5 sec       |
  |                     |
  |---- Request ------->|
  |<--- Response -------|
```

**Examples:**
- Notification count
- Dashboard updates
- Order status tracking

**Advantages:**
- Easy to implement.
- HTTP compatible.
- Simple architecture.

**Disadvantages:**
- Repeated API calls.
- More network/server overhead.
- Updates depend on polling interval.

### B. LONG POLLING

**Definition:** Client sends an HTTP request, and the server holds that request open until new data arrives or a timeout occurs.

**Scenario – Live Chat Application**

1. User B sends a request asking for new messages.
2. Server holds the request because no new message is available.
3. User A sends a message.
4. Server responds to User B's pending request with the new message.
5. User B receives the response.
6. User B immediately sends another request.

**Flow:**
```text
Client              Server
  |                     |
  |---- Request ------->|
  |                     |
  |    Server waits     |
  |                     |
  |   New message       |
  |   arrives           |
  |                     |
  |<--- Response -------|
  |                     |
  |---- New Request --->|
```

**Examples:**
- Chat applications
- Notification systems
- Live updates

**Advantages:**
- Fewer unnecessary empty responses than short polling.
- Updates can arrive without waiting for the next fixed interval.

**Disadvantages:**
- Server holds HTTP requests open.
- Timeout and reconnection handling required.
- More complex than short polling.

**Remember:**
- Short Polling: Request → Response → Wait → Request.
- Long Polling: Request → Wait → Response → Immediate Request.

---

# 2. SERVER-SENT EVENTS (SSE)

**Definition:** SSE establishes a persistent HTTP connection through which the server continuously pushes updates to the client.

**Communication:** One-way (Server → Client).

**Scenario – Live Stock Market Dashboard**

1. Browser establishes an SSE connection.
2. Server keeps the connection open.
3. Stock price changes.
4. Server pushes the updated price.
5. Frontend receives the update and displays the latest price.
6. No repeated requests are needed for each update.

**Flow:**
```text
Client              Server
  |                     |
  |---- Connect ------->|
  |<--- Update 1 -------|
  |<--- Update 2 -------|
  |<--- Update 3 -------|
  |<--- Update 4 -------|
```

**Examples:**
- Live stock prices
- Live sports scores
- News feeds
- AI response streaming
- Live notifications

**Advantages:**
- No repeated requests for every update.
- Automatic reconnection supported by EventSource.
- Uses standard HTTP.

**Disadvantages:**
- One-way communication only.
- Not suitable when frequent client-to-server messages are required.
- Connection and infrastructure limits need consideration.

**Remember:**
Client connects once → Server continuously pushes updates.

---

# 3. WEBSOCKETS

**Definition:** WebSockets establish a persistent, full-duplex connection that allows both client and server to exchange messages simultaneously.

**Communication:** Two-way (Client ↔ Server).

**Scenario – Live Chat Application (WhatsApp-like)**

1. User A and User B establish WebSocket connections with the server.
2. User A sends a message.
3. Server receives the message.
4. Server forwards the message to User B.
5. User B can reply through the same connection.
6. Both users can exchange messages without creating a new HTTP request for every message.

**Flow:**
```text
User A             Server             User B
  |                   |                   |
  |---- Message ----->|                   |
  |                   |---- Message ----->|
  |                   |                   |
  |                   |<---- Reply -------|
  |<---- Reply -------|                   |
```

**Examples:**
- Live chat applications
- Google Docs (collaborative editing)
- Multiplayer games
- Online collaborative editors
- Real-time trading applications

**Advantages:**
- Two-way communication.
- Low latency.
- Persistent connection.
- No repeated HTTP request per message.

**Disadvantages:**
- More complex implementation.
- Connection management required.
- Reconnection handling required.
- Scaling persistent connections can be challenging.

**Remember:**
Client ↔ Server (Persistent, full-duplex communication).

---

# 4. WEBHOOKS

**Definition:** A webhook is an event-driven HTTP callback where one server automatically sends an HTTP request to another server when a specific event occurs.

**Communication:** Usually Server → Server.

**Scenario – Online Shopping Payment (Razorpay)**

1. Customer clicks Pay Now.
2. Frontend sends a request to the merchant backend.
3. Backend creates a payment order with Razorpay.
4. Customer completes payment.
5. Razorpay detects payment success.
6. Razorpay sends an HTTP POST request to the merchant backend's webhook endpoint.
7. Backend verifies the webhook signature.
8. Backend updates the order status to PAID in the database.
9. Frontend fetches the updated status or receives a separate SSE/WebSocket update.

**Flow:**
```text
Customer
   |
   v
React Frontend
   |
   v
Merchant Backend
   |
   v
Razorpay
   |
   | Payment Success
   |
   v
Webhook POST Request
   |
   v
Merchant Backend
   |
   v
Verify Signature
   |
   v
Database
Order = PAID
```

**Examples:**
- Razorpay payment success
- Stripe payment notifications
- GitHub push events
- Third-party order status notifications

**Advantages:**
- Event-driven notifications.
- No repeated polling required between provider and backend.
- Efficient for notifying external systems.

**Disadvantages:**
- Requires a publicly reachable endpoint in typical integrations.
- Signature verification required.
- Duplicate event handling required.
- Retry and failure handling required.

**Remember:**
Event happens → One server notifies another server.

---

# 5. API POLLING vs WEBSOCKETS

| API POLLING | WEBSOCKETS |
|---|---|
| Repeated API requests | Persistent connection |
| Client repeatedly asks for updates | Both sides can send messages |
| Repeated request/response cycles | No repeated HTTP request per message |
| More request overhead | Less request overhead for frequent messages |
| Easy to implement | Comparatively complex |
| HTTP | WebSocket protocol |
| Near real-time (depending on interval) | Low-latency real-time communication |
| Short & Long Polling | Full-duplex communication |

### When to use?

| Requirement | Suitable Technology |
|---|---|
| Notification count every 5 seconds | Short Polling |
| Wait for new messages without frequent empty responses | Long Polling |
| Live stock price updates | SSE |
| Live chat application | WebSockets |
| Multiplayer games | WebSockets |
| Payment success notification to backend | Webhooks |

---

# 6. DUPLEX – QUICK NOTES

**Simplex:** Communication in one direction only.

**Half-Duplex:** Both directions possible, but not simultaneously.

**Full-Duplex:** Both directions communicate simultaneously.

- SSE → One-way communication.
- WebSockets → Full-duplex communication.

---

# 7. LAST-MINUTE INTERVIEW MEMORY TRICK

**SHORT POLLING**
Request → Response → Wait → Request.

**LONG POLLING**
Request → Server waits → Response → Immediate Request.

**SSE**
Client connects once → Server pushes updates.

**WEBSOCKETS**
Client ↔ Server communicate simultaneously.

**WEBHOOKS**
Event happens → Server notifies another server.

---

# 8. IMPORTANT SDE-II INTERVIEW QUESTIONS

1. Short Polling vs Long Polling?
2. Long Polling vs SSE?
3. SSE vs WebSockets?
4. API Polling vs WebSockets?
5. Half-Duplex vs Full-Duplex?
6. How do you reconnect WebSockets after disconnection?
7. How do you handle duplicate webhook events?
8. What happens when a WebSocket connection disconnects?
9. Why can't a webhook directly update the browser UI?
10. How would you design a real-time chat application?

---

**FINAL SUMMARY**

- Polling = Client repeatedly asks.
- SSE = Server pushes one-way.
- WebSockets = Client and server communicate both ways.
- Webhooks = One server notifies another server when an event occurs.