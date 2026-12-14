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

## 2026-12-11 — Plan for Saved Locations (Features 4, 5, 6)

- **Did:** Outlined the architecture for saved locations feature before implementation (no code written yet).
- **Options considered:** Where to place SavedLocations component; where to put add/remove/refetch buttons; useReducer vs useState for collection; useLocalStorage for persistence.
- **Decision & justification:** Student decided SavedLocations will live inside WeatherBoard; add/remove/refetch buttons will be in WeatherCard; existing savedLocationsReducer will be reused with possible adjustments; useLocalStorage will persist saved locations so they render on app load even without search.
- **Concepts explained:** Component colocation, reducer actions for add/remove/refetch, localStorage hydration on mount.
- **TODO:** Create SavedLocations component; wire add/remove/refetch buttons in WeatherCard; implement useLocalStorage hook; connect reducer to UI; add unit tests.

## 2026-12-11 — initSavedLocations helper for reducer initialization

- **Did:** Decided to extract initialization logic for `savedLocationsReducer` into a separate pure helper function `initSavedLocations()` instead of a static `initialState` object.
- **Options considered:** Static `initialState` constant in reducer file vs helper function `initSavedLocations()` vs `useReducer` third-argument `init` lazy initializer vs inline `useState` initialization.
- **Decision & justification:** Student chose pure helper function `initSavedLocations()` so the reducer stays pure (only describes state transitions), while startup/read logic (e.g. localStorage hydration) lives in the separate helper — easy to unit-test in isolation.
- **Concepts explained:** Reducer purity, separation of concerns between state transitions and initialization, lazy initialization pattern, testability of pure functions.
- **TODO:** Create `src/helpers/initSavedLocations.ts` or place next to reducer; wire into `useReducer(savedLocationsReducer, undefined, initSavedLocations)` or initial call; implement SavedLocations UI; add unit tests.

## 2026-12-11 — Extract Saved Locations logic into custom hook

- **Did:** Decided to move `useReducer`, `initSavedLocations`, `useEffect` for `localStorage` sync, and `handleSave`/`handleRemove`/`handleRefetch` out of `WeatherBoard` into a dedicated custom hook.
- **Options considered:** Single `useSavedLocations()` hook owning all saved-location state vs separate `useWeatherRefetch()` hook only for refetch vs keep everything inside `WeatherBoard`. Reading: `docs/hooks.md` → Custom Hooks, `useReducer`.
- **Decision & justification:** Student chose a single custom hook to shrink `WeatherBoard` below oxlint line limit and isolate saved-location logic so it can be unit-tested without rendering UI.
- **Concepts explained:** Custom hook boundary, moving stateful logic out of presentational components, keeping `WeatherBoard` focused on composition.
- **TODO:** Name the hook; decide which params it takes (`unit`?); move `useReducer`/`useEffect`/handlers; update `WeatherBoard` to call the hook; run `pnpm lint`.

## 2026-12-11 — `useLocalStorage` custom hook design

- **Did:** Designed `useLocalStorage(key, initialValue)` hook to replace inline `localStorage.getItem`/`setItem` in saved-locations logic.
- **Options considered:** Keep inline `localStorage` calls in `WeatherBoard` vs extract reusable `useLocalStorage` vs use a third-party storage library.
- **Decision & justification:** Student chose `useLocalStorage(key, initialValue)` returning `[value, setValue]` like `useState`; default `initialValue` when storage is empty; silently returns `initialValue` on malformed JSON instead of throwing; hook will be reused inside the saved-locations hook.
- **Concepts explained:** Custom hook for storage abstraction, `useState`-like API, graceful degradation on corrupted `localStorage` data.
- **TODO:** Create `src/hooks/useLocalStorage.ts`; implement `[value, setValue]` contract; wire it into saved-locations hook; run `pnpm lint`.

## 2026-12-11 — Implement Saved Locations feature (Features 4, 5, 6)

