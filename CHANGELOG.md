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
