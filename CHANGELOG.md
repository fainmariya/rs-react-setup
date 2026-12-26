# Decision log — Mini-shop (Task 3)

## 2026-12-25 — State management library

- Compared Redux Toolkit and Zustand with AI assistance.
- Chose Zustand because of its compact API, lower learning
  curve and reduced boilerplate.
- Considered the project scope and development deadline.
- This choice also pairs with TanStack Query in Task 4.

### Cart state structure

- Chose an array of cart items because it is easy to
  understand and work with using map, find and filter.
- Considered a normalized object, but decided that an
  array is sufficient for a small Mini-shop.
- Product lookup by ID has O(n) complexity.

### Product data source

- Chose FakeStore API instead of local JSON to practice
  API requests, loading states and error handling.

  ### Store architecture

- Initially considered two separate Zustand stores
  for products and cart.
- Reconsidered the decision and chose a single store
  with separate logical sections for products and cart.
- A single store simplifies access to product prices
  and cart quantities when calculating cart totals.
- Selective subscriptions will prevent unnecessary
  re-renders when unrelated state changes.
- Cart persistence will be implemented by saving
  only the cart portion of the store.

  ### Product catalog

- Implemented product loading from FakeStore API
  through the Zustand store.
- Created ProductList and ProductCard components.
- Used selective subscriptions to read store state.
- Added local product images and loading/error states.

### Cart quantity behavior

- When decreasing quantity to zero, the item is removed.
- Reuse the existing removeItem action to avoid
  duplicating business logic.
- Reuse addItem to increase an existing item's quantity.

## 2026-12-26 — Cart Persistence

- **Did:** Implemented cart persistence using Zustand persist
  middleware and localStorage.
- **Options considered:** Zustand persist middleware vs a custom
  hook for localStorage synchronization.
- **Decision & justification:** Chose Zustand persist because
  it requires less code and automatically saves and restores state.
- **Concepts explained:** Middleware, localStorage, rehydration,
  and partialize for persisting only the cart.
- **Verification:** Confirmed that cart items and quantities
  are preserved after a page reload.
- **TODO:** Verify cart persistence during navigation and
  add automated tests.