- **Did:** Created `src/hooks/useLocalStorage.ts` (`[value, setValue]` contract, default `initialValue` on empty, silent fallback on malformed JSON); created `src/hooks/useSavedLocations.ts` owning `useReducer` + `initSavedLocations` + `localStorage` sync via `useLocalStorage`; implemented `addLocation`, `removeLocation`, and `refetchLocation(location)` (reads `unit` from `location.units`, dispatches `FETCH_START` / `FETCH_SUCCESS` / `FETCH_ERROR`, uses `AbortController`); added `country` field to `SavedLocationType`; created `STORAGE_KEY` constant in `src/helpers/variables.ts`; refactored `WeatherBoard` to call `useSavedLocations()` instead of inline `useReducer`/`useEffect`, removed `children` prop from `WeatherBoard`, added `Save` button inside `WeatherCard` via `WeatherCard.children`, rendered `<SavedLocations>` list below weather; updated `Loader` with `isLoading`/`size` props and visibility animation; updated `App.tsx` to render `Toast` and `Loader` as siblings of `WeatherBoard`.
- **Options considered:** Keep saved-location logic inline in `WeatherBoard` vs extract to `useSavedLocations`; read `unit` from shared prop vs from `location.units` field; write `loading`/`error` statuses to `localStorage` vs reset them before persisting.
- **Decision & justification:** Student extracted all saved-location logic into `useSavedLocations` to keep `WeatherBoard` under oxlint line limit; `unit` is read from each location's own `units` field so every saved city can be refetched with its original unit; `loading`/`error` statuses are reset before writing to `localStorage` so a reloaded page never shows a stale error or spinner with no recovery UI.
- **Concepts explained:** Custom hook boundary, reducer actions for per-item fetch lifecycle, `AbortController` cleanup, `localStorage` hydration and persistence, presentational component composition via `children`.
- **TODO:** Add unit tests for `useSavedLocations` and `useLocalStorage`; run `pnpm test` to confirm coverage bar.

## 2026-12-11 — Loader made flexible and universal

- **Did:** Updated `Loader` component with `isLoading` and `size` props (`sm`, `md`, `lg`), visibility animation via `.visible` class, absolute centering, and `z-index`. Moved `Loader` rendering from inside `WeatherBoard` to `App.tsx` as a sibling of `WeatherBoard` and `Toast`, so it can cover the whole page during any fetch.
- **Options considered:** Keep `Loader` hardcoded inside `WeatherBoard` vs make it a reusable prop-driven component; keep spinner inline in each fetch state vs centralize in one controllable component.
- **Decision & justification:** Student made `Loader` flexible with props so it works for both search and saved-locations refetch, and moved it to `App.tsx` to avoid duplicating loader markup across components and reduce redundant renders.
- **Concepts explained:** Reusable presentational component with variant props, CSS animation for visibility, lifting shared UI to a common parent.
- **TODO:** None.

## 2026-12-11 — Removed redundant renders and children prop from WeatherBoard

- **Did:** Removed `children?: ReactNode` prop from `WeatherBoard` and removed inline `useReducer`/`useEffect`/`localStorage` from `WeatherBoard`, replacing with `useSavedLocations()` hook call.
- **Options considered:** Keep `children` composition pattern in `WeatherBoard` vs simplify props; keep saved-location state in `WeatherBoard` vs extract to hook.
- **Decision & justification:** Student removed `children` to simplify `WeatherBoard` props and reduced re-renders by moving all saved-location state into `useSavedLocations`, so `WeatherBoard` only re-renders when its own props (`cities`, `unit`) change.
- **Concepts explained:** Component props minimization, lifting state to custom hook to prevent parent re-renders, single-responsibility for `WeatherBoard` as layout wrapper.
- **TODO:** None.

## 2026-12-11 — AbortController cleanup for refetch deferred (line limit)

- **Did:** `refetchLocation` in `useSavedLocations` creates `AbortController` per call but does not store or reuse it across calls; no `useRef` to cancel in-flight requests on subsequent refetch.
- **Options considered:** Add `useRef` to track and abort previous `AbortController` on each new `refetchLocation` call vs keep current simple implementation without cancellation.
- **Decision & justification:** Student deferred adding `useRef`-based AbortController cleanup because the oxlint 50-line limit for `useSavedLocations.ts` would be exceeded; keeping all dispatch logic in one hook was prioritized over splitting into two hooks just for abort handling.
- **Concepts explained:** Trade-off between code-size limits and request cancellation; `AbortController` created per call but not shared across calls.
- **TODO:** Revisit if rapid repeated refetch causes stale-response issues; consider splitting hook if line limit allows.

## 2026-12-11 — Kept `readValue` as `useReducer` init (deliberate side effect)

- **Did:** Retained `useReducer(savedLocationsReducer, initialSavedLocations, readValue)` where `readValue` reads from `localStorage` during initialization, despite being technically a side effect.
- **Options considered:** Move `localStorage` read into `useEffect` with loading flag vs keep `readValue` as init function.
- **Decision & justification:** Student chose to keep `readValue` as init to avoid an extra render, flashing empty UI, and loading-state boilerplate; stable behavior is prioritized over functional purity of the init function.
- **Concepts explained:** Trade-off between reducer init purity and UX; `useReducer` third argument `init` executes once on mount.
- **TODO:** Add unit tests for `useSavedLocations` and `useLocalStorage`; run `pnpm test` to confirm coverage bar ≥80% statements.

