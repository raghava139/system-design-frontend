# React State Management

## What is State?

State is data that a component manages and that can change over time. When state changes, React updates the UI based on the new state.

## Why do we use State?

1. Make UI dynamic and interactive.
2. Store changing application data.
3. Respond to user actions.
4. Update components when data changes.
5. Maintain the current application information.

## What is Local State?

Local state is data managed inside a component using hooks like `useState` or `useReducer`.

Example:
- Input field value.
- Dropdown visibility.
- Modal open or close.
- Toggle button.
- Selected tab.

## Why do we use Local State?

1. Manage component-specific data.
2. Update UI based on user interactions.
3. Avoid unnecessary sharing of state.
4. Keep component logic simple.

## What are Props?

Props are used to pass data and functions from a parent component to a child component.

Example:
- Passing user information.
- Passing product details.
- Passing event handler functions.

Important considerations:
- Props flow from parent to child.
- Props are read-only.
- Child components should not directly modify props.
- Props help components communicate.

## What is Prop Drilling?

Prop drilling means passing data through multiple unnecessary component levels to reach a deeply nested child component.

Example:
App → Header → Navigation → Profile → UserDetails.

Why can it become a problem?

1. Intermediate components receive props they do not need.
2. Code becomes difficult to maintain.
3. Changes in props may require updating multiple component levels.
4. Component reusability can become difficult.

## What is Lifting State Up?

Lifting state up means moving shared state from child components to their nearest common parent component.

Why do we use it?

1. Share data between sibling components.
2. Maintain a single source of truth.
3. Keep multiple components synchronized.
4. Avoid maintaining duplicate state.

How does it work?

1. Move state to the common parent.
2. Pass state to children using props.
3. Pass update functions to children.
4. Children use those functions to update the parent's state.

## What is Context API?

Context API is a React feature that allows us to share values across multiple components without passing props manually through every intermediate component.

Why do we use it?

1. Avoid prop drilling.
2. Share common application values.
3. Access shared data from deeply nested components.
4. Simplify data distribution across a component tree.

Common use cases:
- Theme.
- Authentication information.
- Language preferences.
- Application configuration.

## How does Context API work?

1. Create a context using createContext().
2. Create a Provider.
3. Pass a value through the Provider.
4. Wrap the components that need access to that value.
5. Read the value using useContext().

## What is Context Provider?

A Provider makes a context value available to its descendant components.

Important:
- Only components inside the Provider can access that provided value.
- When the Provider value changes, its consumers are notified.
- The Provider itself does not automatically manage state; it can receive state from useState or useReducer.

## What are Context API Limitations?

1. Consumers are notified when the context value changes.
2. Frequently changing context values can cause unnecessary re-renders.
3. Large contexts can become difficult to maintain.
4. Context does not provide built-in advanced state-management features like middleware or Redux-style debugging.
5. More complex shared state may need a dedicated state-management solution.

Important consideration:
Splitting contexts by responsibility can reduce unnecessary updates.

## Context API vs State Management Libraries

Context API:
- Built into React.
- Mainly shares values across a component tree.
- Useful for simple shared state.
- Does not require an external library.
- Consumers are notified when the provided context value changes.

State Management Libraries:
- Examples: Zustand and Redux.
- Provide centralized state-management patterns.
- Support selectors to subscribe to specific state.
- Help organize complex updates.
- May provide additional debugging and middleware tools.

Important:
Context API and state-management libraries are not direct replacements in every situation. Choose based on application requirements.

## What is State Management?

State management is the process of creating, updating, sharing, and maintaining application data so that the UI displays the correct information.

Why do we need it?

1. Maintain consistent application data.
2. Share state between components.
3. Control complex state updates.
4. Avoid duplicate or conflicting data.
5. Make applications easier to maintain.

## What are State Management Libraries?

State management libraries help manage shared application state outside individual components.

Examples:
- Zustand.
- Redux Toolkit.

Why do we use them?

1. Manage complex shared state.
2. Share data across different components.
3. Organize state update logic.
4. Subscribe to specific state changes.
5. Improve maintainability in larger applications.

## What is Zustand?

Zustand is a lightweight state-management library for React applications.

Why do we use it?

1. Manage global or shared client state.
2. Avoid prop drilling.
3. Access shared state from different components.
4. Use selectors to subscribe to specific values.
5. Reduce setup and boilerplate.

## How does Zustand work?

