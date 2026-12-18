# Decision log — Character Catalog (Task 2)

## 2026-12-18 — Router mode

- **Did:** Chose React Router Data Mode for route-associated API data loading.
- **Options considered:** React Router Data Mode or Declarative Mode; compared how each handles route data, loading and errors, and URL parameters. Reading: `docs/router.md` → Getting Started and data-router links.
- **Decision & justification:** Data Mode — “хочу связать загрузку API-данных с указанными маршрутами а не организовывать их отдельно внутри каждого компонента”.
- **Concepts explained:** Data Mode can associate data loading with routes.
- **TODO:** Plan the route tree and decide which routes own data loading.
- **Skills used:** /routing-review

## 2026-12-18 — Nested character detail route

- **Did:** Planned `CharactersLayout` with `CharactersList` and a nested `Outlet` for `CharacterDetails`; `HomePage`, `CharactersLayout`, `AboutPage`, and the catch-all `NotFound` route render through the root layout's `Outlet`.
- **Options considered:** A full-page detail route that replaces the catalog, or a nested detail route that keeps the catalog visible; considered the Feature 4 requirement and whether the list stays mounted. Reading: `docs/TASK.md` → Feature 4 and `docs/router.md` → nested routes / `Outlet`.
- **Decision & justification:** Nested detail route — “`CharactersLayout` не заменяется при открытии выбранного персонажа; он остаётся родительским компонентом и продолжает отображать список. А второй `Outlet` внутри него показывает `CharacterDetails`.”
- **Concepts explained:** A child route renders in its parent layout's `Outlet`; a nested detail route lets the catalog layout remain rendered.
- **TODO:** Decide how page, search, and selected-character state will be represented and validated in the URL.
- **Skills used:** /routing-review

## 2026-12-18 — Router library

- **Did:** Confirmed React Router as the routing library; paired it with the previously logged Data Mode choice.
- **Options considered:** React Router or TanStack Router; weighed beginner accessibility and route structure. Reading: `docs/router.md` → Getting Started.
- **Decision & justification:** React Router — “он доступен для начинающих и обладает понятной структурой маршрутизации”.
- **Concepts explained:** Router library choice is separate from the choice of routing mode.
- **TODO:** Plan the route tree and decide which routes own data loading.
- **Skills used:** /routing-review

## 2026-12-18 — URL schema

- **Did:** Chose the character ID in the path (for example, `/characters/5`) and catalog state in query parameters (for example, `?page=3&search=rick`), keeping those query parameters when detail is open or closed.
- **Options considered:** Represent detail selection in the route path or in query parameters; considered how the URL distinguishes the selected character while preserving page and search state. Reading: `docs/TASK.md` → Features 3–5 and FAQ; `docs/router.md` → route params and search params.
- **Decision & justification:** Put the character ID in the path and catalog parameters in the query — “ID персонажа удобно размещать в пути, а параметры каталога сохранять отдельно и не терять при закрытии подробностей.”
- **Concepts explained:** Path parameters identify a route resource; search parameters can preserve list state across nested detail navigation.
- **TODO:** Define parsing and validation rules for `page`, `search`, and the character ID.
- **Skills used:** /routing-review
