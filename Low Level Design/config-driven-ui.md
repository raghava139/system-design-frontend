# Config-Driven UI (CDUI)

## Backend-Driven UI, Dynamic UI, layouts, styling, and real-world use cases

> **Core idea:** Build a known set of reusable frontend components once,
> then describe which components to show, in what order, with what
> content, behavior, and approved presentation options through
> configuration.

------------------------------------------------------------------------

## 1. What is Config-Driven UI?

Config-Driven UI is a frontend architecture in which the UI is generated
from a configuration rather than hardcoding every screen separately.

A configuration can describe:

-   **Structure:** which sections and components appear.
-   **Layout:** their order, grouping, columns, and arrangement.
-   **Content:** labels, descriptions, images, and values.
-   **Behavior:** visibility rules, enabled/disabled states, and
    supported actions.
-   **Presentation:** approved spacing, colors, typography, borders, and
    component variants.

The React application reads the configuration and renders the
corresponding components.

### Are Config-Driven UI, Backend-Driven UI, and Dynamic UI the same?

They are closely related, but they are not exact synonyms in every
architecture.

  -----------------------------------------------------------------------
  Term                                Meaning
  ----------------------------------- -----------------------------------
  **Config-Driven UI**                Broad approach: configuration
                                      determines some or all of the UI.
                                      The configuration may come from
                                      local files, a CMS, a database, or
                                      an API.

  **Backend-Driven UI (BDUI)**        The backend supplies configuration
                                      that influences what the frontend
                                      renders and sometimes how it
                                      behaves.

  **Server-Driven UI (SDUI)**         Commonly used as another name for
                                      backend-driven UI, especially when
                                      the server describes screen
                                      composition.

  **Dynamic UI**                      General description of a UI that
                                      changes at runtime based on data,
                                      state, rules, or configuration. It
                                      does not necessarily mean the
                                      backend controls it.
  -----------------------------------------------------------------------

**Useful way to remember it:** Backend-driven UI is one way to implement
config-driven UI. Dynamic UI is a broader description of the result.

------------------------------------------------------------------------

## 2. First understand the normal UI approach

In a traditional React application, the frontend decides the screen
structure:

``` jsx
function LoanPage() {
  return (
    <main>
      <h1>Personal Loan</h1>
      <p>Apply for a loan up to ₹5 lakhs.</p>
      <input placeholder="Full name" />
      <input placeholder="Monthly salary" />
      <button>Apply now</button>
    </main>
  );
}
```

The backend usually returns business data, such as the customer's loan
details. React already knows which components to display and where.

If a product team wants a substantially different screen layout,
developers may need to change the React code and deploy a new frontend
version.

That is not inherently bad. It is often the simplest and best design for
stable product screens.

------------------------------------------------------------------------

## 3. How Config-Driven / Backend-Driven UI works

In a backend-driven approach, the backend returns a description of the
screen. React interprets that description using components it already
knows.

``` text
Product / Design / Business requirements
                 |
                 v
       UI designs and variants
                 |
                 v
       UI configuration schema
                 |
                 v
 Admin UI builder / configuration service
                 |
                 v
        Database stores config
                 |
                 v
       Backend API returns config
                 |
                 v
       React configuration renderer
                 |
                 v
       Existing React components
                 |
                 v
             Final UI
```

The backend does not normally send executable React code. It sends
structured data, often JSON, that describes supported UI elements.

### Example API response

``` json
{
  "pageId": "personal-loan",
  "version": 3,
  "components": [
    {
      "id": "loan-title",
      "type": "heading",
      "props": {
        "text": "Personal Loan",
        "level": 1
      }
    },
    {
      "id": "loan-description",
      "type": "text",
      "props": {
        "text": "Apply for a loan up to ₹5 lakhs."
      }
    },
    {
      "id": "full-name",
      "type": "textInput",
      "props": {
        "name": "fullName",
        "label": "Full name",
        "required": true
      }
    },
    {
      "id": "apply-button",
      "type": "button",
      "props": {
        "label": "Apply now",
        "variant": "primary"
      }
    }
  ]
}
```

This response describes a screen using known component types.

------------------------------------------------------------------------

## 4. React needs a component registry

The frontend must know how to render each supported component type. This
mapping is commonly called a **component registry**.

