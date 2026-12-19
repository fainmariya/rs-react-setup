# Decision log — Character Catalog (Task 2)

## 2026-12-14 — Router selection

- **Did:** Compared React Router and TanStack Router.
- **Options considered:** React Router, TanStack Router.
- **Decision & justification:** I chose React Router
  considering my current knowledge, the task deadline,
  and ease of learning.
- **Concepts explained:** SPA, routing, dynamic routes,
  nested routes, Layout, Outlet, URL parameters,
  router modes, and type safety.
- **TODO:** Choose the React Router mode.

## 2026-12-14 — React Router mode selection

- **Did:** Compared React Router modes.
- **Options considered:** Declarative Mode, Data Mode.
- **Decision & justification:** I chose Data Mode
  for more convenient data loading management
  in the future.
- **Concepts explained:** Loaders, component-based
  data fetching, router-based data loading.
- **TODO:** Configure routing and define the URL structure.

## 2026-12-16 — URL schema selection

- **Did:** Designed the URL schema for the character catalog.
- **Options considered:** Path parameters, search parameters,
  combined approach.
- **Decision & justification:** I chose a combined approach
  because the ID uniquely identifies a character, while
  the search query and page number represent the current
  catalog state.
- **URL schema:**
  - Catalog: `/catalog?name=&page=1`
  - Character details: `/catalog/:id?name=&page=1`
  - Both `name` and `page` are always present in the URL.
  - Changing the search query resets the page to 1.
  - Closing character details preserves the search query
    and page number.
- **Concepts explained:** Path parameters, search parameters,
  URL as a single source of truth.
- **TODO:** Define the nested route structure.

## 2026-12-16 — Router configuration structure

- **Did:** Defined where to store the router configuration.
- **Options considered:** Configuration in main.tsx,
  separate router.tsx file.
- **Decision & justification:** I chose a separate
  router.tsx file to avoid cluttering the application
  entry point with routing configuration.
- **Concepts explained:** Entry point, React Root,
  StrictMode, Separation of Concerns.
- **TODO:** Define the nested route hierarchy.

## 2026-12-16 — Nested route structure

- **Did:** Designed the route hierarchy.
- **Options considered:** Flat routes, nested routes.
- **Decision & justification:** I chose nested routes
  because the parent catalog component can remain
  mounted while the character details route changes.
- **Concepts explained:** Nested routes, parent and
  child routes, Outlet, mounting and re-rendering.
- **TODO:** Configure the router.

## 2026-12-16 — Home page selection

- **Did:** Defined the root route behavior.
- **Options considered:** Dedicated home page,
  redirect to the catalog.
- **Decision & justification:** I chose a dedicated
  home page to welcome users and provide a brief
  introduction to the character catalog.
- **Concepts explained:** Index Route, Redirect.
- **TODO:** Configure the character details route.

## 2026-12-16 — Folder structure selection

- **Did:** Defined the project folder structure.
- **Options considered:** Flat structure,
  grouping files by responsibility.
- **Decision & justification:** I chose to group
  files by responsibility to keep the project
  clear and organized, even though the application
  is relatively small.
- **Concepts explained:** Folder structure,
  Separation of Concerns.
- **TODO:** Create RootLayout and page components.

## 2026-12-16 — Navigation component selection

- **Did:** Compared navigation components.
- **Options considered:** Link, NavLink.
- **Decision & justification:** I chose NavLink
  because it automatically detects active routes
  and allows styling active navigation links.
- **Concepts explained:** Client-side navigation,
  active routes, Link, NavLink.
- **TODO:** Implement header navigation.

## 2026-12-16 — Navigation component selection

- **Did:** Compared navigation components.
- **Options considered:** Link, NavLink.
- **Decision & justification:** I chose NavLink for
  header navigation because it automatically detects
  active routes and allows active-state styling.
- **Concepts explained:** Client-side navigation,
  active routes, Link, NavLink.
- **TODO:** Style the navigation.

