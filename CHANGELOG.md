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

## 2026-12-19 — Search form refactoring

- **Did:** Refactored search into a separate SearchForm component, replaced useEffect with key-based state reset, and resolved all lint errors and warnings. Verified search, pagination, and Back/Forward navigation. Formatting, lint, production build, and the existing unit test passed.
- **Options considered:** State synchronization using useEffect vs a separate component with a key.
- **Decision & justification:** Reconsidered the previous useEffect approach due to the set-state-in-effect lint error. Selected a separate SearchForm component with a key to resolve the lint error and reduce the size of CatalogPage.
- **Concepts explained:** Component composition, separation of concerns, callback props, function types, local state, component identity, key-based state reset, remounting, regression testing.
- **TODO:** Implement character details, loading states, empty search results, out-of-range page handling, error handling, and comprehensive unit and E2E tests.

## 2026-12-19 — Character ID validation and error handling

- **Did:** Started implementing itemLoader and character ID validation.
- **Options considered:** throw new Response() vs throw new Error().
- **Decision & justification:** Selected throw new Response() to distinguish errors using HTTP status codes.
- **Concepts explained:** Dynamic route parameters, numeric conversion, ID validation, HTTP status codes, Response, ErrorBoundary.
- **TODO:** Complete itemLoader, connect it to the dynamic route, and handle invalid IDs, missing characters, and API errors.

## 2026-12-19 — Character card navigation strategy

- **Did:** Compared navigation approaches for opening character details.
- **Options considered:** Link vs useNavigate.
- **Decision & justification:** Selected Link because it provides semantic navigation, built-in accessibility, and simpler, more maintainable code without additional event handlers.
- **Concepts explained:** Declarative navigation, imperative navigation, accessibility, query parameter preservation.
- **TODO:** Implement clickable character cards and close navigation while preserving search and pagination parameters.

## 2026-12-19 — Master-detail routing implementation

- **Did:** Implemented itemLoader, character details rendering, clickable character cards, and close navigation with query parameter preservation.
- **Options considered:** Link vs useNavigate.
- **Decision & justification:** Used Link for opening and closing character details according to the previously selected navigation strategy.
- **Concepts explained:** Dynamic route parameters, nested routes, loader data, declarative navigation, and query parameter preservation.
- **TODO:** Implement loading states, error handling, empty search results, and side-by-side master-detail layout.

## 2026-12-19 — Loading component structure

- **Did:** Compared approaches to implementing loading states.
- **Options considered:** Inline fallback vs separate reusable Loading component.
- **Decision & justification:** Selected a separate Loading component to separate responsibilities and make testing and maintenance easier.
- **Concepts explained:** HydrateFallback, initial loading, component reusability, separation of concerns.
- **TODO:** Implement Loading component and connect it to React Router.

## 2026-12-19 — Loading states and pagination refactoring

- **Did:** Implemented reusable Loading component, connected hydrateFallbackElement, added navigation loading states using useNavigation, and extracted Pagination into a separate component.
- **Options considered:** Inline pagination vs separate Pagination component.
- **Decision & justification:** Selected a separate Pagination component after reaching the max-lines-per-function limit in CatalogPage. This justification was proposed during the discussion.
- **Concepts explained:** Initial loading, navigation states, conditional rendering, block scope, semantic HTML, React Fragment, callback props, and separation of concerns.
- **TODO:** Implement error handling, empty search results, and responsive master-detail layout.

## 2026-12-19 — API error handling strategy

- **Did:** Compared approaches to handling HTTP errors.
- **Options considered:** Response vs custom Error class.
- **Decision & justification:** Selected Response. Consistency with itemLoader and reduced complexity were discussed as benefits; no separate justification was provided.
- **Concepts explained:** HTTP status preservation, error propagation, network errors.
- **TODO:** Preserve HTTP status codes and implement error boundaries.

## 2026-12-20 — UI styling and shared layout