``` jsx
const componentRegistry = {
  heading: Heading,
  text: TextBlock,
  textInput: TextInput,
  button: Button
};

function ConfigRenderer({ components }) {
  return components.map((item) => {
    const Component = componentRegistry[item.type];

    if (!Component) {
      return null; // In production, log/report unsupported types.
    }

    return <Component key={item.id} {...item.props} />;
  });
}
```

Example usage:

``` jsx
<ConfigRenderer components={pageConfig.components} />
```

The server can choose among the component types that the frontend
supports. If the backend sends a brand-new type such as
`interactiveMap`, React cannot magically render it. Developers must
implement and register that component first.

**Important:** Validate configuration before rendering. Do not evaluate
arbitrary JavaScript, HTML, or backend-provided code.

------------------------------------------------------------------------

## 5. Why research and UI design come first

Do not start by creating random JSON fields. First understand the
product and the screens that need to be configurable.

### Recommended discovery process

1.  **Research the application:** What are you building? Who uses it?
    What business problem does it solve?
2.  **Identify user roles and tenants:** Are there customers, admins,
    agents, or different organizations using the same product?
3.  **List the screens and workflows:** For example, loan application,
    customer dashboard, KYC, repayment, and admin screens.
4.  **Create UI/UX designs:** Design the possible screen layouts and
    states in Figma or another design tool.
5.  **Identify what varies:** Which sections, fields, labels, ordering,
    styles, or actions differ by tenant or business scenario?
6.  **Define reusable components:** Heading, card, input, select,
    button, table, alert, and so on.
7.  **Define the configuration contract:** Agree on the JSON schema,
    allowed properties, actions, and validation rules.
8.  **Implement the frontend renderer and backend configuration API.**
9.  **Test, version, and publish configurations.**

### Example: one application, multiple UI layouts

A fintech product may need:

-   **Layout A:** A simple personal-loan form.
-   **Layout B:** A multi-step home-loan application.
-   **Layout C:** A car-loan application with vehicle details.

The screens can share reusable components but use different
configurations and business rules.

Designing the variants first helps the team identify the right reusable
components and configuration model.

------------------------------------------------------------------------

## 6. Why would padding, margin, borders, and other styles be in configuration?

This is an important question.

Suppose the same loan card is used by multiple tenants or appears in
different page contexts.

-   Tenant A wants a compact card.
-   Tenant B wants a more spacious card.
-   A campaign page needs a highlighted card.
-   An admin wants to choose an approved visual variant.

The backend can select approved presentation options, and React maps
those options to its design system.

### Example: presentation configuration

``` json
{
  "type": "card",
  "props": {
    "title": "Personal Loan",
    "description": "Apply for a loan up to ₹5 lakhs."
  },
  "appearance": {
    "spacing": "comfortable",
    "surface": "default",
    "border": "subtle",
    "radius": "large"
  }
}
```

React maps the tokens to CSS:

``` jsx
const spacingMap = {
  compact: "8px",
  comfortable: "20px",
  spacious: "32px"
};

const radiusMap = {
  small: "4px",
  medium: "8px",
  large: "16px"
};

function LoanCard({ config }) {
  const { appearance, props } = config;

  return (
    <article
      style={{
        padding: spacingMap[appearance.spacing],
        borderRadius: radiusMap[appearance.radius]
      }}
      className={`card card--${appearance.surface}`}
    >
      <h2>{props.title}</h2>
      <p>{props.description}</p>
    </article>
  );
}
```

### What do these properties control?

  -----------------------------------------------------------------------
  Property                Meaning                 Why it may be
                                                  configurable
  ----------------------- ----------------------- -----------------------
  Padding                 Space inside an element Compact or spacious
                                                  component variants

  Margin                  Space outside an        Approved separation
                          element                 between sections

  Gap                     Space between children  Consistent spacing in
                                                  layouts

  Border                  Element outline         Default, subtle, or
                                                  emphasized cards

  Border radius           Corner roundness        Tenant theme or
                                                  component variant

  Background color        Surface/background      Branding and visual
                                                  emphasis

  Font size               Text size               Approved typography
                                                  hierarchy

  Font weight             Text thickness          Heading and emphasis
                                                  variants

  Width / columns         Layout sizing           Supported page layout
                                                  options
  -----------------------------------------------------------------------

### Why not send arbitrary CSS from the backend?

It is possible to store values such as `"padding": "20px"` in a database
and return them through an API. However, allowing unrestricted CSS is
usually not the best architecture.

A safer approach is:

-   Backend sends approved tokens such as `compact`, `comfortable`, or
    `spacious`.
