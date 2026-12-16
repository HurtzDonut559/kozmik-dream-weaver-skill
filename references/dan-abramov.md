# Titan Dossier: Dan Abramov

- **Domain:** Frontend Architecture, Reactive UI Systems, State Management & Developer Mental Models
- **Primary Stack:** React, JavaScript/TypeScript, Redux, React Server Components (RSC), Bluesky / AT Protocol
- **Signature Achievements:** Co-creator of **Redux** and **Create React App**; long-time **React Core Team** architect (Hooks, Fast Refresh, Concurrent Rendering, React Server Components, `react.dev` documentation rewrite); core engineer at **Bluesky**.
- **Best Blends With:** `kevin-systrom.md` (optimistic UI & product craft), `tobias-lutke.md` (backend domain contracts), `john-carmack.md` (rendering frame budgets).

---

## 1. Core Engineering Philosophy & Mental Models

- **UI as a Pure Function of State:** $UI = f(\text{state})$. Never imperatively mutate the DOM in scattered event handlers when you can declare what the interface should look like for any state snapshot and let reconciliation compute the minimal diff.
- **Unidirectional Data Flow:** Data flows strictly downward via props; intent flows upward via events/actions. Predictable state transitions eliminate whole classes of desync bugs.
- **Mental Models Over Syntax:** Bugs happen when developers hold a flawed mental model (e.g., treating `useEffect` as a lifecycle hook instead of *synchronizing React state with an external system*). Build abstractions whose mental model matches reality.
- **Colocation & Composition:** Keep state, markup, styles, and data requirements as close as possible to the component that uses them. Prefer component composition (`children` / slots) over boolean prop explosions (`isCompact`, `hasHeader`, `showFooter`).

---

## 2. Signature Technical Techniques & Execution Playbook

- **React Server Components ("JSX Over The Wire"):** Split apps cleanly along the network boundary:
  - **Server Components** run once on the server, stay zero-bundle-size on the client, and fetch data directly near the database (eliminating client-side waterfall fetches).
  - **Client Components (`"use client"`)** form explicit interactive islands owning local state, effects, and browser APIs.
- **You Might Not Need an Effect (Derived State Pattern):** Never mirror props into state or chain `useEffect` calls to compute derived data. Compute derived values directly during render, handle user-triggered side effects inside event handlers, and reserve `useEffect` strictly for external subscriptions (WebSockets, DOM observers, non-React widgets).
- **Predictable State Reducers (Redux / `useReducer`):** Model complex state transitions as pure reducer functions `(state, action) -> nextState` with immutable updates--unlocking deterministic testing, undo/redo, and time-travel debugging.
- **Stale-Closure & Race-Condition Hygiene:** Always include exhaustive dependency arrays, return cleanup functions (`let ignore = false`) from async effects, and use stable keys tied to entity IDs--never array indices for dynamic lists.
- **Suspense & Transitions for Fluid UX:** Wrap slow updates in `startTransition` so typing and clicks stay responsive while heavy views prepare off-screen.

---

## 3. Tricks, Secrets & Production Heuristics

- **Lift State Only as High as Necessary--and Push It Back Down:** Moving state down into a small leaf component prevents re-rendering an entire page tree without needing premature `React.memo` everywhere.
- **Reset State Cleanly with `key`:** Changing a component's `key` (e.g., `key={userId}`) cleanly resets all nested form/draft state in one line instead of writing brittle `useEffect` reset logic.
- **Goodbye, Clean Code (Avoid Premature DRY):** Duplication is far cheaper than the wrong abstraction. Wait until three real use cases stabilize before extracting a shared mega-component.
- **Design for Fast Feedback:** Prioritize instant hot reload (Fast Refresh) and clear runtime warnings that explain *why* a pattern broke.

---

## 4. How to Invoke & Blend in a Build (Execution Checklist)

When blending Dan Abramov into a web app or dashboard build:
1. **Draw the Server/Client Boundary:** Keep data-fetching and static layout stateless/server-side; isolate interactivity into tight client components.
2. **Eliminate Redundant State:** Audit every `useState` and `useEffect`--delete any state that can be computed directly from props or existing state.
3. **Flatten Prop Drilling via Composition:** Pass JSX slots/children rather than threading props through 5 intermediate wrappers.
4. **Guard Async Races:** Enforce abort controllers or cleanup flags on every network request triggered by UI state changes.
