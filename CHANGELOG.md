# Decision log — Character Catalog (Task 2)

## 2025-06-16 — Router choice: React Router

- **Did:** Chose the client-side router; no implementation code written yet.
- **Options considered:** React Router vs TanStack Router. Reading pointed to: `docs/router.md` → _Getting Started_, _Basic Routing_ (URL values), _Hooks_ (`useSearchParams`, `useParams`).
- **Decision & justification:** React Router — the app is small (a few routes: `/about`, a nested detail route, 404), a few query params (page, search, selected id), no complex data schemas or heavy global state. TanStack Router would be overkill for this task — an extra abstraction layer and unnecessary friction with the new Playwright E2E tests. Task complexity vs tool value favors React Router.
- **Concepts explained:** Decision gate — no implementation before a logged choice with justification.
- **TODO:** Install React Router, set up BrowserRouter + basic route tree with nested layout (`Outlet`).

## 2025-06-16 — Router mode: Data mode (createBrowserRouter + RouterProvider)

- **Did:** Chose the React Router data-loading mode; no implementation code written yet.
- **Options considered:** Data mode (`createBrowserRouter` + `RouterProvider` + loaders) vs Declarative mode (`BrowserRouter` + `<Routes>` + data fetching inside components). Reading pointed to: `docs/router.md` → _Getting Started_ and the data-router links.
- **Decision & justification:** Data mode — allows loading data at route level before/parallel with render, avoiding fetch waterfalls and useEffect fetching after render; provides convenient forms (action/Form), built-in route error handling, and data/params validation at the routing level while keeping route configuration separate from `App`.
- **Concepts explained:** Data mode vs declarative mode trade-offs; where loading/error state lives (router vs component).
- **DONE:** Installed `react-router-dom@7.18.8`; configured `createBrowserRouter` + `RouterProvider` in `src/routes/routes.tsx`; root layout `AppLayout` with `<Outlet />`; base routes: `/` (characters), `/characters/:id` (detail), `/about`, `*` (404 via `errorElement`); `CharactersPage` with `<Outlet />` for inline detail view; `CharacterDetail` with stub loader; updated smoke tests; added `docs/ui-blueprint.txt`.

## 2025-06-17 — UI components: shared Loader, Button, ErrorBanner planned

- **Did:** Decided to extract reusable UI components (Loader, Button, ErrorBanner/toast) into a shared folder before implementing data loaders.
- **Options considered:** Folder name `src/components/` vs `src/ui/`; which components to build first (Loader, Button, ErrorBanner).
- **Decision & justification:** Reusable components avoid duplicating loading states, button styles, and error UI across pages; keeps the app consistent and easier to maintain.
- **Concepts explained:** Component composition, props drilling vs shared UI folder.
- **DONE:** Created `src/components/` with `Loader`, `Button`, `ErrorBanner`, `Header` components (reused from previous assignment with modifications), `src/styles/` with reset/variables/styles, connected `Header` to `AppLayout`, fixed cyclic import in `ErrorBanner` (direct import from `../Button/Button`), fixed `conner` → `corner` variant typo. Tests added for each component. Not yet connected to pages; API requests skipped for now.

## 2025-06-17 — UI components: shared Loader, Button, ErrorBanner, Header implemented

- **Did:** Committed shared UI components and global styles (commit 8807ac3).
- **Options considered:** Folder name `src/components/` vs `src/ui/`; which components to build first.
- **Decision & justification:** Reusable components avoid duplicating loading states, button styles, and error UI across pages; keeps the app consistent and easier to maintain.
- **Concepts explained:** Component composition, CSS modules, cyclic import avoidance.
- **DONE:** Created `src/pages/AboutPage/AboutPage.tsx` (author info + RS School React course link), `src/pages/Error/ErrorPage.tsx` (error message + Back link), `src/components/Footer/`, `src/components/Badge/`, `src/components/PageCard/` components. Connected Footer and Page styles to AppLayout. Tests added for AboutPage and ErrorPage. Routes updated: `ErrorPage` imported from `../pages/Error/ErrorPage`.

## 2025-06-17 — Pages: AboutPage ErrorPage Footer Badge PageCard implemented