## 2026-12-11 — Refetch moved into separate hook with `useEffect` + `AbortController`

- **Did:** Extracted refetch logic from `useSavedLocations` into nested hook `useRefetchLocation(dispatch)`. Refetch now runs through `useEffect` with `AbortController` cleanup on unmount/abort, dispatching `FETCH_START` / `FETCH_SUCCESS` / `FETCH_ERROR` reducer actions. Button in `SavedLocations` is disabled (`location.status === 'loading'`) during refetch, preventing duplicate requests per card.
- **Options considered:** Keep refetch inline in `useSavedLocations` vs separate hook; separate hook per saved location vs shared hook for all locations; state-trigger vs version counter vs button-disabled guard.
- **Decision & justification:** Student chose separate nested hook with button-disabled guard because it keeps all dispatch logic in one file under oxlint 50-line limit, `useEffect` + `AbortController` satisfies Feature 6 (cleanup, no state after unmount), and disabling the button per-card prevents duplicate requests without extra state counters.
- **Concepts explained:** `useEffect` cleanup for aborting stale requests, per-item fetch lifecycle via reducer actions, disabling UI during loading to prevent duplicate submissions.
- **TODO:** Add unit tests for `useSavedLocations` and `useLocalStorage`; run `pnpm test` to confirm coverage bar ≥80% statements.

## 2026-12-11 — Unit tests for `savedLocationsReducer`

- **Did:** Added `src/reducers/savedLocations.test.tsx` covering `ADD`, duplicate prevention, `REMOVE`, `FETCH_START`, `FETCH_ERROR`, `FETCH_SUCCESS`, and `UPDATE` actions. All 4 reducer tests pass.
- **Options considered:** Test unknown action type vs skip due to TypeScript strictness; test each action in separate `describe` blocks vs single describe.
- **Decision & justification:** Student skipped unknown-action test because `SavedLocationAction` is a strict union — passing an untyped action would require `as any`/`ts-ignore`, which is prohibited; default state passthrough is covered by reducer logic `handler ? handler(state, action) : state`.
- **Concepts explained:** Reducer purity, testing pure state transitions without React, TypeScript strict action typing.
- **TODO:** Write `useCitySearch.test.ts` and `useWeather.test.ts` with mocked network; re-run coverage to reach ≥80% statements.

## 2026-12-11 — Coverage checkpoint: 65.32% statements, 56.75% branches

- **Did:** Added `useSavedLocations.test.ts` with 6 tests covering add, duplicate prevention, remove, refetch success/error, and localStorage sync. All 25 tests across 9 files pass. Coverage increased from 56.28% to 65.32% statements, 52.25% → 56.75% branches. Still below Feature 8 threshold (≥80% statements).
- **Options considered:** Test `useCitySearch` vs `useWeather` vs `WeatherBoard` vs `SearchBar`.
- **Decision & justification:** Student prioritizes `useCitySearch` and `useWeather` because they contain fetch lifecycle (`useEffect`, `AbortController`, loading/error states) not covered by any current test.
- **Concepts explained:** Coverage gap analysis, testing hooks with mocked network via `vi.mock`.
- **TODO:** Write `useCitySearch.test.ts` and `useWeather.test.ts` with mocked `apiClient`/`getWeather`; re-run coverage.

## 2026-12-11 — Coverage threshold met: 80.4% statements, 64.86% branches

- **Did:** Added `useCitySearch.test.ts` (3 tests: empty query skip, successful fetch, error + `clearError`) and `useWeather.test.ts` (3 tests: null query skip, successful fetch by coordinates, error + `clearError`). All 28 tests across 11 test files pass. Coverage reached 80.4% statements, 64.86% branches, 83.11% functions, 80% lines — meeting Feature 8 requirements (≥80% statements, ≥50% branches/functions).
- **Options considered:** Stop at current coverage vs add more tests for `WeatherBoard`, `SearchBar`, `ErrorBoundary`.
- **Decision & justification:** Student decided current coverage meets the task threshold; remaining untested files (`SearchBar`, `WeatherBoard`, `ErrorBoundary`) are lower priority since hooks and reducers carry the core logic.
- **Concepts explained:** Global coverage thresholds vs per-file coverage, prioritizing core logic tests, resolving `vi.mock()` paths relative to the test file rather than the hook, pairing `await waitFor()` for async promises with synchronous `act()` (without unnecessary `async`) for synchronous state resets like `clearError()`, and consolidating related scenarios into compact tests to cover branches without boilerplate.
- **TODO:** Commit all test files, run `pnpm lint` and `pnpm exec tsc --noEmit` to verify no regressions.

## 2026-12-11 — Unit tests for `weatherApi` helpers

