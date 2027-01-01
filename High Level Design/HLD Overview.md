# High-Level Design (HLD)

## 1. What is HLD?

High-Level Design (HLD) is a phase in the Software Development Life Cycle (SDLC) where the overall architecture and structure of a software system are planned and documented.

It bridges the gap between **requirements and actual implementation**.

The goal of HLD is to provide a blueprint or roadmap explaining:
- How the system will work.
- What components are required.
- How different components communicate.
- Which technologies and services will be used.

**Simple definition:** HLD explains HOW we are going to build the system at an architectural level, without going into detailed code implementation.

---

## 2. Real-World Example: Building a House

Think about constructing a house.

| Person | Responsibility |
|---|---|
| Client | Explains requirements (number of rooms, budget, etc.) |
| Architect | Creates the overall building plan |
| Designer | Plans the interior and appearance |
| Project Manager | Manages the project and timeline |
| Developers / Engineers | Execute the construction plan |
| Stakeholders | People involved in or affected by the project |

**Mapping to software development:**

- Client requirements → Software requirements.
- Architect → Software architect.
- Building blueprint → HLD architecture.
- Construction workers → Developers.
- Completed house → Final software application.

Just as we need a building blueprint before construction, we need HLD before detailed software implementation.

---

## 3. Key Aspects of HLD

### 1. Requirement Analysis

Understand what the system should do and what qualities it should have.

**A. Functional Requirements (WHAT the system should do)**

These describe the features and behaviours of the application.

Example: E-commerce application
- User registration and login.
- Search products.
- Add products to cart.
- Place orders.
- Make payments.

**B. Non-Functional Requirements (HOW WELL the system should work)**

These describe the quality attributes and system constraints.

Examples:
- Performance → Pages should load quickly.
- Scalability → Handle increasing users and traffic.
- Availability → Application should remain accessible.
- Security → Protect user and payment data.
- Reliability → System should work consistently.

### 2. System Architecture

Define the overall structure of the application and how its major parts communicate.

Example:

Customer → React Frontend → Backend APIs → Database

External services:
- Razorpay → Payment processing.
- Firebase → Push notifications.
- AWS S3 → Image and file storage.

### 3. Modules / Components

Break the complete system into smaller, manageable components.

Example: E-commerce application

- Authentication Module → Login and registration.
- Product Module → Product listing and search.
- Cart Module → Add/remove products.
- Order Module → Order management.
- Payment Module → Payment processing.

Each module has a specific responsibility.

### 4. Data Design, Interfaces and API Schemas

Define how data is structured and how different components communicate.

Example API:

`GET /api/products`

Response:

```json
{
  "id": 101,
  "name": "Laptop",
  "price": 50000
}
```

Define:
- API endpoints.
- Request and response structures.
- Data models.
- Communication between services.
- Database relationships.

### 5. Technology / Tech Choices

Decide which technologies are suitable for the system.

Example:

| Layer | Technology |
|---|---|
| Frontend | React |
| Backend | Node.js |
| Database | PostgreSQL |
| Cache | Redis |
| Cloud | AWS |
| Payment | Razorpay |
| CDN | Cloudflare |

Technology choices should be based on requirements, scalability, performance, cost and maintainability.

---

## 4. Stakeholders and Third-Party Services

### Internal stakeholders
- Product Manager.
- Software Architect / Tech Lead.
- Frontend Developer.
- Backend Developer.
- UI/UX Designer.
- QA Engineer.
- DevOps Engineer.

### External stakeholders
- Customers / End Users.
- Business partners.
- Vendors.

### Third-party services
External systems integrated into our application.

Examples:
- Razorpay → Payment.
- Google OAuth → Authentication.
- Firebase → Notifications.
- AWS S3 → Storage.
- Google Maps → Location services.

**Important:** Third-party services are external dependencies, not necessarily people-stakeholders.

---

## 5. Key Takeaways for System Design Interviews

### 1. Understand the Problem Level

- Straightforward problem statement → May be a junior-level exercise.
- Open-ended problem statement → Often tests senior-level system design and decision-making.

### 2. Topic Does Not Decide the Intent

Do not assume what the interviewer expects based only on the topic.

Ask clarifying questions to understand the actual requirements.

Example:

Interviewer: Design a search system.

Clarify:
- Is it product search or global search?
- Do we need autocomplete?
- Should results update while typing?
- How many users are expected?

### 3. Drive the Interview Based on Interviewer's Intent

- Understand what the interviewer wants to evaluate.
- Ask relevant questions.
- Explain your assumptions.
- Communicate your decisions.
- Adapt based on the interviewer's feedback.

### 4. System Design Is Not Just Drawing Boxes

Do not immediately start drawing architecture diagrams.

First:
1. Understand the problem.
2. Identify stakeholders.
3. Gather requirements.
4. Identify components.
5. Understand component relationships.
6. Map data flow and communication.
7. Then create the architecture diagram.

**Architecture diagrams should represent your analysis, not replace it.**

### 5. HLD Is Not About Coding

HLD focuses on:
- Overall architecture.
- Component responsibilities.
- Data flow.
- API communication.
- Technology choices.
- Scalability and reliability.

Detailed implementation and code-level logic belong primarily to Low-Level Design (LLD).

---

## 6. HLD Interview Workflow

```text
Understand the Problem
        ↓
Identify Stakeholders
        ↓
Gather Requirements
        ↓
Functional + Non-Functional
        ↓
Define System Architecture
        ↓
Identify Modules / Components
        ↓
Define Data Flow and APIs
        ↓
Choose Technologies
        ↓
Discuss Scalability, Security
and Trade-offs
        ↓
Final Architecture Diagram
```

## Final Revision

**HLD = Blueprint of the software system.**

- Requirements → What needs to be built?
- Architecture → How will the system be structured?
- Components → What are the building blocks?
- Data flow → How will components communicate?
- Technology → Which tools will we use?
- Trade-offs → Why did we choose this approach over another?

**Golden Rule:** Understand first → Analyse next → Design after that → Explain your decisions.