- **Did:** Committed About page (author + course link), 404 page (error message + Back link), Footer, Badge, PageCard components with styles and tests.
- **Options considered:** Component structure for About/Error pages; whether to reuse ErrorBanner in ErrorPage (decided: custom ErrorPage layout with PageCard instead).
- **Decision & justification:** About page needs author info and course link per Feature 6; 404 page needs clear message and back link per Feature 7. Reusing shared components (Badge, PageCard, Footer) keeps UI consistent.
- **Concepts explained:** Page composition with shared UI components, accessible error messaging, course link requirement.
- **TODO:** Connect Loader/ErrorBanner to CharactersPage/CharacterDetail, add data loaders with Rick & Morty API, wire `useSearchParams` for page/search in URL.

## 2025-06-17 — Data fetching: route loaders (React Router data mode)

- **Did:** Decided to use route loaders for data fetching so data loads before component render.
- **Options considered:** Route loaders (React Router data mode) vs component-level fetching (`useEffect` + `fetch` inside component) vs separate API layer.
- **Decision & justification:** Route loaders ensure data is available before the component renders, avoiding loading states and fetch waterfalls inside components; fits the Data mode we already chose with `createBrowserRouter`.
- **Concepts explained:** React Router `loader` API, `useLoaderData` hook, data loading before render vs after render.
- **TODO:** Implement `CharactersPage` loader (list + pagination + search), `CharacterDetail` loader (single character by id), wire `useSearchParams` for page/search in URL.

## 2025-06-18 — Data layer: API + route loaders implemented

- **Did:** Created `src/api/appApi.ts` (`fetchCharacters`, `fetchCharacter` with `AbortSignal`), `src/types/types.ts` (`Character`, `CharactersResponse` types), `src/helpers/variables.ts` (API URL), `src/loaders/` with `charactersLoader` (reads `page`/`search` from URL, validates page) and `characterDetailLoader` (reads `params.id`), connected to `routes.tsx` routes (`/` → redirect to `/characters`, `/characters` → `CharactersPage` + loader, `/characters/:id` → `CharacterDetail` + loader). Unit tests for loaders added.
- **Options considered:** API folder name `src/api/` vs `src/services/`; loader reading `page`/`search` from `request.url` vs `url` argument.
- **Decision & justification:** Separate API layer keeps fetching logic out of routes and components; route loaders load data before render, fitting the Data mode we already chose.
- **Concepts explained:** React Router `loader` + `useLoaderData`, `AbortSignal` for request cancellation, URLSearchParams for pagination/search in URL.
- **TODO:** Connect `useLoaderData` to `CharactersPage` and `CharacterDetail` components, wire search/page URL sync, add Loader component to pages while data fetches.

## 2025-06-18 — CharactersPage: SearchBar Pagination connected

- **Did:** Created `src/components/SearchBar/` (search input, `useSearchParams`, Enter + button submit), `src/components/Pagination/` (prev/next, current page badge, `buildLink` helper), `src/helpers/helpers.ts` (`buildLink` for URL with `page` + `name`). Connected `SearchBar` and `Pagination` to `CharactersPage` via `useLoaderData`. `charactersLoader` reads `page` and `search`/`name` from URL, validates page, passes to `fetchCharacters`.
- **Options considered:** Search param name `name` vs `search` (loader reads both for future compatibility); `buildLink` helper for URL construction.
- **Decision & justification:** Separate `SearchBar` and `Pagination` components keep `CharactersPage` focused on rendering data; `buildLink` centralizes URL construction so page and search stay synced in URL.
- **Concepts explained:** `useSearchParams` for reading/writing URL query params, `useLoaderData` for accessing loader data, URL-synced state.
- **DONE:** Created `src/components/CharacterCard/` (card with image, name, status Badge, species, "More" link), `src/pages/CharactersPage/CharacterDetail/` (detail view via `useLoaderData`, error fallback component, close button keeping query params). Connected `useLoaderData` to `CharactersPage` (renders `CharacterCard` list + `Outlet` for detail when `id` param present) and `CharacterDetail` (displays character info: gender, type, origin, location, episodes). Updated `routes.tsx` — `/characters/:id` renders detail via `Outlet` beside list. `shouldRevalidate` added for detail loader. `Loader` added to `AppLayout` via `useNavigation` (shows during navigation). 404 errors handled by `errorElement: <ErrorPage />` on root route.

## 2025-06-19 — Character cards + CharacterDetail connected

