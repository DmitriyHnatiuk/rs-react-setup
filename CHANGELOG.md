# Decision log — Weather Dashboard (Task 1)

## 2026-12-10 — State management for saved locations (`useReducer`)

- **Did:** Defined `SavedLocation` in `src/types/weather.ts` according to `TASK.md` and agreed on state management for Feature 4 prior to implementation.
- **Options considered:** `useState` vs `useReducer` for `SavedLocation[]` and per-item status (`idle` / `loading` / `success` / `error`); reading: `docs/hooks.md` → Basic Hooks (`useState`) and Advanced Hooks (`useReducer`).
- **Decision & justification:** Student chose `useReducer` for the saved-locations collection because it is easier to manage add/update/delete and per-item status transitions without scattering logic across components; local `useState` is kept for `SearchBar` input.
- **Concepts explained:** Decision gate — no implementation code until the choice is logged in `CHANGELOG.md`.
- **TODO:** Add saved locations list UI and wire up save/remove/refresh actions with `savedLocationsReducer`.

## 2026-12-11 — Project scaffold: types, header, search bar

- **Did:** Added base project structure: `SavedLocationType`, `CityDataType`, `WeatherDataType`, `UnitsType`, `StatusType` in `src/types/weather.ts`; `Header` component; decomposed `SearchBar` with `SearchInput`, `SubmitButton`, `UnitSwitch`; base styles (`reset.css`, `style.css`) and API constants.
- **Options considered:** Single-file components vs. decomposed subcomponents for `SearchBar`; inline types vs. dedicated `types/weather.ts`.
- **Decision & justification:** Student chose decomposed components and centralized types to keep concerns separated and make each piece testable from the start.
- **Concepts explained:** Controlled form input, CSS modules for component-scoped styles, TypeScript type modeling from `TASK.md`.
- **TODO:** Wire up API client and search effect in `App.tsx`; connect `savedLocationsReducer`; add weather card and saved locations list.

## 2026-12-11 — API client, city list, loader, and error banner

- **Did:** Added `apiClient` with `AbortSignal` support and `response.ok` handling; `searchLocations` for geocoding by city name and `getWeather` for weather by coordinates; `CityList` component with empty-state handling (`City not found. Please check the spelling.`); `ErrorBanner` and `Loader` components; updated `App.tsx` to wire search flow through `CityList`, `ErrorBanner`, and `Loader` instead of inline list.
- **Options considered:** Inline fetch logic in `App` vs. dedicated API helper; inline `<ul>` in `App` vs. separate `CityList` component; manual abort handling vs. relying on React cleanup.
- **Decision & justification:** Student chose dedicated `apiClient`/`weatherApi` helpers and separated `CityList` to keep concerns separated and make each piece testable; implemented `AbortController` in `useEffect` with cleanup on unmount to prevent state updates after component unmount and avoid race conditions between rapid search requests.
- **Concepts explained:** AbortController cleanup in `useEffect` return function, preventing memory leaks and stale responses when component unmounts before fetch completes, conditional rendering for empty states, CSS modules for component-scoped styles.
- **TODO:** Add weather card component; connect `savedLocationsReducer` to UI; add save/remove/refresh actions for saved locations; commit `src/reducers/` separately.

## 2026-12-11 — Search state: all local `useState`, reducer only for saved locations

- **Did:** Decided how to structure search-related state in `App.tsx` before implementing the refactor.
- **Options considered:** Keep all search state (`searchParams`, `isLoading`, `error`, `result`) on local `useState`s vs move fetch lifecycle to `useReducer` vs custom hook. Reading: `docs/hooks.md` → `useState` and `useReducer`.
- **Decision & justification:** Student chose to keep search state entirely on local `useState`s: `searchParams` (query + unit) in one object, plus separate `isLoading`, `error`, `cities`. `useReducer` stays only for the saved-locations collection, exactly as agreed earlier; no reducer for search.
- **Concepts explained:** Decision gate — no implementation before logging; `useReducer` is only for saved locations, not for search flow.
- **TODO:** Keep current `useState`-based search state in `App.tsx`; connect `savedLocationsReducer` to saved locations UI when that feature is built.

## 2026-12-11 — Refactor App.tsx: combined search status, Toast, WeatherBoard

