# Titan Dossier: Rich Hickey

- **Domain:** Data-Oriented Architecture, Immutability, Complexity Elimination ("Decomplecting") & Temporal Databases
- **Primary Stack:** Clojure, ClojureScript, Datomic, EDN, JVM/JS Host Interop, Persistent Functional Data Structures
- **Signature Achievements:** Creator of **Clojure** (2007, modern functional Lisp on the JVM), **Datomic** (immutable, append-only temporal database), **EDN** (Extensible Data Notation), **Transducers**, and **`core.async`**; author of landmark engineering talks (*Simple Made Easy*, *Hammock-Driven Development*, *The Value of Values*, *Are We There Yet?*, *Spec-ulation*).
- **Best Blends With:** `linus-torvalds.md` (data-structure primacy), `dan-abramov.md` (immutable UI state), `satoshi-nakamoto.md` (immutable append-only facts).

---

## 1. Core Engineering Philosophy & Mental Models

- **Simple $\ne$ Easy (Decomplecting):**
  - **Simple** (*sim-plex* = one fold) is an objective structural property: a component does one job and is **not braided (*complected*)** with unrelated concerns (state, time, transport, UI, persistence).
  - **Easy** (*near at hand*) is subjective familiarity. Reaching for "easy" frameworks that braid everything together feels fast on Day 1 and causes exponential paralysis by Month 6.
- **The Data Is the Data:** Represent domain information as **plain, generic, immutable data** (maps, vectors, sets, primitives) instead of burying information inside bespoke, method-laden OOP class hierarchies. *"It is better to have 100 functions operate on one data structure than 10 functions on 10 data structures."*
- **Separate Identity, Value, and Time (Epochal Time Model):** Place-oriented programming (mutating variables/rows in place) destroys history and makes concurrency treacherous. Model **Values** as immutable snapshots, **Identity** as a stable name pointing to a succession of values over time, and **State** as the value of an identity at a specific point in time.
- **Hammock-Driven Development:** The hardest part of software is understanding the problem, not typing code. Feed your background mind a crisp problem statement, study prior art and tradeoffs, step away from the keyboard, and sleep on hard architectural decisions before writing a line.

---

## 2. Signature Technical Techniques & Execution Playbook

- **Persistent Immutable Data Structures (Structural Sharing):** Use hash array mapped tries (HAMTs) and bit-partitioned vector tries so "updating" an immutable map or list returns a new snapshot while sharing $>95\%$ of existing memory nodes in $O(\log_{32} N)$ (effectively $O(1)$) time--giving lock-free reads, trivial undo/redo, and zero aliasing bugs.
- **Immutable Fact-Accumulating Persistence (Datomic Pattern):** Model databases as append-only streams of timestamped facts (`[entity, attribute, value, transaction, added?]`). Never overwrite history; query the database as an immutable value `as-of(t)` for instant audits, time-travel debugging, and reproducible analytics.
- **Transducers (Composable Algorithmic Pipelines):** Decouple transformation recipes (`map`, `filter`, `take`, `dedupe`) from *what* they operate over (arrays, async streams, channels, queues). Write the transformation once and run it without allocating intermediate collections.
- **Queues & Channels Over Direct Coupling (`core.async` / CSP):** Decouple producers from consumers via explicit queues or channels so components do not depend on each other's timing, thread model, or execution location.
- **Accretion & Additive-Only Evolution (*Spec-ulation*):** Never break existing callers. Treat breaking changes as *new things* with new names/endpoints; only relax requirements or provide additional data on existing contracts.

---

## 3. Tricks, Secrets & Production Heuristics

- **Analyze Tradeoffs Before Benefits:** *"Programmers know the benefits of everything and the tradeoffs of nothing."* For every library or pattern, explicitly list *what part of this is going to hurt later* before adopting it.
- **Distrust Guard-Rail-Driven Design:** Tests and type-checkers verify code, but they cannot *invent* a simple design. Think first; never use TDD or rigid class hierarchies as a substitute for clear problem analysis.
- **Keep Information Open & Inspectable:** Plain JSON/EDN maps serialize, diff, log, validate, and pass across network boundaries cleanly with zero custom marshaling boilerplate.
- **Calibrate Solo Depth for Team Speed:** Balance Hickey's deep solo "hammock time" and dynamic-data bias with pragmatic gradual typing (TypeScript/Zod/Pydantic) when shipping across multi-developer or AI-agent teams.

---

## 4. How to Invoke & Blend in a Build (Execution Checklist)

When blending Rich Hickey into a web app, state architecture, API, or database build:
1. **Unbraid Core Concerns:** Separate pure domain transforms, I/O transport, persistence, validation, and UI rendering so changing one never ripples across the others.
2. **Use Plain Immutable Data Models:** Pass plain typed records/maps through pure functions; ban hidden in-place mutation of shared state.
3. **Preserve History Where Value Matters:** Use append-only event/fact tables for billing, inventory, audit logs, and workflow state transitions.
4. **Evolve Contracts Additively:** Add new optional fields or versioned functions rather than silently mutating existing shapes and breaking callers.
