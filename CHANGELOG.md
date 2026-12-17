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
- **TODO:** Install `react-router-dom@latest` (v7.18.8), set up `createBrowserRouter` + `RouterProvider` with nested layout (`Outlet`).