- **Did:** Reduced code in `App.tsx`: combined `isLoading`/`error` into a single `searchStatus` object (replacing previous separate `isLoading`, `error`, `cities` states); extracted `Toast` component for dismissible error display; created `WeatherBoard` wrapper for the results area; added `onClose` prop to `ErrorBanner` component (in `App.tsx` the close handler is wired through `Toast`, while `ErrorBanner` itself receives only `message`); changed `SearchBar` to accept `{ query, unit }` object; `CityList` now handles `null` list gracefully. Added new directories: `src/components/Toast/`, `src/components/WeatherBoard/`, `src/reducers/`.
- **Options considered:** Separate `useState` for `isLoading` and `error` vs combined object; inline error rendering vs `Toast` wrapper; keep all layout in `App` vs extract `WeatherBoard`. Reading: `docs/hooks.md` → `useState`.
- **Decision & justification:** Student combined loading/error into one `searchStatus` state to keep related state together and reduce `setState` calls; added `Toast` so errors can be dismissed; created `WeatherBoard` to wrap results and reduce `App.tsx` line count.
- **Concepts explained:** State colocation, controlled component communication via props, component composition.
- **TODO:** Wire `WeatherBoard` to show actual weather details (not just city list); connect `savedLocationsReducer` to saved locations UI; implement `ErrorBoundary`; add unit tests.

## 2026-12-11 — Synchronize CHANGELOG.md with actual code

- **Did:** Fixed inconsistencies in previous log entries: replaced `result` with `cities` (matching `App.tsx` state name); clarified that `onClose` prop exists on `ErrorBanner` component but in `App.tsx` the close handler is wired through `Toast`, while `<ErrorBanner />` itself receives only `message`.
- **Options considered:** Leave log as-is vs correct to match implementation. Reading: `TASK.md` → Working with AI / CHANGELOG.md requirements.
- **Decision & justification:** Student chose to correct the log so reviewers see accurate state names and component wiring without confusion.
- **Concepts explained:** Keeping decision log truthful and consistent with code.
- **TODO:** None for this entry.

## 2026-12-11 — Extract search logic into `useCitySearch` hook

- **Did:** Moved search fetch lifecycle (`useEffect`, `AbortController`, `cities`, `isLoading`, `error`, `clearError`) from `App.tsx` into new custom hook `src/hooks/useCitySearch.ts`. `App.tsx` now only calls the hook and composes components. `searchParams` (`query` + `unit`) remains local state in `App`.
- **Options considered:** Keep `useEffect` in `App.tsx` vs extract to custom hook `useCitySearch`. Reading: `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** Student chose custom hook `useCitySearch` to isolate request logic and AbortController from markup, keeping `App.tsx` compact within oxlint line limit and responsible only for component composition.
- **Concepts explained:** Custom hook boundary, state colocation, component composition vs data fetching.
- **TODO:** Run `pnpm lint` and type check on `useCitySearch.ts`; verify `App.tsx` line count under oxlint limit.

## 2026-12-11 — Extract weather logic into `useWeather` custom hook

- **Did:** Decided to extract all weather fetch logic (query assembly with DIVIDER, AbortController, getWeather call, loading/error state) from `WeatherBoard` into new custom hook `src/hooks/useWeather.ts`. `WeatherBoard` will only compose components and call the hook with `lat`, `lon`, `unit`.
- **Options considered:** Keep all fetch logic inside `WeatherBoard` vs extract to custom hook `useWeather`. Reading: `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** Student chose custom hook `useWeather` to follow the same pattern as `useCitySearch` — separating UI from request logic — not only to avoid oxlint 50-line limit but to keep components responsible solely for composition while hooks own data fetching and lifecycle.
- **Concepts explained:** Custom hook boundary, component composition vs data fetching, consistent pattern across search and weather features.
- **TODO:** Create `src/hooks/useWeather.ts`; refactor `WeatherBoard` to use it; run `pnpm lint` and `pnpm exec tsc --noEmit` to verify limits.

## 2026-12-11 — Add WeatherCard component with weather codes and date formatting

- **Did:** Created `src/components/WeatherCard/WeatherCard.tsx` — presentational component receiving `city` and `weather` props, renders city name, temperature, weather code label + emoji, and formatted `fetchedAt`. Added `CODE_LABELS` dictionary in `src/helpers/variables.ts` mapping weather codes to labels and emojis. Added `formatDateTime` helper in `WeatherCard`. Updated `WeatherBoard` to render `WeatherCard` instead of inline `div`. Updated `ErrorBanner` with optional `onClose` and `isAbsolute` props.
- **Options considered:** Inline weather rendering in `WeatherBoard` vs separate `WeatherCard` component; dictionary inside component vs separate helper file; inline date formatting vs helper function.
- **Decision & justification:** Student chose separate `WeatherCard` presentational component for single responsibility and easier testing; `CODE_LABELS` in `variables.ts` as a shared helper; `formatDateTime` inside `WeatherCard` for now.
- **Concepts explained:** Presentational component pattern, single responsibility, weather code mapping, date formatting with `toLocaleString`.
- **TODO:** Wire `WeatherCard` error/loading states through `WeatherBoard`; implement `ErrorBoundary`; add unit tests.