- **Did:** Added `src/helpers/test/weatherApi.test.ts` with 3 tests covering `searchLocations` (encoded geo URL), `mapWeatherResponse` (field mapping + throw on missing `current`), and `getWeather` (lat/lon/tempUnit params passed to `apiClient`, result mapped). `apiClient` mocked via `vi.mock`. All 31 tests across 12 test files pass. Coverage increased to 85.42% statements, 68.46% branches, 87.01% functions, 85.71% lines — well above Feature 8 thresholds.
- **Options considered:** Mock `fetch` globally vs mock `apiClient` directly; test `mapWeatherResponse` in isolation vs only through `getWeather`.
- **Decision & justification:** Student mocked `apiClient` directly for cleaner isolation of `weatherApi` functions; tested `mapWeatherResponse` separately as a pure function with both success and throw paths.
- **Concepts explained:** Mocking internal module dependencies vs external fetch, testing pure mapping functions, verifying exact endpoint URL construction with encoded query and `URLSearchParams` serialization.
- **TODO:** Run `pnpm lint` and `pnpm exec tsc --noEmit` to verify no regressions before commit.

## 2026-12-11 — Unit tests for `SearchBar` component

- **Did:** Added `src/components/SearchBar/SearchBar.test.tsx` with 2 tests covering empty-submit error (error shown, `onSearch` not called) and valid submit (`onSearch` called with `{ query, unit }`). All 33 tests across 13 test files pass. Coverage reached 88.44% statements, 71.68% branches, 89.61% functions, 88.57% lines — all Feature 8 thresholds exceeded.
- **Options considered:** Test via `fireEvent` vs `userEvent`; test `UnitSwitch` interaction vs keep `SearchBar` tests focused on submit flow.
- **Decision & justification:** Student used `fireEvent` for simplicity and consistency with existing component tests; kept `SearchBar` tests focused on submit/validation flow without testing `UnitSwitch` in isolation (it has its own coverage via other tests if needed).
- **Concepts explained:** Testing controlled form input and submit handler, asserting user-visible error messages, verifying prop callbacks with `vi.fn()`.
- **TODO:** Commit all test files + CHANGELOG.md; run `pnpm build` as final sanity check if needed.

## 2026-12-11 — Refactor: layout, ErrorToast component, and UI polish

- **Did:** Moved Loader below WeatherBoard so loading indicator and error messages render under main content instead of between SearchBar and results; extracted `ErrorToast` component combining `Toast` + `ErrorBanner` into a single reusable error-display component; updated `Button` styling (hover states, disabled opacity); added skeleton placeholder markup in `CityList` for layout stability before data arrives; modified `WeatherCard` to show per-card error state for saved locations; refactored `SearchBar` submit handler and `useSavedLocations`/`useWeather` hooks for cleaner error/status handling. Updated affected tests accordingly.
- **Options considered:** Keep Loader above WeatherBoard vs move below; keep separate `Toast` + `ErrorBanner` vs combine into `ErrorToast`; add skeletons via CSS-only vs markup placeholders.
- **Decision & justification:** Student moved Loader below WeatherBoard to match visual design where loading states appear under results; combined `Toast`+`ErrorBanner` into `ErrorToast` to reduce prop drilling in `App.tsx`; added skeleton markup in `CityList` to prevent layout shift before city data loads.
- **Concepts explained:** Component composition vs prop drilling, layout stability with skeleton screens, per-card error display for saved locations.
- **TODO:** Consider adding tests for `ErrorToast` and per-card error states in WeatherCard if time permits.

## 2026-12-11 — Wrapper component and WeatherBoard refactor

- **Did:** Created `Wrapper` component (`children` + optional `className`) for layout composition; refactored `WeatherBoard` to wrap weather content in `Wrapper`, moved `Loader` and `ErrorToast` below saved locations list so they render at the bottom of the board; `useSavedLocations` now accepts `STORAGE_KEY` argument; `CityList` receives `selectedId` prop for highlighting the selected city; `query` in `WeatherBoard` derived from `selectedCity` instead of separate state; removed redundant `error`/`isLoading` state from `App.tsx` (now handled inside `WeatherBoard` via `ErrorToast` and `Loader`).
- **Options considered:** Keep Loader/ErrorToast in App.tsx vs move into WeatherBoard; keep separate query state vs derive from selectedCity; use Wrapper vs plain div.
- **Decision & justification:** Student moved Loader and ErrorToast into WeatherBoard to keep board self-contained and allow future per-board layout control; derived query from selectedCity to eliminate redundant state; used Wrapper component for reusable layout composition.
- **Concepts explained:** Component composition with Wrapper, lifting derived state, keeping board layout encapsulated.
- **TODO:** Consider adding tests for Wrapper and WeatherCard error state if time permits.