1. Install Zustand.
2. Create a store using create().
3. Define state and actions inside the store.
4. Import the store into components.
5. Read required state using selectors.
6. Update state using store actions.

Important considerations:
- Basic Zustand stores do not require a Provider.
- Components can access the store directly.
- Selectors help avoid unnecessary re-renders when unrelated state changes.
- Zustand supports middleware and other advanced features.

## What is Redux?

Redux is a predictable state-management library that maintains shared application state in a centralized store.

Why do we use it?

1. Manage complex global state.
2. Organize state updates.
3. Maintain predictable data flow.
4. Support debugging and middleware.
5. Make state changes easier to track.

## What is Redux Toolkit?

Redux Toolkit is the recommended approach for writing Redux applications.

Why do we use it?

1. Reduce Redux boilerplate.
2. Simplify store configuration.
3. Create reducers and actions easily.
4. Support immutable update logic using Immer.
5. Improve maintainability.

Important Redux concepts:
- Store: Holds application state.
- Action: Describes what happened.
- Reducer: Calculates the next state.
- Dispatch: Sends an action.
- Selector: Reads data from the store.
- Provider: Makes the Redux store available to React components.

## Zustand vs Redux Toolkit

Zustand:
- Lightweight.
- Simple setup.
- Less boilerplate.
- Direct store access.
- Selector-based subscriptions.

Redux Toolkit:
- More structured approach.
- Uses actions and reducers.
- Requires Provider in React.
- Provides middleware and Redux DevTools integration.
- Useful for applications that benefit from explicit state-update patterns.

## What is Client State?

Client state is data managed by the frontend application.

Examples:
- Theme.
- Modal visibility.
- Selected tab.
- Form values.
- UI preferences.

Common tools:
- useState.
- useReducer.
- Context API.
- Zustand.
- Redux Toolkit.

## What is Server State?

Server state is data that comes from a backend or external API.

Examples:
- User details from an API.
- Product lists.
- Orders.
- Dashboard information.

Important considerations:
1. Data comes from an external source.
2. Data can become outdated.
3. Requires loading and error handling.
4. Needs caching and refetching.
5. May need synchronization with the backend.

## What is TanStack Query?

TanStack Query is a library used to manage server state in React applications.

Why do we use it?

1. Fetch API data.
2. Cache API responses.
3. Handle loading and error states.
4. Refetch outdated data.
5. Synchronize server data.
6. Reduce manual data-fetching logic.

Important concepts:
- useQuery: Fetch and read server data.
- useMutation: Create, update, or delete server data.
- Query Key: Identifies cached data.
- Query Cache: Stores fetched data.
- Invalidation: Marks cached data as stale so it can be refetched.

## Zustand vs TanStack Query

Zustand:
- Mainly manages client-side shared state.
- Example: Shopping cart UI state, theme, selected filters.

TanStack Query:
- Mainly manages server-side data.
- Example: Products, user details, orders fetched from APIs.

Important:
They solve different problems and can be used together.

## Context API vs Zustand vs Redux Toolkit

Context API:
- Built into React.
- Shares values across a component tree.
- Suitable for relatively simple shared state.

Zustand:
- Lightweight external state-management library.
- Uses selectors.
- Requires less setup.
- Suitable for shared client state.

Redux Toolkit:
- Structured state-management solution.
- Uses actions, reducers, and a centralized store.
- Suitable when an application benefits from explicit update patterns and advanced tooling.

## When Should We Use What?

- Local State: When data belongs to one component.
- Props: When passing data from parent to child.
- Lifting State Up: When sibling components need shared data.
- Context API: When multiple components need common values.
- Zustand: When shared client state needs a lightweight external store.
- Redux Toolkit: When complex state benefits from structured updates and debugging tools.
- TanStack Query: When managing backend API data, caching, and refetching.

## Important LLD Considerations

- Identify local and global state.
- Avoid unnecessary prop drilling.
- Maintain a single source of truth.
- Separate client state and server state.
- Avoid unnecessary component re-renders.
- Use selectors where appropriate.
- Keep state update logic organized.
- Avoid duplicate state.
- Choose libraries based on requirements.
- Keep components reusable and maintainable.

## Interview Takeaway

State management controls how application data is created, updated, shared, and maintained. Use local state for component-specific data, props for parent-to-child communication, lifting state up for sibling communication, and Context API for sharing values across a component tree. Use Zustand or Redux Toolkit when shared client state becomes more complex. Use TanStack Query for server state, API caching, and synchronization. Always choose the simplest solution that meets the application's requirements.