-   React maps those tokens to design-system values.
-   Frontend owns responsive behavior, accessibility, and component
    implementation.
-   Backend cannot inject arbitrary CSS, scripts, or HTML.

This keeps the product consistent and prevents invalid configuration
from breaking the UI.

**Remember:** The backend may choose a supported presentation option;
the frontend still owns how that option is implemented.

------------------------------------------------------------------------

## 7. Where are configurations stored? Does the admin update them?

Yes. One common implementation is to store UI configurations in a
database and provide an admin screen to manage them.

A possible flow:

``` text
Admin opens UI configuration editor
              |
              v
Selects a tenant and page
              |
              v
Changes section order, labels,
visibility, or approved styles
              |
              v
       Clicks Save as Draft
              |
              v
       Backend validates config
              |
              v
       Database stores draft
              |
              v
       Admin previews the page
              |
              v
       Admin clicks Publish
              |
              v
       Published config becomes active
              |
              v
       Customer application fetches it
              |
              v
       React renders the new UI
```

The admin UI builder is a separate feature that must be developed. A
database does not automatically provide a visual editor.

### Example database record

A simple design might store:

  Field         Example
  ------------- ---------------------------
  tenant_id     BANK_A
  page_id       personal-loan
  version       3
  status        published
  config_json   JSON screen configuration
  updated_by    admin user identifier
  updated_at    timestamp

A JSON column is often useful for nested layouts and component
configurations. Relational columns can still store metadata such as
tenant, page, status, and version.

### Will customers see the change immediately?

Not automatically. React does not observe database changes by itself.

The customer application needs a way to get the new published
configuration:

-   Fetch on page load or navigation.
-   Refetch after a cache expires or is invalidated.
-   Poll periodically.
-   Receive an update notification through WebSockets or SignalR.

For many applications, fetching the published configuration on the next
page load is enough. Real-time updates should be added only when the
business needs them.

------------------------------------------------------------------------

## 8. UI data and backend business data must stay in sync

Yes, but distinguish two different kinds of data.

### A. UI configuration

Describes what to render:

``` json
{
  "type": "textInput",
  "props": {
    "name": "monthlySalary",
    "label": "Monthly salary",
    "required": true
  }
}
```

### B. Business data

Contains the actual customer's information:

``` json
{
  "fullName": "A Customer",
  "monthlySalary": 75000
}
```

These are different responsibilities.

-   UI configuration tells React which field to display.
-   Business data contains the value entered by the customer.
-   Backend validation remains authoritative for business rules.
-   The form submission must match the backend's expected API contract.

For example, if the configuration uses `name: "monthlySalary"`, React
should submit the value under that same field name.

Do not rely on UI configuration alone to enforce security, eligibility,
or financial rules. The backend must validate submitted data
independently.

------------------------------------------------------------------------

## 9. Real-world use cases

### 1. Fintech and banking

-   Dynamic loan application forms.
-   KYC workflows.
-   Different forms for personal, home, and car loans.
-   Tenant-specific branding.
-   Different steps based on product or eligibility.

### 2. E-commerce

-   Configurable home-page sections.
-   Promotional banners.
-   Product carousels.
-   Different page arrangements for campaigns.
-   Personalized content.

### 3. Enterprise dashboards

-   Admin-selected widgets.
-   Different dashboards for managers and agents.
-   Configurable tables and filters.
-   Tenant-specific dashboard layouts.

### 4. CMS and landing-page builders

-   Business teams create pages using approved blocks.
-   Change text, images, and section order.
-   Preview and publish content without a frontend deployment for every
    content edit.

### 5. Multi-tenant SaaS

One application serves multiple organizations, while each tenant may
have different:

-   Branding and theme.
-   Enabled features.
-   Page layouts.
-   Form fields.
-   Business workflows.

------------------------------------------------------------------------

## 10. Benefits and trade-offs

  -----------------------------------------------------------------------
  Benefits                            Trade-offs
  ----------------------------------- -----------------------------------
  Reuse frontend components           More architecture and initial setup

  Change supported layouts without a  Requires schema and version
  frontend release                    management

  Tenant-specific experiences         More configuration testing

  Faster content and workflow changes Runtime errors are possible if
                                      config is invalid

  Consistent component system         Backend and frontend teams must
                                      coordinate

  Centralized configuration           Debugging can become more complex
  management                          
  -----------------------------------------------------------------------

