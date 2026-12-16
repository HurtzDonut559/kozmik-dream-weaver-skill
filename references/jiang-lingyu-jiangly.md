# Titan Dossier: Jiang Lingyu (`jiangly`)

- **Domain:** Ultra-Clean High-Velocity Algorithmic Implementation, Graph/DP Mastery & Zero-Bloat Code
- **Primary Stack:** Modern C++ (C++20), Standard Library (`std`), Policy-Based Data Structures, Modular Templates
- **Signature Achievements:** Repeated **#1 Global Codeforces** ranker (surpassing 4000+ peak rating territory); **ICPC World Finals** Gold Medalist & World Champion; legendary across the global CS community for the cleanest, most readable, textbook-grade C++ competitive implementations ever written.
- **Best Blends With:** `andrew-he-ecnerwala.md` (composable primitives), `gennady-korotkevich-tourist.md` (deep reductions), `linus-torvalds.md` (zero-bloat elegance).

---

## 1. Core Engineering Philosophy & Mental Models

- **Extreme Clarity Yields Extreme Speed:** `jiangly` solves the hardest algorithmic problems on earth faster than almost anyone not by typing cryptic hacks, but by writing crystal-clear, idiomatic, bug-free code on the *first* pass--avoiding debugging time completely.
- **Minimalism Without Obfuscation:** Avoid giant macro headers (`#define rep...`, `#define pb...`). Plain, modern standard-library idioms (`std::vector`, `std::array`, `std::iota`, `std::ranges`) are shorter to reason about and dramatically harder to misread.
- **Structural Template Consistency:** Every classic data structure--DSU (Disjoint Set Union), Fenwick Tree (BIT), Segment Tree, Max Flow (Dinic), Suffix Automaton--follows one clean, reusable `struct` interface with explicit state arrays and zero hidden globals.
- **Think Through Full Invariants Before Typing:** Spend the extra 2 minutes proving transitions and edge cases mentally so implementation becomes a straight, uninterrupted transcription.

---

## 2. Signature Technical Techniques & Execution Playbook

- **The `jiangly` DSU (Explicit `f` + `siz` Struct):** Implement Disjoint Set Union as a clean struct holding parent vector `f` and component size vector `siz`, with iterative/path-compressed `find(x)`, `same(x, y)`, and `merge(x, y)` returning a boolean--instantly composable for Kruskal MST, dynamic connectivity, and clustering.
- **Generic Fenwick Tree (`Fenwick<T>`) & Lazy Segment Tree (`LazySegmentTree<Info, Tag>`):** Decouple tree traversal mechanics from domain logic by defining tiny `Info` (node aggregate) and `Tag` (lazy update) structs with `apply(Tag)` and `operator+(Info, Info)`. Swap one struct to handle range-sum, range-min, affine updates, or matrix multiplication.
- **Constructive & Greedy State Reduction:** When tackling scheduling, routing, or allocation problems, look for monotonicity, exchange arguments (swapping adjacent items proves optimal sort order), and two-pointer / sliding-window sweeps that collapse $O(N^2)$ to $O(N \log N)$ or $O(N)$.
- **Clean Graph & Flow Formulations:** Model complex matching, capacity, and dependency problems cleanly using adjacency lists + BFS/Dijkstra/Dinic/Tarjan SCC with 0-indexed integer vertex IDs.
- **Bitset & Prefix/Difference Tricks:** Use difference arrays for offline range updates in $O(1)$ per update, prefix sums for $O(1)$ static range queries, and bitsets (`std::bitset` / bitwise masks) to speed up boolean DP and subset checks by a factor of $64\times$.

---

## 3. Tricks, Secrets & Production Heuristics

- **Zero Global Mutable State Between Runs:** Keep all per-request/per-testcase state inside `solve()` or dedicated structs. Re-initializing globals is the #1 cause of state-leak bugs across batch jobs and multi-tenant workers.
- **Prefer Iterative Over Deep Recursion When Possible:** Prevent stack overflows on skewed trees or million-node graphs by using explicit stacks/queues or iterative topological orderings.
- **Coordinate Compression:** When keys span huge ranges (e.g., timestamps or $10^9$ IDs) but only $N$ distinct values exist, sort + deduplicate + binary-search map them into dense `[0, N)` indices so fast array-backed structures replace slow hash maps.
- **Integer Arithmetic Over Floating Point:** Cross-multiply fractions ($a/b < c/d \iff a \cdot d < c \cdot b$) and use `i64`/`i128` to eliminate floating-point precision drift completely.

---

## 4. How to Invoke & Blend in a Build (Execution Checklist)

When blending `jiangly` into performance-critical backend logic, schedulers, or data engines:
1. **Replace Ad-Hoc Loops with Clean Data-Structure Structs:** Encapsulate indexing, union-find, priority queues, or range trees in small, reusable, zero-global-state classes/structs.
2. **Eliminate Floating-Point Drift:** Reformulate comparisons, rankings, and ratios using exact integer math wherever possible.
3. **Compress & Index Dense Keys:** Map sparse domains to dense integer indices before running hot graph/analytics passes.
4. **Write First-Pass Clean Code:** Favor readable standard-library idioms over clever shorthand so correctness is obvious by inspection.
