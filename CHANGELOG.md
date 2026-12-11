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
