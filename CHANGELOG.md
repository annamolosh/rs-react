# Decision log — Weather Dashboard (Task 1)

## 2026-12-13 — React function components

- **Did:** Reviewed a greeting example. No application code changed.
- **Options considered:** Concept lesson only. See docs/hooks.md, Module Overview.
- **Decision & justification:** Unresolved (not student's call) — no design decisions were raised.
- **Concepts explained:** Reusing a function component, passing props, and capitalizing JSX component names.
- **Skills used:** /explain
- **TODO:** Revisit collection state, effect cleanup, custom hooks, Error Boundary design, and testing during planning.

## 2026-12-13 — useState and useReducer

- **Did:** Compared two ways to increment a counter. No application code changed.
- **Options considered:** useState and useReducer. Discussed consistent collection updates, per-item status transitions, and isolated tests. See docs/hooks.md, Basic Hooks and Advanced Hooks.
- **Decision & justification:** Unresolved (not student's call) — concept lesson only, no choice recorded yet.
- **Concepts explained:** Functional state updates, actions, dispatch, pure reducers, and state snapshots.
- **Skills used:** /explain
- **TODO:** Revisit the collection choice after reading.

## 2026-12-13 — Saved locations and request status

- **Did:** Walked through successful and failed requests for one city. No application code changed.
- **Options considered:** useState and useReducer for collection updates, per-city status transitions, and isolated tests. Reading covered Basic Hooks and Advanced Hooks in docs/hooks.md.
- **Decision & justification:** useReducer — «С помощью `useReducer` мы можем централизовать все эти переходы» (loading → success with weather data, or loading → error).
- **Concepts explained:** Arrays in state, dispatch, and pure reducer functions.
- **Skills used:** /explain
- **TODO:** Practice updating one array item without mutating the previous state.

## 2026-12-13 — Saved location actions

- **Did:** Sketched action names and payloads against SavedLocation in docs/TASK.md, Feature 4. No code changed.
- **Options considered:** Separate request events under the chosen reducer model. The initial status and treatment of cached weather on add remain open.
- **Decision & justification:** Proposed ADD_CITY (id, name, latitude, longitude, units), REMOVE_CITY (id), FETCH_STARTED (id), FETCH_SUCCESS (id, tempC, code, fetchedAt), and FETCH_ERROR (id, error) to centralize per-city transitions.
- **Concepts explained:** Action payloads and stored state can have different shapes.
- **TODO:** Clarify what the saved card shows immediately after adding a successful search result.

## 2026-12-13 — Weather when saving a city

- **Did:** Compared the timing of requests after saving. No application code changed.
- **Options considered:** A reuses the search result. B makes a separate request after saving. Compared freshness, request count, and the initial display under Feature 4.
- **Decision & justification:** Tentatively B — «погода будет более достоверной через время и обновляться будет без изменения города».
- **Concepts explained:** Both options support independent refresh. A second request at save time does not schedule future updates.
- **TODO:** Revisit the choice and initial status after clarifying when a later request runs.

## 2026-12-13 — Confirmed save behavior

- **Did:** Confirmed the behavior of ADD_CITY. No application code changed.
- **Options considered:** A keeps the search weather. B saves the city without weather and requests it separately. Compared freshness and request timing in Feature 4.
- **Decision & justification:** B — «отдельно сохраняется город и отдельно делается запрос». The student is unsure why this separation matters.
- **Concepts explained:** Difference between saving a city and starting a request.
- **TODO:** Identify the status between ADD_CITY and FETCH_STARTED.

## 2026-12-13 — Initial request status

- **Did:** Clarified which event the status describes. No application code changed.
- **Options considered:** Compared idle, loading, success, and error against the request lifecycle in Feature 4 of docs/TASK.md.
- **Decision & justification:** Chose idle for ADD_CITY after reconsidering success. Student's explanation pending.
- **Concepts explained:** Saving a city and receiving weather data are separate events.
- **TODO:** Explain the difference between idle and success for a newly saved city.

## 2026-12-13 — Why ADD_CITY starts at idle

- **Did:** Recorded the student's explanation for the initial status. No application code changed.
- **Options considered:** Compared idle and success against the request lifecycle in Feature 4 of docs/TASK.md.
- **Decision & justification:** idle — «так как ожидание запроса».
- **Concepts explained:** Waiting for a request to start versus waiting for a response. TypeScript discriminated unions.
- **TODO:** Practice typing two actions with different fields.

## 2026-12-13 — Search controls review

- **Did:** Reviewed src/App.tsx without editing it. TypeScript, Oxlint and the heading test passed. Oxfmt reported formatting issues.
- **Options considered:** Checked the controls against docs/TASK.md, Features 1, 2 and 8.
- **Decision & justification:** Unresolved (not student's call) — review only, no new design choice requested.
- **Concepts explained:** Controlled inputs, accessible names and test scope.
- **Skills used:** /review
- **TODO:** Address labels and formatting, complete search submission and test interactions.

## 2026-12-13 — Search input and submitted search

- **Did:** Discussed when a weather request should start. No application code changed.
- **Options considered:** Reacting to edits versus submission. See docs/TASK.md, Features 2, 3 and 6.
- **Decision & justification:** «search хранит то, что пользователь вводит. submittedSearch хранит то, что пользователь отправил кнопкой Search. useEffect следит за submittedSearch и запускает загрузку погоды».
- **Concepts explained:** Effect dependencies and capturing the units selected at submission.
- **TODO:** Clarify how to represent submitted units and repeated searches for the same city.

## 2026-12-13 — Search form review

- **Did:** Reviewed the student's form and submitted values. TypeScript, Oxlint and the heading test passed. Oxfmt reported issues. No source edits.
- **Options considered:** Checked first render, blank input, changed units and repeated submissions against docs/TASK.md, Features 1–3, 6 and 8.
- **Decision & justification:** Separate submitted city and units observed in the form. Repeated submission behavior remains unresolved (not student's call during review).
- **Concepts explained:** Effect dependencies only detect changes in submitted values.
- **Skills used:** /review
- **TODO:** Address empty submissions, initial display, formatting and form tests. Discuss repeated searches before adding the effect.

## 2026-12-13 — Repeated search submissions

- **Did:** Chose how to distinguish repeated submissions with identical values. No source edits.
- **Options considered:** A new submitted object, a counter, or a request ID. Compared reference equality, related fields and additional state. See docs/hooks.md, Basic Hooks, useEffect.
- **Decision & justification:** A shared object for the submitted city and units, created on each submission — «новый объект – новый адрес в памяти».
- **Concepts explained:** Object.is compares object identity. Effect dependencies determine whether a repeated submission triggers the effect.
- **TODO:** Distinguish creating an object on submission from creating one during render.

## 2026-12-13 — Initial submitted request

- **Did:** Defined the state before the first submission. No source edits.
- **Options considered:** null, undefined, or an object with initial values. Compared how each represents an unsubmitted form. See docs/TASK.md, Features 2 and 3.
- **Decision & justification:** null — «в первыц ращ пользователь еще не выбрал значения».
- **Concepts explained:** A form can have default values before the user submits a request.
- **TODO:** Type the state to allow both null and a submitted request.

## 2026-12-13 — Search UI and styles review

- **Did:** Reviewed App.tsx, main.tsx, App.css and index.css. TypeScript and the heading test passed. Oxlint flagged function length and Oxfmt flagged three files.
- **Options considered:** Compared empty and valid submissions, keyboard focus and selection, and foreground/background contrast against the layout goals in docs/TASK.md, Features 1 and 2.
- **Decision & justification:** Confirmed the previously chosen nullable submission object. No new design decision requested.
- **Concepts explained:** Object identity, accessible group naming, focus versus selection, and text contrast.
- **Skills used:** /review
- **TODO:** Address blank submissions, contrast, focus styling, group semantics, formatting and interaction tests.

## 2026-12-14 — Weather search effect review

- **Did:** Reviewed src/App.tsx without editing it. TypeScript and the heading test passed. Oxlint reported four warnings and Oxfmt reported formatting issues.
- **Options considered:** Abort requests or ignore stale results. Consider both fetches, error handling and loading cleanup. See docs/TASK.md, Features 3, 6 and 8, and docs/hooks.md, Basic Hooks.
- **Decision & justification:** Unresolved (not student's call during review) — no cleanup strategy chosen yet.
- **Concepts explained:** Out-of-order responses, stale loading state and blank submissions retaining previous weather.
- **Skills used:** /review
- **TODO:** Choose cleanup behavior and cover overlapping requests and blank submissions with mocked tests.

## 2026-12-16 — Saved locations review

- **Did:** Reviewed six changed files. TypeScript, formatting and one heading test passed. Oxlint reported five warnings. No implementation edits.
- **Options considered:** Abort or ignore stale searches across both requests, including loading and error updates. See docs/TASK.md, Features 3, 4, 6 and 8, and docs/hooks.md, Basic Hooks.
- **Decision & justification:** Unresolved (not student's call during review) — observed AbortController for saved items. Search cleanup remains open.
- **Concepts explained:** Overlapping searches, inconsistent city and temperature data, effect triggers, timer cleanup and keyboard focus.
- **Skills used:** /review
- **TODO:** Revisit search cleanup, blank submissions, saved list semantics, delay, focus styles and mocked tests.

## 2026-12-16 — Cancellation of a city search

- **Did:** Chose one fresh AbortController per search effect run, with its signal shared by geocoding and forecast requests. No source edits.
- **Options considered:** Abort or ignore stale results, then one shared controller or separate controllers for the two requests. See docs/hooks.md, Basic Hooks, and docs/TASK.md, Feature 6.
- **Decision & justification:** «Один потому что один контроллер может управлять несколькими запросами одновременно или последовательно если всем им передать один и тот же сигнал».
- **Concepts explained:** Intentional cancellation versus network failure, shared signals and cleanup.
- **TODO:** Explain how an older request's finally can affect the current loading indicator.

## 2026-12-16 — GitHub Pages project path

- **Did:** Verified origin annamolosh/rs-react and checked Vite's GitHub Pages guide. No configuration changes.
- **Options considered:** Root path or repository subpath, depending on the deployment URL.
- **Decision & justification:** Student confirmed GitHub Pages for rs-react. The standard project URL uses /rs-react/.
- **Concepts explained:** Vite base controls asset URLs.
- **TODO:** Configure the base path and verify deployment.