Config-driven UI is not automatically better for every screen. Stable,
highly interactive, or performance-sensitive screens may be simpler to
implement directly in React. A hybrid approach is often practical: use
configuration for sections, forms, content, and supported variants,
while keeping complex behavior in frontend code.

------------------------------------------------------------------------

## 11. Important interview concepts to prepare

For a frontend engineer with around five years of experience, understand
these topics in order:

1.  Configuration objects and JSON.
2.  Dynamic rendering with `map()`.
3.  Component registry / component mapping.
4.  Conditional rendering and visibility rules.
5.  Dynamic forms and field validation.
6.  Layout configuration and nested components.
7.  Design tokens and theme configuration.
8.  API integration and configuration fetching.
9.  Admin editor, preview, draft, and publish workflow.
10. Multi-tenant configuration.
11. Schema validation and unsupported component handling.
12. Configuration versioning, caching, and backward compatibility.
13. Security: never execute arbitrary code received from the backend.
14. Testing different configurations and tenant scenarios.

### Interview-ready explanation

"Config-driven UI is an approach where the UI is described through
configuration rather than hardcoding every screen. In a backend-driven
implementation, the backend returns a structured JSON configuration
describing supported components, their order, content, visibility,
behavior, and approved presentation options. The React frontend uses a
component registry to map those definitions to reusable components and
render the screen.

This is useful in fintech, enterprise, and multi-tenant SaaS
applications where different customers may require different forms,
layouts, features, or branding while sharing the same frontend codebase.
The approach improves flexibility and reuse, but it requires a
well-defined schema, validation, versioning, and coordination between
frontend and backend."

------------------------------------------------------------------------

## 12. Suggested learning exercise: build a loan application UI engine

Build this gradually instead of trying to build a complete visual
builder immediately.

  -----------------------------------------------------------------------
  Step                    What to implement       What you learn
  ----------------------- ----------------------- -----------------------
  1                       Hardcode a loan form    Understand the target
                                                  UI

  2                       Move fields into a JS   Configuration-driven
                          config object           rendering

  3                       Render text, number,    Component registry
                          select, and button      
                          components              

  4                       Add required,           Dynamic behavior
                          visibility, and         
                          disabled rules          

  5                       Add layout and spacing  Presentation
                          tokens                  configuration

  6                       Fetch configuration     Backend/frontend
                          from a mock API         contract

  7                       Submit values using     UI and business-data
                          configured field names  synchronization

  8                       Store configuration in  Persistence
                          a database through an   
                          API                     

  9                       Create a basic admin    Admin configuration
                          editor                  management

  10                      Add draft, preview,     Production workflow
                          publish, and versioning 

  11                      Add two tenants with    Multi-tenancy
                          different               
                          configurations          
  -----------------------------------------------------------------------

**Recommended first milestone:** Build steps 1--5 in plain React. Once
the renderer is clear, connect it to a backend. This avoids mixing React
fundamentals, database work, and admin tooling all at once.

------------------------------------------------------------------------

## 13. References for further reading

1.  [Apollo --- Server-Driven UI
    Basics](https://www.apollographql.com/docs/graphos/schema-design/guides/sdui/basics)
    --- architecture goals, starting from UI designs, design systems,
    and incremental adoption.
2.  [Apollo --- Server-Driven UI Client
    Design](https://www.apollographql.com/docs/graphos/schema-design/guides/sdui/client-design)
    --- component registry and frontend rendering responsibilities.
3.  [Glovo Tech --- Backend Driven UI
    Architecture](https://tech-blog.glovoapp.com/blog/backend-driven-ui-architecture-at-glovo/)
    --- a production engineering example, including benefits and
    trade-offs.
4.  [Picnic --- Server-Driven
    UI](https://jobs.picnic.app/en/blogs/server-driven-ui-in-picnics-page-platform)
    --- choosing the right level of UI abstraction.
5.  [ABP ---
    Multi-Tenancy](https://abp.io/docs/latest/framework/architecture/multi-tenancy)
    --- multi-tenant application concepts.

------------------------------------------------------------------------

## Final takeaway

``` text
Research the product
       ↓
Design the possible UI layouts
       ↓
Identify reusable components
       ↓
Define a configuration schema
       ↓
Store and manage configuration
       ↓
Backend returns configuration
       ↓
React maps config to components
       ↓
Render the UI
       ↓
Validate and submit business data
```

**The key principle:** Build the components in code; use configuration
to decide which supported components appear, how they are arranged, what
data they display, and which approved variants they use.