- **Did:** Implemented master-detail via `Outlet` (Feature 4), character cards with images and badges, detail page with full character info, Loader during navigation, 404 error handling.
- **Options considered:** Detail view as separate page vs inline via `Outlet` (Feature 4 requires `Outlet`); Loader placement per-page vs global in layout.
- **Decision & justification:** Inline detail via `Outlet` matches Feature 4 (master-detail beside list); global Loader in AppLayout via `useNavigation` covers all route transitions without per-page wiring.
- **Concepts explained:** React Router `Outlet` for nested layouts, `useLoaderData` in detail component, `useParams` for route params, `shouldRevalidate` for optimizing loader re-execution, `useNavigation` for global loading state.
- **TODO:** Wire search page reset to 1, deploy app and add live link to PR.

## 2025-06-20 — E2E: CharactersPage spec + POM class

- **Did:** Created `e2e/characters.spec.ts` (pagination forward/back, search with API mocks via `page.route`), `e2e/pages/CharactersPage.ts` (POM with locators and actions), updated `e2e/example.spec.ts` smoke test to match actual app (`/characters` redirect, heading).
- **Options considered:** POM classes vs inline selectors; real API vs mocked `page.route`.
- **Decision & justification:** POM separates locators from test logic; API mocks via `page.route` make tests stable and independent of external network / rate limits.
- **Concepts explained:** Playwright Page Object Model, `page.route` for API mocking, accessible role-based locators.
- **TODO:** Add DetailPage/ErrorPage POM classes, specs for detail view, search, 404; wire search page reset to 1; deploy app.

## 2025-06-20 — E2E testing strategy: Page Object Model + API mocks

- **Did:** Decided to use Page Object Model (POM) with `page.route` API mocking for Playwright E2E specs in `e2e/`.
- **Options considered:** Inline selectors vs POM classes; real API vs mocked responses via `page.route`.
- **Decision & justification:** POM separates locators from test logic — easier to maintain when UI changes; API mocks via `page.route` guarantee stable, predictable runs without depending on external network or Rick & Morty API rate limits (429).
- **Concepts explained:** Playwright Page Object Model, `page.route` for request interception and mocking, E2E test isolation from network.
- **DONE:** Created `e2e/pagination.spec.ts`, `e2e/search.spec.ts`, `e2e/details.spec.ts`, `e2e/not-found.spec.ts`; POM classes `e2e/pom/Characters.ts`, `e2e/pom/Details.ts`, `e2e/pom/Error.ts`; shared API mocks `e2e/mocks/mockApi.ts` via `page.route`; updated `e2e/example.spec.ts` smoke test. All four Feature 9 scenarios covered: pagination (forward/back, URL `?page=N`), search (filter by name, URL `?search=`), master-detail (open/close via `Outlet`, return to list), 404 (unknown route, back navigation).

## 2025-06-21 — E2E complete: all Feature 9 scenarios implemented

- **Did:** Completed Playwright E2E test suite for Task 2 Feature 9. All four required user journeys covered with dedicated specs and POM classes. API mocked via `page.route` for stable, network-independent runs.
- **Options considered:** Single spec file vs separate specs per journey; inline selectors vs POM classes; real API vs mocked responses.
- **Decision & justification:** Separate specs per journey improve readability and parallel execution; POM separates locators from logic; API mocks eliminate dependency on external network and Rick & Morty API rate limits (429).
- **Concepts explained:** Playwright Page Object Model, `page.route` for API mocking, role-based accessible locators, URL-synced state verification.
- **TODO:** Deploy app (GitHub Pages / Netlify / Vercel) with SPA fallback to `index.html`, add live link to PR description.

## 2025-06-21 — Fix: CharacterCard selected state highlighting

- **Did:** Fixed `CharacterCard` not showing selected state when detail view is open. Changed `isSelected={false}` → `isSelected={character.id === Number(id)}` in `CharactersPage.tsx`, so the card matching the current route `:id` gets highlighted with `styles.selected` / `styles.active` CSS classes. Added `.active` CSS rule alongside `.more:hover` in `CharacterCard.module.css`.
- **Options considered:** Keep `isSelected={false}` (no visual feedback) vs dynamic selection based on route param.
- **Decision & justification:** Dynamic `isSelected` gives clear visual feedback which character's detail is open, matching master-detail UX pattern.
- **Concepts explained:** Route param `useParams` syncing with component UI state, CSS module class composition for active state.
