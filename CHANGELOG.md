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

## 2026-12-27 — Routing and shared layout

- **Did:** Integrated React Router, created nested routes,
  RootLayout, HomePage and CatalogPage. Added navigation
  with NavLink and automatic cart closing on route changes.
- **Options considered:** React Router, TanStack Router,
  and navigation without a router.
- **Decision & justification:** Chose React Router because
  of previous experience in Task 2 and faster implementation.
  Kept App.tsx as the root component for application providers.
- **Concepts explained:** Nested routes, Outlet, NavLink,
  useLocation, useEffect, createMemoryRouter and
  Separation of Concerns.
- **Verification:** Cart contents and theme persist during
  navigation. Updated the existing smoke test for routing.
- **TODO:** Expand unit tests, check coverage and implement
  Playwright E2E tests.

  ## 2026-12-27 — Context vs Zustand rationale

- **Decision & justification:** Context API was chosen for
  the theme because it changes infrequently and represents
  a shared UI setting.

  Zustand was chosen for the shopping cart because its state
  changes frequently. Selectors enable selective subscriptions,
  while persist middleware supports cart persistence.

- **Concepts explained:** Context consumers, selective
  subscriptions, re-rendering, state management and
  middleware.

  ## 2026-12-28 — Unit and component testing

- **Did:** Implemented 26 tests covering Zustand actions,
  selectors, Theme Context and React components.
- **Concepts explained:** AAA pattern, test independence,
  mocking API requests, renderHook, act, fireEvent,
  asynchronous queries and coverage.
- **Verification:** All 26 tests passed.
- **Coverage:** Statements 86.32%, Branches 70.58%,
  Functions 84.90%, Lines 83.83%.
- **TODO:** Implement Playwright E2E tests.

### E2E Testing Strategy

- Chose standard Playwright spec files instead of Page Object Model to keep tests simple and maintainable for a small application.
- Chose API mocking with `page.route()` to ensure stable, deterministic tests independent of external API availability.
- E2E tests will run against the production build using Vite preview.

### E2E Testing

- Implemented Playwright tests for adding products,
  updating cart quantities and recalculating totals.
- Verified cart persistence across navigation and page reload.
- Verified theme switching and preservation during navigation.
- Updated the smoke test.
- All 6 E2E tests passed against the production build.

### UI Styling

- Chose Premium Minimalism for its clean appearance,
  neutral color palette and emphasis on product photography.
- Used CSS Modules for component-level styles and CSS
  custom properties for shared light and dark theme colors.
- Added responsive layouts for desktop, tablet and mobile.
- Preserved the existing application logic and architecture.

### Final Verification and Cart Persistence Fix

- Identified a missing product data issue after reloading Home.
- Implemented lazy loading when opening the cart because
  it required fewer changes to the existing architecture.
- Added loading and error states to the cart summary.
- Extended E2E tests to verify cart persistence across
  navigation and reloads on Home and Catalog.
- All 26 Vitest tests and 6 Playwright tests passed.
- Final statements coverage: 84.55%.