## 2026-12-11 — Error Boundary: single boundary around whole App

- **Did:** Decided to place one Error Boundary around the entire `App` component tree, rather than multiple local boundaries or a boundary only around `WeatherBoard`.
- **Options considered:** Single boundary around whole `App` vs boundary around part of the tree (e.g. only `WeatherBoard`) vs multiple boundaries for different subtrees. Reading: `docs/README.md` → Error Boundaries link; `docs/TASK.md` → Feature 7.
- **Decision & justification:** Student chose a single boundary around the whole `App` because `SearchBar` and `WeatherBoard` share state and are tightly coupled; if the shared state or render at the seam between search and board fails, a local boundary in one block would leave the other block in an inconsistent state.
- **Concepts explained:** Error Boundary as the only allowed class component, `componentDidCatch` / `getDerivedStateFromError`, fallback UI, test trigger button, error logging.
- **TODO:** Create `src/components/ErrorBoundary/ErrorBoundary.tsx`; wrap `App` in Error Boundary; add test trigger button; add unit tests.

## 2026-12-11 — Error Boundary, Error Trigger, WeatherCard integration

- **Did:** Implemented `ErrorBoundary` class component with fallback UI, reset button, and `console.error` logging; created `ErrorTrigger` component to demonstrate boundary behavior; placed `ErrorTrigger` inside `Header`; wrapped `Header` in its own nested `ErrorBoundary` inside the outer App-level boundary so header errors isolate to that subtree while the rest of the page stays functional; created `WeatherCard` presentational component rendering city, temperature, weather code label + emoji, and formatted `fetchedAt`; added `CODE_LABELS` dictionary in `src/helpers/variables.ts`; integrated `useWeather` hook into `WeatherBoard` replacing inline fetch logic; updated `App.tsx` to wrap everything in outer `ErrorBoundary`.
- **Options considered:** Single boundary around whole `App` vs nested boundary around `Header` vs no boundary around `Header`; inline weather rendering in `WeatherBoard` vs separate `WeatherCard` component; dictionary inside component vs separate helper file.
- **Decision & justification:** Student chose nested boundary around `Header` to isolate header errors from the rest of the page; outer boundary still catches errors in `SearchBar` and `WeatherBoard`; separate `WeatherCard` for single responsibility and easier testing; `CODE_LABELS` in `variables.ts` as shared helper.
- **Concepts explained:** Error Boundary isolation, nested boundaries, render-phase error catching, test trigger button, presentational component pattern, weather code mapping.
- **TODO:** Saved locations list with add/remove/refetch buttons; wire `useReducer` with `savedLocationsReducer`; `useLocalStorage` persistence; unit tests.

## 2026-12-11 — Refactor: layout and styles

- **Did:** Wrapped `WeatherBoard` content in a flex column container (`flex: 1`) with new `style.module.css`; added `display: flex; flex-direction: column; min-height: 100vh` to global `style.css` so the page stretches full viewport height; adjusted `Header` padding and removed nested `h1` font-size override; wrapped `Loader` spinner in a centered `.loaderWrapper`; changed `SearchBar` submit `Button` to `type="submit"` and added `@media (max-width: 38rem)` rule switching form to `flex-direction: column` on small screens.
- **Options considered:** Keep inline styles and fragments vs dedicated CSS modules + flex column layout; keep `Button` without `type` vs explicit `type="submit"`; keep single-column desktop layout vs switch to column on mobile via media query.
- **Decision & justification:** Student chose flex column layout with `min-height: 100vh` to allow pushing saved-locations list to the bottom later; explicit `type="submit"` for correct form behaviour; media query at 38rem for mobile-friendly stacking.
- **Concepts explained:** Flexbox column layout, viewport-relative sizing, responsive media queries, CSS modules scoping, form submit button semantics.
- **TODO:** Wire SavedLocations into WeatherBoard; connect savedLocationsReducer; implement useLocalStorage; add unit tests.