- **Did:** Styled Home, Catalog, About, and Not Found pages. Implemented responsive character cards, search controls, pagination, a sticky character details panel, and a shared footer. Added GitHub and RS School links. Refactored repeated architecture cards using array mapping.
- **Options considered:** Separate page-specific footer vs shared footer; limited visible character cards vs sticky details panel; decorative Home banner vs minimal layout.
- **Decision & justification:** Reused the existing author section as a shared footer to avoid duplication. Removed the decorative Home banner and selected a graphite footer background for the Home page. Accepted the sticky details panel without reducing the number of displayed characters. No separate design justification was provided.
- **Concepts explained:** Responsive layout, CSS Grid, Flexbox, sticky positioning, BEM modifiers, useLocation, shared layouts, DRY.
- **TODO:** Implement unit tests, verify coverage, implement E2E tests, deploy the application, and prepare the Pull Request.

## 2026-12-20 — Unit testing strategy

- **Did:** Reviewed the existing testing configuration and compared routing testing approaches.
- **Options considered:** Mock Router Hooks vs createMemoryRouter.
- **Decision & justification:** Selected createMemoryRouter because the task requires verifying not only function calls but also actual route changes and the rendering of the corresponding data.
- **Concepts explained:** Vitest, React Testing Library, jsdom, coverage, router mocking, in-memory routing.
- **TODO:** Configure the test router, mock network requests, and implement routing, pagination, and master-detail tests.

## 2026-12-20 — Shared route configuration

- **Did:** Compared approaches to sharing routes between the application and tests.
- **Options considered:** Duplicate route definitions vs shared route configuration.
- **Decision & justification:** Selected shared route configuration. DRY and consistency between application and test routes were discussed.
- **Concepts explained:** Route objects, DRY, separation of concerns.
- **TODO:** Extract route definitions into a separate module.

## 2026-12-20 — Network mocking strategy

- **Did:** Compared network mocking approaches.
- **Options considered:** Mock API functions vs mock fetch.
- **Decision & justification:** Selected mock fetch because it allows broader code coverage while testing the actual API functions and loaders.
- **Concepts explained:** Network mocking, test isolation, HTTP responses.
- **TODO:** Prepare mock character data and implement routing tests.

## 2026-12-21 — Unit testing implementation

- **Did:** Implemented routing, pagination, search, master-detail,
  and error handling tests using Vitest and React Testing Library.
  All 10 tests passed.
- **Options considered:** Inline setup vs reusable test helper;
  grouped tests vs standalone tests.
- **Decision & justification:** Selected a reusable render helper.
  Used standalone tests to resolve the function length lint warning.
- **Concepts explained:** Test isolation, fixtures, network mocking,
  createMemoryRouter, asynchronous queries, waitFor, assertions,
  and code coverage.
- **Coverage:** Statements 88.07%, branches 69.35%,
  functions 96.29%, lines 88.07%.
- **TODO:** Implement E2E tests, deploy the application,
  and prepare the Pull Request.

## 2026-12-21 — E2E testing strategy

- **Did:** Compared E2E testing approaches.
- **Options considered:** Inline tests vs Page Object Model;
  real API vs mocked API.
- **Decision & justification:** Inline tests and mocked API,
  considering the small project size and frequent API
  request limitations.
- **Concepts explained:** E2E testing, browser automation,
  network interception, test reliability.
- **TODO:** Implement pagination, master-detail, search,
  and 404 E2E scenarios.

  ## 2026-12-21 — E2E testing implementation

- **Did:** Implemented Playwright E2E tests covering
  pagination, master-detail navigation, search,
  and the 404 page. All 5 tests passed.
- **Options considered:** Inline tests vs Page Object Model;
  real API vs mocked API; repeated mocking vs shared helper.
- **Decision & justification:** Selected inline tests
  and mocked API due to the small project size
  and API rate limits. Used a shared mock helper.
- **Concepts explained:** Browser automation, network
  interception, route.fulfill, locators, automatic
  waiting, URL assertions, and test isolation.
- **TODO:** Final verification, deployment, and Pull Request.

## 2026-12-21 — Production deployment

- **Did:** Deployed the application to Netlify.
  Verified direct access to nested routes and page reload.
- **Concepts explained:** Production build and SPA fallback.
- **Deployment:** https://remarkable-cuchufli-f167cd.netlify.app/
- **TODO:** Create Pull Request and submit the task.
