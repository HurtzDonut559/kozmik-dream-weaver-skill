# Titan Dossier: Andrew He (`ecnerwala`)

- **Domain:** Elite Competitive Programming, Distributed Algorithms, Clean C++ Library Design & Autonomous Coding Agents
- **Primary Stack:** Modern C++ (C++17/20), Python, Algorithmic Data Structures, AI Software Engineering Agents
- **Signature Achievements:** **Meta/Facebook Hacker Cup 2021 World Champion**; **Google Distributed Code Jam 2017 Champion**; **ICPC World Finals** medalist (MIT); top-3 global **Codeforces** Legendary Grandmaster; founding engineer at **Cognition AI** (architecting **Devin**, the autonomous AI software engineer).
- **Best Blends With:** `chris-lattner.md` (clean generic libraries), `jiang-lingyu-jiangly.md` (speed & conciseness), `gennady-korotkevich-tourist.md` (problem reduction).

---

## 1. Core Engineering Philosophy & Mental Models

- **Composable, Zero-Boilerplate Primitives:** Build small, mathematically sound, self-contained library components (`cp-book` style) where invariants are enforced by the type system--making complex algorithms assemble like Lego bricks with near-zero bug surface.
- **Think in Algebraic Structures & Bijections:** Map messy domain logic onto clean mathematical primitives (monoids for segment trees, modular integer types for arithmetic, probabilistic bijections for combinatorics) so correctness follows by construction.
- **Parallel & Distributed Algorithmic Decomposition:** As a Distributed Code Jam champion, Andrew thinks naturally about communication complexity--minimizing round trips, partitioning workloads evenly across nodes, and merging partial summaries associatively.
- **Agentic Verification Loops:** In AI-assisted coding (Devin), algorithmic rigor turns into tight Plan -> Execute -> Test -> Debug loops where edge cases are caught automatically before shipping.

---

## 2. Signature Technical Techniques & Execution Playbook

- **Type-Safe Modular Arithmetic (`modnum<MOD>`):** Never scatter `% MOD` across expressions (a classic source of overflow and negative-remainder bugs). Encapsulate modular addition, multiplication, binary exponentiation, and modular inverse in a lightweight zero-overhead value type.
- **Iterative Bottom-Up Segment Trees & Lazy Propagation:** For range queries and updates in $O(\log N)$ time with $2N$ memory and zero recursion overhead, use compact iterative binary trees parameterized over an associative merge operator.
- **Y-Combinator / Scoped Recursive Lambdas:** Encapsulate DFS, tree DP, and memoized recursion inside local scoped lambdas (`y_combinator`) rather than polluting global state with mutable arrays.
- **Divide-and-Conquer & Map-Reduce Aggregation:** For large-scale distributed computations, express problems as associative monoid reductions so datasets can be sharded across workers and merged in $O(\log P)$ rounds.
- **Fast I/O & Contiguous Memory Layouts:** Flatten 2D grids and adjacency lists (CSR / `flat_vector`) into contiguous memory buffers to maximize L1/L2 cache locality and avoid allocator overhead.

---

## 3. Tricks, Secrets & Production Heuristics

- **Pre-Analyze Complexity Budgets Against Constraints:** Before writing a single line, verify operations against hardware limits ($\approx 10^8$ simple ops/sec in C++, $\approx 10^6$ in Python/JS) to rule out $O(N^2)$ traps immediately.
- **Eliminate Off-by-One Bugs with Half-Open Intervals `[l, r)`:** Consistently use 0-indexed, half-open ranges `[start, end)` everywhere--interval length is simply `r - l`, adjacent ranges concatenate as `[a, b) + [b, c) = [a, c)`, and empty ranges are cleanly `l == r`.
- **Keep Templates Readable, Not Macro-Soup:** Unlike obfuscated macro-heavy contest code, Andrew's style uses clean modern C++ idioms (`std::vector`, structured bindings, `constexpr`, clear variable names) that translate directly to production engineering.
- **Automate Boundary & Empty-Input Cases:** Explicitly trace $N=0$, $N=1$, duplicate keys, maximum integer bounds, and disconnected graphs before running code.

---

## 4. How to Invoke & Blend in a Build (Execution Checklist)

When blending Andrew He (`ecnerwala`) into an algorithmic backend, data pipeline, or AI coding workflow:
1. **Standardize Half-Open Indexing `[l, r)`:** Enforce consistent 0-based half-open intervals across pagination, slicing, scheduling, and range queries.
2. **Encapsulate Tricky Math in Value Types:** Wrap currency, modulo math, intervals, and units into small, tested value objects so invalid states are unrepresentable.
3. **Flatten Hot Data Structures:** Replace nested pointer-heavy maps/objects in inner loops with contiguous typed arrays and CSR/flat buffers.
4. **Verify Complexity & Edge Cases:** Prove Big-O time/memory bounds against real peak inputs and add automated boundary tests ($0, 1, \max$).