## 2026-12-16 — Basic routing implementation

- **Did:** Installed React Router, configured routes,
  created RootLayout and page components, and
  connected RouterProvider.
- **Verification:**
  - All five route scenarios verified manually.
  - Production build passed.
  - Oxlint: 0 warnings and 0 errors.
  - Initial unit test passed.
- **Concepts explained:** RouterProvider, props,
  Named Imports, JSX, HTML entities, build,
  linting, formatting, and Git diff.
- **TODO:** Select the character API, define
  TypeScript types, and implement data loading.

## 2026-12-17 — Loader organization

- **Did:** Defined the loader organization.
- **Options considered:** Inline loaders in router.tsx,
  separate loaders directory.
- **Decision & justification:** I chose a separate
  loaders directory following the divide and conquer
  principle.
- **Concepts explained:** Data Loaders, Separation
  of Concerns.
- **TODO:** Implement catalog and character loaders.

## 2026-12-17 — Character card component structure

- **Did:** Defined the character card structure.
- **Options considered:** Inline JSX, separate component.
- **Decision & justification:** I chose a separate component
  for separation of concerns, dedicated props typing,
  and independent testing.
- **Concepts explained:** Component composition, props,
  Separation of Concerns.
- **TODO:** Implement CharacterCard.

## 2026-12-17 — Character API integration

- **Did:** Integrated Rick & Morty API, defined TypeScript
  interfaces, implemented API service and catalog loader,
  connected the loader to React Router, and rendered
  characters using CharacterCard.
- **Options considered:** Rick & Morty API, Disney API,
  PokéAPI.
- **Decision & justification:** Selected Rick & Morty API,
  suggested by the course. A separate justification
  was declined by the student.
- **Concepts explained:** REST API, interfaces, union types,
  Promise, async/await, fetch, URLSearchParams,
  LoaderFunctionArgs, destructuring, nullish coalescing,
  useLoaderData, props, type reuse, JSX rendering.
- **TODO:** Implement URL-based pagination, validate URL
  parameters, handle empty search results, and implement
  loading and error states.

## 2026-12-18 — URL normalization strategy

- **Did:** Compared URL normalization approaches.
- **Options considered:** Loader-based normalization,
  component-based normalization using useEffect.
- **Decision & justification:** I chose loader-based
  normalization because the API limits the number of
  requests, and I want to avoid unnecessary requests.
- **Concepts explained:** URL normalization, default
  parameters, rate limiting, replace navigation.
- **TODO:** Implement URL normalization in catalogLoader.

## 2026-12-18 — Search strategy

- **Did:** Compared search interaction approaches.
- **Options considered:** Search on submit, live search
  with debounce.
- **Decision & justification:** I chose search on submit
  to reduce unnecessary API requests due to rate limiting.
- **Concepts explained:** Search on submit, live search,
  debounce, rate limiting.
- **TODO:** Implement the search form and reset pagination
  when submitting a new search.

  ## 2026-12-18 — URL-based pagination and search

- **Did:** Implemented URL-based pagination, URL normalization, page parameter validation, search on submit, pagination reset, and search input synchronization with the URL. Manually verified search, pagination, and browser Back/Forward navigation.
- **Options considered:** Link vs useSearchParams; loader-based vs component-based URL normalization; search on submit vs live search with debounce; useEffect vs component reset using key.
- **Decision & justification:**
  - Selected useSearchParams for pagination. A separate justification was not recorded.
  - Selected loader-based URL normalization to avoid unnecessary API requests.
  - Selected search on submit due to API rate limiting.
  - Selected useEffect for search input synchronization. A separate justification has not yet been provided.
- **Concepts explained:** URL-driven state, URL normalization, replace navigation, controlled inputs, form submission, preventDefault, useEffect, dependency array, browser history.
- **TODO:** Implement character details, loading states, empty search results, out-of-range page handling, and error handling. Handling HTTP 429 was deferred by the student.
