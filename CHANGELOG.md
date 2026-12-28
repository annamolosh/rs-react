# Decision log — Mini-shop (Task 3)

## 2026-12-28 — State library

- **Did:** Chose Zustand for the app's global state.
- **Options considered:** Redux Toolkit or Zustand; compared structure and setup, partial subscriptions, update model, persistence tools, and testing. Reading: `docs/state-management.md` → Theory and Questions to weigh.
- **Decision & justification:** Chose Zustand because it has fewer required constructs, is simpler to start with, and lets me focus on cart logic.
- **Concepts explained:** Components can subscribe to selected store state; Redux reducers describe state changes and selectors choose what state to read.
- **Skills used:** /explain
- **TODO:** Decide where selectors live. Remember this choice pairs with TanStack Query in Task 4.

## 2026-12-28 — Cart item shape

- **Did:** Chose to represent each cart item with a product ID and quantity.
- **Options considered:** Store a full product copy per cart item, or store `productId` and `quantity`; weighed data duplication and how the cart gets current product details. Reading: `docs/state-management.md` → Zustand Path and Zustand Best Practices.
- **Decision & justification:** Chose ID and quantity to avoid duplicating data and get current information from the catalog.
- **Concepts explained:** The cart can store references to catalog items and quantities rather than duplicate product records.
- **TODO:** Decide where selectors live. Decide which state is persisted and how it is restored at startup.

## 2026-12-28 — Cart persistence approach

- **Did:** Provisionally chose Zustand persist middleware for saving the cart to `localStorage`.
- **Options considered:** Zustand persist middleware or a custom hook that syncs the store with `localStorage`; weighed where sync logic lives, rehydration on load, and testability. Reading: `docs/state-management.md` → Zustand Path and Questions to weigh.
- **Decision & justification:** Provisionally chose Zustand persist middleware to save the cart in `localStorage`.
- **Concepts explained:** Persistence needs both writing state and restoring it when the app starts.
- **TODO:** Decide which store fields to persist and how startup rehydration should behave.

## 2026-12-28 — Product catalog source

- **Did:** Chose FakeStore API as the product catalog source.
- **Options considered:** Fetch the FakeStore API catalog or load a local `products.json`; weighed where product data comes from and the required request flow. Reading: `docs/TASK.md` → What you'll build; `docs/state-management.md` → Zustand Path.
- **Decision & justification:** Chose FakeStore API because it already provides a product catalog as JSON that the app can request over HTTP.
- **Concepts explained:** Product catalog data is loaded asynchronously; the app needs to represent request and error states.
- **TODO:** Decide where selectors live.

## 2026-12-28 — Catalog request state

- **Did:** Chose to make catalog loading and error states available through the shared Zustand store.
- **Options considered:** Keep request states in the shared store or in the component that starts the request; weighed which components need access to loading and error information. Reading: `docs/state-management.md` → Zustand Path and Questions to weigh.
- **Decision & justification:** Chose the shared store so all catalog states are available to components.
- **Concepts explained:** Loading and error information are part of the request lifecycle and can be shared alongside catalog data.
- **TODO:** Decide where selectors live.

## 2026-12-28 — Derived cart summary

- **Did:** Chose to calculate cart item count and total cost from cart contents and current catalog prices.
- **Options considered:** Derive count and total from cart/catalog data or store summary fields and update them with cart changes; weighed avoiding duplicated state and keeping values current. Reading: `docs/state-management.md` → Zustand Best Practices; `docs/README.md` → State management.
- **Decision & justification:** The item count is the sum of each cart position's quantity; total cost uses current catalog prices multiplied by quantities.
- **Concepts explained:** Derived values can be calculated from source state rather than maintained as separate state.
- **TODO:** Decide where selectors live.
