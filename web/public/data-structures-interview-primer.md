---
type: interview-prep
---

# Data Structures Interview Primer — 324 Questions

The foundational structures reference for the Data Structures & Algorithms track — the classic curriculum from arrays to graphs to the advanced structures, concept-first and interview-focused. Where the Patterns primer drills algorithmic recognition and NeetCode 150 / LeetCode Design give worked problems, this primer is the layer underneath: what each structure is, how it works in memory, its real complexity, the trade-offs, and the reasoning for "which structure would you use for X". Each topic opens with a Summary (mental model, key terms, core mechanics, trade-offs, common confusions, why interviewers ask) then runs ~15 question cards from warm-up to senior follow-up.

1. [[#Data Structures Foundations & Complexity]]
2. [[#Arrays & Dynamic Arrays]]
3. [[#Strings]]
4. [[#Linked Lists]]
5. [[#Stacks]]
6. [[#Queues & Deques]]
7. [[#Hash Tables]]
8. [[#Sets & Maps]]
9. [[#Trees & Traversals]]
10. [[#Binary Search Trees]]
11. [[#Balanced BSTs]]
12. [[#Heaps & Priority Queues]]
13. [[#Tries (Prefix Trees)]]
14. [[#Graphs]]
15. [[#Union-Find (Disjoint Set Union)]]
16. [[#Segment Trees & Fenwick Trees (BIT)]]
17. [[#Skip Lists & Balanced-Tree Alternatives]]
18. [[#Probabilistic Data Structures]]
19. [[#B-Trees & B+ Trees]]
20. [[#Specialized & Composite Structures]]
21. [[#Choosing the Right Data Structure — Interview Playbook]]

## Data Structures Foundations & Complexity

### Summary

**What this topic covers**
This is the mental model that makes every later structure make sense: the separation between an *abstract data type* (the contract — what operations exist and what they promise) and an *implementation* (the concrete memory layout and code that fulfils that contract), plus the complexity language you use to reason about both. A "stack" is an ADT: push, pop, peek, LIFO order. It can be implemented on an array or a linked list, with wildly different constants but the same interface. Interviewers live in this gap: "which structure" is really "which implementation of which ADT, given these access patterns."

**Key terms**
*ADT* — an interface plus behavioural guarantees (List, Map, Set, Queue, Stack). *Implementation* — the data layout realising it (array, hash table, red-black tree). *Big-O* — asymptotic upper bound on growth as input size n goes to infinity. *Big-Theta* — tight bound (both upper and lower). *Amortized* — average cost per operation across a sequence, even if individual ops spike. *Space complexity* — extra memory beyond the input. *In-place* — O(1) auxiliary space. *Cache locality* — how well access patterns exploit CPU cache lines.

**Core mechanics**
Big-O drops constants and lower-order terms: `3n^2 + 5n + 100` is `O(n^2)`. It describes scaling, not absolute speed — an `O(n)` scan of a contiguous array often beats an `O(log n)` walk of a pointer-chasing tree at realistic n because of cache behaviour. Complexity classes ranked: `O(1)` < `O(log n)` < `O(n)` < `O(n log n)` < `O(n^2)` < `O(2^n)` < `O(n!)`. Amortized analysis (aggregate, accounting, or potential method) proves that expensive operations are rare enough that the *sequence* averages out — the canonical case being dynamic-array doubling.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 302" role="img" aria-label="Growth curves for constant, logarithmic, linear, n log n and quadratic cost as n grows" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">How cost grows with input size</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="40,236 40,52"/>
  <path fill="currentColor" fill-opacity=".8" d="M40,44L44.5,52L35.5,52Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="40,236 344,236"/>
  <path fill="currentColor" fill-opacity=".8" d="M352,236L344,240.5L344,231.5Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="196" y="254" text-anchor="middle">input size n</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="48" y="52" text-anchor="start">work</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="40,233 46.2,233 52.5,233 58.8,233 65,233 71.2,233 77.5,233 83.8,233 90,233 96.2,233 102.5,233 108.8,233 115,233 121.2,233 127.5,233 133.8,233 140,233 146.2,233 152.5,233 158.8,233 165,233 171.2,233 177.5,233 183.8,233 190,233 196.2,233 202.5,233 208.8,233 215,233 221.2,233 227.5,233 233.8,233 240,233 246.2,233 252.5,233 258.8,233 265,233 271.2,233 277.5,233 283.8,233 290,233"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="40,236 46.2,234.6 52.5,233.5 58.8,232.6 65,231.9 71.2,231.3 77.5,230.8 83.8,230.3 90,229.9 96.2,229.5 102.5,229.1 108.8,228.8 115,228.5 121.2,228.2 127.5,227.9 133.8,227.7 140,227.4 146.2,227.2 152.5,227 158.8,226.8 165,226.6 171.2,226.4 177.5,226.2 183.8,226.1 190,225.9 196.2,225.7 202.5,225.6 208.8,225.4 215,225.3 221.2,225.1 227.5,225 233.8,224.9 240,224.8 246.2,224.6 252.5,224.5 258.8,224.4 265,224.3 271.2,224.2 277.5,224.1 283.8,224 290,223.9"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="40,236 46.2,234.8 52.5,233.6 58.8,232.4 65,231.2 71.2,230.1 77.5,228.9 83.8,227.7 90,226.5 96.2,225.3 102.5,224.1 108.8,222.9 115,221.8 121.2,220.6 127.5,219.4 133.8,218.2 140,217 146.2,215.8 152.5,214.6 158.8,213.4 165,212.2 171.2,211.1 177.5,209.9 183.8,208.7 190,207.5 196.2,206.3 202.5,205.1 208.8,203.9 215,202.8 221.2,201.6 227.5,200.4 233.8,199.2 240,198 246.2,196.8 252.5,195.6 258.8,194.4 265,193.2 271.2,192.1 277.5,190.9 283.8,189.7 290,188.5"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="40,236 46.2,236 52.5,236 58.8,235.1 65,232.8 71.2,230.1 77.5,227 83.8,223.7 90,220.1 96.2,216.2 102.5,212.2 108.8,208.1 115,203.8 121.2,199.3 127.5,194.7 133.8,190 140,185.1 146.2,180.2 152.5,175.1 158.8,170 165,164.8 171.2,159.4 177.5,154 183.8,148.6 190,143 196.2,137.4 202.5,131.7 208.8,125.9 215,120.1 221.2,114.2 227.5,108.3 233.8,102.3 240,96.2 246.2,90.1 252.5,84 258.8,77.8 265,71.5 271.2,65.2 277.5,58.8 283.8,52.4 290,46"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="40,236 43,235.9 46,235.6 49,235 52,234.2 55,233.3 58,232.1 61,230.6 64,229 67,227.1 70,225.1 73,222.8 76,220.2 79,217.5 82,214.5 85,211.4 88,208 91,204.4 94,200.5 97,196.5 100,192.2 103,187.7 106,183 109,178.1 112,173 115,167.6 118,162 121,156.2 124,150.2 127,144 130,137.5 133,130.8 136,123.9 139,116.8 142,109.5 145,101.9 148,94.2 151,86.2 154,78 157,69.5 160,60.9"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="166" y="54" text-anchor="start">O(n^2)</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="296" y="50" text-anchor="start">O(n log n)</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="296" y="192" text-anchor="start">O(n)</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="296" y="215" text-anchor="start">O(log n)</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="296" y="231" text-anchor="start">O(1)</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="276" text-anchor="middle">These show scaling, not speed. At modest n, an O(n)</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="291" text-anchor="middle">scan of an array can beat an O(log n) pointer walk.</text>
</svg>
```

**Trade-offs**
The universal tension is time vs space and read-speed vs write-speed. A hash table buys `O(1)` average lookup with extra memory (load factor headroom) and lost ordering. A sorted array gives `O(log n)` search but `O(n)` insert. Contiguous memory (arrays) wins on cache locality and random access; pointer-based memory (linked lists, trees) wins on cheap splicing and growth without reallocation. There is rarely a strictly best structure — only the best fit for a given read/write/order/memory profile.

**Common confusions**
Big-O is a worst-case *bound*, not the actual runtime, and not the average — candidates conflate all three. Amortized O(1) is not the same as always-O(1): a single append can be O(n). Dropping constants is legitimate asymptotically but dangerous operationally — a "slower" O(n) algorithm frequently beats an O(log n) one in practice. And "space" means *auxiliary* space: recursion stack frames count, so a "no extra memory" recursive solution using O(log n) stack depth is not truly in-place.

**Why interviewers ask**
This is the foundation that reveals whether you *reason* about structures or just memorised a table. The classic angle: "you need fast lookups by key and ordered iteration — what do you use, and why not just a hash map?" A strong candidate names the ADT, picks an implementation, states the complexity of each operation you'll actually perform, and justifies the trade-off against the specific access pattern — rather than reflexively reaching for the structure they know best.

### What is the difference between an abstract data type and a data structure?

An ADT is a *specification*: a set of operations and the guarantees they make, independent of implementation. "Queue" is an ADT — enqueue, dequeue, FIFO order. A data structure is the *concrete realisation*: the memory layout and algorithms that satisfy that contract. A queue can be implemented with a ring buffer (array) or a linked list; both honour the ADT but differ in cache behaviour, memory overhead, and constant factors. Thinking in this two-layer way lets you swap implementations without touching callers, and lets you answer "which structure" by first pinning down the contract.

### What does Big-O notation actually measure?

Big-O describes how an algorithm's resource use (time or space) grows as input size n grows, as an asymptotic upper bound. It deliberately ignores constant factors and lower-order terms because those are dwarfed as n increases — `O(n^2)` will eventually dominate `O(n)` regardless of constants. Crucially it measures *scaling*, not wall-clock speed, and it's typically stated for the worst case unless you say otherwise. It answers "how does this degrade as the problem gets bigger", which is exactly what matters when you can't predict production data sizes.

### Why do we drop constants and lower-order terms in Big-O?

Because asymptotic analysis is about behaviour as n approaches infinity, where the highest-order term dominates. In `2n^2 + 100n + 500`, once n is large the `n^2` term swamps everything, so we call it `O(n^2)`. Constants are dropped because they're implementation- and hardware-dependent — the *class* of growth is what's portable across machines. The caveat: at the small or medium n you actually run in production, those "ignored" constants can decide the winner, so Big-O guides architecture, not micro-optimisation.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 232" role="img" aria-label="Share of the total from each term as n grows from 10 to 10000" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Who makes up 2n^2 + 100n + 500?</text>
  <text x="10" y="66" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">n = 10</text>
  <rect x="92" y="50" width="27.1" height="24" fill="var(--accent)" fill-opacity="0.6"/>
  <rect x="119.1" y="50" width="202.9" height="24" fill="currentColor" fill-opacity="0.3"/>
  <text x="330" y="66" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">11.8%</text>
  <text x="10" y="102" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">n = 100</text>
  <rect x="92" y="86" width="150.8" height="24" fill="var(--accent)" fill-opacity="0.6"/>
  <rect x="242.8" y="86" width="79.2" height="24" fill="currentColor" fill-opacity="0.3"/>
  <text x="330" y="102" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">65.6%</text>
  <text x="10" y="138" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">n = 1000</text>
  <rect x="92" y="122" width="219.0" height="24" fill="var(--accent)" fill-opacity="0.6"/>
  <rect x="311.0" y="122" width="11.0" height="24" fill="currentColor" fill-opacity="0.3"/>
  <text x="330" y="138" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">95.2%</text>
  <text x="10" y="174" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">n = 10000</text>
  <rect x="92" y="158" width="228.9" height="24" fill="var(--accent)" fill-opacity="0.6"/>
  <rect x="320.9" y="158" width="1.1" height="24" fill="currentColor" fill-opacity="0.3"/>
  <text x="330" y="174" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">99.5%</text>
  <text x="92" y="42" text-anchor="start" font-size="11.5" fill="var(--accent)">n^2 term</text>
  <text x="322" y="42" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">the other two terms</text>
  <text x="200" y="206" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Once n is large the n^2 term swamps the rest: O(n^2).</text>
  <text x="200" y="223" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">At small n the ignored terms can still decide the winner.</text>
</svg>
```

### What is the difference between Big-O, Big-Theta, and Big-Omega?

Big-O is an upper bound (grows *no faster than*), Big-Omega is a lower bound (grows *no slower than*), and Big-Theta is a tight bound (both — the function is sandwiched). Saying an algorithm is `O(n^2)` is technically true even if it's actually `O(n)`, because O is just an upper bound; `Theta(n)` is the precise claim. In interviews people say "O" but usually mean the tight bound. Being able to distinguish them signals rigour — e.g. comparison sorting is `Omega(n log n)`, a *lower* bound proving you can't do better.

### What is amortized complexity and how does it differ from average-case?

Amortized complexity is the average cost per operation *across a worst-case sequence* of operations — it's a guarantee, not a probabilistic average. Average-case, by contrast, assumes a probability distribution over inputs and can be defeated by an adversary. Dynamic-array append is amortized O(1): even though occasional appends trigger an O(n) resize, the total cost of n appends is O(n), so each averages to O(1) with no assumptions about input distribution. Amortized bounds hold even for the most hostile sequence; average-case bounds don't.

### Give an example where an O(n) algorithm beats an O(log n) one in practice.

Searching a small-to-medium array. A linear scan of a contiguous array is `O(n)` but streams sequential memory that the CPU prefetches into cache lines, running at near-memory-bandwidth. A binary search tree lookup is `O(log n)` but chases pointers to scattered heap addresses, each a potential cache miss costing hundreds of cycles. For a few thousand elements the linear scan often wins outright. This is why real libraries switch algorithms by size (e.g. insertion sort under a threshold) — asymptotics tell you the crossover exists, not where it is.

### What is space complexity, and does the call stack count?

Space complexity measures the *auxiliary* memory an algorithm needs beyond its input, as a function of input size. And yes — the recursion call stack absolutely counts. A recursive traversal that appears to allocate nothing still uses O(depth) stack space: O(log n) for a balanced tree, O(n) for a degenerate one or an unbalanced recursion. This is why a "no extra data structures" recursive solution isn't necessarily O(1) space, and why converting recursion to iteration with an explicit stack doesn't magically reduce space — it just moves it to the heap.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 272" role="img" aria-label="A balanced tree of 7 nodes needs 3 stack frames, a degenerate one needs 7" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Recursion depth is space</text>
  <text x="105" y="40" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Balanced: O(log n)</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="97.5,72.0 67.5,104.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="112.5,72.0 142.5,104.0"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="55.1,121.8 40.9,150.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="64.9,121.8 79.1,150.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="145.1,121.8 130.9,150.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="154.9,121.8 169.1,150.2"/>
  <circle cx="105" cy="64" r="11" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="60" cy="112" r="11" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="150" cy="112" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="36" cy="160" r="11" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="84" cy="160" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="126" cy="160" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="174" cy="160" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="105" y="200" text-anchor="middle" font-size="11.5" fill="var(--accent)">7 nodes, 3 frames deep</text>
  <text x="300" y="40" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Degenerate: O(n)</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="235.1,67.6 244.9,75.4"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="259.1,86.6 268.9,94.4"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="283.1,105.6 292.9,113.4"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="307.1,124.6 316.9,132.4"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="331.1,143.6 340.9,151.4"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="355.1,162.6 364.9,170.4"/>
  <circle cx="228" cy="62" r="9" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="252" cy="81" r="9" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="276" cy="100" r="9" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="300" cy="119" r="9" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="324" cy="138" r="9" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="348" cy="157" r="9" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="372" cy="176" r="9" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="300" y="200" text-anchor="middle" font-size="11.5" fill="var(--accent)">7 nodes, 7 frames deep</text>
  <text x="200" y="236" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each call on the lit path holds a stack frame, so code</text>
  <text x="200" y="253" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">that allocates nothing still uses O(depth) space.</text>
</svg>
```

### What does "in-place" mean, and is it the same as O(1) space?

In-place means an algorithm transforms its input using only O(1) auxiliary space — it mutates the given array/structure rather than allocating a proportional copy. It's often treated as synonymous with O(1) space, though some definitions permit O(log n) (e.g. quicksort's recursion stack is sometimes still called "in-place"). The distinction matters: in-place saves memory but usually destroys the original input, which is a real trade-off when the caller still needs it. Reversing an array by swapping ends inward is the textbook in-place, O(1)-space operation.

### How do you decide which data structure to use for a problem?

Start from the *access pattern*, not the structure. Ask: what operations dominate (lookup by key, lookup by index, insert at ends vs middle, min/max, range queries, ordered iteration)? What are their frequencies? Do you need ordering? What's the memory budget? Then match: frequent key lookups with no ordering → hash table; ordered lookups + range queries → balanced BST or sorted array; repeated min/max extraction → heap; LIFO/FIFO → stack/queue; index access + append → dynamic array. The structure falls out of the profile; leading with "I always use a HashMap" is the anti-pattern.

### What is cache locality and why does it matter more than Big-O sometimes?

Cache locality is how well an access pattern reuses data already in fast CPU cache. Modern memory hierarchies make a cache hit ~1ns and a main-memory miss ~100ns — a 100x gap that Big-O ignores entirely. Contiguous structures (arrays) exhibit *spatial locality*: accessing one element pulls neighbouring elements into the same cache line, so the next access is nearly free. Pointer-based structures scatter data across the heap, so each hop risks a miss. This is why an array-backed structure with "worse" asymptotics routinely outperforms a theoretically superior pointer-based one.

### What is the difference between value semantics and reference semantics?

With value semantics, assigning or passing a variable copies the whole value — mutating the copy leaves the original untouched (primitives everywhere; structs in C#/Go/Rust; all objects in C++ by default). With reference semantics, the variable holds a handle to shared underlying data, so two references see each other's mutations (objects in Java/Python/JavaScript). This governs correctness and cost: value semantics avoids aliasing bugs but copies can be O(n); reference semantics is cheap to pass but invites accidental shared-state mutation. Knowing which your language uses for a given type is essential to reasoning about a structure's real cost.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 236" role="img" aria-label="With value semantics b is a copy, with reference semantics a and b share one object" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b = a, then change b</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Value semantics: a copy</text>
  <text x="24" y="69" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <rect x="50" y="52" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="70.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="90" y="52" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="110.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="130" y="52" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="150.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="24" y="103" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <rect x="50" y="86" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="70.0" y="103.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="90" y="86" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="110.0" y="103.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="130" y="86" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="150.0" y="103.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="184" y="69" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">a is untouched</text>
  <text x="184" y="103" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">copying can cost O(n)</text>
  <text x="14" y="142" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Reference semantics: a shared handle</text>
  <text x="24" y="169" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <text x="24" y="199" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="38.0,165.0 103.1,174.9"/>
  <path d="M110.0,176.0L102.5,178.9L103.7,171.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="38.0,195.0 103.1,185.1"/>
  <path d="M110.0,184.0L103.7,189.0L102.5,181.1Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="112" y="167" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="132.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="152" y="167" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="172.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="192" y="167" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="212.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="244" y="177" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">a sees the change</text>
  <text x="244" y="193" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">cheap to pass</text>
  <text x="200" y="226" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The highlighted cell is the one written through b.</text>
</svg>
```

### Why can two implementations of the same ADT have very different performance?

Because the ADT only fixes the *interface and guarantees*, not the memory layout — and layout drives constants, cache behaviour, and even which operations are cheap. A List ADT backed by a dynamic array gives O(1) random access but O(n) middle insertion; backed by a doubly linked list it gives O(1) splice-at-a-node but O(n) indexing. Same contract, inverted performance profile. This is the whole point of the ADT/implementation split: you pick the implementation whose cheap operations match your hot path.

### What complexity classes should you recognise on sight, from best to worst?

`O(1)` constant (hash lookup, array index), `O(log n)` logarithmic (binary search, balanced tree ops), `O(n)` linear (a single scan), `O(n log n)` linearithmic (efficient comparison sorts, heap-building a sorted output), `O(n^2)` quadratic (nested loops over the input, naive pair comparisons), `O(2^n)` exponential (subset enumeration, naive recursion without memoisation), and `O(n!)` factorial (permutation generation, brute-force travelling salesman). Recognising these instantly lets you sanity-check a solution: if you've written triple-nested loops over n, you know you're at `O(n^3)` and should look for a better structure.

### An interviewer says your solution is "O(n) space" — you thought it was O(1). Where might the hidden space be?

Several usual suspects. Recursion: your call stack is O(depth). Slicing/substrings: many languages copy on slice, so `arr[1:]` in a loop is silently O(n) per call. Building an output collection: if you return a new array/map of size proportional to input, that's O(n) output space (sometimes excluded, sometimes not — clarify). Hidden allocations: string concatenation in a loop, boxing of primitives, or an intermediate hash set for deduplication. The fix is to walk through *every* allocation, including implicit ones the language performs, rather than counting only the variables you explicitly declared.

### How do you reason about the complexity of a solution that combines multiple structures?

Add sequential phases, multiply nested ones, and take the max when one dominates. If you build a hash map in O(n), then for each of n elements do an O(log n) heap operation, total is `O(n) + O(n log n) = O(n log n)` — the dominant term wins. Nested loops multiply: an outer O(n) loop each doing an O(n) inner scan is O(n^2). Watch for hidden multipliers inside library calls (a `contains` on a list is O(n), turning an innocent loop into O(n^2)). State each phase's cost explicitly, then combine — this is exactly the reasoning interviewers want narrated aloud.

## Arrays & Dynamic Arrays

### Summary

**What this topic covers**
The array is the foundational contiguous structure and the one every other structure is built on or compared against. This topic covers the fixed-size array (a constant-length block of contiguous memory) and the dynamic array (a growable wrapper — Java's `ArrayList`, C++'s `vector`, Python's `list`, Go's slice) that gives you append-as-you-go while preserving the array's killer feature: O(1) random access. The core magic to understand is how a dynamic array delivers amortized O(1) append on top of a fixed-size backing store.

**Key terms**
*Contiguous memory* — elements laid out back-to-back at computable addresses. *Random access* — reading index i in O(1) via `base + i * elementSize`. *Capacity* vs *size* — the backing array's allocated length vs the number of elements currently in use. *Resize/grow* — allocating a larger backing array and copying elements over. *Growth factor* — the multiplier (usually 1.5x or 2x) applied on resize. *Slice/view* — a window over an existing array's memory without copying. *Amortized O(1)* — the average append cost across many appends.

**Core mechanics**
An array's elements sit at consecutive addresses, so index i is a single arithmetic computation and a load — genuinely O(1), no traversal. A dynamic array keeps a backing array plus a `size` counter. Append writes to `backing[size]` and increments — O(1) — until `size == capacity`. Then it allocates a new array (typically 2x capacity), copies all n elements over (O(n)), and appends. Because capacity grows geometrically, resizes get rarer as the array grows, so the copies amortize to O(1) per append. Insert/delete at index i is O(n) because the tail must shift.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 332" role="img" aria-label="A full array of capacity 4 is copied into one of capacity 8 to append a fifth element; a bar chart shows copies only at appends 5 and 9" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">A rare copy pays for many cheap appends</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="10" y="50" text-anchor="start">Full: size 4, capacity 4</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="10" y="58" width="30" height="28" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="25" y="76" text-anchor="middle">a</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="40" y="58" width="30" height="28" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="55" y="76" text-anchor="middle">b</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="70" y="58" width="30" height="28" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="85" y="76" text-anchor="middle">c</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="100" y="58" width="30" height="28" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="115" y="76" text-anchor="middle">d</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="25,86 25,108"/>
  <path fill="currentColor" fill-opacity=".8" d="M25,116L20.5,108L29.5,108Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="55,86 55,108"/>
  <path fill="currentColor" fill-opacity=".8" d="M55,116L50.5,108L59.5,108Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="85,86 85,108"/>
  <path fill="currentColor" fill-opacity=".8" d="M85,116L80.5,108L89.5,108Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="115,86 115,108"/>
  <path fill="currentColor" fill-opacity=".8" d="M115,116L110.5,108L119.5,108Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="142" y="106" text-anchor="start">copy all 4: O(n)</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="10" y="118" width="30" height="28" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="25" y="136" text-anchor="middle">a</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="40" y="118" width="30" height="28" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="55" y="136" text-anchor="middle">b</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="70" y="118" width="30" height="28" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="85" y="136" text-anchor="middle">c</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="100" y="118" width="30" height="28" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="115" y="136" text-anchor="middle">d</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="130" y="118" width="30" height="28" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="145" y="136" text-anchor="middle">e</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="160" y="118" width="30" height="28" rx="2"/>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="190" y="118" width="30" height="28" rx="2"/>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="220" y="118" width="30" height="28" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="258" y="136" text-anchor="start">size 5, capacity 8</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="160" y="162" text-anchor="middle">new element</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="230" y="162" text-anchor="middle">slack</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="10" y="190" text-anchor="start">Work done by each append</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="20" y="263" width="20" height="7" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="30" y="285" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="50" y="263" width="20" height="7" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="60" y="285" text-anchor="middle">2</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="80" y="263" width="20" height="7" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="90" y="285" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="110" y="263" width="20" height="7" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="120" y="285" text-anchor="middle">4</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="140" y="235" width="20" height="35" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="150" y="285" text-anchor="middle">5</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="170" y="263" width="20" height="7" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="180" y="285" text-anchor="middle">6</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="200" y="263" width="20" height="7" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="210" y="285" text-anchor="middle">7</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="230" y="263" width="20" height="7" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="240" y="285" text-anchor="middle">8</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="260" y="207" width="20" height="63" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="270" y="285" text-anchor="middle">9</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="290" y="263" width="20" height="7" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="300" y="285" text-anchor="middle">10</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="320" y="263" width="20" height="7" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="330" y="285" text-anchor="middle">11</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="350" y="263" width="20" height="7" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="360" y="285" text-anchor="middle">12</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="154" y="232" text-anchor="middle">1 + 4 copies</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="300" y="214" text-anchor="start">1 + 8 copies</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="306" text-anchor="middle">Doubling makes the tall bars rarer as the array</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="321" text-anchor="middle">grows, so the average per append stays O(1).</text>
</svg>
```

**Trade-offs**
Arrays win decisively on random access (O(1) vs a linked list's O(n)) and cache locality (contiguous = prefetcher-friendly). They lose on middle insertion/deletion (O(n) shifting vs a linked list's O(1) splice at a known node) and on growth: a resize is an O(n) copy and can briefly hold both old and new arrays (up to ~3x peak memory with 2x growth). Dynamic arrays also carry slack — allocated-but-unused capacity — trading memory for amortized-cheap appends. For index-heavy, append-heavy, iteration-heavy workloads the array is almost always the right default.

**Common confusions**
Candidates say "arrays are O(1)" without distinguishing access (O(1)) from insert/delete (O(n)). They forget that append is amortized O(1), not worst-case O(1) — a single append can trigger an O(n) resize. They assume removing from the end and the middle cost the same (end is O(1), middle is O(n)). And they conflate `size` with `capacity`, or think shrinking is automatic (most implementations never shrink the backing array unless you ask). Slices confuse too: a slice often *shares* memory with its parent, so mutating one can mutate the other.

**Why interviewers ask**
Arrays are the substrate of the whole interview — two pointers, sliding window, in-place partitioning all live here — so mastery is table stakes. The signature question is "why is append amortized O(1)?", which tests whether you understand geometric growth and amortized analysis rather than reciting a cheat sheet. The follow-ups probe whether you know when the array's O(n) middle-insert bites, when you'd reach for a linked list or deque instead, and whether you understand the memory cost of growth. It separates people who *use* arrays from people who *understand* them.

### What makes array random access O(1)?

Because elements are stored contiguously and are all the same size, the address of index i is computed directly as `base_address + i * element_size` — one multiplication and one addition, then a single memory load. There's no traversal, no searching; the position is arithmetic. This is the array's defining superpower and the reason it underpins so many other structures. It's also why arrays require fixed-size elements (or fixed-size pointers to variable-size data): variable-size elements would break the constant-time address calculation.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 196" role="img" aria-label="The address of element 3 is the base address plus three element sizes" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Index 3 is arithmetic, not a search</text>
  <rect x="40" y="70" width="54" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="67.0" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <rect x="94" y="70" width="54" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="121.0" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <rect x="148" y="70" width="54" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="175.0" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <rect x="202" y="70" width="54" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="229.0" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">d</text>
  <rect x="256" y="70" width="54" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="283.0" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="310" y="70" width="54" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="337.0" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <text x="67.0" y="118" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="121.0" y="118" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="175.0" y="118" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="229.0" y="118" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="283.0" y="118" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="337.0" y="118" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="40.0,48.0 40.0,63.0"/>
  <path d="M40.0,70.0L36.0,63.0L44.0,63.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="34" y="42" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">base</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="202.0,58.0 40.0,58.0"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="202.0,58.0 202.0,63.0"/>
  <path d="M202.0,70.0L198.0,63.0L206.0,63.0Z" fill="var(--accent)"/>
  <text x="135.0" y="50" text-anchor="middle" font-size="11.5" fill="var(--accent)">3 * element_size</text>
  <text x="200" y="144" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">address = base + 3 * element_size</text>
  <text x="200" y="168" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">One multiply, one add, one load. It works only because</text>
  <text x="200" y="185" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">elements are contiguous and all the same size.</text>
</svg>
```

### Why is appending to a dynamic array O(1) amortized but O(n) worst case?

Most appends just write to the next free slot and bump a counter — O(1). But when the backing array is full, the dynamic array allocates a bigger one (usually 2x) and copies all n existing elements — that single append is O(n). The trick is that doubling makes resizes exponentially rare: to reach size n you copy roughly `n + n/2 + n/4 + ... ≈ 2n` elements *total* across all resizes, so n appends cost O(n) total, i.e. O(1) each on average. Amortized O(1), worst-case O(n) for the unlucky append that triggers the copy.

### Why does the growth factor matter, and why 2x or 1.5x specifically?

The growth factor trades wasted memory against resize frequency. It must be greater than 1 for appends to amortize to O(1) — additive growth (e.g. "+10 each time") gives O(n) amortized because resizes stay frequent. 2x is simple and gives few resizes but can waste up to ~50% memory and needs up to 3x peak during a copy. 1.5x (used by many `vector` implementations) wastes less and, with some allocators, allows reusing previously freed blocks since `1.5^k` sums can fit in prior gaps that 2x can't. Both are geometric, so both preserve amortized O(1); the choice is a memory-vs-frequency tuning knob.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 278" role="img" aria-label="Total elements copied over 200 appends when growing by ten, by 1.5x and by 2x" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Total copying: fixed steps against growth</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="44.0,44.0 44.0,212.0 268.0,212.0"/>
  <text x="44" y="38" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">elements copied</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="44.0,212.0 56.1,212.0 56.1,211.2 67.1,211.2 67.1,209.4 78.1,209.4 78.1,206.9 89.1,206.9 89.1,203.5 100.1,203.5 100.1,199.2 111.1,199.2 111.1,194.2 122.1,194.2 122.1,188.2 133.1,188.2 133.1,181.4 144.1,181.4 144.1,173.8 155.1,173.8 155.1,165.2 166.1,165.2 166.1,155.9 177.1,155.9 177.1,145.7 188.1,145.7 188.1,134.6 199.1,134.6 199.1,122.8 210.1,122.8 210.1,110.0 221.1,110.0 221.1,96.4 232.1,96.4 232.1,81.9 243.1,81.9 243.1,66.6 254.1,66.6 254.1,50.5 264.0,50.5"/>
  <text x="272" y="54.5" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">+10 slots: 1900</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="44.0,212.0 56.1,212.0 56.1,211.2 61.6,211.2 61.6,209.9 69.3,209.9 69.3,208.0 81.4,208.0 81.4,205.2 99.0,205.2 99.0,201.0 125.4,201.0 125.4,194.8 165.0,194.8 165.0,185.6 224.4,185.6 224.4,171.7 264.0,171.7"/>
  <text x="272" y="168.70999999999998" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1.5x: 474</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="44.0,212.0 56.1,212.0 56.1,211.2 67.1,211.2 67.1,209.4 89.1,209.4 89.1,206.1 133.1,206.1 133.1,199.2 221.1,199.2 221.1,185.7 264.0,185.7"/>
  <text x="272" y="194.65" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">2x: 310</text>
  <text x="44" y="228" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="174" y="228" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">200 appends, first capacity 10</text>
  <text x="200" y="253" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Adding a fixed amount curves upward: O(n) per append.</text>
  <text x="200" y="270" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Multiplying keeps it proportional to n: O(1) amortized.</text>
</svg>
```

### What is the difference between an array's size and its capacity?

Size is the number of elements currently stored and visible to the user; capacity is the length of the underlying backing array — how many elements it *could* hold before needing to resize. A dynamic array with size 5 might have capacity 8, meaning three slots are allocated but unused. Appends are cheap while `size < capacity`; the expensive resize happens only when they're equal. This slack is the memory price you pay for amortized-O(1) appends, and it's why iterating should use size, never capacity.

### Why is inserting into the middle of an array O(n)?

Because contiguity must be preserved: to insert at index i, every element from i to the end must shift one position right to open a gap, and there are up to n such elements. Deletion from the middle is symmetric — everything after the removed slot shifts left to close the gap. Only insertion/deletion at the *end* avoids shifting (O(1) amortized). This O(n) middle cost is the array's central weakness and the reason a linked list or a balanced structure can win when middle mutations dominate.

### When would you choose a linked list over a dynamic array?

Rarely, and only for specific patterns: when you frequently insert or delete at *known positions* in the middle (a linked list splices in O(1) once you hold the node) and you don't need random access by index. Real examples: an LRU cache's recency list, or a structure where you hold node references and constantly move elements between positions. But if you have to *search* for the position first, that's O(n) and the linked list's advantage evaporates — plus its per-node pointer overhead and cache-hostile scattering usually make a dynamic array or deque faster in practice. Default to the array; justify the list.

### What is a slice or view, and how does it differ from a copy?

A slice (Go slice, Python's `memoryview`, Rust's `&[T]`, a NumPy view) is a lightweight descriptor — a pointer, a length, and often a capacity — that references a window into an existing array's memory *without copying it*. Creating one is O(1). The consequence is aliasing: mutating through the slice mutates the underlying array and any other slice over the same region. A copy, by contrast, allocates fresh O(n) memory and is independent. The gotcha is that languages differ — Python's `list[1:]` copies, but NumPy's `arr[1:]` is a view — so you must know your language's semantics to avoid surprise mutations or surprise costs.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" role="img" aria-label="A slice of length 3 points into an array of eight, so writing through it changes the array" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A slice is a window, not a copy</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Backing array, length 8</text>
  <rect x="24" y="50" width="44" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="46.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <rect x="68" y="50" width="44" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="90.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <rect x="112" y="50" width="44" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="134.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">X</text>
  <rect x="156" y="50" width="44" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="178.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">d</text>
  <rect x="200" y="50" width="44" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="222.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="244" y="50" width="44" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="266.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <rect x="288" y="50" width="44" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="310.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">g</text>
  <rect x="332" y="50" width="44" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="354.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">h</text>
  <text x="46.0" y="95" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="90.0" y="95" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="134.0" y="95" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="178.0" y="95" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="222.0" y="95" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="266.0" y="95" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="310.0" y="95" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="354.0" y="95" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="112.0,104.0 244.0,104.0"/>
  <text x="178.0" y="120" text-anchor="middle" font-size="11.5" fill="var(--accent)">window of 3</text>
  <text x="72" y="147" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">s = arr[2:5]</text>
  <rect x="24" y="154" width="70" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="59.0" y="172.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">pointer</text>
  <rect x="94" y="154" width="70" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="129.0" y="172.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">len 3</text>
  <rect x="164" y="154" width="70" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="199.0" y="172.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">cap 6</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="59.0,154.0 59.0,128.0 118.0,128.0 118.0,113.0"/>
  <path d="M118.0,106.0L122.0,113.0L114.0,113.0Z" fill="var(--accent)"/>
  <text x="246" y="172" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">creating it: O(1)</text>
  <text x="200" y="210" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">s[0] = X writes the array's slot 2, and every other slice</text>
  <text x="200" y="227" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">over that slot sees it. A copy is O(n) but independent.</text>
</svg>
```

### How are multidimensional arrays laid out in memory?

Two ways. *Row-major* (C, C++, Python NumPy default) stores each row contiguously — element `[i][j]` sits at `base + (i * ncols + j) * size`. *Column-major* (Fortran, MATLAB, R) stores each column contiguously. The layout dictates which traversal order is cache-friendly: in row-major, iterating the inner (column) index in the inner loop streams sequential memory and is fast; iterating rows in the inner loop strides across memory and thrashes the cache. Getting the loop nesting to match the layout can be a several-x speedup with identical Big-O — a classic performance gotcha.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 276" role="img" aria-label="The same two by three matrix stored row by row and column by column" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Row-major and column-major</text>
  <rect x="140" y="30" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="160.0" y="47.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <rect x="180" y="30" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200.0" y="47.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <rect x="220" y="30" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="240.0" y="47.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <rect x="140" y="56" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="160.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">d</text>
  <rect x="180" y="56" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="220" y="56" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="240.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <text x="270" y="48" text-anchor="start" font-size="11.5" fill="var(--accent)">row 0</text>
  <text x="270" y="74" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">row 1</text>
  <text x="130" y="61" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">[i][j]</text>
  <text x="14" y="112" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Row-major (C, C++, NumPy default)</text>
  <rect x="80" y="120" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="100.0" y="137.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <rect x="120" y="120" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="140.0" y="137.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <rect x="160" y="120" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="180.0" y="137.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <rect x="200" y="120" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="220.0" y="137.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">d</text>
  <rect x="240" y="120" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="260.0" y="137.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="280" y="120" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="300.0" y="137.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <text x="200" y="162" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">row 0 together, so an inner loop over j is sequential</text>
  <text x="14" y="192" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Column-major (Fortran, MATLAB, R)</text>
  <rect x="80" y="200" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="100.0" y="217.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <rect x="120" y="200" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="140.0" y="217.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">d</text>
  <rect x="160" y="200" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="180.0" y="217.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <rect x="200" y="200" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="220.0" y="217.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="240" y="200" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="260.0" y="217.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <rect x="280" y="200" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="300.0" y="217.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <text x="200" y="242" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">row 0 spread out, so the inner loop should run over i</text>
  <text x="200" y="265" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Match the loop nesting to the layout, or jump across memory.</text>
</svg>
```

### What is the difference between a true 2D array and an array of arrays?

A true 2D array is a single contiguous block of `rows * cols` elements with computed offsets — one allocation, perfect locality (C's `int a[3][4]`, NumPy 2D). An array of arrays (a "jagged" array — Java's `int[][]`, most row-of-rows in managed languages) is an array of *pointers*, each pointing to a separately-allocated row that may live anywhere on the heap. The jagged form allows ragged rows and cheap row swaps (swap pointers) but costs an extra indirection per access and scatters rows across memory, hurting cache locality. Knowing which your language gives you explains surprising performance differences.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 276" role="img" aria-label="A true 2D array is one block, a jagged array points to rows elsewhere on the heap" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">One block, or an array of pointers</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">True 2D: int a[3][4] in C, one allocation</text>
  <rect x="14" y="52" width="31" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="45" y="52" width="31" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="76" y="52" width="31" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="107" y="52" width="31" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="76" y="94" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">row 0</text>
  <rect x="138" y="52" width="31" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="169" y="52" width="31" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="200" y="52" width="31" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="231" y="52" width="31" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200" y="94" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">row 1</text>
  <rect x="262" y="52" width="31" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="293" y="52" width="31" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="324" y="52" width="31" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="355" y="52" width="31" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="324" y="94" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">row 2</text>
  <text x="14" y="128" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Jagged: Java's int[][], a row per allocation</text>
  <rect x="24" y="138" width="44" height="32" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <circle cx="46" cy="154" r="2.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="49.0,154.0 183.0,154.0"/>
  <path d="M190.0,154.0L183.0,158.0L183.0,150.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="190" y="142" width="31" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="221" y="142" width="31" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="252" y="142" width="31" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="283" y="142" width="31" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="24" y="170" width="44" height="32" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <circle cx="46" cy="186" r="2.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="49.0,186.0 113.0,186.0"/>
  <path d="M120.0,186.0L113.0,190.0L113.0,182.0Z" fill="var(--accent)"/>
  <rect x="120" y="174" width="31" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="151" y="174" width="31" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="24" y="202" width="44" height="32" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <circle cx="46" cy="218" r="2.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="49.0,218.0 223.0,218.0"/>
  <path d="M230.0,218.0L223.0,222.0L223.0,214.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="230" y="206" width="31" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="261" y="206" width="31" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="292" y="206" width="31" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="323" y="206" width="31" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="354" y="206" width="31" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200" y="256" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Jagged rows can differ in length and swap by pointer, but</text>
  <text x="200" y="271" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">each access takes an extra hop and rows are scattered.</text>
</svg>
```

### Does removing the last element of a dynamic array shrink its capacity?

Usually not automatically. Java's `ArrayList` and C++'s `vector` keep the backing capacity after removals (CPython's `list` is an exception: it reallocates smaller once size falls below half of capacity) to avoid thrashing — repeatedly shrinking then growing would destroy the amortized guarantees. So a list that grew to a million then shrank to ten still holds a million-slot backing array until you explicitly release it (`trimToSize()`, `shrink_to_fit()`, reassigning). This is a real memory leak vector in long-lived structures: the size is tiny but the retained capacity is huge. Amortized-O(1) append is bought partly by *not* shrinking eagerly.

### How do you delete from an array in O(1) if you don't care about order?

Swap the target element with the last element, then remove the last (which is O(1) — no shifting). This "swap-and-pop" turns an O(n) middle deletion into O(1) at the cost of destroying element order. It's a staple trick for unordered collections, object pools, and entity systems where you just need *a* fast-removable bag. If order must be preserved you're back to O(n) shifting — so the technique is a direct trade of ordering for speed.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" role="img" aria-label="The last element replaces the deleted one, then the last slot is dropped" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Swap-and-pop: delete B in O(1)</text>
  <text x="14" y="53" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Start</text>
  <rect x="100" y="34" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="125.0" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="150" y="34" width="50" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="175.0" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="200" y="34" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="225.0" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <rect x="250" y="34" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="275.0" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="300" y="34" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="325.0" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <text x="14" y="115" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1. Swap</text>
  <rect x="100" y="96" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="125.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="150" y="96" width="50" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="175.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <rect x="200" y="96" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="225.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <rect x="250" y="96" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="275.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="300" y="96" width="50" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="325.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="14" y="177" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">2. Pop</text>
  <rect x="100" y="158" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="125.0" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="150" y="158" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="175.0" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <rect x="200" y="158" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="225.0" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <rect x="250" y="158" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="275.0" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="300" y="158" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="175.0,69.0 175.0,82.0 325.0,82.0 325.0,89.0"/>
  <path d="M325.0,96.0L321.0,89.0L329.0,89.0Z" fill="var(--accent)"/>
  <path d="M175.0,62.0L179.0,69.0L171.0,69.0Z" fill="var(--accent)"/>
  <text x="250" y="75" text-anchor="middle" font-size="11.5" fill="var(--accent)">swap with the last</text>
  <text x="200" y="216" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Nothing shifts, so it is O(1). The price is order:</text>
  <text x="200" y="233" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A B C D E became A E C D. Keeping order costs O(n).</text>
</svg>
```

### Why can a resize temporarily use 3x the array's memory?

During a growth resize, the old backing array still exists (holding n elements) while the new one is allocated (holding 2n capacity) and elements are copied across. For the duration of the copy, both live simultaneously: n (old) + 2n (new) = 3x the logical data size in peak resident memory. This transient spike matters for large arrays near a memory ceiling — a resize of a structure using 40% of RAM can OOM even though the final footprint fits. It's an argument for pre-sizing (`reserve`/`ensureCapacity`) when you know the target size, which skips the intermediate resizes entirely.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 226" role="img" aria-label="Before the resize n slots, during the copy n plus 2n, after it 2n" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Peak memory while an array doubles</text>
  <text x="14" y="60" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Before</text>
  <rect x="84" y="40" width="84" height="32" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="126.0" y="60.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">old: n</text>
  <text x="178" y="60" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">n</text>
  <text x="14" y="106" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Copying</text>
  <rect x="84" y="86" width="84" height="32" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="126.0" y="106.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">old: n</text>
  <rect x="168" y="86" width="168" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="252.0" y="106.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">new: 2n</text>
  <text x="346" y="106" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">3n</text>
  <text x="14" y="152" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">After</text>
  <rect x="84" y="132" width="168" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="168.0" y="152.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">new: 2n</text>
  <text x="262" y="152" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">2n</text>
  <text x="200" y="196" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Both arrays are live until the copy ends: n + 2n = 3n.</text>
  <text x="200" y="213" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Reserving the final size up front skips the spike.</text>
</svg>
```

### What is the benefit of pre-allocating capacity when you know the size?

If you know you'll append n elements, calling `reserve(n)` / `ensureCapacity(n)` / `make([]T, 0, n)` allocates the full backing array once up front. This eliminates every intermediate resize — no repeated O(n) copies, no memory spikes, no reallocation churn — turning n appends into n genuine O(1) writes. The total work drops from "sum of geometric copies" to a single allocation plus n writes. It's one of the cheapest, highest-leverage optimisations for hot append loops, and interviewers like to see you reach for it when the final size is known or bounded.

### Why are arrays more cache-friendly than pointer-based structures?

Because contiguity gives spatial locality: when the CPU loads one element it pulls the surrounding cache line (typically 64 bytes) into fast cache, so the next several sequential accesses are essentially free. Iterating an array streams predictably, letting the hardware prefetcher stay ahead. A linked list or tree scatters nodes across the heap, so each hop is a potential cache miss (~100x slower than a hit) and the prefetcher can't guess where the next node lives. This is why arrays routinely beat asymptotically-comparable pointer structures in real benchmarks — the constant hidden inside "O(n) traversal" is far smaller for the array.

### How would you implement a dynamic array from scratch, and what invariants must you maintain?

Hold a backing array, a `capacity`, and a `size`. Invariants: `0 <= size <= capacity`, elements `[0, size)` are valid, and `[size, capacity)` are unused slack. `get(i)`/`set(i)` bounds-check against size then index the backing array — O(1). `append(x)`: if `size == capacity`, allocate a new array of `capacity * 2` (or an initial small constant like 4 or 8 if empty), copy elements over, then write `backing[size] = x` and increment size. `removeLast` decrements size (optionally nulling the slot to avoid holding a reference). The whole design rests on geometric growth to keep append amortized O(1); linear growth would break the invariant that resizes stay rare.

### An interviewer asks how Python's list, Java's ArrayList, and Go's slice differ under the hood. What's the answer?

All three are dynamic arrays over a contiguous backing store, but the details differ. Python's `list` stores an array of *pointers* to boxed objects (so it's heterogeneous but every element is an indirection), over-allocates on a mild growth schedule, and shrinks only once size falls below half of capacity. Java's `ArrayList` stores an `Object[]` (also references, with boxing for primitives — hence `int[]` vs `ArrayList<Integer>` performance gaps), grows ~1.5x, and doesn't auto-shrink. Go's slice is a value struct `{pointer, len, cap}` over a backing array of *inline* values (no boxing), grows ~2x then ~1.25x for large sizes, and — critically — slices can *share* backing arrays, so appending to one slice can mutate another or trigger a copy depending on capacity. The shared-backing semantics of Go slices is the classic gotcha the interviewer is fishing for.

## Strings

### Summary

**What this topic covers**
Strings look like a primitive but are a data structure: a sequence of characters, almost always backed by a contiguous array of code units. This topic covers how strings are laid out, the pivotal decision of *immutability vs a mutable buffer*, the encoding layer (bytes vs code points vs grapheme clusters) that trips up length and indexing, and why naive string building is a hidden O(n^2) trap. Strings are where "an array of chars" collides with "human text is more complicated than that".

**Key terms**
*Code unit* — the fixed-size storage element (a byte in UTF-8, a 16-bit unit in UTF-16). *Code point* — one Unicode scalar value (may span multiple code units). *Grapheme cluster* — what a user perceives as one character (may span multiple code points, e.g. an emoji with a skin-tone modifier). *Immutable string* — cannot be modified after creation; "edits" produce new strings. *StringBuilder/buffer* — a mutable, growable char array for efficient assembly. *Interning* — deduplicating identical string values to one shared instance. *Rope* — a tree of string fragments for cheap concatenation/edits.

**Core mechanics**
A string is typically a length plus a contiguous block of code units — so indexing a *code unit* is O(1), just like an array. Immutable strings (Java, C#, Python, JavaScript) can never change in place, which makes them safely shareable, hashable, and interbable but means every "modification" allocates a new string and copies. Mutable buffers (`StringBuilder`, Go's `strings.Builder`, a `char[]`) grow like a dynamic array, giving amortized O(1) append and turning O(n^2) concatenation into O(n). Encoding sits underneath: in UTF-8 a code point is 1-4 bytes, so byte-length, code-point-count, and grapheme-count are three different numbers.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="One short string has length 2, 3, 5 or 9 depending on what is counted" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">The letter a, then one emoji: how long?</text>
  <text x="376" y="46" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">length</text>
  <text x="10" y="73" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">You see</text>
  <rect x="113" y="54" width="25" height="30" rx="4" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="125.5" y="73" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">a</text>
  <rect x="140" y="54" width="214" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="247.0" y="73" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">thumbs up, medium skin</text>
  <text x="376" y="74" text-anchor="middle" font-size="14" font-weight="600" fill="var(--accent)">2</text>
  <text x="10" y="111" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Code points</text>
  <rect x="113" y="92" width="25" height="30" rx="4" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="125.5" y="111" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">61</text>
  <rect x="140" y="92" width="106" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="193.0" y="111" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1F44D: thumb</text>
  <rect x="248" y="92" width="106" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="301.0" y="111" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1F3FD: skin</text>
  <text x="376" y="112" text-anchor="middle" font-size="14" font-weight="600" fill="var(--accent)">3</text>
  <text x="10" y="149" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">UTF-16 units</text>
  <rect x="113" y="130" width="25" height="30" rx="4" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="125.5" y="149" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">61</text>
  <rect x="140" y="130" width="52" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="166.0" y="149" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">D83D</text>
  <rect x="194" y="130" width="52" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="220.0" y="149" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">DC4D</text>
  <rect x="248" y="130" width="52" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="274.0" y="149" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">D83C</text>
  <rect x="302" y="130" width="52" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="328.0" y="149" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">DFFD</text>
  <text x="376" y="150" text-anchor="middle" font-size="14" font-weight="600" fill="var(--accent)">5</text>
  <text x="10" y="187" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">UTF-8 bytes</text>
  <rect x="113" y="168" width="25" height="30" rx="4" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="125.5" y="187" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">61</text>
  <rect x="140" y="168" width="25" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="152.5" y="187" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">F0</text>
  <rect x="167" y="168" width="25" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="179.5" y="187" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">9F</text>
  <rect x="194" y="168" width="25" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="206.5" y="187" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">91</text>
  <rect x="221" y="168" width="25" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="233.5" y="187" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">8D</text>
  <rect x="248" y="168" width="25" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="260.5" y="187" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">F0</text>
  <rect x="275" y="168" width="25" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="287.5" y="187" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">9F</text>
  <rect x="302" y="168" width="25" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="314.5" y="187" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">8F</text>
  <rect x="329" y="168" width="25" height="30" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="341.5" y="187" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">BD</text>
  <text x="376" y="188" text-anchor="middle" font-size="14" font-weight="600" fill="var(--accent)">9</text>
  <text x="200" y="228" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">length in JavaScript and Java counts UTF-16 units: 5.</text>
  <text x="200" y="245" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Reversing the units flips each pair and ruins the emoji.</text>
</svg>
```

**Trade-offs**
Immutability buys safety (no aliasing surprises), free sharing, cache-able hash codes, and thread-safety, at the cost of allocation churn on edits. Mutable buffers buy cheap in-place assembly at the cost of the safety guarantees. Contiguous storage gives O(1) indexed access and great locality but makes substring/insert O(n) (copy); a rope inverts that — O(log n) concatenation and edits at the cost of slower indexing and worse locality. UTF-8 is compact for ASCII and byte-oriented; UTF-16 gives "constant-size" units only if you ignore surrogate pairs (you shouldn't).

**Common confusions**
The big one: `length` is not the number of user-visible characters. In UTF-16 languages `"😀".length == 2` (a surrogate pair); byte length, code-point count, and grapheme count all differ. Candidates index into strings assuming one unit = one character and corrupt multibyte text. They build strings with `s += x` in a loop, unaware each `+=` copies the whole string (O(n^2) total). They think substring is free — in many languages it's an O(n) copy. And they assume `==` compares content when in some languages it compares references unless interned.

**Why interviewers ask**
Strings are the most common interview substrate — parsing, sliding windows, palindromes — so the mechanics matter, and the immutability/encoding subtleties separate people who've shipped real i18n-aware software from those who haven't. The signature trap is the O(n^2) concatenation loop: do you reach for a `StringBuilder`? The signature depth question is Unicode: do you know that "reverse a string" can shatter an emoji if you reverse code units? It reveals both your grasp of array-backed structures and your awareness that real-world text is messier than `char[]`.

### Is a string just an array of characters?

Mechanically, mostly yes — a string is a length plus a contiguous array of fixed-size code units, which is why indexed access is O(1). But two things complicate the "just an array" view. First, most modern strings are *immutable*, so unlike an array you can't assign to `s[i]`. Second, one code unit isn't necessarily one character: with UTF-8 or UTF-16, a single user-perceived character can span multiple units, so "the i-th character" and "the i-th code unit" diverge. So: array-backed, yes; a plain mutable char array, no.

### What does it mean for a string to be immutable, and why do languages do it?

Immutable means the string's contents can never change after construction — any operation that appears to modify it (concatenation, replace, uppercase) actually allocates and returns a *new* string, leaving the original intact. Java, C#, Python, and JavaScript all do this. The motivations: strings can be freely shared without defensive copies, used safely as hash-map keys (their hash never changes and can be cached), interned/deduplicated, and passed across threads without locking. The cost is allocation churn — repeated edits create garbage — which is exactly why every such language also ships a mutable builder.

### Why is building a string with repeated concatenation in a loop O(n^2)?

Because strings are immutable, each `result += chunk` doesn't append in place — it allocates a brand-new string and copies *all* the existing characters plus the new ones. If you do this n times with growing content, you copy roughly `1 + 2 + 3 + ... + n ≈ n^2/2` characters total: O(n^2). The fix is a mutable buffer (`StringBuilder`, `strings.Builder`, `"".join(list)`), which grows like a dynamic array with amortized O(1) appends, making the whole assembly O(n). Spotting and fixing this loop is one of the most common string interview signals.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 254" role="img" aria-label="Characters copied by each of eight concatenations, growing by one each time" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">result += chunk copies everything again</text>
  <text x="62" y="56" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">step 1</text>
  <rect x="72" y="44" width="22" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="62" y="75" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">step 2</text>
  <rect x="72" y="63" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="96" y="63" width="22" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="62" y="94" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">step 3</text>
  <rect x="72" y="82" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="96" y="82" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="120" y="82" width="22" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="62" y="113" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">step 4</text>
  <rect x="72" y="101" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="96" y="101" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="120" y="101" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="144" y="101" width="22" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="62" y="132" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">step 5</text>
  <rect x="72" y="120" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="96" y="120" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="120" y="120" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="144" y="120" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="168" y="120" width="22" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="62" y="151" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">step 6</text>
  <rect x="72" y="139" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="96" y="139" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="120" y="139" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="144" y="139" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="168" y="139" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="192" y="139" width="22" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="62" y="170" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">step 7</text>
  <rect x="72" y="158" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="96" y="158" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="120" y="158" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="144" y="158" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="168" y="158" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="192" y="158" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="216" y="158" width="22" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="62" y="189" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">step 8</text>
  <rect x="72" y="177" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="96" y="177" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="120" y="177" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="144" y="177" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="168" y="177" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="192" y="177" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="216" y="177" width="22" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="240" y="177" width="22" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="276" y="56" text-anchor="start" font-size="11.5" fill="var(--accent)">new character</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-dasharray="5 4" points="272.0,52.0 105.0,52.0"/>
  <path d="M98.0,52.0L105.0,48.0L105.0,56.0Z" fill="var(--accent)"/>
  <text x="276" y="141" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">grey: copied</text>
  <text x="276" y="156" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">yet again</text>
  <text x="200" y="220" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">8 steps copy 36 characters; n steps copy about n^2/2.</text>
  <text x="200" y="237" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A builder writes into spare room instead: O(n) in total.</text>
</svg>
```

### How does a StringBuilder achieve efficient appends?

It's a dynamic array of characters under the hood: a growable backing buffer plus a length. Appending writes into the free space at the end — O(1) — and when the buffer fills, it grows geometrically (typically doubling), copying the contents once. By the same amortized argument as a dynamic array, n characters' worth of appends cost O(n) total instead of the O(n^2) you'd get from immutable concatenation. Only when you're done do you materialise the final immutable string in a single O(n) copy. It trades the immutable string's safety for mutable, cheap assembly during the build phase.

### What is the difference between a byte, a code unit, a code point, and a grapheme cluster?

A *byte* is 8 bits of raw storage. A *code unit* is the fixed-size element of an encoding — 1 byte in UTF-8, a 16-bit unit in UTF-16. A *code point* is a single Unicode scalar value (like U+0041 'A' or U+1F600 '😀') and may require multiple code units to encode. A *grapheme cluster* is what a human calls "one character" and may combine multiple code points — an emoji with a skin-tone modifier, or a base letter plus a combining accent. Length and indexing give different answers at each level, which is the root of most string bugs.

### What is UTF-8 and why is it so widely used?

UTF-8 is a variable-width encoding of Unicode: a code point takes 1 to 4 bytes, with ASCII (U+0000–U+007F) encoded as a single byte identical to its ASCII value. This ASCII-compatibility means existing ASCII text is already valid UTF-8, and byte-oriented code often "just works". It's compact for Latin text, has no byte-order-mark ambiguity, and is self-synchronising (you can find character boundaries from any byte). The trade-off is that indexing the k-th *code point* is O(n) — you must scan from the start because characters aren't fixed-width — which is why UTF-8 strings are byte-indexed, not character-indexed.

### Why does `"😀".length` return 2 in JavaScript and Java?

Because both use UTF-16 internally, and the emoji U+1F600 lies outside the Basic Multilingual Plane, so it's encoded as a *surrogate pair* — two 16-bit code units. `.length` counts code units, not code points or user-perceived characters, so it reports 2. This is the canonical Unicode gotcha: indexing `str[0]` gives you half a surrogate pair (a meaningless lone surrogate), and naive iteration or reversal splits the emoji. To count actual characters you iterate code points (e.g. `[...str]` in JS, `codePointCount` in Java) or, for true user-perceived characters, grapheme clusters via a segmentation library.

### Why is taking a substring not always O(1)?

Because in most modern languages a substring is a *copy*: it allocates a new string and copies the selected O(k) characters, so it's O(k) time and space. Older Java (pre-7u6) shared the parent's char array so substring was O(1) — but that caused memory leaks (a tiny substring pinned a huge parent array alive), which is exactly why they changed it to copy. Some languages/types (Rust's `&str` slices, Go's string slicing, C++ `string_view`) give you O(1) *views* that share memory instead of copying — fast, but they alias the parent's lifetime. So the cost depends entirely on whether your language copies or views.

### What is string interning and when is it useful?

Interning stores only one canonical copy of each distinct string value in a pool, so all equal strings become the *same* object. It's enabled by immutability (a shared instance can't be mutated out from under you). Benefits: memory savings when the same values recur (identifiers, enum-like tags, parsed tokens), and O(1) equality via reference comparison instead of O(n) character comparison. Java auto-interns string literals and offers `String.intern()`; Python interns short/identifier-like literals. The trap is that interned-ness is inconsistent — `==` in Java may pass for literals but fail for runtime-built strings — so you must still use `.equals()` for correctness.

### What is a rope and when would you use one instead of a flat string?

A rope is a binary tree whose leaves hold small string fragments and whose internal nodes store the length of their left subtree. It represents a large string as a structure of pieces rather than one contiguous block. This makes concatenation O(1) or O(log n) (just create a parent node — no copying) and insert/delete in the middle O(log n), versus O(n) for a flat string. The costs are O(log n) indexed access instead of O(1), worse cache locality, and per-node overhead. Ropes shine in text editors and version-control diffs — anywhere you edit huge strings frequently — but for typical short strings a flat contiguous string wins on simplicity and locality.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="A tree of string fragments where each inner node stores the length of its left subtree" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A rope: find index 7</text>
  <circle cx="200" cy="56" r="17" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="200" y="60.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <circle cx="120" cy="112" r="17" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="120" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="30" y="160" width="80" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="70.0" y="178.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">inter</text>
  <rect x="140" y="160" width="80" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="180.0" y="178.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">view</text>
  <rect x="260" y="98" width="80" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="300.0" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">prep</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="186.1,65.7 139.7,98.2"/>
  <path d="M133.9,102.3L137.4,95.0L142.0,101.5Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="214.0,66.0 283.5,95.3"/>
  <path d="M290.0,98.0L282.0,99.0L285.1,91.6Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="108.0,124.0 78.8,154.9"/>
  <path d="M74.0,160.0L75.9,152.2L81.7,157.7Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="130.0,126.0 170.4,155.8"/>
  <path d="M176.0,160.0L168.0,159.1L172.7,152.6Z" fill="var(--accent)"/>
  <text x="228" y="48" text-anchor="start" font-size="11.5" fill="var(--accent)">7 &lt; 9: go left</text>
  <text x="92" y="100" text-anchor="end" font-size="11.5" fill="var(--accent)">7 &gt;= 5:</text>
  <text x="92" y="115" text-anchor="end" font-size="11.5" fill="var(--accent)">go right</text>
  <text x="228" y="172" text-anchor="start" font-size="11.5" fill="var(--accent)">index 7 - 5 = 2</text>
  <text x="228" y="187" text-anchor="start" font-size="11.5" fill="var(--accent)">in this leaf: e</text>
  <text x="200" y="216" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each inner node holds the length of its left subtree.</text>
  <text x="200" y="233" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Joining two ropes adds a parent node and copies no text.</text>
  <text x="200" y="250" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Indexing walks the tree: O(log n), not O(1).</text>
</svg>
```

### What is the complexity of common string operations?

For a contiguous immutable string of length n: indexed access to a code unit is O(1); length is O(1) (stored). Concatenation is O(n + m) (must copy both). Substring is O(k) for the k-length result (copy) in copying languages, O(1) for view types. Search (naive `indexOf`) is O(n*m) worst case, O(n + m) with KMP/Boyer-Moore. Comparison/equality is O(n) worst case (O(1) to fail on length mismatch or first differing char). Building via immutable concatenation in a loop is O(n^2); via a builder it's O(n). Knowing these lets you avoid the quadratic traps.

### How do you reverse a string correctly when it contains emoji or accents?

Not by reversing code units — that shatters surrogate pairs (splitting an emoji into garbage) and detaches combining marks from their base characters (an accent lands on the wrong letter). Correct reversal operates on *grapheme clusters*: segment the string into user-perceived characters (using a Unicode segmentation library — `Intl.Segmenter` in JS, ICU elsewhere), then reverse that sequence. Reversing code points is better than code units (keeps emoji intact) but still breaks combining sequences. This question is a favourite because "reverse a string" sounds trivial until Unicode makes it genuinely hard.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 312" role="img" aria-label="Reversing code units breaks the emoji, code points misplaces the accent, graphemes is right" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Three ways to reverse the same text</text>
  <text x="14" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Original: n, e with an accent, an emoji</text>
  <rect x="14" y="46" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="39.0" y="62.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">n</text>
  <rect x="64" y="46" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="89.0" y="62.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">e</text>
  <rect x="114" y="46" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="139.0" y="62.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">accent</text>
  <rect x="164" y="46" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="189.0" y="62.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">hi</text>
  <rect x="214" y="46" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="239.0" y="62.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">lo</text>
  <text x="14" y="106" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Reverse the code units</text>
  <rect x="14" y="112" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="39.0" y="128.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">lo</text>
  <rect x="64" y="112" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="89.0" y="128.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">hi</text>
  <rect x="114" y="112" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="139.0" y="128.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">accent</text>
  <rect x="164" y="112" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="189.0" y="128.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">e</text>
  <rect x="214" y="112" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="239.0" y="128.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">n</text>
  <text x="14" y="151" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">the emoji pair is backwards, and the accent left the e</text>
  <text x="14" y="172" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Reverse the code points</text>
  <rect x="14" y="178" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="39.0" y="194.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">hi</text>
  <rect x="64" y="178" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="89.0" y="194.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">lo</text>
  <rect x="114" y="178" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="139.0" y="194.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">accent</text>
  <rect x="164" y="178" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="189.0" y="194.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">e</text>
  <rect x="214" y="178" width="50" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="239.0" y="194.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">n</text>
  <text x="14" y="217" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">accent now follows the emoji, not the e</text>
  <text x="14" y="238" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Reverse the grapheme clusters</text>
  <rect x="14" y="244" width="50" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="39.0" y="260.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">hi</text>
  <rect x="64" y="244" width="50" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="89.0" y="260.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">lo</text>
  <rect x="114" y="244" width="50" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="139.0" y="260.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">e</text>
  <rect x="164" y="244" width="50" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="189.0" y="260.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">accent</text>
  <rect x="214" y="244" width="50" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="239.0" y="260.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">n</text>
  <text x="14" y="283" text-anchor="start" font-size="11.5" fill="var(--accent)">correct</text>
  <text x="274" y="62" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">hi, lo: the emoji's</text>
  <text x="274" y="77" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">surrogate pair</text>
  <text x="200" y="304" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Dashed cells are the ones that end up wrong.</text>
</svg>
```

### Why should you compare strings with `.equals()` rather than `==` in Java?

Because `==` compares object references (identity), not content, and two strings with identical characters can be distinct objects. String literals are interned so `"foo" == "foo"` happens to be true, but a runtime-constructed string (`new String("foo")`, or one built from input) is a different object, so `== "foo"` is false even though the text matches. `.equals()` compares character by character and gives the answer you actually want. Languages differ here — Python's `==` compares content, but relying on identity (`is`) for strings is the analogous mistake — so knowing your language's semantics is essential.

### How does hashing an immutable string benefit from immutability?

Because the string's contents can never change, its hash code is a stable function of those contents — so it can be *computed once and cached*. Java's `String` does exactly this: the first `hashCode()` call computes the O(n) hash and stores it; every subsequent call is O(1). This is a major reason immutable strings are ideal hash-map keys: the key's hash is fixed and cached, lookups don't recompute it, and there's no risk of a key mutating after insertion and landing in the wrong bucket (a classic bug with mutable keys). Immutability makes the string safe *and* fast as a key.

### When would you deliberately choose a mutable char buffer over immutable strings?

Whenever you're assembling or repeatedly editing text in a hot path: parsing and building output, constructing large payloads, streaming transformations, or any loop that would otherwise trigger O(n^2) immutable concatenation. The mutable buffer (`StringBuilder`, `strings.Builder`, `char[]`, `bytearray`) gives amortized O(1) appends and in-place edits, then you freeze it into an immutable string once at the end. You accept losing thread-safety and free sharing *during* the build phase in exchange for eliminating allocation churn. The rule of thumb: immutable for storing and passing strings around, mutable buffer for building them.

## Linked Lists

### Summary

**What this topic covers**
A linked list stores a sequence as a chain of independently allocated nodes, each holding a value plus one or more pointers to its neighbours. Unlike an array, the elements are not contiguous in memory — the structure IS the pointers. The mental model: you never index into a linked list, you *walk* it, following references one hop at a time from a head pointer.

**Key terms**
*Node* — a value plus pointer(s). *Head* — pointer to the first node; *tail* — the last. *Singly linked* — each node points only to `next`; *doubly linked* — nodes also point to `prev`. *Circular* — the tail's `next` points back to the head (or a doubly-linked ring) rather than to null. *Sentinel* (or *dummy*) node — a placeholder node that is never data, used to avoid null-checking edge cases. *Splice* — relinking pointers to insert or remove a node in O(1).

**Core mechanics**
Each node is a separate heap allocation, so nodes scatter across memory. To reach index k you follow `next` k times: O(n) random access, no arithmetic shortcut. But if you already *hold* a node reference, insert and delete are O(1) — you rewire two or four pointers, no shifting. In a singly linked list, deleting a node requires its predecessor (to fix `prev.next`), which is why doubly linked lists are common: they let you splice out any node given only that node. The head pointer is the invariant you must never lose; a dropped head leaks the whole list.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 269" role="img" aria-label="Inserting node X between A and B by setting two pointers; the old pointer from A to B is dropped" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Insert by rewiring two pointers</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="10" y="54" text-anchor="start">head</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="26,60 26,70"/>
  <path fill="currentColor" fill-opacity=".8" d="M26,78L21.5,70L30.5,70Z"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="10" y="80" width="66" height="34" rx="4"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="52,80 52,114"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="31" y="102" text-anchor="middle">A</text>
  <circle fill="currentColor" fill-opacity=".8" cx="64" cy="97" r="3"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="162" y="80" width="66" height="34" rx="4"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="204,80 204,114"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="183" y="102" text-anchor="middle">B</text>
  <circle fill="currentColor" fill-opacity=".8" cx="216" cy="97" r="3"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="276" y="80" width="66" height="34" rx="4"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="318,80 318,114"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="297" y="102" text-anchor="middle">C</text>
  <circle fill="currentColor" fill-opacity=".8" cx="330" cy="97" r="3"/>
  <polyline stroke="currentColor" stroke-opacity=".65" stroke-width="1.6" stroke-dasharray="5 4" fill="none" points="64,97 152,97"/>
  <path fill="currentColor" fill-opacity=".8" d="M160,97L152,101.5L152,92.5Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="119" y="89" text-anchor="middle">old link</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="216,97 266,97"/>
  <path fill="currentColor" fill-opacity=".8" d="M274,97L266,101.5L266,92.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="330,97 350,97"/>
  <path fill="currentColor" fill-opacity=".8" d="M358,97L350,101.5L350,92.5Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="362" y="101" text-anchor="start">null</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="86" y="162" width="66" height="34" rx="4"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="128,162 128,196"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="107" y="184" text-anchor="middle">X</text>
  <circle fill="var(--accent)" cx="140" cy="179" r="3"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="64,97 64,179 76,179"/>
  <path fill="var(--accent)" d="M84,179L76,183.5L76,174.5Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="56" y="152" text-anchor="end">2</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="140,179 195,179 195,124"/>
  <path fill="var(--accent)" d="M195,116L199.5,124L190.5,124Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="205" y="160" text-anchor="start">1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="236" y="160" text-anchor="start">1. X.next = B</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="236" y="175" text-anchor="start">2. A.next = X</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="236" y="196" text-anchor="start">in that order</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="228" text-anchor="middle">O(1), but only if you already hold A. Finding it means</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="243" text-anchor="middle">walking from head: O(n). Do step 2 first and, with no</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="258" text-anchor="middle">saved reference, B and C are lost.</text>
</svg>
```

**Trade-offs**
Versus a dynamic array: linked lists win at O(1) insert/delete *at a known position* and never need reallocation/copy, so they suit queues, LRU caches, and adjacency lists. They lose almost everywhere else. Random access is O(n). Every node costs an extra 8-16 bytes of pointer overhead plus an allocator header, and the scattered layout destroys cache locality — iterating a linked list can be 10-100x slower than iterating an array of the same length even though both are O(n). In practice, "use a dynamic array unless you have a specific reason not to."

**Common confusions**
Candidates claim "linked list insertion is O(1)" without the caveat: it's O(1) only if you already have the node/position — *finding* the position is still O(n). They forget that deleting the tail of a singly linked list is O(n) (you need the predecessor). They lose the list by reassigning `head` before saving `head.next` during a reversal. And many believe linked lists are faster than arrays for "lots of inserts" — usually false once cache effects dominate.

**Why interviewers ask**
Linked lists are the classic test of pointer discipline: can you manipulate references without losing the list, drawing the before/after pointer diagram in your head? Reversal, cycle detection, and merge are pointer-choreography puzzles that reveal whether you reason about aliasing and edge cases (empty list, single node, operating on the head). The dummy-node trick and the two-pointer technique are the tells that separate someone who has internalised the structure from someone reciting it.

### What is a linked list and how does it differ from an array?

A linked list is a chain of nodes, each holding a value and a pointer to the next node; the list is defined entirely by these pointers. An array stores elements in one contiguous block. The consequence: arrays give O(1) indexed access via address arithmetic but O(n) insert/delete in the middle (shifting); linked lists give O(1) splice at a known node but O(n) access because you must walk from the head. Arrays also have far better cache locality.

### What's the difference between singly, doubly, and circular linked lists?

A singly linked list's node points only forward (`next`), so you can traverse in one direction and need a node's predecessor to delete it. A doubly linked list adds a `prev` pointer, enabling backward traversal and O(1) deletion of any node you hold, at the cost of an extra pointer per node and two extra links to maintain per operation. A circular list makes the last node point back to the first (rather than null), which is handy for round-robin scheduling or ring buffers where "wrap around" is natural.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 276" role="img" aria-label="Singly linked, doubly linked and circular lists of three nodes" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Three kinds of linked list</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Singly: next only</text>
  <rect x="30" y="50" width="56" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="58.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="140" y="50" width="56" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="168.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="250" y="50" width="56" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="278.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="86.0,65.0 133.0,65.0"/>
  <path d="M140.0,65.0L133.0,69.0L133.0,61.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="196.0,65.0 243.0,65.0"/>
  <path d="M250.0,65.0L243.0,69.0L243.0,61.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="306.0,65.0 353.0,65.0"/>
  <path d="M360.0,65.0L353.0,69.0L353.0,61.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="364" y="69" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">null</text>
  <text x="14" y="112" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Doubly: next and prev</text>
  <rect x="30" y="120" width="56" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="58.0" y="139.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="140" y="120" width="56" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="168.0" y="139.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="250" y="120" width="56" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="278.0" y="139.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="86.0,128.0 133.0,128.0"/>
  <path d="M140.0,128.0L133.0,132.0L133.0,124.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="140.0,142.0 93.0,142.0"/>
  <path d="M86.0,142.0L93.0,138.0L93.0,146.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="196.0,128.0 243.0,128.0"/>
  <path d="M250.0,128.0L243.0,132.0L243.0,124.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="250.0,142.0 203.0,142.0"/>
  <path d="M196.0,142.0L203.0,138.0L203.0,146.0Z" fill="var(--accent)"/>
  <text x="310" y="132" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">delete a node</text>
  <text x="310" y="147" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">you hold: O(1)</text>
  <text x="14" y="182" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Circular: the last points to the first</text>
  <rect x="30" y="190" width="56" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="58.0" y="209.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="140" y="190" width="56" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="168.0" y="209.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="250" y="190" width="56" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="278.0" y="209.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="86.0,205.0 133.0,205.0"/>
  <path d="M140.0,205.0L133.0,209.0L133.0,201.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="196.0,205.0 243.0,205.0"/>
  <path d="M250.0,205.0L243.0,209.0L243.0,201.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="278.0,220.0 278.0,236.0 58.0,236.0 58.0,227.0"/>
  <path d="M58.0,220.0L62.0,227.0L54.0,227.0Z" fill="var(--accent)"/>
  <text x="200" y="264" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">To delete from a singly linked list you need the predecessor.</text>
</svg>
```

### Why is random access O(n) in a linked list?

Because there is no address arithmetic. In an array, element k lives at `base + k * size`, computed in one step. Linked list nodes are scattered across the heap, so the only way to reach the k-th node is to start at the head and follow `next` k times. There is no shortcut, and no amount of caching the layout helps because the layout can change on any insert.

### If insertion is O(1), why do people say linked lists are slow?

The O(1) only applies once you're *at* the insertion point holding the relevant node. Getting there is O(n). On top of that, each node is a separate allocation with pointer overhead and poor cache locality, so walking a linked list touches a fresh cache line per node and stalls on memory. A contiguous array, even doing O(n) shifts, often beats a linked list on real hardware because it streams through cache. Big-O hides the constant factors that dominate here.

### What is a sentinel (dummy) node and why use one?

A sentinel is a non-data placeholder node — typically a dummy head (and sometimes a dummy tail) — that always exists so the "real" list never has a null boundary. It eliminates special-casing: inserting or deleting at the front becomes identical to doing it in the middle because there's always a predecessor node to relink. In interview code, `dummy = Node(); dummy.next = head; ... return dummy.next` removes a whole class of head-pointer edge-case bugs.

### How do you reverse a singly linked list?

Walk the list maintaining three pointers — `prev`, `curr`, `next` — and flip each link as you go:

```python
prev = None
curr = head
while curr:
    nxt = curr.next   # save before we clobber it
    curr.next = prev  # reverse the link
    prev = curr
    curr = nxt
return prev           # new head
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 286" role="img" aria-label="The list after each step, with links turned round one at a time" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Reversing A, B, C: one link per step</text>
  <text x="10" y="52" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">start</text>
  <text x="98" y="52" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">null</text>
  <text x="362" y="52" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">null</text>
  <rect x="140" y="36" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="158.0" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="176.0,48.0 201.0,48.0"/>
  <path d="M208.0,48.0L201.0,52.0L201.0,44.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="208" y="36" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="226.0" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="244.0,48.0 269.0,48.0"/>
  <path d="M276.0,48.0L269.0,52.0L269.0,44.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="276" y="36" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="294.0" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="312.0,48.0 339.0,48.0"/>
  <path d="M346.0,48.0L339.0,52.0L339.0,44.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="98" y="75" text-anchor="middle" font-size="11.5" fill="var(--accent)">prev</text>
  <text x="158" y="75" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">curr</text>
  <text x="10" y="106" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">step 1</text>
  <text x="98" y="106" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">null</text>
  <text x="362" y="106" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">null</text>
  <rect x="140" y="90" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="158.0" y="106.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="140.0,102.0 121.0,102.0"/>
  <path d="M114.0,102.0L121.0,98.0L121.0,106.0Z" fill="var(--accent)"/>
  <rect x="208" y="90" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="226.0" y="106.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="244.0,102.0 269.0,102.0"/>
  <path d="M276.0,102.0L269.0,106.0L269.0,98.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="276" y="90" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="294.0" y="106.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="312.0,102.0 339.0,102.0"/>
  <path d="M346.0,102.0L339.0,106.0L339.0,98.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="158" y="129" text-anchor="middle" font-size="11.5" fill="var(--accent)">prev</text>
  <text x="226" y="129" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">curr</text>
  <text x="10" y="160" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">step 2</text>
  <text x="98" y="160" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">null</text>
  <text x="362" y="160" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">null</text>
  <rect x="140" y="144" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="158.0" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="140.0,156.0 121.0,156.0"/>
  <path d="M114.0,156.0L121.0,152.0L121.0,160.0Z" fill="var(--accent)"/>
  <rect x="208" y="144" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="226.0" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="208.0,156.0 183.0,156.0"/>
  <path d="M176.0,156.0L183.0,152.0L183.0,160.0Z" fill="var(--accent)"/>
  <rect x="276" y="144" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="294.0" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="312.0,156.0 339.0,156.0"/>
  <path d="M346.0,156.0L339.0,160.0L339.0,152.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="226" y="183" text-anchor="middle" font-size="11.5" fill="var(--accent)">prev</text>
  <text x="294" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">curr</text>
  <text x="10" y="214" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">step 3</text>
  <text x="98" y="214" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">null</text>
  <text x="362" y="214" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">null</text>
  <rect x="140" y="198" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="158.0" y="214.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="140.0,210.0 121.0,210.0"/>
  <path d="M114.0,210.0L121.0,206.0L121.0,214.0Z" fill="var(--accent)"/>
  <rect x="208" y="198" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="226.0" y="214.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="208.0,210.0 183.0,210.0"/>
  <path d="M176.0,210.0L183.0,206.0L183.0,214.0Z" fill="var(--accent)"/>
  <rect x="276" y="198" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="294.0" y="214.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="276.0,210.0 251.0,210.0"/>
  <path d="M244.0,210.0L251.0,206.0L251.0,214.0Z" fill="var(--accent)"/>
  <text x="294" y="237" text-anchor="middle" font-size="11.5" fill="var(--accent)">prev</text>
  <text x="362" y="237" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">curr</text>
  <text x="200" y="258" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Save curr.next first, or the rest of the list is lost.</text>
  <text x="200" y="275" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">When curr reaches null, prev is the new head.</text>
</svg>
```

It's O(n) time, O(1) space. The classic bug is not saving `curr.next` before overwriting it, which severs the rest of the list.

### How do you detect a cycle in a linked list?

Use Floyd's tortoise-and-hare: advance a slow pointer one node and a fast pointer two nodes per step. If they ever meet, there's a cycle; if fast reaches null, there isn't. It's O(n) time and O(1) space. The alternative — a hash set of visited nodes — is also O(n) time but O(n) space, so Floyd's is preferred when space matters.

### Why does Floyd's algorithm's fast pointer eventually meet the slow one?

Once both pointers are inside the cycle, the fast pointer gains one node of ground on the slow pointer every step (it moves 2, slow moves 1, net +1). In a cycle of length L, the gap shrinks by one each step and is bounded by L, so they must coincide within L steps — the fast pointer can never "jump over" the slow one because the gap changes by exactly one at a time.

### How do you find the node where a cycle begins?

After the tortoise and hare meet inside the cycle, reset one pointer to the head and advance both one step at a time; they meet at the cycle's entry node. This falls out of the distance arithmetic: the distance from the head to the entry equals the distance from the meeting point to the entry (modulo the cycle length). It's the standard follow-up to plain cycle detection.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 266" role="img" aria-label="Three steps from the head and three steps from the meeting point both reach the cycle entry" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">From head and from the meeting point</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="45.0,126.0 66.0,126.0"/>
  <path d="M73.0,126.0L66.0,130.0L66.0,122.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="103.0,126.0 124.0,126.0"/>
  <path d="M131.0,126.0L124.0,130.0L124.0,122.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="161.0,126.0 188.0,126.0"/>
  <path d="M195.0,126.0L188.0,130.0L188.0,122.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="218.8,113.9 248.2,73.4"/>
  <path d="M252.3,67.7L251.4,75.8L244.9,71.1Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="275.4,60.2 323.0,75.7"/>
  <path d="M329.6,77.9L321.7,79.5L324.2,71.9Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="343.9,97.5 343.9,147.5"/>
  <path d="M343.9,154.5L339.9,147.5L347.9,147.5Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="329.6,174.1 282.0,189.6"/>
  <path d="M275.4,191.8L280.8,185.8L283.3,193.4Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="252.3,184.3 222.9,143.8"/>
  <path d="M218.8,138.1L226.2,141.5L219.7,146.2Z" fill="var(--accent)"/>
  <circle cx="30" cy="126" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="30" y="130.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <circle cx="88" cy="126" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="88" y="130.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="146" cy="126" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="146" y="130.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="210.0" cy="126.0" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="210.0" y="130.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="261.1" cy="55.6" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="261.1" y="59.800000000000004" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="343.9" cy="82.5" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="343.9" y="86.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="343.9" cy="169.5" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="343.9" y="173.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <circle cx="261.1" cy="196.4" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="261.1" y="200.6" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <text x="30" y="158" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">head</text>
  <text x="230" y="131" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">entry</text>
  <text x="343.9" y="55.5" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">slow, fast meet</text>
  <text x="88" y="100" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">3 steps</text>
  <text x="284" y="170" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">3 steps</text>
  <text x="200" y="238" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Reset one pointer to the head and move both one step at</text>
  <text x="200" y="255" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">a time: the two distances match, so they meet at entry.</text>
</svg>
```

### How do you find the middle of a linked list in one pass?

Two-pointer again: a slow pointer moves one node, a fast pointer two nodes; when fast reaches the end, slow is at the middle. One traversal, O(n) time, O(1) space, no need to count the length first. For even-length lists, decide up front whether you want the lower or upper middle — the loop condition (`fast and fast.next`) controls which.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 234" role="img" aria-label="Positions of the slow and fast pointers over a five node list until fast reaches the end" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Fast moves two, slow moves one</text>
  <text x="10" y="63" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">start</text>
  <rect x="74" y="46" width="42" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="95.0" y="63.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="116.0,59.0 131.0,59.0"/>
  <path d="M138.0,59.0L131.0,63.0L131.0,55.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="138" y="46" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="159.0" y="63.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="180.0,59.0 195.0,59.0"/>
  <path d="M202.0,59.0L195.0,63.0L195.0,55.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="202" y="46" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="223.0" y="63.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="244.0,59.0 259.0,59.0"/>
  <path d="M266.0,59.0L259.0,63.0L259.0,55.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="266" y="46" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="287.0" y="63.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="308.0,59.0 323.0,59.0"/>
  <path d="M330.0,59.0L323.0,63.0L323.0,55.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="330" y="46" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="351.0" y="63.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="101" y="86" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">slow, fast</text>
  <text x="10" y="113" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">step 1</text>
  <rect x="74" y="96" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="95.0" y="113.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="116.0,109.0 131.0,109.0"/>
  <path d="M138.0,109.0L131.0,113.0L131.0,105.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="138" y="96" width="42" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="159.0" y="113.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="180.0,109.0 195.0,109.0"/>
  <path d="M202.0,109.0L195.0,113.0L195.0,105.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="202" y="96" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="223.0" y="113.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="244.0,109.0 259.0,109.0"/>
  <path d="M266.0,109.0L259.0,113.0L259.0,105.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="266" y="96" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="287.0" y="113.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="308.0,109.0 323.0,109.0"/>
  <path d="M330.0,109.0L323.0,113.0L323.0,105.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="330" y="96" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="351.0" y="113.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="159" y="136" text-anchor="middle" font-size="11.5" fill="var(--accent)">slow</text>
  <text x="223" y="136" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">fast</text>
  <text x="10" y="163" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">step 2</text>
  <rect x="74" y="146" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="95.0" y="163.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="116.0,159.0 131.0,159.0"/>
  <path d="M138.0,159.0L131.0,163.0L131.0,155.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="138" y="146" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="159.0" y="163.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="180.0,159.0 195.0,159.0"/>
  <path d="M202.0,159.0L195.0,163.0L195.0,155.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="202" y="146" width="42" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="223.0" y="163.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="244.0,159.0 259.0,159.0"/>
  <path d="M266.0,159.0L259.0,163.0L259.0,155.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="266" y="146" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="287.0" y="163.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="308.0,159.0 323.0,159.0"/>
  <path d="M330.0,159.0L323.0,163.0L323.0,155.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="330" y="146" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="351.0" y="163.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="223" y="186" text-anchor="middle" font-size="11.5" fill="var(--accent)">slow</text>
  <text x="351" y="186" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">fast</text>
  <text x="200" y="209" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Fast has covered twice the distance, so when it reaches</text>
  <text x="200" y="226" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">the end, slow is at the middle. One pass, O(1) space.</text>
</svg>
```

### How do you delete a node given only a pointer to it (not the head)?

For a middle node in a singly linked list, you can't fix the predecessor's `next`, so instead copy the *next* node's value into the current node and delete the next node — effectively "becoming" your successor. This is O(1) but has two caveats: it fails for the tail node (no successor to copy), and it's semantically dodgy if other references point at the specific node object. A doubly linked list avoids the trick entirely.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 244" role="img" aria-label="B takes the value of C and then skips over the old C node" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Delete B without its predecessor</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">You hold only a pointer to B's node</text>
  <rect x="24" y="70" width="54" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="51.0" y="88.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="78.0,84.0 115.0,84.0"/>
  <path d="M122.0,84.0L115.0,88.0L115.0,80.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="122" y="70" width="54" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="149.0" y="88.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="176.0,84.0 213.0,84.0"/>
  <path d="M220.0,84.0L213.0,88.0L213.0,80.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="220" y="70" width="54" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="247.0" y="88.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="274.0,84.0 311.0,84.0"/>
  <path d="M318.0,84.0L311.0,88.0L311.0,80.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="318" y="70" width="54" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="345.0" y="88.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="149.0,50.0 149.0,63.0"/>
  <path d="M149.0,70.0L145.0,63.0L153.0,63.0Z" fill="var(--accent)"/>
  <text x="14" y="132" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Copy C's value in, then unlink the old C</text>
  <rect x="24" y="150" width="54" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="51.0" y="168.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="122" y="150" width="54" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="149.0" y="168.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <rect x="220" y="150" width="54" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="247.0" y="168.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <rect x="318" y="150" width="54" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="345.0" y="168.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="78.0,164.0 115.0,164.0"/>
  <path d="M122.0,164.0L115.0,168.0L115.0,160.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="220.0,157.0 183.0,157.0"/>
  <path d="M176.0,157.0L183.0,153.0L183.0,161.0Z" fill="var(--accent)"/>
  <text x="198" y="148" text-anchor="middle" font-size="11.5" fill="var(--accent)">copy</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="149.0,178.0 149.0,199.0 345.0,199.0 345.0,185.0"/>
  <path d="M345.0,178.0L349.0,185.0L341.0,185.0Z" fill="var(--accent)"/>
  <text x="247" y="193" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">new next</text>
  <text x="200" y="218" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">O(1), but it fails at the tail: there is no successor.</text>
  <text x="200" y="235" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">References to the old C node now point at a removed one.</text>
</svg>
```

### When would you choose a linked list over a dynamic array in production?

When you need frequent O(1) insertion/deletion at positions you already hold references to, and you don't need random access — e.g. an LRU cache (doubly linked list of usage order, spliced on every access), a scheduler's run queue, or the intrusive lists used in kernels. Also when you specifically must avoid the reallocation/copy spikes of a growing array. Otherwise, default to a dynamic array.

### What is an intrusive linked list?

An intrusive list stores the `next`/`prev` pointers *inside* the data object itself rather than in separate node wrappers. This avoids a second allocation per element and lets the same object live in multiple lists simultaneously (one set of links per list). It's common in high-performance systems code (the Linux kernel's `list_head` is the canonical example) because it eliminates allocation overhead and indirection.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 284" role="img" aria-label="Separate list nodes point at objects, an intrusive list keeps its links in the objects" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Links outside or inside the object</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Separate nodes: two allocations each</text>
  <rect x="30" y="52" width="80" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="70.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">node</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="70.0,78.0 70.0,91.0"/>
  <path d="M70.0,98.0L66.0,91.0L74.0,91.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="30" y="98" width="80" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="70.0" y="115.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">object 1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="117.0,65.0 153.0,65.0"/>
  <path d="M160.0,65.0L153.0,69.0L153.0,61.0Z" fill="currentColor" fill-opacity=".75"/>
  <path d="M110.0,65.0L117.0,61.0L117.0,69.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="160" y="52" width="80" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">node</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,78.0 200.0,91.0"/>
  <path d="M200.0,98.0L196.0,91.0L204.0,91.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="160" y="98" width="80" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="115.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">object 2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="247.0,65.0 283.0,65.0"/>
  <path d="M290.0,65.0L283.0,69.0L283.0,61.0Z" fill="currentColor" fill-opacity=".75"/>
  <path d="M240.0,65.0L247.0,61.0L247.0,69.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="290" y="52" width="80" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="330.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">node</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="330.0,78.0 330.0,91.0"/>
  <path d="M330.0,98.0L326.0,91.0L334.0,91.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="290" y="98" width="80" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="330.0" y="115.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">object 3</text>
  <text x="14" y="156" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Intrusive: links live in the object</text>
  <rect x="30" y="166" width="80" height="76" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="70" y="183" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">object 1</text>
  <rect x="35" y="190" width="70" height="21" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="70.0" y="204.7" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">links 1</text>
  <rect x="35" y="215" width="70" height="21" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="70.0" y="229.7" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">links 2</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="112.0,200.5 158.0,200.5"/>
  <path d="M165.0,200.5L158.0,204.5L158.0,196.5Z" fill="var(--accent)"/>
  <path d="M105.0,200.5L112.0,196.5L112.0,204.5Z" fill="var(--accent)"/>
  <rect x="160" y="166" width="80" height="76" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200" y="183" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">object 2</text>
  <rect x="165" y="190" width="70" height="21" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200.0" y="204.7" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">links 1</text>
  <rect x="165" y="215" width="70" height="21" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="229.7" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">links 2</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="242.0,200.5 288.0,200.5"/>
  <path d="M295.0,200.5L288.0,204.5L288.0,196.5Z" fill="var(--accent)"/>
  <path d="M235.0,200.5L242.0,196.5L242.0,204.5Z" fill="var(--accent)"/>
  <rect x="290" y="166" width="80" height="76" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="330" y="183" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">object 3</text>
  <rect x="295" y="190" width="70" height="21" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="330.0" y="204.7" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">links 1</text>
  <rect x="295" y="215" width="70" height="21" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="330.0" y="229.7" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">links 2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="112.0,225.5 158.0,225.5"/>
  <path d="M165.0,225.5L158.0,229.5L158.0,221.5Z" fill="currentColor" fill-opacity=".75"/>
  <path d="M105.0,225.5L112.0,221.5L112.0,229.5Z" fill="currentColor" fill-opacity=".75"/>
  <text x="200" y="260" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">No extra allocation or hop per element, and one object can</text>
  <text x="200" y="276" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">sit in several lists: one set of links for each.</text>
</svg>
```

### How do you merge two sorted linked lists?

Use a dummy head and a `tail` pointer; repeatedly attach whichever of the two current nodes is smaller, advancing that list, until one runs out, then attach the remainder. It's O(n + m) time and O(1) extra space because you're relinking existing nodes, not copying — one of the places a linked list genuinely shines over arrays, which would need to shift or allocate. This is also the merge step of a linked-list merge sort.

### Why is merge sort often preferred over quicksort for linked lists?

Merge sort only needs sequential access and O(1) splicing to combine sublists, both of which linked lists do cheaply, and it needs no random access or auxiliary array — you rewire pointers in place for O(1) extra space (ignoring recursion). Quicksort relies on efficient random access for partitioning and good cache behaviour, neither of which a linked list provides, so its advantages evaporate. Merge sort is also stable, which is frequently desired.

## Stacks

### Summary

**What this topic covers**
A stack is a last-in, first-out (LIFO) collection: you add and remove only at one end, the "top". Think of a stack of plates — you take the one you put down most recently. It's an abstract data type defined by its two core operations, `push` and `pop`, not by any particular implementation; both arrays and linked lists can back it.

**Key terms**
*Push* — add an element to the top. *Pop* — remove and return the top element. *Peek* (or *top*) — read the top without removing it. *LIFO* — last-in-first-out ordering. *Stack overflow* — pushing past a bounded stack's capacity (or blowing the call stack via runaway recursion). *Stack underflow* — popping an empty stack. *Monotonic stack* — a stack kept sorted (increasing or decreasing) by popping violators, used for "next greater element"-style problems.

**Core mechanics**
Every operation touches only the top, so `push`, `pop`, and `peek` are all O(1). Backed by a dynamic array, the top is the array's end: push appends, pop truncates — O(1) amortized, with the occasional O(n) resize on growth. Backed by a singly linked list, push/pop happen at the head — always O(1), no resize, but with per-node allocation overhead and worse locality. The array version is the default in practice because of cache friendliness. The invariant is simply that you only ever access the most recently added, still-present element.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 242" role="img" aria-label="Checking balanced brackets: the stack after each character of ( [ ] )" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Checking ( [ ] ) with a stack</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="56" y="56" text-anchor="middle">read  (</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="24,74 24,148 88,148 88,74"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="29" y="116" width="54" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="56" y="134.1" text-anchor="middle">(</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="56" y="166" text-anchor="middle">push</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="152" y="56" text-anchor="middle">read  [</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="120,74 120,148 184,148 184,74"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="125" y="116" width="54" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="152" y="134.1" text-anchor="middle">(</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="125" y="84" width="54" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="152" y="102.1" text-anchor="middle">[</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="152" y="166" text-anchor="middle">push</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="248" y="56" text-anchor="middle">read  ]</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="216,74 216,148 280,148 280,74"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="221" y="116" width="54" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="248" y="134.1" text-anchor="middle">(</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="248" y="166" text-anchor="middle">pop: matches [</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="344" y="56" text-anchor="middle">read  )</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="312,74 312,148 376,148 376,74"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="344" y="166" text-anchor="middle">pop: matches (</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="344" y="134" text-anchor="middle">empty</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="196" text-anchor="middle">Only the top is ever touched: push and pop are O(1).</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="216" text-anchor="middle">Balanced when every closer matches the top and the</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="231" text-anchor="middle">stack ends empty. The newest opener must close first.</text>
</svg>
```

**Trade-offs**
Array-backed: excellent locality, amortized O(1), but resize spikes and a fixed capacity if you preallocate. Linked-list-backed: true worst-case O(1) push/pop and unbounded growth without copying, but pointer overhead and cache misses. Versus a queue, a stack reverses processing order — choosing between them is choosing whether the most-recent or least-recent item should be handled next. A stack uses O(n) space for n elements either way; the choice is about constant factors and worst-case guarantees.

**Common confusions**
Candidates conflate the *stack data structure* with the *call stack* (the region of memory holding function-call frames) — related concept, different things. They forget to check for underflow before popping. In monotonic-stack problems they struggle to decide whether to keep an increasing or decreasing stack and whether to store values or indices (usually indices). And some assume a stack must be a linked list; it's an ADT, and array backing is more common and faster.

**Why interviewers ask**
Stacks reveal whether you recognise LIFO structure in disguise — balanced parentheses, expression evaluation, DFS, undo/redo, backtracking, and the recursion-to-iteration conversion all reduce to a stack. The monotonic stack in particular is a favourite because it turns naive O(n^2) scans ("for each element find the next greater one") into O(n), and spotting that opportunity is a strong senior signal. It's a small ADT with outsized problem-solving leverage.

### What is a stack and what are its core operations?

A stack is a LIFO collection supporting `push` (add to top), `pop` (remove from top), and usually `peek`/`top` (read the top without removing) and `isEmpty`. All are O(1). The defining property is that the element removed is always the one added most recently — order of removal is the reverse of order of insertion.

### How do you implement a stack with an array vs a linked list?

Array-backed: keep a dynamic array; push appends to the end, pop removes the last element, top is the last index. Operations are O(1) amortized (with occasional resize). Linked-list-backed: push and pop at the head node, each O(1) worst case with no resizing. The array version has better cache locality and is the usual default; the linked version guarantees no resize pause and grows without copying. Both are O(n) space.

### Why is a dynamic-array stack O(1) amortized rather than always O(1)?

Because pushes occasionally trigger a resize: when the backing array fills, it allocates a larger array (typically double) and copies the existing elements, an O(n) operation. But doubling means resizes get geometrically rarer, so the O(n) cost is spread across many O(1) pushes — averaged over any sequence of operations, each push is O(1). Any single push, though, can be O(n) in the worst case.

### What's the difference between the stack data structure and the call stack?

The call stack is a specific region of memory the runtime uses to manage function calls — each call pushes a *stack frame* (return address, parameters, locals) and each return pops one. It *is* a stack, structurally, which is why they share a name, but it's a concrete machine mechanism, whereas the stack data structure is a general ADT you use in your own code. Deep or infinite recursion overflows the call stack; that's a different thing from overflowing a stack object you allocated.

### How does a stack relate to recursion?

Recursion uses the call stack implicitly: each recursive call pushes a frame holding that call's state. Any recursive algorithm can be rewritten iteratively with an explicit stack that stores the same state you'd otherwise keep in frames. This is how you convert, say, a recursive DFS into an iterative one, or avoid a stack-overflow crash on deep inputs by moving the recursion onto the heap.

### How would you check if a string of brackets is balanced?

Scan left to right; push every opening bracket; on a closing bracket, pop and check it matches the expected opener. The string is balanced if every close matches (and the stack isn't empty when you hit a closer) and the stack is empty at the end. O(n) time, O(n) space. The stack naturally captures the "most recently opened must close first" nesting rule — pure LIFO.

### How do you evaluate an arithmetic expression using stacks?

For postfix (Reverse Polish), scan tokens: push operands; on an operator, pop the top two, apply, push the result — the final stack value is the answer. For infix, the shunting-yard algorithm uses an operator stack plus precedence rules to convert to postfix (or evaluate directly). Stacks work because operator application is inherently LIFO: the most recently seen operands and operators bind first.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 204" role="img" aria-label="The stack after each token of a postfix expression, ending with 14" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Evaluating 3 4 + 2 * with a stack</text>
  <text x="50" y="48" text-anchor="middle" font-size="16" font-weight="600" fill="currentColor">3</text>
  <rect x="28" y="100" width="44" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="50.0" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="24.0,124.0 76.0,124.0"/>
  <text x="50" y="142" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">push</text>
  <text x="126" y="48" text-anchor="middle" font-size="16" font-weight="600" fill="currentColor">4</text>
  <rect x="104" y="100" width="44" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="126.0" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="104" y="76" width="44" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="126.0" y="92.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="100.0,124.0 152.0,124.0"/>
  <text x="126" y="142" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">push</text>
  <text x="202" y="48" text-anchor="middle" font-size="16" font-weight="600" fill="var(--accent)">+</text>
  <rect x="180" y="100" width="44" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="202.0" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="176.0,124.0 228.0,124.0"/>
  <text x="202" y="142" text-anchor="middle" font-size="11.5" fill="var(--accent)">3 + 4</text>
  <text x="278" y="48" text-anchor="middle" font-size="16" font-weight="600" fill="currentColor">2</text>
  <rect x="256" y="100" width="44" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="278.0" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <rect x="256" y="76" width="44" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="278.0" y="92.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="252.0,124.0 304.0,124.0"/>
  <text x="278" y="142" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">push</text>
  <text x="354" y="48" text-anchor="middle" font-size="16" font-weight="600" fill="var(--accent)">*</text>
  <rect x="332" y="100" width="44" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="354.0" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">14</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="328.0,124.0 380.0,124.0"/>
  <text x="354" y="142" text-anchor="middle" font-size="11.5" fill="var(--accent)">7 * 2</text>
  <text x="200" y="172" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">An operator pops the top two, applies, and pushes the</text>
  <text x="200" y="189" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">result. The one value left at the end is the answer.</text>
</svg>
```

### What is a monotonic stack and what problem does it solve?

A monotonic stack keeps its elements in sorted order (strictly increasing or decreasing) by popping any element that would violate the order before pushing the new one. It solves "nearest greater/smaller element" families — next greater element, daily temperatures, largest rectangle in a histogram, stock span — in O(n) total instead of the naive O(n^2), because each element is pushed and popped at most once.

### Walk through a monotonic stack for "next greater element".

Iterate the array keeping a stack of *indices* whose "next greater" is still unknown, maintained so their values are decreasing. For each new value, while the value at the stack's top index is smaller, pop it and record the current value as its answer (it just found its next greater element); then push the current index. Anything left on the stack at the end has no greater element to its right. Each index is pushed and popped once, so O(n).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 292" role="img" aria-label="The stack of waiting indices after each value, and the answers it records" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Next greater element for 2, 1, 3, 2, 4</text>
  <text x="10" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">read</text>
  <text x="84" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">pop, with answer</text>
  <text x="238" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">stack: index (value)</text>
  <text x="10" y="67" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">[0] = 2</text>
  <text x="84" y="67" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">none</text>
  <rect x="238" y="50" width="62" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="269.0" y="67.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0 (2)</text>
  <text x="10" y="101" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">[1] = 1</text>
  <text x="84" y="101" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">none</text>
  <rect x="238" y="84" width="62" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="269.0" y="101.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0 (2)</text>
  <rect x="300" y="84" width="62" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="331.0" y="101.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1 (1)</text>
  <text x="10" y="135" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">[2] = 3</text>
  <text x="84" y="135" text-anchor="start" font-size="11.5" fill="var(--accent)">[1] gets 3, [0] gets 3</text>
  <rect x="238" y="118" width="62" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="269.0" y="135.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2 (3)</text>
  <text x="10" y="169" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">[3] = 2</text>
  <text x="84" y="169" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">none</text>
  <rect x="238" y="152" width="62" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="269.0" y="169.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2 (3)</text>
  <rect x="300" y="152" width="62" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="331.0" y="169.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3 (2)</text>
  <text x="10" y="203" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">[4] = 4</text>
  <text x="84" y="203" text-anchor="start" font-size="11.5" fill="var(--accent)">[3] gets 4, [2] gets 4</text>
  <rect x="238" y="186" width="62" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="269.0" y="203.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4 (4)</text>
  <text x="200" y="238" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Answers: 3, 3, 4, 4, none</text>
  <text x="200" y="262" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Values on the stack always decrease from bottom to top.</text>
  <text x="200" y="279" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each index is pushed once and popped at most once: O(n).</text>
</svg>
```

### Why store indices rather than values in a monotonic stack?

Indices give you both the value (via a lookup) and the position, so you can compute distances/widths — e.g. "how many days until a warmer temperature" or the width of a histogram bar's rectangle — which value-only storage can't. It's strictly more information at the same cost, so indices are the safe default for these problems.

### How do you implement a min-stack (O(1) getMin)?

Keep a second stack that tracks the running minimum: on each push, push `min(newValue, currentMin)` onto the aux stack; on pop, pop both. `getMin` reads the top of the aux stack in O(1). It trades O(n) extra space for O(1) minimum queries. A space optimisation stores the min only when it changes, or encodes deltas, but the two-stack version is the clean, expected answer.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 232" role="img" aria-label="A main stack and a stack of running minimums, before and after one pop" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Min-stack: a second stack of minimums</text>
  <text x="94" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Pushed 5, 3, 4, 2</text>
  <rect x="24" y="136" width="54" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="51.0" y="152.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="24" y="112" width="54" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="51.0" y="128.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="24" y="88" width="54" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="51.0" y="104.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="24" y="64" width="54" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="51.0" y="80.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="20.0,160.0 82.0,160.0"/>
  <rect x="110" y="136" width="54" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="137.0" y="152.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="110" y="112" width="54" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="137.0" y="128.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="110" y="88" width="54" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="137.0" y="104.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="110" y="64" width="54" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="137.0" y="80.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="106.0,160.0 168.0,160.0"/>
  <text x="51" y="178" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">values</text>
  <text x="137" y="178" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">minimums</text>
  <text x="137" y="58" text-anchor="middle" font-size="11.5" fill="var(--accent)">getMin: 2</text>
  <text x="294" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">After one pop</text>
  <rect x="224" y="136" width="54" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="251.0" y="152.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="224" y="112" width="54" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="251.0" y="128.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="224" y="88" width="54" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="251.0" y="104.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="220.0,160.0 282.0,160.0"/>
  <rect x="310" y="136" width="54" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="337.0" y="152.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="310" y="112" width="54" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="337.0" y="128.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="310" y="88" width="54" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="337.0" y="104.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="306.0,160.0 368.0,160.0"/>
  <text x="251" y="178" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">values</text>
  <text x="337" y="178" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">minimums</text>
  <text x="337" y="82" text-anchor="middle" font-size="11.5" fill="var(--accent)">getMin: 3</text>
  <text x="200" y="206" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each push also pushes min(new, current min). A pop takes</text>
  <text x="200" y="223" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">from both, so the previous minimum is back on top.</text>
</svg>
```

### What happens on stack overflow and underflow?

Underflow is popping or peeking an empty stack — your code should guard against it (return an error/None) rather than crash. Overflow, for a data-structure stack, means exceeding a fixed preallocated capacity (a dynamic-array stack instead resizes). The more famous "stack overflow" is the call stack running out of space — usually unbounded or too-deep recursion — which crashes the program; the fix is a base case, tail-call form, or an explicit heap stack.

### When would you use a stack in real systems, beyond interview puzzles?

Undo/redo histories (push each action; pop to undo), browser back navigation, expression and syntax parsing in compilers and calculators, the runtime call stack itself, DFS and backtracking (explicit stack), and "balancing"/matching problems like XML/HTML tag validation. Anywhere the rule is "handle the most recently added thing first", a stack is the natural fit.

### How do you implement DFS iteratively with a stack?

Push the start node; then loop: pop a node, process it if unvisited (marking it), and push its unvisited neighbours. This mirrors the recursive call stack explicitly, avoiding recursion-depth limits on large or deep graphs. Note the visit order differs slightly from recursive DFS depending on neighbour push order, and you typically mark visited on pop (or guard on push) to avoid reprocessing.

### Can a stack be implemented using two queues, and why would you?

Yes — it's a classic exercise demonstrating you understand both ADTs: you can make push O(1)/pop O(n) or push O(n)/pop O(1) by shuffling elements between two queues to reverse the ordering. In practice you'd never do this (a stack is trivial to implement directly), but it shows the ordering relationship between LIFO and FIFO and how one can simulate the other. The mirror problem — a queue from two stacks — is more genuinely useful.

## Queues & Deques

### Summary

**What this topic covers**
A queue is a first-in, first-out (FIFO) collection: you add at the back and remove from the front, like a line at a checkout. A deque (double-ended queue) generalises this to allow O(1) insertion and removal at *both* ends. Both are ADTs defined by where you're allowed to add and remove, independent of the backing store.

**Key terms**
*Enqueue* — add to the back; *dequeue* — remove from the front. *FIFO* — first-in-first-out. *Front/head* and *back/tail* — the two ends. *Deque* — double-ended queue; push/pop at either end. *Circular (ring) buffer* — a fixed-size array reused cyclically via modular indexing, so the queue "wraps around" instead of shifting. *Blocking queue* — a thread-safe queue where consumers block when empty and producers block when full. *Priority queue* — despite the name, ordered by priority not arrival, and is really a heap, not a true FIFO queue.

**Core mechanics**
Enqueue and dequeue are O(1). A naive array queue that dequeues by shifting everything left is O(n) — the fix is a circular buffer: keep `head` and `tail` indices and advance them modulo capacity, so no element ever moves. When `tail` catches `head`, the buffer is full (you distinguish full from empty with a count or a spare slot). A linked-list queue keeps a head pointer for dequeue and a tail pointer for enqueue, both O(1). A deque is typically a doubly linked list or a growable circular buffer so both ends are O(1). The invariant: elements leave in the same order they arrived (for a plain queue).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 298" role="img" aria-label="A ring buffer of eight slots: head at 6, tail at 2, items in slots 6, 7, 0 and 1" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">A ring buffer: indices move, items stay</text>
  <path fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" d="M132.0,96.0L132.0,54.0A88,88 0 0 1 194.2,79.8L164.5,109.5A46,46 0 0 0 132.0,96.0Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="157.6" y="84.1" text-anchor="middle">C</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="145.4" y="113.7" text-anchor="middle">0</text>
  <path fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" d="M164.5,109.5L194.2,79.8A88,88 0 0 1 220.0,142.0L178.0,142.0A46,46 0 0 0 164.5,109.5Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="193.9" y="120.4" text-anchor="middle">D</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="164.3" y="132.6" text-anchor="middle">1</text>
  <path fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" d="M178.0,142.0L220.0,142.0A88,88 0 0 1 194.2,204.2L164.5,174.5A46,46 0 0 0 178.0,142.0Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="164.3" y="159.4" text-anchor="middle">2</text>
  <path fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" d="M164.5,174.5L194.2,204.2A88,88 0 0 1 132.0,230.0L132.0,188.0A46,46 0 0 0 164.5,174.5Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="145.4" y="178.3" text-anchor="middle">3</text>
  <path fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" d="M132.0,188.0L132.0,230.0A88,88 0 0 1 69.8,204.2L99.5,174.5A46,46 0 0 0 132.0,188.0Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="118.6" y="178.3" text-anchor="middle">4</text>
  <path fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" d="M99.5,174.5L69.8,204.2A88,88 0 0 1 44.0,142.0L86.0,142.0A46,46 0 0 0 99.5,174.5Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="99.7" y="159.4" text-anchor="middle">5</text>
  <path fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" d="M86.0,142.0L44.0,142.0A88,88 0 0 1 69.8,79.8L99.5,109.5A46,46 0 0 0 86.0,142.0Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="70.1" y="120.4" text-anchor="middle">A</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="99.7" y="132.6" text-anchor="middle">6</text>
  <path fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" d="M99.5,109.5L69.8,79.8A88,88 0 0 1 132.0,54.0L132.0,96.0A46,46 0 0 0 99.5,109.5Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="106.4" y="84.1" text-anchor="middle">B</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="118.6" y="113.7" text-anchor="middle">7</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="22.9,92.6 41.9,103.6"/>
  <path fill="var(--accent)" d="M48.9,107.6L39.7,107.5L44.2,99.7Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="30" y="83" text-anchor="middle">head</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="245.1,188.4 222.6,179.4"/>
  <path fill="var(--accent)" d="M215.1,176.4L224.2,175.2L220.9,183.6Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="249.1" y="193.4" text-anchor="start">tail</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="244" y="74" text-anchor="start">Dequeue</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="244" y="89" text-anchor="start">take A at head</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="244" y="104" text-anchor="start">head = 7</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="276" y="142" text-anchor="start">Enqueue</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="276" y="157" text-anchor="start">write at tail</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="276" y="172" text-anchor="start">tail = 3</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="252" text-anchor="middle">index = (index + 1) mod 8, so slot 7 wraps to slot 0</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="272" text-anchor="middle">head == tail means empty or full: keep a count,</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="287" text-anchor="middle">or leave one slot spare, to tell which.</text>
</svg>
```

**Trade-offs**
Circular buffer: contiguous, cache-friendly, zero per-op allocation, but fixed capacity (must resize or reject when full) — ideal for bounded producer/consumer pipelines and streaming. Linked-list queue: unbounded and never resizes, but pointer overhead and cache misses. Versus a stack, a queue processes oldest-first — the right choice when fairness or arrival order matters (scheduling, BFS). A deque costs a little more per node than a singly linked queue but subsumes both stack and queue, so it's the pragmatic default in many standard libraries (Python's `collections.deque`).

**Common confusions**
Candidates implement an array queue with O(n) dequeue-by-shift and miss the circular-buffer fix. They mix up full-vs-empty detection in a ring buffer (both can show `head == tail`). They think a "priority queue" is a kind of FIFO queue — it's a heap ordered by priority. And they reach for a stack where BFS needs a queue (or vice versa), not realising the container choice alone flips a traversal between depth-first and breadth-first.

**Why interviewers ask**
Queues are the backbone of BFS, level-order traversal, and scheduling, so recognising "process in arrival order / explore level by level" and reaching for a queue is a core competency. The ring buffer tests whether you can implement O(1) operations with modular arithmetic and handle the fiddly full/empty boundary. The sliding-window-maximum problem, solved with a monotonic deque, is a favourite senior question because the naive solution is O(nk) and the deque solution is O(n) — spotting that is the payoff.

### What is a queue and what are its core operations?

A queue is a FIFO collection with `enqueue` (add to the back) and `dequeue` (remove from the front), plus usually `peek`/`front` and `isEmpty`. Elements are removed in the same order they were added — the oldest waiting element leaves next. All core operations are O(1) with a proper implementation. It's the natural structure whenever arrival order or fairness matters.

### How is a queue different from a stack?

Both restrict where you add and remove, but a stack is LIFO (add and remove at the same end — most recent leaves first) and a queue is FIFO (add at the back, remove from the front — oldest leaves first). That single difference changes processing order entirely: swap a stack for a queue in a graph traversal and DFS becomes BFS. Choose based on whether the most-recent or least-recent pending item should be handled next.

### Why is a naive array-based queue inefficient, and how do you fix it?

If you dequeue by removing index 0 and shifting every remaining element left, each dequeue is O(n). The fix is a circular (ring) buffer: keep separate `head` and `tail` indices and advance them modulo the array capacity, so dequeue just moves `head` forward and nothing shifts. That makes both enqueue and dequeue O(1). The cost is a fixed capacity you must manage (resize or reject when full).

### How does a circular buffer work?

You store elements in a fixed array and track a `head` (next to dequeue) and `tail` (next free slot). Enqueue writes at `tail` and does `tail = (tail + 1) % capacity`; dequeue reads at `head` and does `head = (head + 1) % capacity`. The indices wrap around the end of the array back to the start, so the physical storage is reused cyclically — no element ever moves, giving O(1) operations with perfect cache locality.

### How do you distinguish a full from an empty circular buffer?

The trap: both empty and full can produce `head == tail`. Three standard fixes: (1) keep an explicit `count` of elements and compare against capacity; (2) leave one slot always empty, so "full" is `(tail + 1) % capacity == head` (wastes one slot); or (3) keep separate ever-increasing read/write counters and take them modulo capacity for indexing. The count-based approach is the clearest and most common.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 292" role="img" aria-label="A ring buffer of four slots looks the same empty and full, unless one slot is spared" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">head == tail: empty or full?</text>
  <text x="14" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Empty</text>
  <rect x="14" y="48" width="46" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="60" y="48" width="46" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="106" y="48" width="46" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="152" y="48" width="46" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="129" y="92" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">head, tail</text>
  <text x="214" y="60" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">head == tail</text>
  <text x="214" y="75" text-anchor="start" font-size="11.5" fill="var(--accent)">count = 0</text>
  <text x="14" y="118" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Full, every slot used</text>
  <rect x="14" y="126" width="46" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="37.0" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <rect x="60" y="126" width="46" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="83.0" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">d</text>
  <rect x="106" y="126" width="46" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="129.0" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <rect x="152" y="126" width="46" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="175.0" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <text x="129" y="170" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">head, tail</text>
  <text x="214" y="138" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">head == tail as well</text>
  <text x="214" y="153" text-anchor="start" font-size="11.5" fill="var(--accent)">count = 4</text>
  <text x="14" y="196" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Full, with one slot kept empty</text>
  <rect x="14" y="204" width="46" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="37.0" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <rect x="60" y="204" width="46" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="106" y="204" width="46" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="129.0" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <rect x="152" y="204" width="46" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="175.0" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <text x="129" y="248" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">head</text>
  <text x="83" y="248" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">tail</text>
  <text x="214" y="216" text-anchor="start" font-size="11.5" fill="var(--accent)">(tail + 1) % 4 == head</text>
  <text x="214" y="231" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">cannot be mistaken</text>
  <text x="200" y="268" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Keep a count, or give up one slot. Without either,</text>
  <text x="200" y="284" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">the two indices alone cannot tell you which it is.</text>
</svg>
```

### What is a deque and when would you use one?

A deque (double-ended queue) supports O(1) insertion and removal at *both* the front and the back, generalising both stack and queue. Use it when you need to add/remove from either end — a work-stealing scheduler (push/pop your own end, steal from the other), an undo buffer with a size cap (drop from the far end), a browser history, or the sliding-window-maximum algorithm. Python's `collections.deque` and Java's `ArrayDeque` are the go-to implementations.

### How is a deque typically implemented?

Two common ways: a doubly linked list, where front and back both have direct pointers so all four operations (push/pop front/back) are trivially O(1); or a growable circular buffer (like Java's `ArrayDeque`), which gives O(1) amortized operations with far better cache locality and no per-element allocation. The circular-buffer version is usually faster in practice; the linked-list version guarantees no resize pauses and unbounded growth.

### Why does BFS use a queue?

BFS explores a graph level by level — all nodes at distance 1, then distance 2, and so on. A queue enforces exactly that order: you enqueue a node's neighbours when you visit it, and because it's FIFO, you finish processing everything at the current level before anything at the next level comes off the front. Swap the queue for a stack and you'd get DFS instead, because LIFO would dive down the most recently discovered branch first.

### How do you do a level-order tree traversal?

Enqueue the root; then loop while the queue is non-empty: to process one full level at a time, record the current queue size `n`, dequeue exactly `n` nodes, and enqueue each of their children. Each batch of `n` is one level. This is a direct application of BFS to a tree and is O(n) time, O(w) space where w is the maximum level width.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 236" role="img" aria-label="A tree of six nodes and the queue at the start of each level" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Level order: one batch per level</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="91.2,66.9 64.8,99.1"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="108.8,66.9 135.2,99.1"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="49.9,122.6 36.1,151.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="62.1,122.6 75.9,151.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="149.3,123.0 160.7,151.0"/>
  <circle cx="100" cy="56" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="100" y="60.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="56" cy="110" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="56" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="144" cy="110" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="144" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="30" cy="164" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="30" y="168.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="82" cy="164" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="82" y="168.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="166" cy="164" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="166" y="168.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="214" y="34" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">queue as each level starts</text>
  <rect x="214" y="43" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="232.0" y="60.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="260" y="60" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">n = 1</text>
  <rect x="214" y="97" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="232.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="250" y="97" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="268.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="296" y="114" text-anchor="start" font-size="11.5" fill="var(--accent)">n = 2</text>
  <rect x="214" y="151" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="232.0" y="168.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="250" y="151" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="268.0" y="168.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="286" y="151" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="304.0" y="168.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="332" y="168" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">n = 3</text>
  <text x="200" y="206" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Record the size n, dequeue exactly n nodes, and enqueue</text>
  <text x="200" y="223" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">their children. What is left is the whole next level.</text>
</svg>
```

### What is the sliding-window-maximum problem and how does a deque solve it?

Given an array and a window of size k, report the maximum of each window as it slides. The naive approach rescans each window in O(nk). A monotonic deque of *indices*, kept so their values are decreasing, solves it in O(n): before adding a new index, pop smaller values from the back (they can never be the max while the new element is in-window); pop the front if it's slid out of the window; the front is always the current window's maximum. Each index is pushed and popped once.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 276" role="img" aria-label="The array window, the deque of indices and the maximum at each position" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Window maximum of 5, 3, 1, 2, 4 with k = 3</text>
  <text x="14" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">window</text>
  <text x="184" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">deque: index (value)</text>
  <text x="350" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">max</text>
  <rect x="14" y="48" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="29.0" y="65.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="44" y="48" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="59.0" y="65.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="74" y="48" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="89.0" y="65.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="104" y="48" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="119.0" y="65.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="134" y="48" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="149.0" y="65.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="184" y="48" width="48" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="208.0" y="65.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0 (5)</text>
  <rect x="232" y="48" width="48" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="256.0" y="65.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1 (3)</text>
  <rect x="280" y="48" width="48" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="304.0" y="65.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2 (1)</text>
  <text x="364" y="66" text-anchor="middle" font-size="15" font-weight="600" fill="var(--accent)">5</text>
  <text x="14" y="91" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">5, 3, 1 already decrease: all three are kept</text>
  <rect x="14" y="108" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="29.0" y="125.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="44" y="108" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="59.0" y="125.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="74" y="108" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="89.0" y="125.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="104" y="108" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="119.0" y="125.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="134" y="108" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="149.0" y="125.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="184" y="108" width="48" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="208.0" y="125.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1 (3)</text>
  <rect x="232" y="108" width="48" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="256.0" y="125.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3 (2)</text>
  <text x="364" y="126" text-anchor="middle" font-size="15" font-weight="600" fill="var(--accent)">3</text>
  <text x="14" y="151" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">2 arrives: index 2 is popped, index 0 has slid out</text>
  <rect x="14" y="168" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="29.0" y="185.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="44" y="168" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="59.0" y="185.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="74" y="168" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="89.0" y="185.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="104" y="168" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="119.0" y="185.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="134" y="168" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="149.0" y="185.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="184" y="168" width="48" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="208.0" y="185.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4 (4)</text>
  <text x="364" y="186" text-anchor="middle" font-size="15" font-weight="600" fill="var(--accent)">4</text>
  <text x="14" y="211" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">4 arrives: indices 3 and 1 are popped, both smaller</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The front of the deque is always the window's maximum.</text>
  <text x="200" y="263" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each index enters once and leaves at most once: O(n).</text>
</svg>
```

### Why is the sliding-window-maximum deque monotonic decreasing?

Because if a new element is larger than elements sitting at the back of the deque, those smaller elements can never again be a window maximum — the new, larger element will be in every window they are, and it dominates. So we discard them immediately, keeping the deque decreasing from front to back. That guarantees the front is always the largest in-window element, readable in O(1).

### What is a priority queue and how is it different from a regular queue?

A priority queue removes the highest- (or lowest-) priority element next, regardless of insertion order — so it is *not* FIFO despite the name. It's almost always implemented as a binary heap, giving O(log n) insert and O(log n) remove-max/min with O(1) peek. Use it for scheduling by importance, Dijkstra's algorithm, or merging k sorted streams. A plain queue orders purely by arrival; a priority queue orders by a key.

### What is a blocking queue and where is it used?

A blocking queue is a thread-safe queue where `dequeue` blocks (waits) when the queue is empty and, if bounded, `enqueue` blocks when it's full. It's the backbone of the producer-consumer pattern: producers hand off work, consumers pull it, and the queue handles synchronisation and back-pressure so a fast producer can't overwhelm a slow consumer. Java's `BlockingQueue` implementations (`ArrayBlockingQueue`, `LinkedBlockingQueue`) are the canonical examples.

### What is back-pressure and how does a bounded queue provide it?

Back-pressure is a system slowing its producers when consumers can't keep up, preventing unbounded memory growth. A bounded queue provides it naturally: once full, it either blocks the producer (blocking queue) or rejects/drops the item, forcing the producer to wait or shed load rather than pile work into an ever-growing buffer. An unbounded queue offers no back-pressure and risks running out of memory under sustained overload — a common production failure mode.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="A full bounded queue makes the producer wait, an unbounded one keeps growing" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A bounded queue pushes back</text>
  <text x="14" y="44" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Bounded: full</text>
  <rect x="14" y="60" width="84" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="56.0" y="79.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">producer</text>
  <rect x="142" y="62" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="172" y="62" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="202" y="62" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="232" y="62" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="304" y="60" width="84" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="346.0" y="79.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">consumer</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="98.0,75.0 135.0,75.0"/>
  <path d="M142.0,75.0L135.0,79.0L135.0,71.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="262.0,75.0 297.0,75.0"/>
  <path d="M304.0,75.0L297.0,79.0L297.0,71.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="202.0,88.0 202.0,108.0 56.0,108.0 56.0,97.0"/>
  <path d="M56.0,90.0L60.0,97.0L52.0,97.0Z" fill="var(--accent)"/>
  <text x="66" y="124" text-anchor="start" font-size="11.5" fill="var(--accent)">block or reject: the producer must slow down</text>
  <text x="14" y="160" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Unbounded</text>
  <rect x="14" y="172" width="84" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="56.0" y="191.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">producer</text>
  <rect x="128" y="174" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="150" y="174" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="172" y="174" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="194" y="174" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="216" y="174" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="238" y="174" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="260" y="174" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="304" y="172" width="84" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="346.0" y="191.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">consumer</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="98.0,187.0 121.0,187.0"/>
  <path d="M128.0,187.0L121.0,191.0L121.0,183.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="282.0,187.0 297.0,187.0"/>
  <path d="M304.0,187.0L297.0,191.0L297.0,183.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="205" y="218" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">grows while the consumer lags</text>
  <text x="200" y="240" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Without a bound nothing tells the producer to stop, and</text>
  <text x="200" y="256" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">sustained overload can run the process out of memory.</text>
</svg>
```

### How would you implement a queue using two stacks?

Keep an `inbox` stack and an `outbox` stack. Enqueue pushes onto `inbox`. Dequeue pops from `outbox`; if `outbox` is empty, first pour all of `inbox` into it (which reverses the order, restoring FIFO), then pop. Each element is moved between stacks at most once, so dequeue is O(1) amortized even though a single transfer is O(n). It's a neat demonstration that two LIFO structures compose into a FIFO one.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 234" role="img" aria-label="Three items are pushed to the inbox, poured into the outbox, and leave in order" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A queue from two stacks</text>
  <text x="68" y="44" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Enqueue 1, 2, 3</text>
  <rect x="14" y="116" width="48" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="38.0" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="14" y="92" width="48" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="38.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="14" y="68" width="48" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="38.0" y="84.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="10.0,140.0 66.0,140.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="70.0,140.0 126.0,140.0"/>
  <text x="38" y="158" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">inbox</text>
  <text x="98" y="158" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">outbox</text>
  <text x="198" y="44" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Pour into outbox</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="140.0,140.0 196.0,140.0"/>
  <rect x="204" y="116" width="48" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="228.0" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="204" y="92" width="48" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="228.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="204" y="68" width="48" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="228.0" y="84.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,140.0 256.0,140.0"/>
  <text x="168" y="158" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">inbox</text>
  <text x="228" y="158" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">outbox</text>
  <text x="328" y="44" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Dequeue, enqueue 4</text>
  <rect x="274" y="116" width="48" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="298.0" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="270.0,140.0 326.0,140.0"/>
  <rect x="334" y="116" width="48" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="358.0" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="334" y="92" width="48" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="358.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="330.0,140.0 386.0,140.0"/>
  <text x="298" y="158" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">inbox</text>
  <text x="358" y="158" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">outbox</text>
  <text x="358" y="84" text-anchor="middle" font-size="11.5" fill="var(--accent)">1 left first</text>
  <text x="200" y="188" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Pouring reverses the order, so the oldest item is on top.</text>
  <text x="200" y="205" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Pour only when the outbox is empty: each item moves</text>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">across once, so dequeue is O(1) amortized.</text>
</svg>
```

### When would you pick a linked-list queue over a circular-buffer queue?

Choose the linked-list queue when the size is unpredictable or unbounded and you must never reject an item or pay a resize pause — it grows one node at a time with no copying. Choose the circular buffer when you have a known capacity bound, want maximum throughput and cache locality, and can apply back-pressure when full — typical in high-performance streaming, networking, and audio pipelines. The buffer wins on speed and locality; the list wins on unbounded flexibility.

## Hash Tables

### Summary

**What this topic covers**
A hash table stores key-value pairs (or just keys, for a hash set) in a backing array of `m` slots, using a hash function to convert each key into an index. The mental model: it trades memory for speed, turning a search that would be O(n) in a list into an expected O(1) lookup by computing "where should this live?" instead of scanning. Almost every language's dictionary/map/set is a hash table under the hood, so this is the highest-leverage data structure to understand cold.

**Key terms**
*Hash function* — maps a key to an integer, ideally spreading keys uniformly across `[0, m)`. *Bucket/slot* — an array index where entries land. *Collision* — two distinct keys hashing to the same slot. *Load factor* `alpha = n/m` — entries over capacity; the single knob that governs performance. *Separate chaining* — each slot holds a list of colliding entries. *Open addressing* — collisions are resolved by probing other slots; the entry lives directly in the array. *Rehash/resize* — rebuilding into a larger array when `alpha` gets too high. *Tombstone* — a "deleted" marker used in open addressing.

**Core mechanics**
Insert: compute `index = hash(key) mod m`, then place the entry. In chaining you append to the bucket's list; in open addressing you probe forward until you find an empty slot. Lookup: hash to a slot, then compare keys (hashes are lossy, so you must verify equality) either along the chain or along the probe sequence. The invariant that keeps it fast is a bounded load factor: keep `alpha` under ~0.75 (open addressing) or ~1.0 (chaining) and the expected chain/probe length stays O(1). Cross that threshold and you resize — allocate a bigger array (usually 2x) and reinsert every element, because indices depend on `m`.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 319" role="img" aria-label="Three keys hashed modulo 8; two land in slot 6 and are chained, one lands in slot 1" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Compute where it lives, then check</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="38" y="54" text-anchor="middle">key</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="122" y="54" text-anchor="middle">hash mod 8</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="210" y="54" text-anchor="middle">slots</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="192" y="62" width="36" height="24" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="210" y="78" text-anchor="middle">0</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="192" y="86" width="36" height="24" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="210" y="102" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="192" y="110" width="36" height="24" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="210" y="126" text-anchor="middle">2</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="192" y="134" width="36" height="24" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="210" y="150" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="192" y="158" width="36" height="24" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="210" y="174" text-anchor="middle">4</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="192" y="182" width="36" height="24" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="210" y="198" text-anchor="middle">5</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="192" y="206" width="36" height="24" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="210" y="222" text-anchor="middle">6</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="192" y="230" width="36" height="24" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="210" y="246" text-anchor="middle">7</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="10" y="62" width="56" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="38" y="80.1" text-anchor="middle">cat</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="120" y="70" text-anchor="middle">9 mod 8 = 1</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="66,76 160,76 183.5,93.3"/>
  <path fill="currentColor" fill-opacity=".8" d="M190,98L180.9,96.9L186.2,89.6Z"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="10" y="136" width="56" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="38" y="154.1" text-anchor="middle">dog</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="120" y="144" text-anchor="middle">14 mod 8 = 6</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="66,150 160,150 186.6,206.8"/>
  <path fill="var(--accent)" d="M190,214L182.5,208.7L190.7,204.8Z"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="10" y="198" width="56" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="38" y="216.1" text-anchor="middle">owl</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="120" y="206" text-anchor="middle">22 mod 8 = 6</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="66,212 160,212 182.5,220.2"/>
  <path fill="var(--accent)" d="M190,223L180.9,224.5L184,216Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="250" y="87" width="46" height="22" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="273" y="102.1" text-anchor="middle">cat</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="228,98 240,98"/>
  <path fill="currentColor" fill-opacity=".8" d="M248,98L240,102.5L240,93.5Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="250" y="207" width="46" height="22" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="273" y="222.1" text-anchor="middle">dog</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="228,218 240,218"/>
  <path fill="var(--accent)" d="M248,218L240,222.5L240,213.5Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="320" y="207" width="46" height="22" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="343" y="222.1" text-anchor="middle">owl</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="296,218 310,218"/>
  <path fill="var(--accent)" d="M318,218L310,222.5L310,213.5Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="308" y="176" text-anchor="middle">collision:</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="308" y="192" text-anchor="middle">both kept in a chain</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="278" text-anchor="middle">Lookup compares keys along the chain, so keep it short:</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="293" text-anchor="middle">load factor here is 3 / 8. Past the limit, grow the</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="308" text-anchor="middle">array and reinsert every key, since mod m changed.</text>
</svg>
```

**Trade-offs**
Hash tables give expected O(1) insert/lookup/delete but destroy ordering — you cannot ask for "the smallest key" or iterate in sorted order without an O(n log n) sort. A balanced BST gives O(log n) operations but keeps keys ordered and supports range queries. Chaining tolerates high load factors and simple deletion but costs a pointer-chase per lookup and poor cache locality. Open addressing is cache-friendly (everything's in one contiguous array) and pointer-free but degrades sharply as `alpha` approaches 1 and makes deletion awkward. Space overhead is real: you're always paying for empty slots to keep `alpha` low.

**Common confusions**
Candidates conflate O(1) *average* with O(1) *guaranteed* — worst case is O(n) when everything collides. Many forget that a good hash isn't enough: `mod m` with a bad `m` (or a power-of-two mask on low-entropy hashes) reintroduces clustering. People assume deletion in open addressing is "just clear the slot" — it isn't; that breaks probe chains, hence tombstones. And a classic senior trap: using a mutable object as a key, then mutating it, so its hash changes and the entry becomes unreachable.

**Why interviewers ask**
Hash tables are the workhorse behind "reduce this to O(n) with a set/map" — the single most common optimization in coding interviews. Asking about collisions, load factor, and resizing separates people who *use* dictionaries from people who *understand* them. The deep-cut questions (amortized analysis of resize, why hash DoS is a real attack, open vs chained) reveal whether a candidate can reason about the constant factors and failure modes that matter in production systems.

### What is a hash table and what problem does it solve?

A hash table stores key-value pairs in an array, using a hash function to compute an index from each key. It solves the "fast membership and lookup" problem: instead of scanning a list in O(n) to find a key, you compute its slot directly and check there, giving expected O(1) insert, lookup, and delete. That's why it's the default structure for dictionaries, caches, symbol tables, and deduplication.

### What makes a good hash function?

Three properties: it should be *deterministic* (same key always yields the same hash), *uniform* (keys spread evenly across the output range to minimize collisions), and *fast* to compute. Uniformity matters most — a hash that clusters keys into a few slots turns your O(1) table into an O(n) list. For adversarial settings you also want it to be hard to predict, so an attacker can't deliberately force collisions.

### What is a collision and why is it unavoidable?

A collision is when two distinct keys hash to the same slot. It's unavoidable because you're mapping a huge (often infinite) key space into a finite array of `m` slots — by the pigeonhole principle, once you have more possible keys than slots, some must share. The birthday paradox makes it worse than intuition suggests: collisions appear surprisingly early even in a sparsely filled table. So the design question is never "avoid collisions" but "resolve them cheaply."

### Separate chaining vs open addressing — what's the difference?

In separate chaining, each slot points to a list (or small tree) of all entries that hashed there; collisions just get appended. In open addressing, every entry lives directly in the array, and a collision sends you probing to another slot until you find an empty one. Chaining is simpler and handles high load factors gracefully; open addressing is more cache-friendly and avoids per-entry pointer overhead but degrades badly as the table fills.

### How does linear probing work, and what's its weakness?

Linear probing resolves a collision by checking the next slot, then the next, incrementing by one until it finds an empty one: `index = (hash + i) mod m` for `i = 0, 1, 2, ...`. Its weakness is *primary clustering*: occupied slots tend to form long contiguous runs, and any key hashing anywhere into a run has to traverse the whole thing. One cluster feeds the next, so probe lengths grow faster than load factor alone would predict. Its virtue is excellent cache locality — you're scanning adjacent memory.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 252" role="img" aria-label="Four keys inserted into a table of eight slots, each probing past the ones before" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Linear probing: a cluster builds up</text>
  <text x="137" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="171" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="205" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="239" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="273" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="307" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="341" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="375" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <text x="10" y="63" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">insert 10</text>
  <text x="10" y="78" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">slot 2, 1 probe</text>
  <rect x="120" y="52" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="154" y="52" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="188" y="52" width="34" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="205.0" y="70.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <rect x="222" y="52" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="256" y="52" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="290" y="52" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="324" y="52" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="358" y="52" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="10" y="101" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">insert 18</text>
  <text x="10" y="116" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">slot 2, 2 probes</text>
  <rect x="120" y="90" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="154" y="90" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="188" y="90" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="205.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <rect x="222" y="90" width="34" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="239.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">18</text>
  <rect x="256" y="90" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="290" y="90" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="324" y="90" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="358" y="90" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="10" y="139" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">insert 11</text>
  <text x="10" y="154" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">slot 3, 2 probes</text>
  <rect x="120" y="128" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="154" y="128" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="188" y="128" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="205.0" y="146.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <rect x="222" y="128" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="239.0" y="146.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">18</text>
  <rect x="256" y="128" width="34" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="273.0" y="146.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">11</text>
  <rect x="290" y="128" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="324" y="128" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="358" y="128" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="10" y="177" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">insert 26</text>
  <text x="10" y="192" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">slot 2, 4 probes</text>
  <rect x="120" y="166" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="154" y="166" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="188" y="166" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="205.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <rect x="222" y="166" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="239.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">18</text>
  <rect x="256" y="166" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="273.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">11</text>
  <rect x="290" y="166" width="34" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="307.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">26</text>
  <rect x="324" y="166" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="358" y="166" width="34" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Slot is key mod 8. A key landing anywhere in the run</text>
  <text x="200" y="239" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">walks to its end and makes the run longer.</text>
</svg>
```

### How do quadratic probing and double hashing improve on linear probing?

Quadratic probing uses `index = (hash + c1*i + c2*i^2) mod m`, so probes spread out with increasing gaps, breaking up primary clusters (though it can suffer *secondary* clustering — keys with the same initial hash follow the same probe path). Double hashing uses a second hash function for the step size: `index = (hash1 + i*hash2(key)) mod m`, so different keys probe in different patterns, essentially eliminating clustering. Double hashing gives the best distribution but costs a second hash computation and worse cache locality than linear probing.

### What is the load factor and why does it matter so much?

Load factor `alpha = n/m` is the ratio of stored entries to array slots — it's the master dial for performance. For chaining, expected chain length is exactly `alpha`, so lookups stay O(1) as long as `alpha` is bounded. For open addressing, expected probes grow roughly like `1/(1-alpha)`, which explodes as `alpha` nears 1 (at 0.9 you average ~10 probes). Keeping `alpha` below a threshold (~0.75 open, ~1.0 chained) is what preserves the O(1) guarantee; letting it climb silently turns your table into a slow list.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 256" role="img" aria-label="Expected probes in open addressing, one over one minus alpha, rising steeply near one" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Probes explode as the table fills</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="44.0,44.0 44.0,196.0 356.0,196.0"/>
  <text x="44" y="38" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">expected probes, about 1/(1 - alpha)</text>
  <path fill="none" stroke="var(--accent)" stroke-width="2.2" d="M44.0,188.0C44.5,188.0 46.0,187.9 47.0,187.9C48.0,187.9 49.0,187.9 50.0,187.8C51.0,187.8 52.0,187.8 53.0,187.8C54.0,187.7 55.0,187.7 56.0,187.7C57.0,187.6 58.0,187.6 59.0,187.6C60.0,187.5 61.0,187.5 62.0,187.5C63.0,187.5 64.0,187.4 65.0,187.4C66.0,187.4 67.0,187.3 68.0,187.3C69.0,187.3 70.0,187.2 71.0,187.2C72.0,187.2 73.0,187.1 74.0,187.1C75.0,187.1 76.0,187.0 77.0,187.0C78.0,187.0 79.0,186.9 80.0,186.9C81.0,186.9 82.0,186.8 83.0,186.8C84.0,186.8 85.0,186.7 86.0,186.7C87.0,186.7 88.0,186.6 89.0,186.6C90.0,186.6 91.0,186.5 92.0,186.5C93.0,186.4 94.0,186.4 95.0,186.4C96.0,186.3 97.0,186.3 98.0,186.2C99.0,186.2 100.0,186.2 101.0,186.1C102.0,186.1 103.0,186.0 104.0,186.0C105.0,186.0 106.0,185.9 107.0,185.9C108.0,185.8 109.0,185.8 110.0,185.7C111.0,185.7 112.0,185.7 113.0,185.6C114.0,185.6 115.0,185.5 116.0,185.5C117.0,185.4 118.0,185.4 119.0,185.3C120.0,185.3 121.0,185.2 122.0,185.2C123.0,185.1 124.0,185.1 125.0,185.0C126.0,185.0 127.0,184.9 128.0,184.9C129.0,184.8 130.0,184.8 131.0,184.7C132.0,184.7 133.0,184.6 134.0,184.6C135.0,184.5 136.0,184.5 137.0,184.4C138.0,184.3 139.0,184.3 140.0,184.2C141.0,184.2 142.0,184.1 143.0,184.1C144.0,184.0 145.0,183.9 146.0,183.9C147.0,183.8 148.0,183.8 149.0,183.7C150.0,183.6 151.0,183.6 152.0,183.5C153.0,183.4 154.0,183.4 155.0,183.3C156.0,183.2 157.0,183.2 158.0,183.1C159.0,183.0 160.0,183.0 161.0,182.9C162.0,182.8 163.0,182.7 164.0,182.7C165.0,182.6 166.0,182.5 167.0,182.4C168.0,182.4 169.0,182.3 170.0,182.2C171.0,182.1 172.0,182.0 173.0,182.0C174.0,181.9 175.0,181.8 176.0,181.7C177.0,181.6 178.0,181.5 179.0,181.5C180.0,181.4 181.0,181.3 182.0,181.2C183.0,181.1 184.0,181.0 185.0,180.9C186.0,180.8 187.0,180.7 188.0,180.6C189.0,180.5 190.0,180.4 191.0,180.3C192.0,180.2 193.0,180.1 194.0,180.0C195.0,179.9 196.0,179.8 197.0,179.7C198.0,179.6 199.0,179.4 200.0,179.3C201.0,179.2 202.0,179.1 203.0,179.0C204.0,178.9 205.0,178.7 206.0,178.6C207.0,178.5 208.0,178.4 209.0,178.2C210.0,178.1 211.0,178.0 212.0,177.8C213.0,177.7 214.0,177.5 215.0,177.4C216.0,177.3 217.0,177.1 218.0,177.0C219.0,176.8 220.0,176.6 221.0,176.5C222.0,176.3 223.0,176.2 224.0,176.0C225.0,175.8 226.0,175.7 227.0,175.5C228.0,175.3 229.0,175.1 230.0,174.9C231.0,174.8 232.0,174.6 233.0,174.4C234.0,174.2 235.0,174.0 236.0,173.8C237.0,173.6 238.0,173.4 239.0,173.1C240.0,172.9 241.0,172.7 242.0,172.5C243.0,172.2 244.0,172.0 245.0,171.8C246.0,171.5 247.0,171.3 248.0,171.0C249.0,170.7 250.0,170.5 251.0,170.2C252.0,169.9 253.0,169.6 254.0,169.3C255.0,169.0 256.0,168.7 257.0,168.4C258.0,168.1 259.0,167.8 260.0,167.4C261.0,167.1 262.0,166.7 263.0,166.4C264.0,166.0 265.0,165.6 266.0,165.2C267.0,164.8 268.0,164.4 269.0,164.0C270.0,163.6 271.0,163.1 272.0,162.7C273.0,162.2 274.0,161.7 275.0,161.2C276.0,160.7 277.0,160.2 278.0,159.6C279.0,159.1 280.0,158.5 281.0,157.9C282.0,157.3 283.0,156.7 284.0,156.0C285.0,155.3 286.0,154.6 287.0,153.9C288.0,153.2 289.0,152.4 290.0,151.6C291.0,150.7 292.0,149.9 293.0,148.9C294.0,148.0 295.0,147.0 296.0,146.0C297.0,145.0 298.0,143.9 299.0,142.7C300.0,141.5 301.0,140.2 302.0,138.9C303.0,137.5 304.0,136.0 305.0,134.5C306.0,132.9 307.0,131.2 308.0,129.3C309.0,127.5 310.0,125.5 311.0,123.3C312.0,121.1 313.0,118.7 314.0,116.0C315.0,113.3 316.0,110.4 317.0,107.1C318.0,103.8 319.0,100.2 320.0,96.0C321.0,91.8 322.0,87.3 323.0,81.7C324.0,76.2 325.5,65.8 326.0,62.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="194.0,196.0 194.0,180.0"/>
  <circle cx="194.0" cy="180.0" r="3.5" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="186.0" y="174.0" text-anchor="end" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="194.0" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0.5</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="269.0,196.0 269.0,164.0"/>
  <circle cx="269.0" cy="164.0" r="3.5" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="261.0" y="158.0" text-anchor="end" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="269.0" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0.75</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="314.0,196.0 314.0,116.0"/>
  <circle cx="314.0" cy="115.99999999999999" r="3.5" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="306.0" y="109.99999999999999" text-anchor="end" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <text x="314.0" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0.9</text>
  <text x="44" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="344" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="200" y="230" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">load factor alpha = n/m</text>
  <text x="200" y="248" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Resizing near 0.75 keeps you on the flat part.</text>
</svg>
```

### What happens during a resize/rehash and why can't you just copy the array?

When `alpha` crosses the threshold, you allocate a larger array (typically double) and *reinsert every existing entry*. You can't memcpy the old array because each entry's index is `hash(key) mod m`, and `m` just changed — the old indices are meaningless in the new array. So you re-hash all `n` keys, an O(n) operation. This is why a single insert can occasionally be O(n): it triggered a full rebuild.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 252" role="img" aria-label="Keys 9, 6 and 7 in a table of four slots and then in a table of eight" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Doubling m moves the keys</text>
  <text x="32" y="44" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">m = 4, slot = key mod 4</text>
  <rect x="32" y="66" width="42" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="74" y="66" width="42" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="95.0" y="84.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="116" y="66" width="42" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="137.0" y="84.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <rect x="158" y="66" width="42" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="179.0" y="84.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <text x="214" y="84" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">3 of 4 full: alpha = 0.75</text>
  <text x="53.0" y="60" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="95.0" y="60" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="137.0" y="60" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="179.0" y="60" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="32" y="140" width="42" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="74" y="140" width="42" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="95.0" y="158.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="116" y="140" width="42" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="158" y="140" width="42" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="200" y="140" width="42" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="242" y="140" width="42" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="284" y="140" width="42" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="305.0" y="158.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <rect x="326" y="140" width="42" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="347.0" y="158.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <text x="53.0" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="95.0" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="137.0" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="179.0" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="221.0" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="263.0" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="305.0" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="347.0" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="95.0,94.0 95.0,133.0"/>
  <path d="M95.0,140.0L91.0,133.0L99.0,133.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="137.0,94.0 298.2,138.2"/>
  <path d="M305.0,140.0L297.2,142.0L299.3,134.3Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="179.0,94.0 340.2,138.2"/>
  <path d="M347.0,140.0L339.2,142.0L341.3,134.3Z" fill="var(--accent)"/>
  <text x="32" y="202" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">m = 8, slot = key mod 8</text>
  <text x="200" y="226" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">9 stays in slot 1, but 6 and 7 move. The slot depends on</text>
  <text x="200" y="243" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">m, so every key is placed again instead of copied.</text>
</svg>
```

### Why is insertion O(1) amortized despite O(n) resizes?

Because resizes are rare and get geometrically rarer. If you double capacity each time, inserting `n` elements triggers resizes at sizes 1, 2, 4, 8, ..., n — the total reinsertion work is `1 + 2 + 4 + ... + n < 2n`, which is O(n) spread across n inserts, so O(1) per insert on average. The trick is doubling (geometric growth): if you instead grew by a fixed amount, resizes would happen constantly and insertion would degrade to O(n) amortized.

### When is a hash table's worst case O(n), and does it matter in practice?

Worst case is O(n) when every key collides into one slot (or one probe chain), collapsing the table into a linear scan. In practice it's rare with a good hash and random data — but it's a real attack vector: if an adversary knows your hash function, they can craft keys that all collide, a *hash-flooding* DoS. Mitigations include randomized/seeded hashes (SipHash, used by Rust, Python, and others) and degrading a long chain into a balanced tree (Java's HashMap converts a bucket to a red-black tree past 8 entries, capping worst case at O(log n)).

### Why is deletion tricky in open addressing, and what's a tombstone?

You can't simply empty a slot on deletion, because lookups rely on unbroken probe chains — an empty slot signals "stop, not found," so clearing a middle slot would make later entries in the chain unreachable. A *tombstone* is a special "deleted" marker: probes skip past it (so chains stay intact) but inserts can reuse it. The cost is that tombstones accumulate and lengthen probe sequences over time, so heavily-churned tables need periodic rehashing to clear them out.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 294" role="img" aria-label="Clearing a slot stops a lookup early, a tombstone lets it carry on" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Why deletion leaves a tombstone</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">A, B and C all hash to slot 2</text>
  <rect x="60" y="50" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="116" y="50" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="172" y="50" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="228" y="50" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="256.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="284" y="50" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="312.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="88.0" y="91" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="144.0" y="91" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="200.0" y="91" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="256.0" y="91" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="312.0" y="91" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="14" y="118" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Delete B by clearing it, then look up C</text>
  <rect x="60" y="126" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="116" y="126" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="172" y="126" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="143.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">A</text>
  <rect x="228" y="126" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="284" y="126" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="312.0" y="143.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">C</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="204.0,154.0 204.0,164.0 252.0,164.0 252.0,161.0"/>
  <path d="M252.0,154.0L256.0,161.0L248.0,161.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="200" y="181" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">stops at the empty slot 3: C is wrongly "not found"</text>
  <text x="14" y="206" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Delete B with a tombstone, then look up C</text>
  <rect x="60" y="214" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="116" y="214" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="172" y="214" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="231.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">A</text>
  <rect x="228" y="214" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="256.0" y="231.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">deleted</text>
  <rect x="284" y="214" width="56" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="312.0" y="231.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">C</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="204.0,242.0 204.0,252.0 252.0,252.0 252.0,249.0"/>
  <path d="M252.0,242.0L256.0,249.0L248.0,249.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="260.0,242.0 260.0,252.0 308.0,252.0 308.0,249.0"/>
  <path d="M308.0,242.0L312.0,249.0L304.0,249.0Z" fill="var(--accent)"/>
  <text x="200" y="269" text-anchor="middle" font-size="11.5" fill="var(--accent)">skips the marker and finds C</text>
  <text x="200" y="288" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">An insert may reuse the marked slot.</text>
</svg>
```

### What is Robin Hood hashing?

Robin Hood hashing is an open-addressing variant that minimizes variance in probe distance. When inserting, if the entry you're placing has probed farther from its ideal slot than the entry currently sitting there, you evict the "richer" resident and continue inserting it instead — robbing from the rich (short probe distance) to give to the poor. This equalizes probe lengths across all keys, dramatically improving worst-case lookup time and making the table tolerate higher load factors before degrading.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 270" role="img" aria-label="Inserting 26 with linear probing gives distances 0 1 0 3, with Robin Hood 0 1 2 1" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Robin Hood: the farther key gets the slot</text>
  <text x="200" y="36" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Insert 26 after 10, 18 and 12. Home slot is key mod 8.</text>
  <text x="14" y="62" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Linear probing</text>
  <text x="129.0" y="62" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="163.0" y="62" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="197.0" y="62" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="231.0" y="62" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="265.0" y="62" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="299.0" y="62" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="333.0" y="62" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="367.0" y="62" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="112" y="70" width="34" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="146" y="70" width="34" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="180" y="70" width="34" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="197.0" y="87.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <rect x="214" y="70" width="34" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="231.0" y="87.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">18</text>
  <rect x="248" y="70" width="34" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="265.0" y="87.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">12</text>
  <rect x="282" y="70" width="34" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="299.0" y="87.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">26</text>
  <rect x="316" y="70" width="34" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="350" y="70" width="34" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="14" y="112" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">distance</text>
  <text x="197.0" y="112" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="231.0" y="112" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="265.0" y="112" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="299.0" y="112" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">3</text>
  <text x="14" y="150" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Robin Hood</text>
  <rect x="112" y="158" width="34" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="146" y="158" width="34" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="180" y="158" width="34" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="197.0" y="175.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <rect x="214" y="158" width="34" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="231.0" y="175.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">18</text>
  <rect x="248" y="158" width="34" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="265.0" y="175.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">26</text>
  <rect x="282" y="158" width="34" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="299.0" y="175.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">12</text>
  <rect x="316" y="158" width="34" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="350" y="158" width="34" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="14" y="200" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">distance</text>
  <text x="197.0" y="200" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="231.0" y="200" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="265.0" y="200" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">2</text>
  <text x="299.0" y="200" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="200" y="132" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">26 ends up 3 slots from home</text>
  <text x="200" y="220" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">26 has come 2 slots, 12 sits at home: 12 is moved on</text>
  <text x="200" y="244" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The total is the same, but the longest probe is shorter,</text>
  <text x="200" y="261" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">so the worst lookup improves.</text>
</svg>
```

### Why must you verify key equality after hashing to a slot?

Because hashing is lossy and collisions exist — landing on a slot only tells you a key *might* be there, not that it *is*. Two different keys can hash to the same index, so after computing the slot you must compare the actual key for equality to confirm you have the right entry (and not a colliding neighbor). This is why hash-based structures need both a good `hashCode`/`__hash__` *and* a correct `equals`/`__eq__`; getting one right and the other wrong produces silent lookup failures.

### What's the contract between hashCode and equals (or __hash__ and __eq__)?

The rule: if two objects are equal, they must have the same hash. (The converse need not hold — equal hashes don't imply equality, that's just a collision.) Break this and the table breaks: two "equal" objects with different hashes land in different buckets, so you can insert a key and then fail to find it with an equal key. This is why you must always override both together, and why mutable fields used in `equals` must not change while the object is a key — a changed hash strands the entry in the wrong bucket.

### When would you choose a tree-based map over a hash map?

Choose a tree map (balanced BST, e.g. red-black) when you need *ordering*: sorted iteration, range queries ("all keys between x and y"), floor/ceiling lookups, or a predictable O(log n) worst case rather than a probabilistic O(1) with an O(n) tail. Choose a hash map when you only need point lookups and want the fastest average performance and don't care about order. Rule of thumb: hash map by default; tree map the moment "in sorted order" or "range" enters the requirements.

### How do languages map to these implementations in practice?

Most standard libraries use open addressing today for cache performance: Python's `dict` uses open addressing (with a compact, insertion-ordered layout since 3.6), Rust's `HashMap` uses SwissTable-style open addressing with SipHash, and Go's `map` used bucketed chaining with 8 entries per bucket until Go 1.24 moved it to a Swiss table design. Java's `HashMap` uses separate chaining that upgrades hot buckets to red-black trees. C++ `std::unordered_map` mandates chaining by spec (for iterator/reference stability), while `std::map` is the ordered, tree-based alternative. Knowing your language's choice tells you its collision behavior and iteration-order guarantees.

## Sets & Maps

### Summary

**What this topic covers**
Sets and maps are *abstract data types* (ADTs) — interfaces defined by behavior, not implementation. A *set* is a collection of unique elements answering "is x present?"; a *map* (dictionary/associative array) stores key-value pairs answering "what's the value for key k?". The key insight for interviews: the same ADT has two dominant implementations — hash-backed (unordered, expected O(1)) and tree-backed (ordered, O(log n)) — and choosing correctly is a design signal.

**Key terms**
*Set* — unique elements, membership testing. *Map/dictionary* — keys mapped to values, unique keys. *Ordered* (tree-backed) — iterates in sorted key order, O(log n) ops. *Unordered* (hash-backed) — no order guarantee, expected O(1) ops. *Multiset/bag* — allows duplicates, tracks counts. *Multimap* — one key maps to multiple values. *Insertion-ordered* — iterates in the order elements were added (a third flavor, distinct from sorted). *ADT vs data structure* — the interface vs the concrete implementation behind it.

**Core mechanics**
A map is the fundamental structure; a set is just a map whose values are irrelevant (a map from key to "present"). Both provide insert, delete/remove, and contains/lookup. Hash-backed versions compute a slot from the key's hash for expected O(1) operations but no ordering. Tree-backed versions (balanced BSTs) keep keys in sorted order, paying O(log n) per operation but enabling range queries, ordered iteration, and floor/ceiling. A multiset augments a map with counts (key to integer); a multimap augments values into collections (key to list/set of values).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 293" role="img" aria-label="The same five keys in a hash table, scattered, and in a search tree, sorted; the range 20 to 40 is highlighted in both" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Same keys, two implementations</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="95" y="50" text-anchor="middle">Hash-backed</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="292" y="50" text-anchor="middle">Tree-backed</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="60" y="60" width="70" height="22" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="95" y="75" text-anchor="middle"></text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="50" y="75" text-anchor="end">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="60" y="82" width="70" height="22" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="95" y="97" text-anchor="middle">50</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="50" y="97" text-anchor="end">1</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="60" y="104" width="70" height="22" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="95" y="119" text-anchor="middle">30</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="50" y="119" text-anchor="end">2</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="60" y="126" width="70" height="22" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="95" y="141" text-anchor="middle">10</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="50" y="141" text-anchor="end">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="60" y="148" width="70" height="22" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="95" y="163" text-anchor="middle"></text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="50" y="163" text-anchor="end">4</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="60" y="170" width="70" height="22" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="95" y="185" text-anchor="middle">40</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="50" y="185" text-anchor="end">5</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="60" y="192" width="70" height="22" rx="0"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="95" y="207" text-anchor="middle">20</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="50" y="207" text-anchor="end">6</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="282.4,93.5 259.6,120.5"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="301.6,93.5 324.4,120.5"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="241.6,144.4 224.4,169.6"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="342.4,144.4 359.6,169.6"/>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="292" cy="82" r="15"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="292" cy="82" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="292" y="86" text-anchor="middle">30</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="250" cy="132" r="15"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="250" cy="132" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="250" y="136" text-anchor="middle">20</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="334" cy="132" r="15"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="334" cy="132" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="334" y="136" text-anchor="middle">40</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="216" cy="182" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="216" y="186" text-anchor="middle">10</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="368" cy="182" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="368" y="186" text-anchor="middle">50</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="95" y="236" text-anchor="middle">O(1) expected</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="292" y="236" text-anchor="middle">O(log n)</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="200" y="262" text-anchor="middle">"Keys from 20 to 40"</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="95" y="282" text-anchor="middle">scattered: scan it all</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="292" y="282" text-anchor="middle">neighbours in sorted order</text>
</svg>
```

**Trade-offs**
Hash-backed wins on raw speed: expected O(1) vs O(log n), and it's the right default. Tree-backed wins whenever order matters — sorted iteration, "next key after x," range scans, or a hard worst-case bound (O(log n) guaranteed vs hash's O(n) tail). Hash sets need a good hash function and equality; tree sets need a comparator/ordering. Memory-wise, hash structures pay for empty slots to keep load factor low; trees pay for per-node pointers. Insertion-ordered maps add a bit of bookkeeping (a linked list threading the entries) on top of a hash table.

**Common confusions**
The biggest: assuming iteration order. A hash set's order is unspecified and can change across insertions or versions — relying on it is a classic bug. Conversely, people forget *ordered* has two meanings: sorted-by-key (tree) vs insertion-order (linked hash) — very different. Candidates also conflate the ADT with a structure ("a set is a hash table") — a set is an interface; the hash table is one implementation. And multiset vs set: needing counts (word frequencies) means a multiset/counter, not a plain set.

**Why interviewers ask**
Set/map selection is the everyday decision that reveals whether a candidate reasons about requirements. "Do you need order?" "Do you need range queries?" "Are duplicates counts or distinct values?" — the right answer picks the structure that matches, and the wrong one either over-pays (tree when hash suffices) or breaks (hash when order is required). It also probes standard-library fluency: knowing that Java's `TreeMap` is sorted while `HashMap` isn't, or that Python's `dict` is insertion-ordered, is exactly the practical knowledge interviewers want to confirm.

### What is the difference between an abstract data type and a data structure?

An abstract data type (ADT) is defined by its *behavior* — the operations it supports and their contracts — independent of how it's built. "Map" is an ADT: it promises insert, lookup, and delete on unique keys. A *data structure* is a concrete implementation of that behavior: a hash table and a red-black tree are two different data structures that both implement the map ADT. The distinction matters because it lets you reason about *what you need* (the interface) separately from *what it costs* (the implementation).

### What is a set and what are its core operations?

A set is a collection of unique elements with no duplicates, optimized for membership testing. Its core operations are `add(x)`, `remove(x)`, and `contains(x)` — all expected O(1) in a hash set. Sets also support the algebraic operations: union, intersection, and difference. The defining property is uniqueness: adding an element that's already present is a no-op. You reach for a set whenever the question is "have I seen this?" — deduplication, visited-tracking, membership filters.

### What is a map, and how does it relate to a set?

A map (dictionary, associative array) stores key-value pairs where each key is unique, and answers "what value is associated with key k?" in expected O(1). A set is essentially a map with no meaningful values — a map from element to "present." That's why many languages implement one in terms of the other (Java's `HashSet` is backed by a `HashMap` with a dummy value). The map is the more general structure; the set is the degenerate case where you only care about the keys.

### What's the difference between an ordered and an unordered map?

An unordered map is hash-backed: expected O(1) operations, no iteration-order guarantee. An ordered map is tree-backed (balanced BST): O(log n) operations, but keys iterate in sorted order and you get range queries, floor/ceiling, and min/max. The names in standard libraries reflect this: C++ `std::map` (ordered/tree) vs `std::unordered_map` (hash); Java `TreeMap` vs `HashMap`. Choose unordered by default for speed; choose ordered the moment sorted traversal or range operations are required.

### What is a multiset (bag), and when would you use one?

A multiset allows duplicate elements and tracks how many times each appears — effectively a map from element to count. You use it whenever you need frequencies rather than mere presence: word counts, character histograms for anagram checks, tallying occurrences. Python's `collections.Counter`, C++ `std::multiset`, and Java via `Map<T, Integer>` or Guava's `Multiset` all fill this role. The tell in a problem: "how many times" or "most frequent" means multiset/counter, not a plain set.

### What is a multimap, and how does it differ from a regular map?

A multimap maps a single key to *multiple* values, unlike a regular map where each key has exactly one value. Conceptually it's a map from key to a collection (list or set) of values. Use it for one-to-many relationships: an index from a word to all document IDs containing it, or from a phone area code to all its cities. You can hand-roll it as `Map<K, List<V>>`, or use `std::multimap`, Guava's `Multimap`, or Python's `defaultdict(list)`.

### Does a hash set guarantee any iteration order?

No — a plain hash set (or hash map) makes no ordering promise. Iteration order depends on hash values, table size, and insertion history, and can change when the table resizes or across language versions. Relying on it is a subtle, portability-breaking bug. If you need order you must pick the right variant: a *sorted* order needs a tree-backed set; a stable *insertion* order needs a linked-hash variant (Java's `LinkedHashSet`, or Python's `dict` which guarantees insertion order since 3.7).

### What's the difference between sorted order and insertion order?

Sorted order iterates by the keys' natural comparison (1, 2, 3... or "a", "b", "c") and requires a tree-backed structure or an explicit sort — O(log n) per op. Insertion order iterates in the sequence elements were *added*, regardless of value, and is provided by a hash table threaded with a linked list (O(1) ops, order preserved). They're completely different guarantees: Python's `dict` is insertion-ordered, Java's `TreeMap` is sorted, Java's `LinkedHashMap` is insertion-ordered. Confusing them is a common interview slip.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 236" role="img" aria-label="Keys added as 30, 10, 20 come back in that order from an insertion-ordered map and as 10, 20, 30 from a sorted map" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Insertion order is not sorted order</text>
  <text x="14" y="58" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Keys added, in time order</text>
  <rect x="190" y="40" width="42" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="211.0" y="58.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <rect x="256" y="40" width="42" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="277.0" y="58.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="232.0,54.0 249.0,54.0"/>
  <path d="M256.0,54.0L249.0,58.0L249.0,50.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="322" y="40" width="42" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="343.0" y="58.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="298.0,54.0 315.0,54.0"/>
  <path d="M322.0,54.0L315.0,58.0L315.0,50.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="14" y="106" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Insertion-ordered</text>
  <text x="14" y="122" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">dict, LinkedHashMap</text>
  <rect x="190" y="98" width="42" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="211.0" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <rect x="256" y="98" width="42" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="277.0" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="232.0,112.0 249.0,112.0"/>
  <path d="M256.0,112.0L249.0,116.0L249.0,108.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="322" y="98" width="42" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="343.0" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="298.0,112.0 315.0,112.0"/>
  <path d="M322.0,112.0L315.0,116.0L315.0,108.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="14" y="164" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Sorted by key</text>
  <text x="14" y="180" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">TreeMap</text>
  <rect x="190" y="156" width="42" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="211.0" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <rect x="256" y="156" width="42" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="277.0" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="232.0,170.0 249.0,170.0"/>
  <path d="M256.0,170.0L249.0,174.0L249.0,166.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="322" y="156" width="42" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="343.0" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="298.0,170.0 315.0,170.0"/>
  <path d="M322.0,170.0L315.0,174.0L315.0,166.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="200" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Linked hash table: O(1) per operation.</text>
  <text x="200" y="228" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Balanced tree: O(log n) per operation.</text>
</svg>
```

### When should you use a tree-backed set/map instead of a hash-backed one?

Use tree-backed whenever you need any of: sorted iteration, range queries ("all keys in [a, b]"), nearest-key lookups (floor/ceiling/successor/predecessor), min/max in O(log n), or a guaranteed O(log n) worst case instead of hash's probabilistic O(1) with an O(n) tail. If you need none of those — just point lookups and membership — use hash-backed for the faster average performance. The one-line heuristic: "Do I ever need these in order, or ask for a range?" Yes to tree, no to hash.

### How do you compute set union, intersection, and difference, and what do they cost?

Union combines all unique elements of both sets; intersection keeps only elements in both; difference keeps elements in the first but not the second. With hash sets, each is O(|A| + |B|): iterate one set, probe the other in O(1) per element. A key optimization for intersection: iterate the *smaller* set and probe the larger, so cost is O(min(|A|, |B|)). With sorted (tree) sets, you can merge in a single linear pass over both, which also yields the result in sorted order.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 236" role="img" aria-label="Each of the three elements of the small set is looked up in the large hash set of eight; two are found" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Intersection: walk small, probe large</text>
  <text x="14" y="44" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">A, 3 elements: iterate</text>
  <text x="224" y="44" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">B, 8 elements: probe</text>
  <rect x="234" y="54" width="64" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="266.0" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="298" y="54" width="64" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="330.0" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">31</text>
  <rect x="234" y="86" width="64" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="266.0" y="106.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">17</text>
  <rect x="298" y="86" width="64" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="330.0" y="106.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <rect x="234" y="118" width="64" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="266.0" y="138.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">23</text>
  <rect x="298" y="118" width="64" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="330.0" y="138.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <rect x="234" y="150" width="64" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="266.0" y="170.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">12</text>
  <rect x="298" y="150" width="64" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="330.0" y="170.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <rect x="20" y="56" width="44" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="42.0" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="64.0,70.0 227.0,70.0"/>
  <path d="M234.0,70.0L227.0,74.0L227.0,66.0Z" fill="var(--accent)"/>
  <text x="145" y="64" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">in B: keep</text>
  <rect x="20" y="88" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="42.0" y="106.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="64.0,102.0 227.0,102.0"/>
  <path d="M234.0,102.0L227.0,106.0L227.0,98.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="145" y="96" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">not in B: drop</text>
  <rect x="20" y="120" width="44" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="42.0" y="138.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">23</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="64.0,134.0 227.0,134.0"/>
  <path d="M234.0,134.0L227.0,138.0L227.0,130.0Z" fill="var(--accent)"/>
  <text x="145" y="128" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">in B: keep</text>
  <text x="200" y="208" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">A ∩ B = {4, 23}</text>
  <text x="200" y="228" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3 lookups instead of 8: O(min(|A|, |B|))</text>
</svg>
```

### How does a set help you detect duplicates or cycles?

For duplicates: iterate the collection, and for each element try to add it to a set — if `add` reports it was already present (or `contains` is true), you've found a duplicate, all in O(n). For cycle detection (e.g. in a linked list or graph traversal), track *visited* nodes in a set; if you reach a node already in the set, there's a cycle. Both exploit the set's O(1) membership test to replace what would otherwise be an O(n^2) nested scan.

### Why can't you use a mutable object as a key safely?

A hash-backed map places a key by its hash and finds it by re-computing that hash. If you mutate a field that participates in the key's hash/equality after insertion, its hash changes — but the entry stays in the old bucket, now unreachable: lookups compute the *new* bucket and find nothing. In a tree-backed map, mutating a field used by the comparator breaks the sort invariant, corrupting the tree. The rule: keys must be immutable (or at least, the fields used for hashing/comparison must never change while it's a key).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 276" role="img" aria-label="An entry stored in bucket 3 becomes unreachable after its key changes, because the lookup now goes to bucket 6" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">The key changed, the entry stayed put</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1. Insert: hash says bucket 3</text>
  <rect x="24" y="88" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="46.0" y="131" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="68" y="88" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="90.0" y="131" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="112" y="88" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="134.0" y="131" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="156" y="88" width="44" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="178.0" y="106.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">entry</text>
  <text x="178.0" y="131" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="200" y="88" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="222.0" y="131" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <rect x="244" y="88" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="266.0" y="131" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <rect x="288" y="88" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="310.0" y="131" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <rect x="332" y="88" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="354.0" y="131" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="178.0,66.0 178.0,81.0"/>
  <path d="M178.0,88.0L174.0,81.0L182.0,81.0Z" fill="var(--accent)"/>
  <text x="178.0" y="60" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">put</text>
  <text x="14" y="162" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">2. A hashed field changes: hash says bucket 6</text>
  <rect x="24" y="208" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="46.0" y="251" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="68" y="208" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="90.0" y="251" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="112" y="208" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="134.0" y="251" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="156" y="208" width="44" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="178.0" y="226.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">entry</text>
  <text x="178.0" y="251" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="200" y="208" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="222.0" y="251" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <rect x="244" y="208" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="266.0" y="251" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <rect x="288" y="208" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="310.0" y="251" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <rect x="332" y="208" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="354.0" y="251" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="310.0,186.0 310.0,201.0"/>
  <path d="M310.0,208.0L306.0,201.0L314.0,201.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="310.0" y="180" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">get: empty</text>
  <text x="200" y="268" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Still in bucket 3, but no lookup goes there.</text>
</svg>
```

### What standard-library types map to these ADTs across languages?

Java: `HashMap`/`HashSet` (hash), `TreeMap`/`TreeSet` (sorted), `LinkedHashMap`/`LinkedHashSet` (insertion-ordered). C++: `std::unordered_map`/`unordered_set` (hash) vs `std::map`/`std::set` (sorted, tree), plus `multimap`/`multiset`. Python: `dict`/`set` (hash, and `dict` is insertion-ordered), `collections.Counter` (multiset), `collections.defaultdict` (easy multimap); no built-in sorted map (use `sortedcontainers` or a heap). Knowing this mapping cold is exactly the fluency interviewers check.

### How would you implement a sorted map if your language only has a hash map?

Options depend on the access pattern. If you build once and query many times, keep a hash map for O(1) lookups plus a sorted array (or maintain keys in a separate sorted structure) for range/ordered access. For dynamic inserts with ordered queries, use a balanced BST library (Java's `TreeMap`, Python's `sortedcontainers.SortedDict`, or a skip list). If you only need the top-k or repeated min/max, a heap may suffice instead of a full sorted map. The point: match the auxiliary structure to which ordered operations you actually need.

### What's the interview tell that you should reach for a set or map?

Watch for these phrases: "seen before," "unique," "duplicate," "count of," "look up by," "group by," "have we already." Any O(n^2) brute force that repeatedly *searches* a collection is usually a set/map waiting to happen — replace the inner scan with an O(1) membership or lookup to collapse it to O(n). "How many times" points to a multiset/counter; "all the values for this key" points to a multimap; "in sorted order" or "range" points to a tree-backed variant.

## Trees & Traversals

### Summary

**What this topic covers**
A tree is a hierarchical, connected, acyclic structure of nodes with parent-child relationships — one root, no cycles, exactly one path between any two nodes. This topic covers the vocabulary (root, leaf, height, depth), the shapes (binary, complete, balanced), how trees are stored (pointers vs arrays), and the four canonical traversals (pre-order, in-order, post-order, level-order). Trees are the backbone of BSTs, heaps, tries, parsers, and file systems, so the traversals here are reused everywhere.

**Key terms**
*Root* — the top node, no parent. *Leaf* — a node with no children. *Internal node* — has at least one child. *Edge* — a parent-child link. *Depth* of a node — edges from the root to it (root is depth 0). *Height* of a node — edges on the longest path down to a leaf (a leaf has height 0); tree height is the root's height. *Subtree* — a node plus all its descendants. *Binary tree* — at most two children per node. *n-ary* — up to n children.

**Core mechanics**
Each node holds a value and references to its children (and sometimes its parent). Pointer representation is a node object with `left`/`right` fields (or a children list for n-ary) — flexible, the default. Array representation stores nodes at computed indices: for a node at index `i` (0-based), children are at `2i+1` and `2i+2`, parent at `(i-1)/2` — compact and cache-friendly but wasteful unless the tree is nearly complete (this is exactly how heaps are stored). Traversals are the fundamental operations: DFS (pre/in/post-order) goes deep via recursion or an explicit stack; BFS (level-order) goes wide via a queue. Every traversal visits all `n` nodes once, so all are O(n) time.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 342" role="img" aria-label="A seven node binary tree and its pre-order, in-order, post-order and level-order sequences with the root highlighted" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Four orders, one tree</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="186.5,68.6 123.5,99.4"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="213.5,68.6 276.5,99.4"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="99.9,117.1 76.1,142.9"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="120.1,117.1 143.9,142.9"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="279.9,117.1 256.1,142.9"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="300.1,117.1 323.9,142.9"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="200" cy="62" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="66" text-anchor="middle">A</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="110" cy="106" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="110" y="110" text-anchor="middle">B</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="290" cy="106" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="290" y="110" text-anchor="middle">C</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="66" cy="154" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="66" y="158" text-anchor="middle">D</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="154" cy="154" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="154" y="158" text-anchor="middle">E</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="246" cy="154" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="246" y="158" text-anchor="middle">F</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="334" cy="154" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="334" y="158" text-anchor="middle">G</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="10" y="202" text-anchor="start">Pre-order</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="92" y="186" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="104" y="202" text-anchor="middle">A</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="118" y="186" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="130" y="202" text-anchor="middle">B</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="144" y="186" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="156" y="202" text-anchor="middle">D</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="170" y="186" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="182" y="202" text-anchor="middle">E</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="196" y="186" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="208" y="202" text-anchor="middle">C</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="222" y="186" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="234" y="202" text-anchor="middle">F</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="248" y="186" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="260" y="202" text-anchor="middle">G</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="282" y="202" text-anchor="start">node first</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="10" y="230" text-anchor="start">In-order</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="92" y="214" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="104" y="230" text-anchor="middle">D</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="118" y="214" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="130" y="230" text-anchor="middle">B</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="144" y="214" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="156" y="230" text-anchor="middle">E</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="170" y="214" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="182" y="230" text-anchor="middle">A</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="196" y="214" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="208" y="230" text-anchor="middle">F</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="222" y="214" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="234" y="230" text-anchor="middle">C</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="248" y="214" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="260" y="230" text-anchor="middle">G</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="282" y="230" text-anchor="start">left, node, right</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="10" y="258" text-anchor="start">Post-order</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="92" y="242" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="104" y="258" text-anchor="middle">D</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="118" y="242" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="130" y="258" text-anchor="middle">E</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="144" y="242" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="156" y="258" text-anchor="middle">B</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="170" y="242" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="182" y="258" text-anchor="middle">F</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="196" y="242" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="208" y="258" text-anchor="middle">G</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="222" y="242" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="234" y="258" text-anchor="middle">C</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="248" y="242" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="260" y="258" text-anchor="middle">A</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="282" y="258" text-anchor="start">children first</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="10" y="286" text-anchor="start">Level-order</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="92" y="270" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="104" y="286" text-anchor="middle">A</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="118" y="270" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="130" y="286" text-anchor="middle">B</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="144" y="270" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="156" y="286" text-anchor="middle">C</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="170" y="270" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="182" y="286" text-anchor="middle">D</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="196" y="270" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="208" y="286" text-anchor="middle">E</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="222" y="270" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="234" y="286" text-anchor="middle">F</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="248" y="270" width="24" height="23" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="260" y="286" text-anchor="middle">G</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="282" y="286" text-anchor="start">uses a queue</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="316" text-anchor="middle">Only the moment you visit a node changes. In-order</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="331" text-anchor="middle">comes out sorted only on a binary search tree.</text>
</svg>
```

**Trade-offs**
Pointer representation handles arbitrary, sparse, changing trees but costs a pointer dereference per step (poor locality) and per-node allocation overhead. Array representation is compact and cache-friendly with no pointers, but only efficient for complete/near-complete trees — a sparse tree wastes exponential space on absent nodes. For traversal, recursion is clean but uses O(h) stack space and can overflow on a deep (skewed) tree; an explicit stack/queue moves that to the heap and avoids the crash. DFS uses O(h) memory; BFS uses O(w) where `w` is the max width — for a balanced tree the bottom level holds ~n/2 nodes, so BFS can cost O(n) memory.

**Common confusions**
Height vs depth is the perennial mix-up: depth counts *down from the root*, height counts *up from the leaves*. Off-by-one on whether these count nodes or edges (both conventions exist — state yours). "Complete" vs "full" vs "perfect" get muddled: *full* = every node has 0 or 2 children; *complete* = all levels filled except possibly the last, which fills left-to-right; *perfect* = all levels completely full. And a big one: in-order traversal only yields *sorted* output for a binary *search* tree, not for any binary tree.

**Why interviewers ask**
Trees test recursion fluency — the ability to define an operation in terms of its subtrees is a core skill, and traversals are the cleanest possible exercise in it. Knowing which traversal to reach for (in-order for sorted BST output, level-order for shortest-path-by-depth or level grouping, post-order for computing something about a node from its children, like heights or deletions) shows a candidate can match a tool to a shape. The recursive-vs-iterative follow-up probes whether they understand the call stack, and balance questions set up the entire BST/AVL/red-black discussion.

### What defines a tree, and how is it different from a general graph?

A tree is a connected, acyclic graph with a designated root, giving it a hierarchy of parent-child relationships. The defining properties: exactly one root (no parent), every other node has exactly one parent, there are no cycles, and there's exactly one path between any two nodes. A tree with `n` nodes always has exactly `n-1` edges. A general graph can have cycles, multiple paths, disconnected components, and no notion of "root" — the tree is the special, constrained case.

### What's the difference between the height and the depth of a node?

Depth measures *downward from the root*: it's the number of edges from the root to the node, so the root has depth 0. Height measures *upward from the leaves*: it's the number of edges on the longest path from the node down to a leaf, so every leaf has height 0. The height of the *tree* is the height of its root (equivalently, the maximum depth of any node). They're mirror concepts — easy to swap under pressure, so define which you mean.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 268" role="img" aria-label="A tree with the depth of each level on the left and the height of each node beside it; node B has depth 1 and height 2" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Depth counts down, height counts up</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="219.7,61.9 175.3,96.1"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="240.8,61.2 294.2,96.8"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="156.9,114.2 133.1,143.8"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="173.7,113.7 201.3,144.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="313.1,114.2 336.9,143.8"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="119.2,165.6 105.8,192.4"/>
  <circle cx="230" cy="54" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="230" y="58.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <circle cx="165" cy="104" r="13" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="165" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <circle cx="305" cy="104" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="305" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <circle cx="125" cy="154" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="125" y="158.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <circle cx="210" cy="154" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="210" y="158.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <circle cx="345" cy="154" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="345" y="158.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">F</text>
  <circle cx="100" cy="204" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="100" y="208.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">G</text>
  <text x="248" y="58" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">h 3</text>
  <text x="183" y="108" text-anchor="start" font-size="11.5" fill="var(--accent)">h 2</text>
  <text x="323" y="108" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">h 1</text>
  <text x="143" y="158" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">h 1</text>
  <text x="228" y="158" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">h 0</text>
  <text x="363" y="158" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">h 0</text>
  <text x="118" y="208" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">h 0</text>
  <text x="14" y="58" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">depth 0</text>
  <text x="14" y="108" text-anchor="start" font-size="11.5" fill="var(--accent)">depth 1</text>
  <text x="14" y="158" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">depth 2</text>
  <text x="14" y="208" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">depth 3</text>
  <text x="200" y="242" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">B: one edge up to the root, so depth 1.</text>
  <text x="200" y="258" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Two edges down to its deepest leaf, so height 2.</text>
</svg>
```

### What are a root, a leaf, and an internal node?

The root is the single topmost node with no parent — the entry point to the tree. A leaf (or external node) is a node with no children — the bottom of a branch. An internal node is any node with at least one child, i.e. everything that isn't a leaf. In a non-empty tree there's always exactly one root; a tree can be a single node that is simultaneously the root and a leaf.

### What's the difference between a full, complete, and perfect binary tree?

*Full* (a.k.a. proper): every node has either 0 or 2 children — no node has exactly one child. *Complete*: every level is completely filled except possibly the last, and the last level is filled left-to-right with no gaps (this is the shape heaps require). *Perfect*: every internal node has two children *and* all leaves are at the same depth — every level is completely full, giving exactly `2^(h+1) - 1` nodes. Perfect implies both complete and full; the converses don't hold.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 206" role="img" aria-label="Three binary trees: one full but not complete, one complete but not full, one perfect" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Full, complete, perfect</text>
  <text x="68" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Full</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="62.4,79.1 43.6,102.9"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="73.6,79.1 92.4,102.9"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="94.7,118.4 86.3,139.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="101.3,118.4 109.7,139.6"/>
  <circle cx="68" cy="72" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="38" cy="110" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="98" cy="110" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="83" cy="148" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="113" cy="148" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="68" y="178" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0 or 2 children</text>
  <text x="68" y="194" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">not complete: gap</text>
  <text x="200" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Complete</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="194.4,79.1 175.6,102.9"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="205.6,79.1 224.4,102.9"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="166.7,118.4 158.3,139.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="173.3,118.4 181.7,139.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="226.7,118.4 218.3,139.6"/>
  <circle cx="200" cy="72" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="170" cy="110" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="230" cy="110" r="9" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="155" cy="148" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="185" cy="148" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="215" cy="148" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="200" y="178" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">fills left to right</text>
  <text x="200" y="194" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">not full: 1 child</text>
  <text x="332" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Perfect</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="326.4,79.1 307.6,102.9"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="337.6,79.1 356.4,102.9"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="298.7,118.4 290.3,139.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="305.3,118.4 313.7,139.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="358.7,118.4 350.3,139.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="365.3,118.4 373.7,139.6"/>
  <circle cx="332" cy="72" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="302" cy="110" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="362" cy="110" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="287" cy="148" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="317" cy="148" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="347" cy="148" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="377" cy="148" r="9" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="332" y="178" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">every level full</text>
  <text x="332" y="194" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">both of the others</text>
  <circle cx="23" cy="148" r="9" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3 3"/>
  <circle cx="53" cy="148" r="9" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3 3"/>
</svg>
```

### What does it mean for a tree to be balanced, and why does it matter?

A tree is balanced when its height stays O(log n) — no root-to-leaf path is dramatically longer than another (the exact rule varies: AVL bounds sibling subtree heights within 1; red-black uses color invariants). It matters because tree operations cost O(h): on a balanced tree that's O(log n), but on a degenerate tree that's collapsed into a linked list (insert sorted data into a naive BST), h = n and every operation degrades to O(n). Self-balancing trees (AVL, red-black) exist precisely to guarantee that O(log n) bound.

### How does the array representation of a tree work?

You store node values in a flat array by position, using index arithmetic instead of pointers. For a node at 0-based index `i`: its left child is at `2i+1`, right child at `2i+2`, and parent at `(i-1)/2` (integer division). This is exactly how binary heaps are stored. It's compact (no pointer overhead) and cache-friendly (nodes are contiguous), but it only works well for complete trees — a sparse or skewed tree leaves huge gaps of unused slots, wasting up to exponential space.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 306" role="img" aria-label="Four nodes as a complete tree use four array slots; as a chain to the right they need fifteen" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Gaps in the tree are gaps in the array</text>
  <text x="14" y="44" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Complete: 4 nodes, 4 slots</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="292.1,55.7 272.9,74.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="307.9,55.7 327.1,74.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="259.4,91.5 250.6,106.5"/>
  <circle cx="300" cy="48" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="300" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <circle cx="265" cy="82" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="265" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <circle cx="335" cy="82" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="335" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <circle cx="245" cy="116" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="245" y="120.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="20" y="70" width="24" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="32.0" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <text x="32" y="108" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="44" y="70" width="24" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="56.0" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="56" y="108" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="68" y="70" width="24" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="80.0" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="80" y="108" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="92" y="70" width="24" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="104.0" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <text x="104" y="108" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="14" y="158" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Chain to the right: 4 nodes, 15 slots</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="100.8,178.3 139.2,186.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="160.8,191.3 199.2,199.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="220.8,204.3 259.2,212.7"/>
  <circle cx="90" cy="176" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="90" y="180.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <circle cx="150" cy="189" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="150" y="193.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <circle cx="210" cy="202" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="210" y="206.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <circle cx="270" cy="215" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="270" y="219.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="20" y="238" width="24" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="32.0" y="254.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <text x="32" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="44" y="238" width="24" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="56" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="68" y="238" width="24" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="80.0" y="254.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="80" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="92" y="238" width="24" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="104" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="116" y="238" width="24" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="128" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">4</text>
  <rect x="140" y="238" width="24" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="152" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">5</text>
  <rect x="164" y="238" width="24" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="176.0" y="254.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="176" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">6</text>
  <rect x="188" y="238" width="24" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="200" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="212" y="238" width="24" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="224" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">8</text>
  <rect x="236" y="238" width="24" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="248" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">9</text>
  <rect x="260" y="238" width="24" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="272" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">10</text>
  <rect x="284" y="238" width="24" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="296" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">11</text>
  <rect x="308" y="238" width="24" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="320" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">12</text>
  <rect x="332" y="238" width="24" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="344" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">13</text>
  <rect x="356" y="238" width="24" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="368.0" y="254.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <text x="368" y="276" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">14</text>
  <text x="200" y="298" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Children of index i sit at 2i+1 and 2i+2.</text>
</svg>
```

### When would you use pointer representation over array representation?

Use pointers (node objects with `left`/`right`/child references) for any tree that is sparse, unbalanced, or changes shape a lot — BSTs, tries, parse trees, general n-ary trees. Pointers handle arbitrary structure with space proportional to the actual node count. Use the array representation only when the tree is complete or nearly so, like a heap, where the index arithmetic is cheap and the contiguous layout gives cache wins. Rule of thumb: array for complete/heap-shaped, pointers for everything else.

### What are the three depth-first traversals and how do they differ?

All three visit a node and recurse on both subtrees; they differ in *when* the node itself is processed relative to its children. *Pre-order*: node, then left subtree, then right (root first — good for copying/serializing a tree). *In-order*: left, node, right (for a BST this yields sorted order). *Post-order*: left, right, then node (children processed before the parent — good for deletions and computing a node's value from its children, like heights). "Pre/in/post" refers to where the *root* falls in the sequence.

### Why does in-order traversal of a BST produce sorted output?

Because a BST's invariant is that everything in a node's left subtree is smaller than the node, and everything in its right subtree is larger. In-order traversal visits *left subtree, then node, then right subtree* — so it emits all smaller values, then the node, then all larger values, recursively at every level. The result is a fully sorted ascending sequence. Note this is specific to binary *search* trees; in-order on an arbitrary binary tree yields no meaningful order.

### What is level-order traversal and how do you implement it?

Level-order (breadth-first) visits nodes level by level, top to bottom, left to right. You implement it with a queue: enqueue the root, then repeatedly dequeue a node, process it, and enqueue its children. To process one level at a time (e.g. to build a list-per-level), record the queue's size at the start of each iteration and dequeue exactly that many nodes before moving on. It's the go-to for "shortest path by number of edges," "nodes at each depth," and level-grouping problems.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 226" role="img" aria-label="A six node tree and the contents of the queue at the start of each pass, which is exactly one level" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Level-order: one queue, one level per pass</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="81.9,82.2 58.1,111.8"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="98.1,82.2 121.9,111.8"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="44.4,133.7 31.6,160.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="55.6,133.7 68.4,160.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="135.6,133.7 148.4,160.3"/>
  <circle cx="90" cy="72" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="90" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <circle cx="50" cy="122" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="50" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <circle cx="130" cy="122" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="130" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <circle cx="26" cy="172" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="26" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <circle cx="74" cy="172" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="74" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <circle cx="154" cy="172" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="154" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">F</text>
  <text x="200" y="44" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Queue as a pass starts</text>
  <rect x="200" y="58" width="30" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="215.0" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <text x="300" y="76" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">level_size 1</text>
  <rect x="200" y="108" width="30" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="215.0" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="230" y="108" width="30" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="245.0" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="300" y="126" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">level_size 2</text>
  <rect x="200" y="158" width="30" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="215.0" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="230" y="158" width="30" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="245.0" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <rect x="260" y="158" width="30" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="275.0" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">F</text>
  <text x="300" y="176" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">level_size 3</text>
  <text x="200" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Take out level_size nodes; their children are the next pass.</text>
</svg>
```

```text
queue = [root]
while queue not empty:
    level_size = len(queue)
    for i in range(level_size):
        node = queue.dequeue()
        visit(node)
        if node.left:  queue.enqueue(node.left)
        if node.right: queue.enqueue(node.right)
```

### How do you convert a recursive traversal to an iterative one?

You simulate the call stack explicitly. For DFS, replace recursion with an explicit stack: push the root, then loop — pop a node, process it, and push its children (in reverse of the order you want to visit them, since a stack is LIFO). Pre-order is the most direct. In-order and post-order iterative versions are trickier because you must track whether you've already descended into the left subtree, often using a "last visited" pointer or pushing nodes twice. For BFS you use a queue instead of a stack — that's the only difference from iterative DFS.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 254" role="img" aria-label="A five node tree and the explicit stack after each pop; the right child is pushed first so the left one is popped first" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Pre-order with your own stack</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="76.7,94.8 57.3,123.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="91.3,94.8 110.7,123.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="44.4,145.7 31.6,172.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="55.6,145.7 68.4,172.3"/>
  <circle cx="84" cy="84" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="84" y="88.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <circle cx="50" cy="134" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="50" y="138.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <circle cx="118" cy="134" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="118" y="138.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <circle cx="26" cy="184" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="26" y="188.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <circle cx="74" cy="184" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="74" y="188.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <text x="190" y="46" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Pop</text>
  <text x="226" y="46" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Stack after its pushes</text>
  <circle cx="190" cy="69" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="190" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="226" y="56" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="241.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <rect x="256" y="56" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="271.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <circle cx="190" cy="101" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="190" y="105.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="226" y="88" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="241.0" y="105.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <rect x="256" y="88" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="271.0" y="105.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <rect x="286" y="88" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="301.0" y="105.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <circle cx="190" cy="133" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="190" y="137.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="226" y="120" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="241.0" y="137.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <rect x="256" y="120" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="271.0" y="137.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <circle cx="190" cy="165" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="190" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <rect x="226" y="152" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="241.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <circle cx="190" cy="197" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="190" y="201.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="226" y="201" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">empty: done</text>
  <text x="376" y="74" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">top: right</text>
  <text x="200" y="230" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Push right, then left: the stack is last in, first out,</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">so the left child comes off first.</text>
</svg>
```

### When would you choose iterative traversal over recursive?

Choose iterative when the tree can be deep enough to overflow the call stack — a skewed tree of height n means n stack frames, and languages without tail-call optimization (Python, Java) will crash on inputs of ~10^4–10^5 depth. Iterative moves that memory to an explicit heap-allocated stack you control, avoiding the overflow. You might also prefer iterative when you need to pause/resume traversal or have fine control over the order. Otherwise, recursion is cleaner and clearer — use it as the default and reach for iterative when depth is a real risk.

### What are the space complexities of DFS versus BFS on a tree?

DFS uses O(h) auxiliary space, where h is the tree height — the recursion (or explicit stack) only holds the current root-to-node path. For a balanced tree that's O(log n); for a skewed tree it's O(n). BFS uses O(w) space, where w is the maximum width — the queue holds an entire level at its widest. For a balanced binary tree the last level holds ~n/2 nodes, so BFS is O(n). The practical takeaway: on a wide, balanced tree DFS is far more memory-efficient; on a deep, skewed tree BFS avoids the deep call stack.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 206" role="img" aria-label="On a balanced tree of fifteen nodes, DFS holds one root-to-leaf path of four nodes while BFS holds the bottom level of eight" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">What each search holds in memory</text>
  <text x="102" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">DFS: one path</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="95.3,70.4 62.7,91.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="108.7,70.4 141.3,91.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="51.1,102.3 37.9,119.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="60.9,102.3 74.1,119.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="143.1,102.3 129.9,119.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="152.9,102.3 166.1,119.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="30.1,133.5 24.4,148.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="35.9,133.5 41.6,148.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="76.1,133.5 70.4,148.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="81.9,133.5 87.6,148.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="122.1,133.5 116.4,148.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="127.9,133.5 133.6,148.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="168.1,133.5 162.4,148.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="173.9,133.5 179.6,148.5"/>
  <circle cx="102.0" cy="66" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="56.0" cy="96" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="148.0" cy="96" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="33.0" cy="126" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="79.0" cy="126" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="125.0" cy="126" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="171.0" cy="126" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="21.5" cy="156" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="44.5" cy="156" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="67.5" cy="156" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="90.5" cy="156" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="113.5" cy="156" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="136.5" cy="156" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="159.5" cy="156" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="182.5" cy="156" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="102" y="180" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4 nodes at most</text>
  <text x="102" y="196" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">O(h)</text>
  <text x="298" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">BFS: one level</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="291.3,70.4 258.7,91.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="304.7,70.4 337.3,91.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="247.1,102.3 233.9,119.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="256.9,102.3 270.1,119.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="339.1,102.3 325.9,119.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="348.9,102.3 362.1,119.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="226.1,133.5 220.4,148.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="231.9,133.5 237.6,148.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="272.1,133.5 266.4,148.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="277.9,133.5 283.6,148.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="318.1,133.5 312.4,148.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="323.9,133.5 329.6,148.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="364.1,133.5 358.4,148.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="369.9,133.5 375.6,148.5"/>
  <circle cx="298.0" cy="66" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="252.0" cy="96" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="344.0" cy="96" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="229.0" cy="126" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="275.0" cy="126" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="321.0" cy="126" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="367.0" cy="126" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="217.5" cy="156" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="240.5" cy="156" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="263.5" cy="156" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="286.5" cy="156" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="309.5" cy="156" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="332.5" cy="156" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="355.5" cy="156" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="378.5" cy="156" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="298" y="180" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">8 nodes at most</text>
  <text x="298" y="196" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">O(w)</text>
</svg>
```

### How do you compute the height of a binary tree?

Recursively, via post-order logic: a node's height is 1 plus the max of its children's heights, with an empty subtree contributing a height of -1 (so a leaf comes out to height 0, counting edges) or 0 (if you count nodes). You must compute both children's heights *before* the node's, which is exactly post-order. It's O(n) time (every node visited once) and O(h) stack space.

```python
def height(node):
    if node is None:
        return -1          # empty subtree; use 0 to count nodes
    return 1 + max(height(node.left), height(node.right))
```

### How do you choose which traversal to use for a given problem?

Match the traversal to what you need. Need values in sorted order from a BST, or the k-th smallest? *In-order*. Need to serialize, clone, or explore a tree top-down (prefix expression, directory listing)? *Pre-order*. Need to compute a property of a node from its children, or delete/free a tree safely, or evaluate a postfix expression? *Post-order* (children before parent). Need shortest path by depth, level-by-level grouping, or the nodes nearest the root first? *Level-order (BFS)*. The processing order you require dictates the traversal.

### What's the difference between a binary tree and an n-ary tree, and how does representation change?

A binary tree caps each node at two children (`left`, `right`); an n-ary tree allows any number, so each node holds a *list* (or map) of children instead of fixed fields. The traversals generalize: pre-order and post-order extend naturally (visit node before/after iterating its child list), and BFS is unchanged. In-order has no clean meaning for n-ary trees since "the node" has no single left/right split. Tries and file-system trees are common n-ary examples; the children-list representation is standard since the branching factor varies per node.

## Binary Search Trees

### Summary

**What this topic covers**
A binary search tree (BST) is a binary tree where every node's key is greater than all keys in its left subtree and less than all keys in its right subtree. That single ordering invariant, applied recursively, turns a tree into a searchable dictionary: at each node you compare, then descend left or right, halving the search space when the tree is balanced. The mental model is "binary search made into a linked structure" — the same divide-and-conquer as binary search on a sorted array, but with O(log n) insert and delete because you re-link pointers instead of shifting elements.

**Key terms**
*BST invariant* — for every node, `left subtree keys < node key < right subtree keys`. *In-order traversal* — visit left, node, right; on a BST this yields keys in sorted ascending order. *Height* — longest root-to-leaf path in edges; determines operation cost. *Successor* — the next-larger key (leftmost node of the right subtree, or an ancestor). *Predecessor* — the next-smaller key. *Degenerate tree* — a BST shaped like a linked list, height O(n). *Leaf* — node with no children.

**Core mechanics**
Search, insert, and delete all follow the same descent: compare the target to the current node and go left if smaller, right if larger. Search returns the node or falls off the bottom. Insert descends to the empty slot where the key belongs and hangs a new leaf there. Delete has three cases: a leaf is simply removed; a node with one child is replaced by that child; a node with two children is replaced by its in-order successor (the smallest key in its right subtree), which by construction has at most one child and can be spliced out cleanly. Every operation costs O(h) where h is the height — O(log n) if balanced, O(n) if degenerate. Nothing in a plain BST enforces balance; the shape is a pure artifact of insertion order.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 314" role="img" aria-label="The keys 1 to 7 inserted in a mixed order give a tree of height 2; inserted in sorted order they give a chain of height 6; the path to 7 is highlighted" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Same keys, different insert order</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="105" y="50" text-anchor="middle">4, 2, 6, 1, 3, 5, 7</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="310" y="50" text-anchor="middle">1, 2, 3, 4, 5, 6, 7</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="95.4,86.8 64.6,115.2"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="48.6,135.3 34.4,160.7"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="61.4,135.3 75.6,160.7"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="148.6,135.3 134.4,160.7"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="114.6,86.8 145.4,115.2"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="161.4,135.3 175.6,160.7"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="105" cy="78" r="13"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="105" y="82" text-anchor="middle">4</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="55" cy="124" r="13"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="55" y="128" text-anchor="middle">2</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="155" cy="124" r="13"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="155" y="128" text-anchor="middle">6</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="28" cy="172" r="13"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="28" y="176" text-anchor="middle">1</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="82" cy="172" r="13"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="82" y="176" text-anchor="middle">3</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="128" cy="172" r="13"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="128" y="176" text-anchor="middle">5</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="182" cy="172" r="13"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="182" y="176" text-anchor="middle">7</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="230.3,82 238.7,92"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="255.3,112 263.7,122"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="280.3,142 288.7,152"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="305.3,172 313.7,182"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="330.3,202 338.7,212"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="355.3,232 363.7,242"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="222" cy="72" r="13"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="222" y="76" text-anchor="middle">1</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="247" cy="102" r="13"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="247" y="106" text-anchor="middle">2</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="272" cy="132" r="13"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="272" y="136" text-anchor="middle">3</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="297" cy="162" r="13"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="297" y="166" text-anchor="middle">4</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="322" cy="192" r="13"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="322" y="196" text-anchor="middle">5</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="347" cy="222" r="13"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="347" y="226" text-anchor="middle">6</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="372" cy="252" r="13"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="372" y="256" text-anchor="middle">7</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="105" y="214" text-anchor="middle">find 7: 3 comparisons</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="105" y="229" text-anchor="middle">height 2, O(log n)</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="284" y="214" text-anchor="middle">find 7: 7</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="284" y="229" text-anchor="middle">comparisons</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="284" y="246" text-anchor="middle">height 6, O(n)</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="288" text-anchor="middle">A plain BST does nothing to keep its shape: sorted</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="303" text-anchor="middle">input turns it into a linked list.</text>
</svg>
```

**Trade-offs**
Versus a hash table: a BST is slower for pure point lookups (O(log n) vs O(1) average) but keeps keys *ordered*, so it gives you range queries, min/max, successor/predecessor, and sorted iteration for free — a hash table gives you none of those. Versus a sorted array: the array is more cache-friendly and supports binary search in O(log n), but insert/delete cost O(n) from shifting, while a balanced BST does them in O(log n). The BST's Achilles' heel is that its guarantees are only "if balanced" — an unbalanced BST is strictly worse than both alternatives.

**Common confusions**
The classic mistake is thinking a BST is *inherently* O(log n) — it is not; a plain BST degenerates to O(n) on sorted or nearly-sorted input, which is a common real-world case. Another is confusing the BST invariant (a global ordering across whole subtrees) with the heap invariant (only parent-vs-child, no left/right ordering) — they are different structures for different jobs. Candidates also botch two-child deletion, forgetting that you must promote the successor's *value* and then delete the successor node, not just unlink the target.

**Why interviewers ask**
BSTs are the canonical test of recursive thinking and invariant reasoning. Asking you to validate a BST, find the k-th smallest, or delete a node reveals whether you truly understand that in-order traversal equals sorted order and that correctness hinges on an invariant you must preserve through every mutation. The honest "it degenerates on sorted input" answer separates people who memorized "trees are log n" from people who understand *why*, and sets up the natural follow-up: balanced trees.

### What is the binary search tree invariant?
For every node in the tree, all keys in its left subtree are strictly less than the node's key, and all keys in its right subtree are strictly greater. Crucially this applies to the *entire* subtree, not just the immediate children — a node's left child and every descendant of that child must be smaller. This recursive ordering is what lets you discard half the tree at each comparison during a search.

### How do you search for a key in a BST?
Start at the root and compare the target to the current key. If equal, you found it. If the target is smaller, descend into the left child; if larger, descend right. Repeat until you match or fall off a null pointer, which means the key is absent. Each step drops one level, so the cost is O(h) — the tree's height.

### Why is in-order traversal of a BST sorted?
In-order traversal visits the left subtree, then the node, then the right subtree, recursively. Because the invariant guarantees left-subtree keys are all smaller and right-subtree keys are all larger, this visitation order emits keys in ascending sorted order. This is the single most useful BST property: it means a BST is implicitly a sorted collection, and many interview problems ("k-th smallest", "validate BST", "range sum") reduce to reasoning about the in-order sequence.

### How do you insert a node into a BST?
Descend from the root exactly as if searching for the key. When you reach the null pointer where the key *would* live, create a new leaf node there and link it to its parent. Insertion never restructures existing nodes in a plain BST — it only adds a leaf — so it costs O(h). The final shape depends entirely on the order keys arrived in.

### How do you delete a node with two children?
You cannot simply remove it — that would orphan two subtrees. Instead, find its in-order successor: the smallest key in its right subtree, reached by going right once then left as far as possible. Copy the successor's key into the node being "deleted", then delete the successor node. The successor has at most one child (it can have no left child, since it's the leftmost of that subtree), so removing it reduces to the easy one-child or leaf case. Using the predecessor (largest of the left subtree) works symmetrically.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 254" role="img" aria-label="Before and after deleting a node with two children: the successor 60 is copied up and its child 65 fills the gap" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Delete 50: its successor takes its place</text>
  <text x="98" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Before</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="35.5,124.1 23.5,145.9"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="78.5,79.8 49.5,106.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="46.5,124.1 58.5,145.9"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="147.5,121.8 118.5,148.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="115.5,166.1 127.5,187.9"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="96.8,78.0 146.2,108.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="161.5,124.1 173.5,145.9"/>
  <circle cx="18" cy="156" r="11.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="18" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <circle cx="41" cy="114" r="11.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="41" y="118.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <circle cx="64" cy="156" r="11.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="64" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <circle cx="87" cy="72" r="11.5" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="87" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <circle cx="110" cy="156" r="11.5" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="110" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <circle cx="133" cy="198" r="11.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="133" y="202.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">65</text>
  <circle cx="156" cy="114" r="11.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="156" y="118.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <circle cx="179" cy="156" r="11.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="179" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">80</text>
  <text x="306" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">After</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="252.3,124.0 239.7,146.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="297.3,79.6 266.7,106.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="263.7,124.0 276.3,146.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="348.3,124.0 335.7,146.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="314.7,79.6 345.3,106.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="359.7,124.0 372.3,146.0"/>
  <circle cx="234" cy="156" r="11.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="234" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <circle cx="258" cy="114" r="11.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="258" y="118.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <circle cx="282" cy="156" r="11.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="282" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <circle cx="306" cy="72" r="11.5" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="306" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <circle cx="330" cy="156" r="11.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="330" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">65</text>
  <circle cx="354" cy="114" r="11.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="354" y="118.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <circle cx="378" cy="156" r="11.5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="378" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">80</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="188.0,90.0 215.0,90.0"/>
  <path d="M222.0,90.0L215.0,94.0L215.0,86.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="200" y="230" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Right once, then left as far as possible: 60.</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Copy 60 up; its only child, 65, fills the gap.</text>
</svg>
```

### What are the three cases for BST deletion?
(1) *Leaf* — just unlink it from its parent. (2) *One child* — replace the node with its single child, splicing it into the parent's pointer. (3) *Two children* — replace the node's key with its in-order successor's key, then recursively delete that successor. Handling these three cases correctly, especially the third, is a very common interview checkpoint.

### What is a node's successor, and how do you find it?
The successor is the node with the next-larger key. Two cases: if the node has a right subtree, the successor is the leftmost (smallest) node of that subtree. If it has no right subtree, the successor is the lowest ancestor for which the node lies in the left subtree — you walk up until you move up-and-right. With parent pointers this is O(h); without them you track the candidate during the downward search.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 236" role="img" aria-label="The successor of 50 is the leftmost node of its right subtree; the successor of 40 is the ancestor reached by the first step up to the right" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Next-larger key: two cases</text>
  <text x="99" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50 has a right subtree</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="43.5,132.6 29.5,159.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="90.3,82.3 57.7,113.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="54.5,132.6 68.5,159.4"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="143.5,132.6 129.5,159.4"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="107.7,82.3 140.3,113.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="154.5,132.6 168.5,159.4"/>
  <circle cx="24" cy="170" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="24" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <circle cx="49" cy="122" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="49" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <circle cx="74" cy="170" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="74" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <circle cx="99" cy="74" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="99" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <circle cx="124" cy="170" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="124" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <circle cx="149" cy="122" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="149" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <circle cx="174" cy="170" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="174" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">80</text>
  <text x="99" y="206" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Right once, then left</text>
  <text x="99" y="222" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">to the end: 60</text>
  <text x="299" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40 has none</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="243.5,132.6 229.5,159.4"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="290.3,82.3 257.7,113.7"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="254.5,132.6 268.5,159.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="343.5,132.6 329.5,159.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="307.7,82.3 340.3,113.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="354.5,132.6 368.5,159.4"/>
  <circle cx="224" cy="170" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="224" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <circle cx="249" cy="122" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="249" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <circle cx="274" cy="170" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="274" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <circle cx="299" cy="74" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="299" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <circle cx="324" cy="170" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="324" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <circle cx="349" cy="122" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="349" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <circle cx="374" cy="170" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="374" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">80</text>
  <text x="299" y="206" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Up until a step goes</text>
  <text x="299" y="222" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">up and right: 50</text>
</svg>
```

### Why does a BST degenerate into a linked list?
If keys are inserted in sorted (or reverse-sorted) order, each new key is larger (or smaller) than everything so far, so it always attaches to the same side. The tree becomes a single long chain with height O(n), and every operation degrades to O(n) — no better than scanning a linked list. This is not a rare pathological case; monotonically increasing keys (timestamps, auto-increment IDs) are extremely common, which is exactly why self-balancing trees exist.

### What is the time complexity of BST operations?
Search, insert, and delete are all O(h), the height of the tree. For a balanced BST, h = O(log n), giving O(log n) operations. For a degenerate BST, h = O(n), giving O(n). Space is O(n) for storage plus O(h) for the recursion or explicit stack during traversal. The gap between the balanced and degenerate cases is the whole reason balancing matters.

### How would you check if a binary tree is a valid BST?
The naive mistake is to only compare each node against its immediate children — that misses violations deeper in a subtree. The correct approach carries a valid `(min, max)` range down the recursion: the root may be anything, its left child must be in `(min, node.key)`, its right child in `(node.key, max)`, tightening bounds as you descend. Equivalently, do an in-order traversal and verify each emitted key is strictly greater than the previous one.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="A tree where 60 is larger than its parent 30 but lies in the left subtree of 50, so it breaks its allowed range of 30 to 50" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Each node must fit a range, not just its parent</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="188.1,63.4 121.9,104.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="212.5,62.4 297.5,105.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="100.1,121.9 63.9,158.1"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="119.9,121.9 156.1,158.1"/>
  <circle cx="200" cy="56" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="200" y="60.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <circle cx="110" cy="112" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="110" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <circle cx="310" cy="112" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="310" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <circle cx="54" cy="168" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="54" y="172.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <circle cx="166" cy="168" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="166" y="172.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <text x="222" y="52" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">(-∞, ∞)</text>
  <text x="88" y="108" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">(-∞, 50)</text>
  <text x="332" y="108" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">(50, ∞)</text>
  <text x="54" y="200" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">(-∞, 30)</text>
  <text x="188" y="172" text-anchor="start" font-size="11.5" fill="var(--accent)">allowed (30, 50): 60 fails</text>
  <text x="200" y="226" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">60 &gt; 30, so a check against the parent passes.</text>
  <text x="200" y="242" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">But 60 sits left of 50, so this is not a BST.</text>
</svg>
```

### How do you find the minimum and maximum keys in a BST?
The minimum is the leftmost node — follow left children from the root until there is no left child. The maximum is the rightmost node — follow right children to the end. Both cost O(h). This is why a BST gives you min/max cheaply, unlike a hash table which would need a full O(n) scan.

### How do you find the k-th smallest element in a BST?
Do an in-order traversal and stop at the k-th visited node, since in-order yields sorted order. This is O(h + k) time, O(h) space. If you need repeated k-th queries, augment each node with the size of its subtree; then you can navigate directly: compare k to the left subtree's size to decide whether the answer is in the left subtree, is the current node, or is the (k - leftSize - 1)-th in the right subtree — turning each query into O(h).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 272" role="img" aria-label="A search tree with subtree sizes; the search for the fifth smallest goes from 50 right to 70 and left to 60" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5th smallest, using subtree sizes</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="158.3,61.6 101.7,98.4"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="181.7,61.6 238.3,98.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="81.5,117.1 58.5,146.9"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="98.5,117.1 121.5,146.9"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="241.5,117.1 218.5,146.9"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="258.5,117.1 281.5,146.9"/>
  <circle cx="170" cy="54" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="170" y="58.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <circle cx="90" cy="106" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="90" y="110.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <circle cx="250" cy="106" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="250" y="110.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <circle cx="50" cy="158" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="50" y="162.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <circle cx="130" cy="158" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="130" y="162.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <circle cx="210" cy="158" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="210" y="162.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <circle cx="290" cy="158" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="290" y="162.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">80</text>
  <text x="189" y="58" text-anchor="start" font-size="10.5" fill="currentColor" fill-opacity=".85">size 7</text>
  <text x="109" y="110" text-anchor="start" font-size="10.5" fill="currentColor" fill-opacity=".85">size 3</text>
  <text x="269" y="110" text-anchor="start" font-size="10.5" fill="currentColor" fill-opacity=".85">size 3</text>
  <text x="69" y="162" text-anchor="start" font-size="10.5" fill="currentColor" fill-opacity=".85">size 1</text>
  <text x="149" y="162" text-anchor="start" font-size="10.5" fill="currentColor" fill-opacity=".85">size 1</text>
  <text x="229" y="162" text-anchor="start" font-size="10.5" fill="currentColor" fill-opacity=".85">size 1</text>
  <text x="309" y="162" text-anchor="start" font-size="10.5" fill="currentColor" fill-opacity=".85">size 1</text>
  <text x="30" y="200" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">At 50: k = 5, left size 3: go right, k = 5 - 3 - 1 = 1</text>
  <text x="30" y="217" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">At 70: k = 1, left size 1: go left, k stays 1</text>
  <text x="30" y="234" text-anchor="start" font-size="11.5" fill="var(--accent)">At 60: k = 1, left size 0: this is it</text>
  <text x="200" y="260" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">One step per level: O(h) for each query.</text>
</svg>
```

### When would you choose a BST over a hash table?
Choose a BST (in practice, a balanced one) whenever you need *ordering*: range queries ("all keys between 100 and 200"), sorted iteration, min/max, or successor/predecessor. A hash table beats it on raw point-lookup speed (O(1) average vs O(log n)) but is fundamentally unordered — it cannot answer "what's the next-largest key" without scanning everything. If you only ever do exact-key get/put, prefer the hash table.

### Can a BST hold duplicate keys?
A plain BST assumes distinct keys, and duplicates make the invariant ambiguous (does an equal key go left or right?). Common resolutions: forbid duplicates and store a count per node, consistently send equals to one side (e.g. treat `>=` as "go right"), or make the tree a multimap where each node holds a list of values. Whatever you pick must be applied identically in search, insert, and delete or the tree breaks.

### What's the difference between the BST invariant and the heap invariant?
The BST invariant is a *horizontal* ordering: left < node < right, giving a globally sorted structure and O(log n) search for an arbitrary key. The heap invariant is only *vertical*: each parent compares to its children (parent <= children in a min-heap), with no ordering between siblings or left/right. As a result a heap gives O(1) access to the min/max but O(n) search for an arbitrary key — it's optimized for priority access, not lookup. They're different tools; do not conflate them.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 236" role="img" aria-label="Keys 1 to 7 as a binary search tree, ordered left to right, and as a min-heap, ordered top to bottom" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">The same keys under two rules</text>
  <text x="98" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">BST</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="42.1,128.4 28.9,151.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="89.0,81.9 57.0,110.1"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="53.9,128.4 67.1,151.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="142.1,128.4 128.9,151.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="107.0,81.9 139.0,110.1"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="153.9,128.4 167.1,151.6"/>
  <circle cx="23" cy="162" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="23" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="48" cy="118" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="48" y="122.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="73" cy="162" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="73" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="98" cy="74" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="98" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="123" cy="162" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="123" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="148" cy="118" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="148" y="122.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <circle cx="173" cy="162" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="173" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="23.0,188.0 166.0,188.0"/>
  <path d="M173.0,188.0L166.0,192.0L166.0,184.0Z" fill="var(--accent)"/>
  <text x="98" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">left &lt; node &lt; right</text>
  <text x="98" y="224" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">find any key: O(log n)</text>
  <text x="296" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Min-heap</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="277.8,82.8 253.2,109.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="294.2,82.8 318.8,109.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="239.9,128.9 229.6,151.1"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="250.1,128.9 260.4,151.1"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="321.9,128.9 311.6,151.1"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="332.1,128.9 342.4,151.1"/>
  <circle cx="286.0" cy="74" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="286.0" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="245.0" cy="118" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="245.0" y="122.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="327.0" cy="118" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="327.0" y="122.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="224.5" cy="162" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="224.5" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <circle cx="265.5" cy="162" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="265.5" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="306.5" cy="162" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="306.5" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="347.5" cy="162" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="347.5" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="384.0,66.0 384.0,163.0"/>
  <path d="M384.0,170.0L380.0,163.0L388.0,163.0Z" fill="var(--accent)"/>
  <text x="296" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">parent &lt;= children</text>
  <text x="296" y="224" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">min: O(1), any key: O(n)</text>
</svg>
```

## Balanced BSTs

### Summary

**What this topic covers**
A self-balancing BST is an ordinary binary search tree augmented with rules that keep its height at O(log n) no matter what order keys arrive in. The two canonical families are AVL trees and Red-Black (RB) trees; both use local *rotations* to restore balance after inserts and deletes. The mental model: same in-order-sorted structure and same O(h) operations as a plain BST, but with an enforced ceiling on h, so the "if balanced" caveat becomes a guarantee. This is the machinery behind Java's `TreeMap`/`TreeSet` and C++'s `std::map`/`std::set`.

**Key terms**
*Rotation* — a local, O(1) pointer re-link (left or right) that changes a subtree's shape while preserving in-order order. *Balance factor* (AVL) — height(left) minus height(right) for a node; must stay in {-1, 0, +1}. *Height-balanced* — every node's two subtree heights differ by at most a constant. *Red-Black properties* — coloring rules (root black, no red-red parent-child, equal black-height on all root-to-null paths) that bound height. *Black-height* — number of black nodes on any path from a node to a leaf. *Rebalancing* — the fix-up after insert/delete that restores the invariant.

**Core mechanics**
The atomic operation is the rotation: a right rotation at node X makes X's left child the new subtree root and re-hangs the middle subtree, all in O(1), and it *never* violates the BST ordering. AVL trees track a balance factor per node; after an insert or delete they walk back up to the root and, wherever a node's balance factor hits ±2, apply one or two rotations to fix it — keeping subtree heights within 1 of each other. Red-Black trees instead color nodes red or black and enforce that no red node has a red child and that every root-to-null path crosses the same number of black nodes; violations are repaired with recolorings and up to a constant number of rotations. Both guarantee height O(log n), so search/insert/delete are O(log n) worst case, not just average.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 283" role="img" aria-label="A right rotation at X makes its left child Y the new subtree root and moves subtree B from Y to X" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">A right rotation at X</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="109.7,76.9 85.3,103.1"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="128.4,78.4 148.6,108.6"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="66.6,126.4 46.4,156.6"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="83.4,126.4 103.6,156.6"/>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="120" cy="66" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="120" y="70" text-anchor="middle">X</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="75" cy="114" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="75" y="118" text-anchor="middle">Y</text>
  <path fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" d="M157,108L177,150L137,150Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="157" y="142" text-anchor="middle">C</text>
  <path fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" d="M38,156L58,198L18,198Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="38" y="190" text-anchor="middle">A</text>
  <path fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" d="M112,156L132,198L92,198Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="112" y="190" text-anchor="middle">B</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="290.3,76.9 314.7,103.1"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="271.6,78.4 251.4,108.6"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="333.4,126.4 353.6,156.6"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="316.6,126.4 296.4,156.6"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="280" cy="66" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="280" y="70" text-anchor="middle">Y</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="325" cy="114" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="325" y="118" text-anchor="middle">X</text>
  <path fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" d="M243,108L263,150L223,150Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="243" y="142" text-anchor="middle">A</text>
  <path fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" d="M288,156L308,198L268,198Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="288" y="190" text-anchor="middle">B</text>
  <path fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" d="M362,156L382,198L342,198Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="362" y="190" text-anchor="middle">C</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="178,86 218,86"/>
  <path fill="var(--accent)" d="M226,86L218,90.5L218,81.5Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="202" y="76" text-anchor="middle">rotate</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="222" text-anchor="middle">In-order, before and after:  A  Y  B  X  C</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="242" text-anchor="middle">B holds the keys between Y and X, so it can hang from</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="257" text-anchor="middle">either. The left side gets shallower, the order holds,</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="272" text-anchor="middle">and only a few pointers change: O(1).</text>
</svg>
```

**Trade-offs**
AVL trees are more strictly balanced (height <= ~1.44 log n) so they give *faster lookups*, but they do more rotational work on insert/delete to maintain that tightness. Red-Black trees are more loosely balanced (height <= 2 log n) so lookups are slightly slower, but they rebalance with fewer rotations (O(1) amortized) and less structural churn, making them better for *write-heavy* workloads. That's why most standard-library maps use RB trees — a good all-round default — while AVL shines in read-dominated scenarios like in-memory indexes. Both cost O(n) space plus a little metadata per node (a height/balance-factor or a color bit).

**Common confusions**
Candidates often think a rotation can break the sort order — it cannot; that's the whole point, rotations preserve the in-order sequence. Another confusion is believing RB trees are "kept perfectly balanced": they are not, they can be up to twice the minimum height, which is still O(log n). People also assume balanced trees beat hash tables generally — they don't for point lookups; the reason to pay for a balanced tree is *ordered* operations with worst-case guarantees. Finally, many forget that deletion rebalancing is materially harder than insertion, especially in RB trees.

**Why interviewers ask**
Few interviews ask you to code a full RB tree — it's notoriously fiddly — but they very much probe whether you understand *why* balancing exists, what a rotation does, and the AVL-vs-RB trade-off. Knowing that `TreeMap` is a Red-Black tree, that it gives O(log n) *worst case* (unlike a hash map's O(1) *average* but O(n) worst case), and that it maintains sorted order is exactly the kind of systems-level fluency that separates a senior candidate from someone who only knows the array-and-hashmap basics.

### Why does a plain BST need balancing at all?
Because a plain BST's height depends entirely on insertion order, and common inputs — sorted timestamps, sequential IDs — produce a degenerate O(n)-tall chain where every operation is O(n). Balancing enforces an O(log n) height ceiling regardless of input order, converting the BST's "average case O(log n)" into a "worst case O(log n)" guarantee. Without it, a BST is a liability in any system that might see ordered data.

### What is a tree rotation?
A rotation is a local restructuring that changes the shape of a subtree while preserving the BST ordering. A right rotation at node X promotes X's left child L to be the subtree root, makes X the right child of L, and re-attaches L's old right subtree as X's new left subtree. It touches only a constant number of pointers, so it's O(1), and because it respects the in-order sequence, the tree remains a valid BST. Rotations are the primitive both AVL and RB trees use to rebalance.

### Do rotations preserve the sorted order of the tree?
Yes, always — this is the defining property of a rotation and the reason it's safe. A rotation only rearranges the vertical relationships between a node, one child, and one grandchild-subtree; the left-to-right in-order sequence of all keys is unchanged. That's why you can rebalance freely without ever re-sorting: the invariant is preserved by construction.

### What is an AVL tree?
An AVL tree is a height-balanced BST where every node's balance factor — the height of its left subtree minus the height of its right — is kept in {-1, 0, +1}. After each insert or delete, the tree checks balance factors on the path back to the root and applies rotations wherever the factor reaches ±2. This keeps the height within about 1.44 log n, giving very fast, tightly-bounded O(log n) lookups.

### What are the four AVL rotation cases?
The four imbalance shapes are Left-Left, Right-Right, Left-Right, and Right-Left, named for the path to the deeper grandchild. LL and RR are fixed with a single rotation (right and left respectively). LR and RL are "doubles": you first rotate the child to convert them into an LL or RR case, then rotate the node. So every AVL fix-up is at most two rotations — O(1) structural work per rebalance.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 292" role="img" aria-label="The LL, RR, LR and RL shapes of keys 10, 20, 30 and the rotations that turn each into 20 with children 10 and 30" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Four imbalances, one balanced result</text>
  <text x="53" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">LL</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="46.0,113.7 34.0,130.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="72.0,77.7 60.0,94.3"/>
  <circle cx="27" cy="140" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="27" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <circle cx="53" cy="104" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="53" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <circle cx="79" cy="68" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="79" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <text x="53" y="176" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">rotate right</text>
  <text x="53" y="191" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">at 30</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="53.0,198.0 53.0,212.0"/>
  <text x="151" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">RR</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="132.0,77.7 144.0,94.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="158.0,113.7 170.0,130.3"/>
  <circle cx="125" cy="68" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="125" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <circle cx="151" cy="104" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="151" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <circle cx="177" cy="140" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="177" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <text x="151" y="176" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">rotate left</text>
  <text x="151" y="191" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">at 10</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="151.0,198.0 151.0,212.0"/>
  <text x="249" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">LR</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="265.1,74.8 232.9,97.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="230.0,113.7 242.0,130.3"/>
  <circle cx="223" cy="104" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="223" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <circle cx="249" cy="140" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="249" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <circle cx="275" cy="68" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="275" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <text x="249" y="176" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">left at 10,</text>
  <text x="249" y="191" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">right at 30</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="249.0,198.0 249.0,212.0"/>
  <text x="347" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">RL</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="366.0,113.7 354.0,130.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="330.9,74.8 363.1,97.2"/>
  <circle cx="321" cy="68" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="321" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <circle cx="347" cy="140" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="347" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <circle cx="373" cy="104" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="373" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <text x="347" y="176" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">right at 30,</text>
  <text x="347" y="191" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">left at 10</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="347.0,198.0 347.0,212.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="53.0,212.0 347.0,212.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,212.0 200.0,222.0"/>
  <path d="M200.0,229.0L196.0,222.0L204.0,222.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="189.9,248.5 170.1,261.5"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="210.1,248.5 229.9,261.5"/>
  <circle cx="200" cy="242" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="200" y="246.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <circle cx="160" cy="268" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="160" y="272.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <circle cx="240" cy="268" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="240" y="272.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <text x="262" y="246" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">single: LL, RR</text>
  <text x="262" y="272" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">double: LR, RL</text>
</svg>
```

### What is a Red-Black tree?
A Red-Black tree is a BST where each node carries a red or black color bit and the coloring obeys rules that bound the height to at most 2 log n. The core rules: the root is black, red nodes cannot have red children (no two reds in a row), and every path from a node down to a null leaf crosses the same number of black nodes. Inserts and deletes restore these properties with recolorings plus at most a constant number of rotations, giving O(log n) worst-case operations with low rebalancing cost.

### What are the Red-Black tree properties?
(1) Every node is red or black. (2) The root is black. (3) Every null leaf is treated as black. (4) A red node's children are both black (no red-red edge). (5) Every root-to-null path has the same number of black nodes (equal black-height). Properties 4 and 5 together force the longest path to be at most twice the shortest, which is what caps the height at O(log n).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 256" role="img" aria-label="A red-black tree of seven keys: black root 40, red 20, 50 and 70, black 10, 30 and 60; every path has two black nodes" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A valid Red-Black tree</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="84.0,119.8 51.0,152.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="187.4,64.2 106.6,103.8"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="104.0,119.8 137.0,152.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="296.0,119.8 263.0,152.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="212.6,64.2 293.4,103.8"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="316.0,119.8 349.0,152.2"/>
  <circle cx="41" cy="162" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="41" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <circle cx="94" cy="110" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="94" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <circle cx="147" cy="162" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="147" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <circle cx="200" cy="58" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="200" y="62.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <circle cx="253" cy="162" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="253" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <circle cx="306" cy="110" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="306" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <circle cx="359" cy="162" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="359" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <text x="41" y="190" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">black</text>
  <text x="94" y="138" text-anchor="middle" font-size="10.5" fill="var(--accent)">red</text>
  <text x="147" y="190" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">black</text>
  <text x="200" y="86" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">black</text>
  <text x="253" y="190" text-anchor="middle" font-size="10.5" fill="var(--accent)">red</text>
  <text x="306" y="138" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">black</text>
  <text x="359" y="190" text-anchor="middle" font-size="10.5" fill="var(--accent)">red</text>
  <text x="200" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Highlighted = red. No red node has a red child.</text>
  <text x="200" y="230" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Every root-to-null path crosses 2 black nodes,</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">not counting the black null leaf at its end.</text>
</svg>
```

### How does a Red-Black tree guarantee O(log n) height?
The equal-black-height rule (5) means all root-to-leaf paths have the same count of black nodes, and the no-red-red rule (4) means reds can't stack up. So the longest possible path (alternating red/black) is at most twice the shortest possible path (all black). Since the all-black path length is O(log n), the longest path — the height — is at most 2 log n, keeping every operation logarithmic.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 210" role="img" aria-label="The shortest path has three black nodes; the longest alternates three black and three red, twice as many" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Longest path: at most twice the shortest</text>
  <text x="14" y="46" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Shortest: all black</text>
  <text x="14" y="118" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Longest: a red after each black</text>
  <circle cx="34" cy="74" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="34" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="48.0,74.0 74.0,74.0"/>
  <circle cx="88" cy="74" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="88" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="102.0,74.0 128.0,74.0"/>
  <circle cx="142" cy="74" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="142" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="182" y="78" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">3 nodes</text>
  <circle cx="34" cy="146" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="34" y="150.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="48.0,146.0 74.0,146.0"/>
  <circle cx="88" cy="146" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="88" y="150.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">R</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="102.0,146.0 128.0,146.0"/>
  <circle cx="142" cy="146" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="142" y="150.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="156.0,146.0 182.0,146.0"/>
  <circle cx="196" cy="146" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="196" y="150.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">R</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="210.0,146.0 236.0,146.0"/>
  <circle cx="250" cy="146" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="250" y="150.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="264.0,146.0 290.0,146.0"/>
  <circle cx="304" cy="146" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="304" y="150.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">R</text>
  <text x="344" y="150" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">6 nodes</text>
  <text x="200" y="184" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Both must hold the same number of black nodes, and</text>
  <text x="200" y="200" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">two reds can never touch, so reds at most double it.</text>
</svg>
```

### AVL vs Red-Black: when would you pick each?
Pick AVL for read-heavy workloads: it's more rigidly balanced (shorter trees), so lookups are faster. Pick Red-Black for write-heavy or mixed workloads: it tolerates more imbalance and so does fewer rotations per insert/delete, giving cheaper mutations. Red-Black is the pragmatic default (hence its use in standard libraries), while AVL wins when you query far more than you modify, such as a mostly-static in-memory index.

### Why do standard library maps use Red-Black trees?
Because RB trees offer the best *balance of concerns* for a general-purpose ordered map: guaranteed O(log n) search/insert/delete, sorted iteration, and cheap rebalancing (O(1) amortized rotations) that keeps mixed read/write workloads fast. Java's `TreeMap`/`TreeSet` and C++'s `std::map`/`std::set` all use RB trees. AVL would give marginally faster reads but pays more on every write, which is the wrong trade-off for a library that can't assume the workload.

### Which real data structures use balanced BSTs?
Java's `TreeMap` and `TreeSet`, and C++'s `std::map`, `std::set`, `std::multimap`, `std::multiset`, are all Red-Black trees. The Linux kernel uses RB trees extensively (process scheduling, high-resolution timers, epoll). Databases and filesystems more often use B-trees/B+-trees — a generalization to high fan-out that's better for disk — but the in-memory, sorted-map slot is dominated by Red-Black trees.

### How is deletion different from insertion in a balanced BST?
Deletion is significantly harder to rebalance. Insertion can only create one localized violation that a bounded fix-up resolves. Deletion can remove a black node, reducing the black-height on one path (in RB) or unbalancing a chain of ancestors (in AVL), so the fix-up may need to propagate multiple levels up the tree with several recolorings/rotations. Both stay O(log n), but delete has more cases and is where implementations most often have bugs — which is exactly why interviewers rarely ask you to code it live.

### Do balanced BSTs beat hash tables?
Not for raw point lookups — a hash table is O(1) average versus a balanced tree's O(log n). You choose a balanced BST when you need what a hash table can't give: sorted iteration, range queries, min/max, successor/predecessor, and a *worst-case* O(log n) guarantee (a hash table degrades to O(n) on collisions or a bad resize). It's an ordering-and-guarantees choice, not a speed-of-single-lookup choice.

### What's the difference between height-balanced and weight-balanced?
Height-balanced (AVL) constrains the *heights* of a node's two subtrees to differ by at most a constant. Weight-balanced constrains the *sizes* (node counts) of the two subtrees to stay in some ratio. RB trees are neither strictly — they use a coloring argument that indirectly bounds height. Most interview discussion centers on height-balanced (AVL) and the coloring-based RB approach; weight-balanced trees (and their cousins like scapegoat trees) are the rarer, more specialized option.

### Are balanced BSTs cache-friendly compared to arrays?
No — pointer-linked trees scatter nodes across the heap, so traversals suffer cache misses that a contiguous array avoids. This is why, despite matching Big-O, a sorted array with binary search often *outperforms* a balanced BST for read-mostly data, and why disk/cache-aware designs favor B-trees (high fan-out, many keys per cache line/page) over binary trees. Big-O tells you the asymptotic story; the constant factors from memory layout decide many real choices.

## Heaps & Priority Queues

### Summary

**What this topic covers**
A priority queue is an abstract data type that always gives you fast access to the highest-priority element; a binary heap is the standard array-backed implementation of it. The mental model: a complete binary tree with a simple parent-child ordering rule, but stored flat in an array with no pointers, where a node at index i has its children at 2i+1 and 2i+2. It's the go-to structure whenever you repeatedly need "the smallest/largest remaining item" — Dijkstra, top-k, event scheduling, and heapsort all lean on it.

**Key terms**
*Priority queue (PQ)* — the ADT: insert with a priority, and extract the min (or max). *Binary heap* — the array-encoded complete-binary-tree implementation. *Heap property* — each parent is <= (min-heap) or >= (max-heap) its children. *Complete tree* — every level full except possibly the last, filled left to right (this is what lets it pack into an array with no gaps). *Sift-up (bubble-up)* — restore the heap after inserting at the end. *Sift-down (heapify-down)* — restore it after removing the root. *Heapify* — build a heap from an unordered array in O(n).

**Core mechanics**
The heap lives in a plain array. Node i's parent is at (i-1)/2, its children at 2i+1 and 2i+2 — pure index arithmetic, no pointers, cache-friendly. *Insert*: append to the end, then sift up, swapping with the parent while it violates the order, O(log n). *Extract-min* (min-heap): the root is the answer; move the last element to the root and sift it down, swapping with the smaller child until the property holds, O(log n). *Peek* the min in O(1). *Build-heap* from n items: sift-down each non-leaf from the bottom up — this is O(n), not O(n log n), because most nodes are shallow. The heap only maintains the parent-child invariant; it is deliberately *not* fully sorted.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" role="img" aria-label="A min-heap of six values drawn as a tree and as the array it is stored in; index 1 has children at 3 and 4" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">The tree is only an idea; the array is real</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="187,67.5 133,98.5"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="213,67.5 267,98.5"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="270.6,117.7 249.4,144.3"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="110.1,117.3 85.9,144.7"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="129.9,117.3 154.1,144.7"/>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="200" cy="60" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="64" text-anchor="middle">2</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="120" cy="106" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="120" y="110" text-anchor="middle">5</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="280" cy="106" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="280" y="110" text-anchor="middle">3</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="76" cy="156" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="76" y="160" text-anchor="middle">9</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="164" cy="156" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="164" y="160" text-anchor="middle">7</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="240" cy="156" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="240" y="160" text-anchor="middle">8</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="222" y="58" text-anchor="start">always the min</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="80" y="206" width="40" height="30" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="100" y="225" text-anchor="middle">2</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="100" y="251" text-anchor="middle">0</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="120" y="206" width="40" height="30" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="140" y="225" text-anchor="middle">5</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="140" y="251" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="160" y="206" width="40" height="30" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="180" y="225" text-anchor="middle">3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="180" y="251" text-anchor="middle">2</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="200" y="206" width="40" height="30" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="220" y="225" text-anchor="middle">9</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="220" y="251" text-anchor="middle">3</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="240" y="206" width="40" height="30" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="260" y="225" text-anchor="middle">7</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="260" y="251" text-anchor="middle">4</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="280" y="206" width="40" height="30" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="300" y="225" text-anchor="middle">8</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="300" y="251" text-anchor="middle">5</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="70" y="251" text-anchor="end">index</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="140,206 140,192 220,192 220,196"/>
  <path fill="var(--accent)" d="M220,204L215.5,196L224.5,196Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="148,192 260,192 260,196"/>
  <path fill="var(--accent)" d="M260,204L255.5,196L264.5,196Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="274" text-anchor="middle">children of i: 2i + 1 and 2i + 2.  parent: (i - 1) / 2</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="294" text-anchor="middle">Each parent is no larger than its children. Siblings</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="309" text-anchor="middle">are in no order, so the array is not sorted.</text>
</svg>
```

**Trade-offs**
A heap gives O(1) access to the extreme and O(log n) insert/extract, but O(n) to find or delete an arbitrary non-root element — it's optimized for one end, not general lookup. Versus a balanced BST: the BST keeps everything sorted (O(log n) arbitrary search, ordered iteration) but a heap is simpler, has better constant factors and cache behavior, and builds in O(n). If you only ever need the min or max repeatedly, a heap wins; if you need ordered scans or arbitrary search, use a tree. Versus a sorted array: the array gives O(1) min but O(n) insert — the heap trades a slightly slower min for much faster insertion.

**Common confusions**
The biggest one: a heap is *not* sorted. In-order traversal of a heap is meaningless; only the root is guaranteed extreme. Candidates also wrongly assume build-heap is O(n log n) — inserting n items one by one is, but bottom-up heapify is O(n). Another trap is confusing heap-the-data-structure with "the heap" region of process memory (dynamic allocation) — unrelated. And people forget that changing an element's priority ("decrease-key" in Dijkstra) requires either knowing its index or lazily pushing a new entry and skipping stale ones on pop.

**Why interviewers ask**
Heaps are the backbone of a huge class of problems — top-k, merge-k-sorted-lists, median-of-a-stream, and any greedy algorithm that repeatedly picks the best option. Interviewers ask because recognizing "I need the k largest, so I'll keep a size-k heap" is a load-bearing pattern, and because explaining why build-heap is O(n) or why extract is O(log n) tests whether you understand the array encoding rather than just calling `heapq`/`PriorityQueue`. It's one of the highest-leverage structures to know cold.

### What is a priority queue?
A priority queue is an abstract data type where each element has a priority, and the two core operations are insert (add an element with a priority) and extract-min or extract-max (remove and return the highest-priority element). Unlike a FIFO queue, order of removal is by priority, not arrival. It's an interface, not an implementation — a binary heap is the usual implementation, but you could back it with a sorted array, a balanced BST, or a Fibonacci heap depending on the performance profile you need.

### What is a binary heap and how does it relate to a priority queue?
A binary heap is a complete binary tree obeying the heap property (parent <= children for a min-heap), and it's the most common concrete implementation of the priority queue ADT. It gives O(1) peek at the extreme, O(log n) insert and extract, and O(n) construction. When someone says "use a priority queue," they almost always mean a binary heap under the hood — e.g. Python's `heapq`, Java's `PriorityQueue`.

### How is a binary heap stored in an array?
As a flat array with no pointers, exploiting the complete-tree shape. The root is at index 0; for a node at index i, its parent is at (i-1)/2, its left child at 2i+1, and its right child at 2i+2. Because a complete tree has no gaps except at the end of the last level, the array packs densely. This index arithmetic replaces pointer chasing, giving excellent cache locality and zero per-node pointer overhead.

### What is the heap property?
In a min-heap, every parent's key is less than or equal to both its children's keys, so the minimum sits at the root. In a max-heap, every parent is greater than or equal to its children, putting the maximum at the root. Note this is only a *parent-child* constraint — there's no ordering between siblings or across subtrees, which is why a heap is not fully sorted and can't do fast arbitrary search.

### How does insertion (sift-up) work?
Append the new element to the end of the array (the next open leaf slot, preserving completeness), then "sift up": compare it to its parent and swap if it violates the heap property, repeating until it's in the right place or reaches the root. Since the tree height is O(log n) and you move up at most one level per swap, insertion is O(log n).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 232" role="img" aria-label="Inserting 1 at the end of a min-heap and swapping it with its parent twice until it is the root" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Insert 1: append, then sift up</text>
  <text x="68" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Append 1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="61.3,72.7 43.7,95.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="74.7,72.7 92.3,95.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="33.0,114.3 25.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="41.0,114.3 48.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="95.0,114.3 87.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="103.0,114.3 110.5,133.7"/>
  <circle cx="68.0" cy="64" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="68.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="37.0" cy="104" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="37.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="99.0" cy="104" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="99.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="21.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="21.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <circle cx="52.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="52.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <circle cx="83.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="83.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <circle cx="114.5" cy="144" r="11" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="114.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="8.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="17.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="25.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="34.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="42.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="51.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="59.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="68.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="76.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="85.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <rect x="93.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="102.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <rect x="110.5" y="164" width="17" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="119.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="200" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Swap with 3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="193.3,72.7 175.7,95.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="206.7,72.7 224.3,95.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="165.0,114.3 157.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="173.0,114.3 180.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="227.0,114.3 219.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="235.0,114.3 242.5,133.7"/>
  <circle cx="200.0" cy="64" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="200.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="169.0" cy="104" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="169.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="231.0" cy="104" r="11" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="231.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="153.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="153.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <circle cx="184.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="184.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <circle cx="215.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="215.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <circle cx="246.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="246.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="140.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="149.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="157.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="166.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="174.5" y="164" width="17" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="183.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="191.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="208.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="217.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <rect x="225.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="234.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <rect x="242.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="251.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="332" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Swap with 2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="325.3,72.7 307.7,95.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="338.7,72.7 356.3,95.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="297.0,114.3 289.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="305.0,114.3 312.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="359.0,114.3 351.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="367.0,114.3 374.5,133.7"/>
  <circle cx="332.0" cy="64" r="11" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="332.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="301.0" cy="104" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="301.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="363.0" cy="104" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="363.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="285.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="285.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <circle cx="316.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="316.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <circle cx="347.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="347.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <circle cx="378.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="378.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="272.5" y="164" width="17" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="281.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="289.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="298.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="306.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="315.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="323.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="332.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="340.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="349.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <rect x="357.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="366.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <rect x="374.5" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="383.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="200" y="206" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Swap with the parent while the parent is larger.</text>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">At most one swap per level: O(log n).</text>
</svg>
```

```text
insert(x):
  append x at index n; n += 1
  i = n - 1
  while i > 0 and heap[parent(i)] > heap[i]:   # min-heap
    swap(heap[i], heap[parent(i)])
    i = parent(i)
```

### How does extract-min (sift-down) work?
The root holds the minimum, so save it as the return value. Move the last element into the root position and shrink the array by one (keeping the tree complete), then "sift down": repeatedly swap the element with its *smaller* child while it's larger than that child, until the heap property is restored. Height is O(log n) and you descend at most one level per swap, so extract-min is O(log n).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 232" role="img" aria-label="After removing the minimum 1, the last element 8 moves to the root and swaps down with its smaller child twice" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Extract-min: last to root, then sift down</text>
  <text x="68" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1 out, 8 to root</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="61.3,72.7 43.7,95.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="74.7,72.7 92.3,95.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="33.0,114.3 25.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="41.0,114.3 48.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="95.0,114.3 87.5,133.7"/>
  <circle cx="68.0" cy="64" r="11" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="68.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <circle cx="37.0" cy="104" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="37.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="99.0" cy="104" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="99.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="21.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="21.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <circle cx="52.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="52.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="83.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="83.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="17.0" y="164" width="17" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="25.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <rect x="34.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="42.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="51.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="59.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="68.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="76.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="85.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="93.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="102.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="110.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="200" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Swap with 2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="193.3,72.7 175.7,95.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="206.7,72.7 224.3,95.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="165.0,114.3 157.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="173.0,114.3 180.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="227.0,114.3 219.5,133.7"/>
  <circle cx="200.0" cy="64" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="200.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="169.0" cy="104" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="169.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="231.0" cy="104" r="11" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="231.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <circle cx="153.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="153.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <circle cx="184.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="184.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="215.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="215.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="149.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="157.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="166.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="174.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="183.0" y="164" width="17" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="191.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <rect x="200.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="208.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="217.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="225.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="234.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="242.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="332" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Swap with 3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="325.3,72.7 307.7,95.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="338.7,72.7 356.3,95.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="297.0,114.3 289.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="305.0,114.3 312.5,133.7"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="359.0,114.3 351.5,133.7"/>
  <circle cx="332.0" cy="64" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="332.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="301.0" cy="104" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="301.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="363.0" cy="104" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="363.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="285.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="285.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <circle cx="316.5" cy="144" r="11" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="316.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="347.5" cy="144" r="11" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="347.5" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <rect x="281.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="289.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="298.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="306.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="315.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="323.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="332.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="340.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="349.0" y="164" width="17" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="357.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="366.0" y="164" width="17" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="374.5" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <text x="200" y="206" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Always swap with the smaller child, while it is smaller.</text>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">At most one swap per level: O(log n).</text>
</svg>
```

### Why is building a heap from n elements O(n) and not O(n log n)?
If you insert n elements one at a time, each insert is O(log n), giving O(n log n). But bottom-up heapify — running sift-down on every non-leaf node from the last one up to the root — is O(n). The reason: sift-down cost is proportional to a node's *height*, and most nodes are near the bottom with tiny height. Summing height over all nodes gives a series that converges to O(n), not O(n log n). This is a classic interview "gotcha" worth knowing precisely.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 238" role="img" aria-label="Fifteen nodes by level: sifting down costs at most 11 swaps in total, inserting one by one up to 34" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Most nodes sit low and have little to do</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="97.6,88.8 64.4,113.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="110.4,88.8 143.6,113.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="53.5,124.6 39.5,145.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="62.5,124.6 76.5,145.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="145.5,124.6 131.5,145.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="154.5,124.6 168.5,145.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="32.4,159.6 26.1,178.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="37.6,159.6 43.9,178.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="78.4,159.6 72.1,178.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="83.6,159.6 89.9,178.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="124.4,159.6 118.1,178.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="129.6,159.6 135.9,178.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="170.4,159.6 164.1,178.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="175.6,159.6 181.9,178.4"/>
  <circle cx="104.0" cy="84" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="58.0" cy="118" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="150.0" cy="118" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="35.0" cy="152" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="81.0" cy="152" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="127.0" cy="152" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="173.0" cy="152" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="23.5" cy="186" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="46.5" cy="186" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="69.5" cy="186" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="92.5" cy="186" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="115.5" cy="186" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="138.5" cy="186" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="161.5" cy="186" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <circle cx="184.5" cy="186" r="8" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="262" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Heapify</text>
  <text x="262" y="60" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">sift down</text>
  <text x="348" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">One by one</text>
  <text x="348" y="60" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">sift up</text>
  <text x="262" y="88" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1 × 3 = 3</text>
  <text x="348" y="88" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1 × 0 = 0</text>
  <text x="262" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2 × 2 = 4</text>
  <text x="348" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2 × 1 = 2</text>
  <text x="262" y="156" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4 × 1 = 4</text>
  <text x="348" y="156" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4 × 2 = 8</text>
  <text x="262" y="190" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">8 × 0 = 0</text>
  <text x="348" y="190" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8 × 3 = 24</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="222.0,200.0 388.0,200.0"/>
  <text x="214" y="217" text-anchor="end" font-size="12.5" font-weight="600" fill="currentColor">Total</text>
  <text x="262" y="217" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">11</text>
  <text x="348" y="217" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">34</text>
  <text x="200" y="233" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Nodes on the level × most swaps each one can need</text>
</svg>
```

### What's the difference between a min-heap and a max-heap?
A min-heap keeps the smallest element at the root (each parent <= children); a max-heap keeps the largest (each parent >= children). They're structurally identical — just the comparison direction flips. To simulate a max-heap with a min-heap-only library (like Python's `heapq`), negate the keys on the way in and out. The choice depends on which extreme you need cheap access to.

### Why is finding an arbitrary element in a heap O(n)?
Because the heap property only orders parents against children, not siblings or subtrees, there's no way to know which branch holds an arbitrary target — you may have to scan the whole array, O(n). This is the heap's deliberate limitation: it's specialized for accessing *one* extreme cheaply and sacrifices general search. If you need fast arbitrary lookup, use a balanced BST or a hash map (or maintain a side index into the heap).

### How do you implement "decrease-key" for something like Dijkstra?
Decrease-key lowers an element's priority and sifts it up to restore order — but it requires knowing the element's current index, so you keep a hash map from element to heap position, updated on every swap (O(log n) per operation). Most practical implementations skip this: they use *lazy deletion* — push a fresh entry with the new priority and, on pop, discard any entry whose priority is stale. Lazy deletion is simpler and usually fast enough, at the cost of a larger heap.

### How do you find the k largest elements in a stream?
Maintain a *min*-heap of size k. Push each incoming element; whenever the heap exceeds size k, pop the minimum. After processing, the heap holds the k largest, with the k-th largest at its root. This is O(n log k) time and O(k) space — far better than sorting all n elements (O(n log n)) when k is small. Using a min-heap (not a max-heap) is the counter-intuitive key: the root is the *weakest survivor*, the one to evict.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 268" role="img" aria-label="A stream of six values; the heap keeps three and evicts its minimum whenever a fourth arrives" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3 largest, with a min-heap of size 3</text>
  <text x="46" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Arrives</text>
  <text x="176" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Heap after</text>
  <text x="320" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Popped</text>
  <text x="46" y="71" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="128" y="54" width="32" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="144.0" y="70.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="320" y="71" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">none</text>
  <text x="46" y="100" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="128" y="83" width="32" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="144.0" y="99.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="160" y="83" width="32" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="176.0" y="99.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="320" y="100" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">none</text>
  <text x="46" y="129" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="128" y="112" width="32" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="144.0" y="128.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="160" y="112" width="32" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="176.0" y="128.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="192" y="112" width="32" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="208.0" y="128.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <text x="320" y="129" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">none</text>
  <text x="46" y="158" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="128" y="141" width="32" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="144.0" y="157.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="160" y="141" width="32" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="176.0" y="157.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="192" y="141" width="32" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="208.0" y="157.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <text x="320" y="158" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="46" y="187" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <rect x="128" y="170" width="32" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="144.0" y="186.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="160" y="170" width="32" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="176.0" y="186.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <rect x="192" y="170" width="32" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="208.0" y="186.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <text x="320" y="187" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="46" y="216" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <rect x="128" y="199" width="32" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="144.0" y="215.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <rect x="160" y="199" width="32" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="176.0" y="215.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <rect x="192" y="199" width="32" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="208.0" y="215.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <text x="320" y="216" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The root (highlighted) is the weakest survivor.</text>
  <text x="200" y="262" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">At the end it is the 3rd largest value.</text>
</svg>
```

### How does heapsort work and what are its properties?
Heapsort builds a max-heap from the array in O(n), then repeatedly swaps the root (the max) with the last element, shrinks the heap by one, and sifts the new root down — extracting elements in descending order into the tail of the array. Total time is O(n log n) worst case, and it sorts *in place* with O(1) extra space. Its downside versus quicksort is worse cache behavior (jumpy access) and versus mergesort it's not stable, so it's less used in practice despite its guarantees.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="Array states of heapsort on five values: a max-heap at the front and a sorted tail at the back" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Heapsort: the sorted tail grows</text>
  <text x="130" y="54" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">Input</text>
  <rect x="150" y="38" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="168.0" y="54.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="186" y="38" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="204.0" y="54.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <rect x="222" y="38" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="240.0" y="54.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="258" y="38" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="276.0" y="54.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="294" y="38" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="312.0" y="54.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="130" y="90" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">Build max-heap</text>
  <rect x="150" y="74" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="168.0" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <rect x="186" y="74" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="204.0" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="222" y="74" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="240.0" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="258" y="74" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="276.0" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="294" y="74" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="312.0" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="130" y="119" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">Move out 10</text>
  <rect x="150" y="103" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="168.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="186" y="103" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="204.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="222" y="103" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="240.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="258" y="103" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="276.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="294" y="103" width="36" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="312.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <text x="130" y="148" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">Move out 5</text>
  <rect x="150" y="132" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="168.0" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="186" y="132" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="204.0" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="222" y="132" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="240.0" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="258" y="132" width="36" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="276.0" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="294" y="132" width="36" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="312.0" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <text x="130" y="177" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">Move out 4</text>
  <rect x="150" y="161" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="168.0" y="177.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="186" y="161" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="204.0" y="177.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="222" y="161" width="36" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="240.0" y="177.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="258" y="161" width="36" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="276.0" y="177.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="294" y="161" width="36" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="312.0" y="177.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <text x="130" y="206" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">Move out 3</text>
  <rect x="150" y="190" width="36" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="168.0" y="206.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="186" y="190" width="36" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="204.0" y="206.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="222" y="190" width="36" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="240.0" y="206.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="258" y="190" width="36" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="276.0" y="206.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="294" y="190" width="36" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="312.0" y="206.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <text x="200" y="230" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each step swaps the root with the last heap slot,</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">then sifts the new root down. Highlighted = sorted.</text>
</svg>
```

### What is a d-ary heap and when is it useful?
A d-ary heap generalizes the binary heap so each node has d children instead of 2; node i's children occupy indices d*i+1 through d*i+d. Increasing d makes the tree shallower, so sift-up (insert/decrease-key) is faster — O(log_d n) — but sift-down (extract) is slower because you must compare against all d children. A 4-ary heap is a common sweet spot for decrease-key-heavy algorithms like Dijkstra, and it also tends to be more cache-friendly than a binary heap.

### When would you use a heap instead of sorting?
Use a heap when you need incremental or partial access to extremes rather than a full ordering: repeatedly extracting the min/max (Dijkstra, Prim, event simulation), top-k or the k-th largest (O(n log k) beats a full O(n log n) sort), streaming medians (two heaps), or merging k sorted lists. If you need the *entire* sequence sorted once and never touch it again, a sort is simpler. The heap wins when items arrive over time or you only need part of the order.

### How do you find the running median of a stream with heaps?
Maintain two heaps: a max-heap for the lower half of the values and a min-heap for the upper half, kept balanced in size (differing by at most one). The median is the top of the larger heap, or the average of the two tops when sizes are equal. Each insertion rebalances in O(log n), giving O(log n) per element and O(1) median queries — the canonical two-heap pattern.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 254" role="img" aria-label="A max-heap holds the lower half and a min-heap the upper half; the median comes from the two tops" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Running median with two heaps</text>
  <text x="110" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Lower half, max-heap</text>
  <text x="290" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Upper half, min-heap</text>
  <text x="200" y="70" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">After 5, 15, 1, 3, 8</text>
  <rect x="84" y="80" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="102.0" y="98.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="120" y="80" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="138.0" y="98.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="156" y="80" width="36" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="174.0" y="98.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="208" y="80" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="226.0" y="98.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <rect x="244" y="80" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="262.0" y="98.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">15</text>
  <text x="200" y="126" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">median = 5, the larger heap's top</text>
  <text x="200" y="150" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Then 20 arrives</text>
  <rect x="84" y="160" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="102.0" y="178.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="120" y="160" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="138.0" y="178.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="156" y="160" width="36" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="174.0" y="178.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="208" y="160" width="36" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="226.0" y="178.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <rect x="244" y="160" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="262.0" y="178.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">15</text>
  <rect x="280" y="160" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="298.0" y="178.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <text x="200" y="206" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">median = 6.5, the average of the two tops</text>
  <text x="200" y="230" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each half is drawn sorted for clarity; a heap only</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">guarantees its top. Sizes differ by at most one.</text>
</svg>
```

### What real-world algorithms and systems rely on heaps?
Dijkstra's and Prim's algorithms use a min-heap priority queue to always expand the cheapest frontier node. OS and event-driven schedulers use heaps to pick the next task or timer by deadline. Huffman coding builds its tree by repeatedly extracting the two lowest-frequency nodes. Top-k analytics, k-way merges (used in external sorting and log merging), and bandwidth/rate schedulers all use heaps. Anywhere a greedy algorithm repeatedly needs "the best remaining option," a heap is the enabling structure.

## Tries (Prefix Trees)

### Summary

**What this topic covers**
A trie (prefix tree, pronounced "try") is a tree where each node represents a position in a string and each edge is labelled with one character. A word is a path from the root down to a node flagged as a word-end. The mental model: instead of storing whole strings, you store the *shared prefixes once* and branch only where strings diverge. It is the data structure behind autocomplete, spell-checkers, IP routing tables, and any problem where "words sharing a prefix" is the natural grouping.

**Key terms**
*Node* — a position; usually holds a children map and an `isEnd` (or `isWord`) boolean. *Edge/character* — the labelled transition to a child. *Prefix* — any path from the root; every node corresponds to exactly one prefix. *Word-end marker* — the flag distinguishing "car" as a stored word from "car" as merely a prefix of "cart". *Radix/Patricia trie (compressed trie)* — a trie where chains of single-child nodes are collapsed so each edge carries a *string*, not a single char. *Fanout / alphabet size* — number of possible children per node (26 for lowercase Latin, 256 for bytes).

**Core mechanics**
Each node stores children, typically as a hash map `char -> node` or a fixed array of size R (the alphabet). `insert(word)` walks/creates one node per character, then sets `isEnd` on the last node — O(L) for a length-L word, independent of how many words are already stored. `search(word)` walks the same path and checks `isEnd` at the end — O(L). `startsWith(prefix)` is identical but skips the `isEnd` check — it just asks "does this path exist?" That prefix query in O(L) with no dependence on N (the number of words) is the whole point. The invariant: the node reached by walking string S *is* the prefix S, and its subtree contains exactly the stored words beginning with S.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 308" role="img" aria-label="A trie holding car, cart, cat and dog; the prefix ca is highlighted and its subtree holds three words" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Shared prefixes are stored once</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="101,154.8 79,181.2"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="119,154.8 141,181.2"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="70,206 70,226"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="188.1,65 229.9,89"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="242,110 242,130"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="242,158 242,178"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="163.9,65 122.1,89"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="110,110 110,130"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="176" cy="58" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="176" y="62" text-anchor="middle"></text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="110" cy="96" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="110" y="100" text-anchor="middle">c</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="110" cy="144" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="110" y="148" text-anchor="middle">a</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="70" cy="192" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="70" y="196" text-anchor="middle">r</text>
  <circle stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" cx="70" cy="192" r="18"/>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="150" cy="192" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="150" y="196" text-anchor="middle">t</text>
  <circle stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" cx="150" cy="192" r="18"/>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="70" cy="240" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="70" y="244" text-anchor="middle">t</text>
  <circle stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" cx="70" cy="240" r="18"/>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="242" cy="96" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="242" y="100" text-anchor="middle">d</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="242" cy="144" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="242" y="148" text-anchor="middle">o</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="242" cy="192" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="242" y="196" text-anchor="middle">g</text>
  <circle stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" cx="242" cy="192" r="18"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="198" y="62" text-anchor="start">root</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="46" y="196" text-anchor="end">car</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="46" y="244" text-anchor="end">cart</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="174" y="196" text-anchor="start">cat</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="266" y="196" text-anchor="start">dog</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="274" y="118" text-anchor="start">prefix "ca":</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="274" y="133" text-anchor="start">2 steps down, then</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="274" y="148" text-anchor="start">every word below it</text>
  <circle stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" cx="140" cy="246" r="8"/>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="140" cy="246" r="5"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="154" y="250" text-anchor="start">double ring: a word ends here</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="282" text-anchor="middle">"ca" is a path but not a word: its end flag is off.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="297" text-anchor="middle">Cost follows the word's length, not how many are stored.</text>
</svg>
```

**Trade-offs**
Versus a hash set: a hash set gives O(L) exact lookup too (you still hash all L characters) but *cannot* answer "all words with prefix X", enumerate in sorted order, or find longest-prefix matches — a trie does all three naturally. The cost is memory: a naive array-per-node trie with R=26 wastes huge amounts of space on null pointers when the tree is sparse. Tries win on prefix-heavy workloads and dictionaries with lots of shared prefixes; they lose to a hash set when you only ever do exact-match lookups and memory is tight. Compressed (radix) tries reclaim most of the wasted space by merging single-child chains.

**Common confusions**
Believing a trie is faster than a hash set for exact lookup — both are O(L); the trie's advantage is *prefix operations*, not raw speed. Forgetting the `isEnd` flag and treating every node as a word (so "cat" being present wrongly implies "ca" is a word). Conflating node count with word count — a trie of N words has up to O(N*L) nodes, not N. Assuming O(1) operations — trie ops are O(L) in the key length, not constant. Thinking the alphabet must be 26 — it is whatever your symbol set is (bytes, Unicode, DNA bases, even bits in a binary trie).

**Why interviewers ask**
Tries separate candidates who reach for a hash map on every string problem from those who recognise when *structure over the key* buys something. The classic angle: "implement autocomplete" or "given a dictionary, find all words with prefix X" — the naive answer scans every word (O(N*L)); the trie answer is O(L + k) for k matches. Follow-ups probe memory (array vs map children, radix compression), the word-end subtlety, and when a trie is *not* worth it versus a plain sorted list plus binary search. It is a compact test of "do you pick the data structure the access pattern demands."

### What is a trie and how does it differ from a binary search tree?
A trie is a tree keyed on the *characters of a string*: each node is a prefix, each edge a character, and a word is a root-to-node path with an end marker. A BST is keyed on *whole-value comparisons* — each node holds a complete key and you branch left/right by comparing. In a trie the key is distributed across the path (the node "cat" is reached only via c-a-t), so shared prefixes are stored once and lookup cost depends on key length L, not tree size. A BST lookup is O(log N) comparisons where each comparison may itself scan the string; a trie lookup is O(L) with no dependence on N.

### How do you insert a word into a trie?
Start at the root. For each character, look for a child edge with that character; if it exists, descend into it, otherwise create a new node and descend. After consuming the last character, mark that final node `isEnd = true`. Cost is O(L) for a length-L word regardless of how many words the trie already holds, because you only touch the L nodes on this word's path.

```text
insert("cat"):
  root -> [c] -> [a] -> [t]*   (* = isEnd)
insert("car") reuses c,a then branches:
  root -> [c] -> [a] -> [t]*
                    \-> [r]*
```

### What is the difference between search and startsWith?
Both walk the trie one character at a time following child edges. `search(word)` succeeds only if the full path exists *and* the final node has `isEnd = true` — otherwise "car" would falsely match when only "cart" was inserted. `startsWith(prefix)` succeeds if the full path merely exists; it never checks `isEnd`, because a prefix need not be a stored word. Both are O(L) in the query length.

### Why is trie lookup O(L) and not O(1) or O(log n)?
You must inspect each of the L characters of the key to walk the corresponding L edges, so the lower bound is the key length itself. There is no dependence on N, the number of stored words — adding more words does not lengthen any single path. This is often quoted as "independent of dictionary size," which is the trie's real selling point, but it is not O(1): a very long key still costs O(L).

### When does a trie beat a hash set, and when does a hash set win?
A trie wins whenever you need *prefix* semantics: autocomplete, "all words starting with X", longest-prefix match (routing), or sorted enumeration. A hash set wins for pure exact-match membership when memory matters: both are O(L) per operation (a hash still reads all L characters to compute the hash), but the hash set has far less pointer overhead and better cache behaviour. Rule of thumb: no prefix queries -> hash set; prefix queries central -> trie.

### How does a trie power autocomplete?
Walk the trie down the typed prefix in O(P) for a prefix of length P; you land on the node representing that prefix. Every stored word beginning with the prefix is a descendant with `isEnd = true`, so you DFS/BFS the subtree collecting end-marked nodes. Total cost is O(P + size-of-subtree), or O(P + k) if you stop after k suggestions — vastly better than scanning the whole dictionary. Many implementations also cache the top-k completions or a popularity score at each node to rank suggestions.

### How do you store a node's children, and what is the trade-off?
Two common choices. A *fixed array* of size R (e.g. 26) gives O(1) child access with no hashing and implicit alphabetical order, but wastes a full array of mostly-null pointers per node — brutal on memory for sparse tries or large alphabets. A *hash map* `char -> node` stores only present children, saving space on sparse nodes, at the cost of hashing overhead and losing implicit ordering. Choose array for small dense alphabets where speed matters; hash map for large or sparse alphabets (Unicode, bytes).

### What is a compressed trie (radix / Patricia trie)?
A radix trie collapses every chain of single-child nodes into one edge labelled with the whole substring. So instead of `t -> e -> s -> t` as four nodes, a lone word "test" becomes a single edge "test". This dramatically cuts node count and memory when the trie has long non-branching runs, while preserving all prefix operations. The cost is more complex insert/split logic: inserting a word that diverges mid-edge requires splitting that edge into a shared prefix and two branches.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="The words test and team as a plain trie with one letter per edge and as a radix trie with the edges te, st and am" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A radix trie: one edge per run</text>
  <text x="100" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Plain trie: 7 nodes</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="100.0,70.0 100.0,88.0"/>
  <text x="109.0" y="83.0" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">t</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="100.0,104.0 100.0,122.0"/>
  <text x="109.0" y="117.0" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="95.5,136.6 78.5,161.4"/>
  <text x="78.0" y="153.0" text-anchor="end" font-size="12.5" font-weight="600" fill="currentColor">s</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="69.5,174.6 54.2,196.9"/>
  <text x="52.0" y="191.0" text-anchor="end" font-size="12.5" font-weight="600" fill="currentColor">t</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="104.5,136.6 121.5,161.4"/>
  <text x="122.0" y="153.0" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="130.5,174.6 145.8,196.9"/>
  <text x="148.0" y="191.0" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">m</text>
  <circle cx="100" cy="62" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="100" cy="96" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="100" cy="130" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="74" cy="168" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="48" cy="206" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="48" cy="206" r="11" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.2"/>
  <circle cx="126" cy="168" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="152" cy="206" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="152" cy="206" r="11" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.2"/>
  <text x="300" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Radix trie: 4 nodes</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="300.0,74.0 300.0,138.0"/>
  <text x="309.0" y="110.0" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">te</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="295.1,152.3 260.7,197.3"/>
  <text x="268.0" y="180.0" text-anchor="end" font-size="12.5" font-weight="600" fill="var(--accent)">st</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="304.9,152.3 339.3,197.3"/>
  <text x="332.0" y="180.0" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">am</text>
  <circle cx="300" cy="66" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="300" cy="146" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="254" cy="206" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="254" cy="206" r="11" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.2"/>
  <circle cx="346" cy="206" r="8" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="346" cy="206" r="11" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.2"/>
  <text x="48" y="232" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">test</text>
  <text x="152" y="232" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">team</text>
  <text x="254" y="232" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">test</text>
  <text x="346" y="232" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">team</text>
  <text x="200" y="254" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Adding team to a lone test edge splits it after te.</text>
</svg>
```

### How much memory does a trie use compared to storing the strings directly?
It depends entirely on prefix sharing. With heavy sharing (a real dictionary), common prefixes are stored once, which can *save* space versus N independent strings. With little sharing plus array children, a trie can *explode* — up to O(N * L * R) pointer slots in the pathological array-per-node case. The number of nodes is bounded by the total number of distinct prefixes across all words, up to O(sum of word lengths). Radix compression is the standard fix when memory is the concern.

### How do you delete a word from a trie?
Walk to the word's final node and clear its `isEnd` flag — the word is now logically absent. Optionally, prune bottom-up: if that node has no children and is not itself another word's end, remove it, then check its parent, and so on up the path until you hit a node that is either a branch point or an end marker. Pruning reclaims memory but you must stop the moment a node is still needed (has children or `isEnd`), or you would delete a valid shorter word or a shared prefix.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 264" role="img" aria-label="A trie of car and cart; deleting cart removes the t node, deleting car only clears a flag" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Delete: clear the flag, prune what is unused</text>
  <text x="14" y="44" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Start: car and cart stored</text>
  <circle cx="34" cy="72" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="34" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="46.0,72.0 70.0,72.0"/>
  <circle cx="82" cy="72" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="82" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="94.0,72.0 118.0,72.0"/>
  <circle cx="130" cy="72" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="130" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">r</text>
  <circle cx="130" cy="72" r="15" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="142.0,72.0 166.0,72.0"/>
  <circle cx="178" cy="72" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="178" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">t</text>
  <circle cx="178" cy="72" r="15" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.2"/>
  <text x="14" y="116" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Delete cart</text>
  <circle cx="34" cy="144" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="34" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="46.0,144.0 70.0,144.0"/>
  <circle cx="82" cy="144" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="82" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="94.0,144.0 118.0,144.0"/>
  <circle cx="130" cy="144" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="130" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">r</text>
  <circle cx="130" cy="144" r="15" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="142.0,144.0 166.0,144.0"/>
  <rect x="166" y="132" width="24" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="178.0" y="148.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">t</text>
  <text x="202" y="140" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">t is pruned: no children.</text>
  <text x="202" y="156" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Stop at r: car ends here.</text>
  <text x="14" y="188" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Delete car instead</text>
  <circle cx="34" cy="216" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="34" y="220.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="46.0,216.0 70.0,216.0"/>
  <circle cx="82" cy="216" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="82" y="220.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="94.0,216.0 118.0,216.0"/>
  <circle cx="130" cy="216" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="130" y="220.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">r</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="142.0,216.0 166.0,216.0"/>
  <circle cx="178" cy="216" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="178" y="220.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">t</text>
  <circle cx="178" cy="216" r="15" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.2"/>
  <text x="202" y="212" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Only the flag on r goes.</text>
  <text x="202" y="228" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">cart still needs the node.</text>
  <text x="200" y="256" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Double ring = word-end (isEnd).</text>
</svg>
```

### How would you count the number of words with a given prefix efficiently?
Store a `count` (subtree word-count) in each node, incremented along the whole path on every insert and decremented on delete. Then "how many words start with X" is a single O(P) walk to X's node followed by reading its `count` — no subtree traversal at all. Without the cached count you would have to DFS the entire subtree, which is O(subtree size).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="A trie of car, cart, care and dog with the number of words below each node; the prefix car reads 3" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A count at every node</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="188.7,54.4 141.3,81.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="211.9,53.3 278.1,82.7"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="130.0,101.0 130.0,117.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="290.0,101.0 290.0,117.0"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="130.0,143.0 130.0,159.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="290.0,143.0 290.0,159.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="120.8,181.2 99.2,202.8"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="139.2,181.2 160.8,202.8"/>
  <circle cx="200" cy="48" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="130" cy="88" r="13" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="130" y="92.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <text x="149" y="92" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="290" cy="88" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="290" y="92.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">d</text>
  <text x="309" y="92" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="130" cy="130" r="13" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="130" y="134.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <text x="149" y="134" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="290" cy="130" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="290" y="134.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">o</text>
  <text x="309" y="134" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="130" cy="172" r="13" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="130" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">r</text>
  <text x="149" y="176" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">3</text>
  <circle cx="290" cy="172" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="290" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">g</text>
  <text x="309" y="176" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="90" cy="212" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="90" y="216.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">t</text>
  <text x="71" y="216" text-anchor="end" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="170" cy="212" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="170" y="216.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <text x="189" y="216" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="219" y="46" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">root</text>
  <text x="16" y="176" text-anchor="start" font-size="11.5" fill="var(--accent)">car: 3 words</text>
  <text x="200" y="250" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Walk to the prefix, read its count. No subtree scan.</text>
</svg>
```

### How do you find the longest word in a trie that is a prefix of a given string?
This is the "longest-prefix match" used in IP routing and word segmentation. Walk the trie following the input string's characters; each time you pass through a node with `isEnd = true`, record it as the best match so far. Stop when you can no longer descend (no matching child) or you exhaust the input. The last recorded end marker is the longest stored word that prefixes the input — done in O(L) over the input length.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 224" role="img" aria-label="Walking a trie of car, cart and cartoon with the input cartel stops after cart, the last word-end passed" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Longest stored prefix of cartel</text>
  <text x="14" y="46" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Input</text>
  <rect x="67" y="32" width="26" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="80.0" y="48.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <rect x="113" y="32" width="26" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="126.0" y="48.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <rect x="159" y="32" width="26" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="172.0" y="48.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">r</text>
  <rect x="205" y="32" width="26" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="218.0" y="48.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">t</text>
  <rect x="251" y="32" width="26" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="264.0" y="48.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="297" y="32" width="26" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="310.0" y="48.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">l</text>
  <text x="14" y="88" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Trie</text>
  <circle cx="34" cy="112" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="34" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor"> </text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="46.0,112.0 68.0,112.0"/>
  <circle cx="80" cy="112" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="80" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="92.0,112.0 114.0,112.0"/>
  <circle cx="126" cy="112" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="126" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="138.0,112.0 160.0,112.0"/>
  <circle cx="172" cy="112" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="172" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">r</text>
  <circle cx="172" cy="112" r="15" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="184.0,112.0 206.0,112.0"/>
  <circle cx="218" cy="112" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="218" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">t</text>
  <circle cx="218" cy="112" r="15" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="230.0,112.0 252.0,112.0"/>
  <circle cx="264" cy="112" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="264" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">o</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="276.0,112.0 298.0,112.0"/>
  <circle cx="310" cy="112" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="310" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">o</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="322.0,112.0 344.0,112.0"/>
  <circle cx="356" cy="112" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="356" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">n</text>
  <circle cx="356" cy="112" r="15" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.2"/>
  <text x="34" y="142" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">root</text>
  <text x="172" y="142" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">car</text>
  <text x="218" y="142" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">cart</text>
  <text x="356" y="142" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">cartoon</text>
  <text x="200" y="172" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">After cart the input wants e; the trie only has o. Stop.</text>
  <text x="200" y="192" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">Last word-end passed: cart</text>
  <text x="200" y="214" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Double ring = word-end (isEnd).</text>
</svg>
```

### Can a trie store things other than lowercase letters?
Yes — the "alphabet" is whatever symbol set you choose. Use 256 children for arbitrary bytes, the Unicode range (better via a hash map than a giant array) for international text, four symbols for DNA (A/C/G/T), or two children for a *binary trie* keyed on the bits of integers. Binary tries underpin fast XOR/maximum-pair problems and IP prefix matching, where you walk bit by bit from the most significant bit.

### When is a trie the wrong choice?
When you never do prefix work: for exact-match membership a hash set is smaller and simpler. When keys are long and mostly unique with little shared prefix, a naive trie wastes memory for no sharing benefit (reach for a radix trie or just a hash set). When the dataset is small, a sorted array plus binary search is often good enough and far simpler. And when keys are not naturally sequential/decomposable into a small symbol alphabet, the per-character model does not fit — a trie's value comes from exploiting structure in the key, and if there is none to exploit, it is pure overhead.

## Graphs

### Summary

**What this topic covers**
A graph is a set of *vertices* (nodes) connected by *edges* (relationships). Unlike trees, graphs allow cycles, disconnected pieces, multiple edges, and arbitrary connectivity — they model anything relational: roads, social networks, dependencies, state machines, the web. This topic is specifically about *how you represent a graph in memory* — adjacency list, adjacency matrix, edge list — and the terminology and trade-offs that decide which one you reach for, because that choice dominates the complexity of every algorithm you then run on it.

**Key terms**
*Vertex/node* and *edge*. *Directed* — edges have a direction (u->v is not v->u), as in a Twitter follow. *Undirected* — edges are symmetric, as in Facebook friendship. *Weighted* — edges carry a value (distance, cost, capacity). *Degree* — number of edges at a vertex; for directed graphs split into *in-degree* (arrows in) and *out-degree* (arrows out). *Sparse* vs *dense* — few edges (E close to V) vs many (E close to V^2). *Path*, *cycle*, *connected component*, *DAG* (directed acyclic graph). *Adjacency* — u and v are adjacent if an edge joins them.

**Core mechanics**
Three representations. An *adjacency list* stores, per vertex, a list of its neighbours — total space O(V + E), "is u adjacent to v?" costs O(degree(u)), and iterating a vertex's neighbours is optimal (you touch only real edges). An *adjacency matrix* is a V-by-V grid where cell [u][v] marks an edge (or holds its weight) — space O(V^2), edge existence and weight lookup are O(1), but iterating neighbours costs O(V) even for a vertex with one edge. An *edge list* is just an array of (u, v, weight) triples — space O(E), trivial to store and sort, but answering "are u and v adjacent?" means scanning all edges O(E). The invariant to remember: your representation fixes the cost of the two questions algorithms ask most — "who are u's neighbours?" and "is there an edge u-v?".

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 318" role="img" aria-label="Finding the neighbours of D in an adjacency list and in a matrix" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Who are D's neighbours?</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="90.0,58.0 90.0,86.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="101.2,50.2 148.8,67.8"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="101.2,93.8 148.8,76.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="171.3,68.1 223.7,49.9"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="247.0,46.0 298.0,46.0"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="170.6,77.6 224.4,106.4"/>
  <circle cx="90" cy="46" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="90" y="50.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <circle cx="90" cy="98" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="90" y="102.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <circle cx="160" cy="72" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="160" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <circle cx="235" cy="112" r="12" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="235" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <circle cx="235" cy="46" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="235" y="50.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <circle cx="310" cy="46" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="310" y="50.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">F</text>
  <text x="92" y="148" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Adjacency list</text>
  <text x="302" y="148" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Adjacency matrix</text>
  <text x="20" y="182.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="30.0,178.0 45.0,178.0"/>
  <path d="M52.0,178.0L45.0,174.0L45.0,182.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="56" y="169" width="22" height="18" rx="3" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="67" y="182.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">B</text>
  <rect x="80" y="169" width="22" height="18" rx="3" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="91" y="182.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">C</text>
  <text x="226" y="182.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <text x="252" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A</text>
  <rect x="242" y="169" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="251" y="182.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="262" y="169" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="271" y="182.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="282" y="169" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="291" y="182.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="302" y="169" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="311" y="182.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="322" y="169" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="331" y="182.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="342" y="169" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="351" y="182.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="20" y="202.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="30.0,198.0 45.0,198.0"/>
  <path d="M52.0,198.0L45.0,194.0L45.0,202.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="56" y="189" width="22" height="18" rx="3" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="67" y="202.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A</text>
  <rect x="80" y="189" width="22" height="18" rx="3" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="91" y="202.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">C</text>
  <text x="226" y="202.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="272" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">B</text>
  <rect x="242" y="189" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="251" y="202.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="262" y="189" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="271" y="202.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="282" y="189" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="291" y="202.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="302" y="189" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="311" y="202.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="322" y="189" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="331" y="202.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="342" y="189" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="351" y="202.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="20" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="30.0,218.0 45.0,218.0"/>
  <path d="M52.0,218.0L45.0,214.0L45.0,222.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="56" y="209" width="22" height="18" rx="3" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="67" y="222.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A</text>
  <rect x="80" y="209" width="22" height="18" rx="3" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="91" y="222.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">B</text>
  <rect x="104" y="209" width="22" height="18" rx="3" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="115" y="222.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">D</text>
  <rect x="128" y="209" width="22" height="18" rx="3" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="139" y="222.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">E</text>
  <text x="226" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="292" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">C</text>
  <rect x="242" y="209" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="251" y="222.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="262" y="209" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="271" y="222.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="282" y="209" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="291" y="222.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="302" y="209" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="311" y="222.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="322" y="209" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="331" y="222.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="342" y="209" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="351" y="222.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="20" y="242.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">D</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="30.0,238.0 45.0,238.0"/>
  <path d="M52.0,238.0L45.0,234.0L45.0,242.0Z" fill="var(--accent)"/>
  <rect x="56" y="229" width="22" height="18" rx="3" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="67" y="242.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">C</text>
  <text x="226" y="242.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">D</text>
  <text x="312" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">D</text>
  <rect x="242" y="229" width="18" height="18" rx="2" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="251" y="242.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="262" y="229" width="18" height="18" rx="2" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="271" y="242.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="282" y="229" width="18" height="18" rx="2" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="291" y="242.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="302" y="229" width="18" height="18" rx="2" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="311" y="242.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="322" y="229" width="18" height="18" rx="2" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="331" y="242.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="342" y="229" width="18" height="18" rx="2" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="351" y="242.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="20" y="262.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="30.0,258.0 45.0,258.0"/>
  <path d="M52.0,258.0L45.0,254.0L45.0,262.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="56" y="249" width="22" height="18" rx="3" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="67" y="262.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">C</text>
  <rect x="80" y="249" width="22" height="18" rx="3" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="91" y="262.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">F</text>
  <text x="226" y="262.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <text x="332" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">E</text>
  <rect x="242" y="249" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="251" y="262.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="262" y="249" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="271" y="262.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="282" y="249" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="291" y="262.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="302" y="249" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="311" y="262.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="322" y="249" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="331" y="262.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="342" y="249" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="351" y="262.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="20" y="282.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">F</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="30.0,278.0 45.0,278.0"/>
  <path d="M52.0,278.0L45.0,274.0L45.0,282.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="56" y="269" width="22" height="18" rx="3" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="67" y="282.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">E</text>
  <text x="226" y="282.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">F</text>
  <text x="352" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">F</text>
  <rect x="242" y="269" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="251" y="282.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="262" y="269" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="271" y="282.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="282" y="269" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="291" y="282.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="302" y="269" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="311" y="282.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="322" y="269" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="331" y="282.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="342" y="269" width="18" height="18" rx="2" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="351" y="282.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="92" y="305" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">reads 1 entry: O(degree)</text>
  <text x="302" y="305" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">reads all 6 cells: O(V)</text>
</svg>
```

**Trade-offs**
Adjacency list is the default for the sparse graphs that dominate real problems: O(V + E) memory and neighbour iteration that traversals (BFS/DFS) love. Adjacency matrix shines only when the graph is dense, when you need O(1) edge-existence checks, or when you want to do linear-algebra-style operations (transitive closure, counting paths via matrix powers) — but its O(V^2) memory is fatal for large sparse graphs (a million vertices would need a trillion cells). Edge list is ideal when the algorithm consumes edges directly and doesn't need adjacency queries — Kruskal's MST sorts the edge list; Bellman-Ford relaxes every edge each round.

**Common confusions**
Defaulting to a matrix because it "looks simpler" and then blowing the memory budget on a sparse graph. Forgetting that an undirected edge appears *twice* in an adjacency list (once in each endpoint's list) and that the matrix is symmetric. Confusing in-degree and out-degree, or assuming a directed graph's total in-degree differs from its out-degree (they are equal — every edge contributes one of each). Thinking neighbour iteration on a matrix is cheap — it is O(V) per vertex, O(V^2) to sweep the whole graph even if there are only a handful of edges. Assuming a graph is connected or acyclic when the problem never promised it.

**Why interviewers ask**
Representation choice is the first real decision in almost every graph problem, and it silently sets the complexity of everything downstream — pick a matrix for a sparse million-node graph and your O(V^2) memory sinks you before you write a line of BFS. Interviewers want to hear you ask "sparse or dense? directed? weighted?" and justify the structure against the operations the algorithm needs. The classic angle: "how would you represent this graph, and why?" A crisp answer — adjacency list for sparse traversal, matrix for dense/O(1)-edge-check, edge list for edge-centric algorithms like Kruskal — signals you think about data layout, not just algorithms in the abstract.

### What is the difference between a graph and a tree?
A tree is a special connected, acyclic, undirected graph with exactly V-1 edges and a single path between any two nodes. A general graph relaxes all of that: it may have cycles, be disconnected (multiple components), have more than V-1 edges (up to V^2), be directed, and have multiple edges or self-loops. Every tree is a graph, but graph algorithms must additionally handle cycles (a `visited` set to avoid infinite loops) and disconnection (you may need to start a traversal from several vertices to reach everything).

### What is an adjacency list and what are its costs?
An adjacency list stores, for each vertex, a collection of its neighbours (often `Map<Vertex, List<Vertex>>` or an array of lists). Space is O(V + E). Iterating a vertex u's neighbours is O(degree(u)) — optimal, since you touch only actual edges. Checking "is u adjacent to v?" is O(degree(u)) because you scan u's list. It is the standard representation for sparse graphs and the natural fit for BFS/DFS, whose whole job is "visit my neighbours."

### What is an adjacency matrix and when is it worth the O(V^2) memory?
It is a V-by-V grid where entry [u][v] is 1 (or the edge weight) if an edge exists, else 0 (or infinity). Edge existence and weight lookup are O(1), and it is symmetric for undirected graphs. It costs O(V^2) memory regardless of edge count, and iterating a vertex's neighbours is O(V). It is worth it when the graph is *dense* (E near V^2, so you were going to use ~V^2 space anyway), when you need constant-time edge checks, or for matrix-algebra tricks like counting length-k paths via matrix powers.

### What is an edge list and what is it good for?
An edge list is simply an array of edges, each a tuple (u, v) or (u, v, weight). Space is O(E), and it is the simplest possible representation. Its strength is algorithms that process *all edges* rather than querying adjacency: Kruskal's MST sorts the edge list by weight then unions endpoints; Bellman-Ford relaxes every edge V-1 times. Its weakness is adjacency queries — "is u adjacent to v?" or "who are u's neighbours?" both require an O(E) scan.

### How do you decide which representation to use?
Ask three questions: is the graph sparse or dense, and what operations dominate? Sparse graph with traversal/neighbour queries -> adjacency list (the common default). Dense graph or frequent O(1) edge-existence checks -> adjacency matrix. Edge-centric algorithm that just iterates edges (Kruskal, Bellman-Ford) -> edge list. Then sanity-check memory: an adjacency matrix on a million-vertex sparse graph needs ~10^12 cells and is a non-starter, so the list wins by default at scale.

### What do "sparse" and "dense" mean, and where is the crossover?
Sparse means the edge count E is close to V (roughly O(V)); dense means E is close to the maximum V^2 (roughly O(V^2)). Most real-world graphs — road networks, social graphs, dependency graphs — are sparse: each node connects to a small, roughly constant number of others. The crossover for representation is memory: below ~V^2/word-size edges the adjacency list's O(V+E) beats the matrix's fixed O(V^2); only when E approaches V^2 does the matrix's constant-factor edge access justify its footprint.

### What is the degree of a vertex, and what is in-degree vs out-degree?
Degree is the number of edges incident to a vertex. In an undirected graph that is just the neighbour count (a self-loop counts twice by convention). In a directed graph it splits: *out-degree* is the number of edges leaving the vertex, *in-degree* the number entering. On Twitter, your out-degree is who you follow and your in-degree is your follower count. A handshake fact: the sum of all degrees equals 2E in an undirected graph, and total in-degree equals total out-degree equals E in a directed one.

### How do you represent a weighted graph in each format?
Adjacency list: store neighbours as (neighbour, weight) pairs instead of bare vertices. Adjacency matrix: put the weight in cell [u][v] and use a sentinel (0 or infinity, chosen so it can't be confused with a real weight) for "no edge". Edge list: each entry becomes a triple (u, v, weight). Weighted representation is what algorithms like Dijkstra (adjacency list plus a priority queue) and Floyd-Warshall (matrix) build on.

### How does an undirected graph differ from a directed one in memory?
In an undirected adjacency list every edge u-v is stored *twice* — v appears in u's list and u in v's — so an undirected list has 2E total entries. In a matrix the undirected graph is *symmetric* ([u][v] == [v][u]), so you can store just the upper triangle to halve memory. A directed graph stores each edge once (only u->v), giving an asymmetric matrix and single-entry adjacency lists. Forgetting the double-entry for undirected lists is a classic bug that makes edges effectively one-way.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 312" role="img" aria-label="The same two edges as an undirected and a directed graph, with their adjacency lists and matrices" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Undirected edges are stored twice</text>
  <text x="100" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Undirected</text>
  <circle cx="40" cy="70" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="40" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="53.0,70.0 87.0,70.0"/>
  <circle cx="100" cy="70" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="100" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="113.0,70.0 147.0,70.0"/>
  <circle cx="160" cy="70" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="160" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="50" y="116" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A:</text>
  <rect x="66" y="100" width="30" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="81.0" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="50" y="144" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B:</text>
  <rect x="66" y="128" width="30" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="81.0" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="100" y="128" width="30" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="115.0" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="50" y="172" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C:</text>
  <rect x="66" y="156" width="30" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="81.0" y="172.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="100" y="200" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">4 entries = 2E</text>
  <text x="50" y="236" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A</text>
  <text x="77" y="217" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">A</text>
  <rect x="64" y="222" width="26" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="77.0" y="237.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="90" y="222" width="26" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="103.0" y="237.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="116" y="222" width="26" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="129.0" y="237.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="50" y="258" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">B</text>
  <text x="103" y="217" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">B</text>
  <rect x="64" y="244" width="26" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="77.0" y="259.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="90" y="244" width="26" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="103.0" y="259.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="116" y="244" width="26" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="129.0" y="259.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="50" y="280" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">C</text>
  <text x="129" y="217" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">C</text>
  <rect x="64" y="266" width="26" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="77.0" y="281.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="90" y="266" width="26" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="103.0" y="281.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="116" y="266" width="26" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="129.0" y="281.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="300" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Directed</text>
  <circle cx="240" cy="70" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="240" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="253.0,70.0 280.0,70.0"/>
  <path d="M287.0,70.0L280.0,74.0L280.0,66.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="300" cy="70" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="300" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="313.0,70.0 340.0,70.0"/>
  <path d="M347.0,70.0L340.0,74.0L340.0,66.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="360" cy="70" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="360" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="250" y="116" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A:</text>
  <rect x="266" y="100" width="30" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="281.0" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="250" y="144" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B:</text>
  <rect x="266" y="128" width="30" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="281.0" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="250" y="172" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C:</text>
  <text x="266" y="172" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">empty</text>
  <text x="300" y="200" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">2 entries = E</text>
  <text x="250" y="236" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A</text>
  <text x="277" y="217" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">A</text>
  <rect x="264" y="222" width="26" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="277.0" y="237.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="290" y="222" width="26" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="303.0" y="237.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="316" y="222" width="26" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="329.0" y="237.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="250" y="258" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">B</text>
  <text x="303" y="217" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">B</text>
  <rect x="264" y="244" width="26" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="277.0" y="259.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="290" y="244" width="26" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="303.0" y="259.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="316" y="244" width="26" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="329.0" y="259.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="250" y="280" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">C</text>
  <text x="329" y="217" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">C</text>
  <rect x="264" y="266" width="26" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="277.0" y="281.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="290" y="266" width="26" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="303.0" y="281.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="316" y="266" width="26" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="329.0" y="281.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="106" y="306" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">matrix is symmetric</text>
  <text x="306" y="306" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">matrix is not</text>
</svg>
```

### Why is iterating all neighbours slow on an adjacency matrix?
Because the matrix has no notion of "which cells are edges" — to find vertex u's neighbours you must scan its entire row of V cells and check each for a non-zero entry, an O(V) operation even if u has only one neighbour. Sweeping every vertex's neighbours is therefore O(V^2). An adjacency list stores only real edges, so the same sweep is O(V + E). For sparse graphs traversed with BFS/DFS this difference is the whole ballgame.

### What is a connected component, and how does it affect traversal?
A connected component is a maximal set of vertices all reachable from each other (for directed graphs the analogue is a *strongly* connected component, reachable both ways). A single BFS/DFS only explores the component containing its start vertex, so to cover a possibly-disconnected graph you loop over all vertices and launch a new traversal from any not-yet-visited one — the number of launches equals the number of components. Assuming the graph is one connected blob is a common source of "why did my algorithm miss half the nodes" bugs.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 238" role="img" aria-label="Six vertices in three components; the outer loop starts a traversal at 1, 4 and 6 and skips visited vertices" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">One launch per component</text>
  <rect x="22" y="48" width="116" height="102" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="170" y="48" width="60" height="102" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="290" y="48" width="60" height="102" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="64.0,74.0 96.0,74.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="103.0,86.1 87.0,113.9"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="57.0,86.1 73.0,113.9"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,88.0 200.0,112.0"/>
  <circle cx="50" cy="74" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="50" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="110" cy="74" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="110" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="80" cy="126" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="80" y="130.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="200" cy="74" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="200" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="200" cy="126" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="200" y="130.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="320" cy="100" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="320" y="104.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="80" y="42" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">launch 1</text>
  <text x="200" y="42" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">launch 2</text>
  <text x="320" y="42" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">launch 3</text>
  <rect x="40" y="168" width="40" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="60.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="96" y="168" width="40" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="116.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="152" y="168" width="40" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="172.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="208" y="168" width="40" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="228.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="264" y="168" width="40" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="284.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="320" y="168" width="40" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="340.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="200" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Loop over all vertices: launch where highlighted,</text>
  <text x="200" y="228" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">skip the rest as already visited. 3 launches, 3 components.</text>
</svg>
```

### What is a DAG and why does it matter?
A DAG is a *directed acyclic graph* — directed edges with no cycles. It matters because acyclicity unlocks a *topological ordering*: a linear sequence of vertices where every edge points forward. That ordering is exactly what you need for scheduling with dependencies, build systems, course prerequisites, and dynamic programming over the graph. Detecting whether a directed graph is a DAG (via cycle detection in DFS or Kahn's algorithm) is a frequent interview subtask.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 268" role="img" aria-label="A directed acyclic graph of five vertices, and the same edges with the vertices in a line so that all arrows point right" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A DAG and one topological order</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="83.2,81.3 140.2,61.0"/>
  <path d="M146.8,58.7L141.6,64.8L138.9,57.3Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="83.2,90.7 140.2,111.0"/>
  <path d="M146.8,113.3L138.9,114.7L141.6,107.2Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="173.2,58.7 230.2,79.0"/>
  <path d="M236.8,81.3L228.9,82.7L231.6,75.2Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="173.2,113.3 230.2,93.0"/>
  <path d="M236.8,90.7L231.6,96.8L228.9,89.3Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="264.0,86.0 309.0,86.0"/>
  <path d="M316.0,86.0L309.0,90.0L309.0,82.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="70" cy="86" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="70" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <circle cx="160" cy="54" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="160" y="58.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <circle cx="160" cy="118" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="160" y="122.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <circle cx="250" cy="86" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="250" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <circle cx="330" cy="86" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="330" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="62.0,184.0 103.0,184.0"/>
  <path d="M110.0,184.0L103.0,188.0L103.0,180.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="48.0,170.0 48.0,152.0 200.0,152.0 200.0,163.0"/>
  <path d="M200.0,170.0L196.0,163.0L204.0,163.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="124.0,198.0 124.0,216.0 276.0,216.0 276.0,205.0"/>
  <path d="M276.0,198.0L280.0,205.0L272.0,205.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="214.0,184.0 255.0,184.0"/>
  <path d="M262.0,184.0L255.0,188.0L255.0,180.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="290.0,184.0 331.0,184.0"/>
  <path d="M338.0,184.0L331.0,188.0L331.0,180.0Z" fill="var(--accent)"/>
  <circle cx="48" cy="184" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="48" y="188.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <circle cx="124" cy="184" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="124" y="188.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <circle cx="200" cy="184" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="200" y="188.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <circle cx="276" cy="184" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="276" y="188.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <circle cx="352" cy="184" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="352" y="188.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <text x="200" y="242" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">In the line, every arrow points forward.</text>
  <text x="200" y="258" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">With a cycle, no such line exists.</text>
</svg>
```

### How much memory does each representation use for a graph with V=10^6 and E=2*10^6?
Adjacency list: O(V + E) ~ 3 million entries — a few tens of MB, entirely practical. Edge list: O(E) ~ 2 million triples — similar order, fine. Adjacency matrix: O(V^2) = 10^12 cells — about 125 GB even at one bit per cell, and a terabyte at one byte, completely infeasible. This is the concrete reason the adjacency list is the default for large real-world (sparse) graphs and why proposing a matrix at this scale is an immediate red flag.

### If you need O(1) edge-existence checks on a sparse graph without an O(V^2) matrix, what do you do?
Keep the adjacency list but back each vertex's neighbours with a hash set instead of a plain list, or maintain a global hash set of (u, v) pairs. That gives expected O(1) "is u adjacent to v?" while preserving O(V + E) memory and O(degree) neighbour iteration — you get the matrix's fast edge check without its quadratic footprint. The trade is hashing overhead and slightly worse cache locality than a packed array; for most sparse graphs it is the pragmatic best of both worlds.

### How would you represent a graph that changes over time (edges added and removed)?
An adjacency list with hash-set neighbour collections handles dynamic edges well: adding or removing an edge is expected O(1), and neighbour iteration stays O(degree). An adjacency matrix also supports O(1) add/remove but only if V is fixed and small enough to afford O(V^2) memory — growing V means reallocating the whole grid. An edge list makes insertion O(1) (append) but deletion O(E) (find then remove), so it is poor for churn. For heavily dynamic graphs the hash-set-backed adjacency list is usually the right call.

## Union-Find (Disjoint Set Union)

### Summary

**What this topic covers**
Union-Find, also called Disjoint Set Union (DSU), maintains a collection of disjoint sets under two operations: `find(x)` (which set does x belong to?) and `union(x, y)` (merge the sets containing x and y). It answers *dynamic connectivity* — "are these two elements in the same group, and can I keep merging groups efficiently?" — in near-constant amortized time. The mental model: each set is a rooted tree; the root is the set's canonical representative, and two elements are in the same set exactly when they share a root.

**Key terms**
*Representative/root* — the canonical element identifying a set; `find` returns it. *parent[]* — the array where each element points to its parent, and a root points to itself. *find(x)* — follow parent pointers up to the root. *union(x, y)* — link the root of one set under the root of the other. *Path compression* — during `find`, re-point visited nodes directly at the root to flatten the tree. *Union by rank* — attach the shorter tree under the taller one (rank ~ an upper bound on height). *Union by size* — attach the smaller tree under the larger (size = element count). *Inverse Ackermann alpha(n)* — the astronomically slow-growing function bounding amortized cost.

**Core mechanics**
Represent the sets as an array `parent[]` where `parent[x]` is x's parent and a root satisfies `parent[x] == x`. `find(x)` walks up until it hits a root. `union(x, y)` calls `find` on both and, if the roots differ, points one root at the other. Naively this can degrade into a long chain making `find` O(n). Two optimizations fix that. *Union by rank/size* keeps trees shallow by always hanging the smaller/shorter tree under the bigger/taller one, bounding height at O(log n) on its own. *Path compression* flattens the path during every `find` by re-pointing each visited node straight at the root. Applied *together*, the amortized cost per operation drops to O(alpha(n)) — inverse Ackermann — which is at most 4 or 5 for any n that fits in the universe, i.e. effectively constant.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 315" role="img" aria-label="find(1) walks a chain 1, 2, 3, 4 to the root, then re-points every visited node straight at the root" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">find also flattens the path</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="80" y="50" text-anchor="middle">Before find(1)</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="290" y="50" text-anchor="middle">After</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="80,203 80,195"/>
  <path fill="currentColor" fill-opacity=".8" d="M80,187L84.5,195L75.5,195Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="80,157 80,149"/>
  <path fill="currentColor" fill-opacity=".8" d="M80,141L84.5,149L75.5,149Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="80,111 80,103"/>
  <path fill="currentColor" fill-opacity=".8" d="M80,95L84.5,103L75.5,103Z"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="80" cy="80" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="80" y="84" text-anchor="middle">4</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="80" cy="126" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="80" y="130" text-anchor="middle">3</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="80" cy="172" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="80" y="176" text-anchor="middle">2</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="80" cy="218" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="80" y="222" text-anchor="middle">1</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="104" y="84" text-anchor="start">root</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="106" y="136" text-anchor="start">3 hops</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="106" y="151" text-anchor="start">to climb</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="235.7,160.5 275.2,113.6"/>
  <path fill="var(--accent)" d="M280.3,107.5L278.6,116.5L271.7,110.7Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="290,157 290,119"/>
  <path fill="var(--accent)" d="M290,111L294.5,119L285.5,119Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="344.3,160.5 304.8,113.6"/>
  <path fill="var(--accent)" d="M299.7,107.5L308.3,110.7L301.4,116.5Z"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="290" cy="96" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="290" y="100" text-anchor="middle">4</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="226" cy="172" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="226" y="176" text-anchor="middle">1</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="290" cy="172" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="290" y="176" text-anchor="middle">2</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="354" cy="172" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="354" y="176" text-anchor="middle">3</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="314" y="100" text-anchor="start">root</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="290" y="212" text-anchor="middle">1 hop each, next time</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="166,140 192,140"/>
  <path fill="var(--accent)" d="M200,140L192,144.5L192,135.5Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="254" text-anchor="middle">parent[1..4]:  2, 3, 4, 4   becomes   4, 4, 4, 4</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="274" text-anchor="middle">Same root means same set. Add union by rank, which</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="289" text-anchor="middle">hangs the shorter tree under the taller, and each</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="304" text-anchor="middle">operation is effectively constant, amortized.</text>
</svg>
```

**Trade-offs**
DSU is spectacular at what it does — near-O(1) merges and same-set queries in O(n) space — but it is deliberately limited: it supports *union* but not *split/un-merge* (removing an edge is not supported without extra machinery), and it tells you *whether* two elements are connected, not the actual path between them. Compared to running BFS/DFS to test connectivity (O(V+E) per query), DSU shines when connectivity queries and merges are *interleaved and numerous* — it answers each in amortized O(alpha(n)) after cheap updates. If the graph is static and you ask connectivity once, a single traversal is simpler; if edges stream in and you must repeatedly test connectivity, DSU wins decisively.

**Common confusions**
Believing one optimization is enough — path compression alone gives O(log n) amortized, union by rank alone gives O(log n) worst case; you need *both* for the near-constant alpha(n) bound. Confusing rank with exact height (rank is an upper bound that path compression can render loose, which is fine — you don't update ranks during compression). Trying to *undo* a union or delete an element — vanilla DSU can't. Mutating a root's parent to a non-root and breaking the "roots point to themselves" invariant. And quoting O(1) as if it were literally constant rather than the amortized inverse-Ackermann bound.

**Why interviewers ask**
Union-Find is the cleanest example of amortized analysis paying off and of picking the exact structure a dynamic-connectivity problem demands. It is the engine of Kruskal's MST (union edges cheapest-first, skipping any that would form a cycle), of counting connected components, of detecting cycles in an undirected graph as you add edges, and of dynamic equivalence problems (grid percolation, account merging, friend circles). The classic angle: "as edges arrive one at a time, efficiently report the number of connected components" — the DSU answer is amortized O(alpha(n)) per edge. It reveals whether a candidate knows this specialized tool and can articulate *why* the two optimizations together buy near-constant time.

### What problem does Union-Find solve?
It solves *dynamic connectivity*: maintaining a partition of elements into disjoint sets while efficiently (1) merging two sets and (2) asking whether two elements are in the same set. The word "dynamic" is key — the groupings change over time as you union, and you interleave those merges with membership queries. It is the go-to structure when connectivity relationships are built up incrementally, as in "process these edges one by one and keep telling me how the components look."

### How are the sets represented internally?
As a forest of rooted trees stored in a single `parent[]` array. `parent[x]` holds x's parent; a root is its own parent (`parent[x] == x`). Every element in the same tree — reachable by walking parent pointers to the same root — belongs to the same set, and that root is the set's representative. This array-of-parents layout is why the whole structure fits in O(n) space and why operations are simple pointer walks.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 258" role="img" aria-label="Two trees of elements above the parent array that stores both of them" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Two sets, one parent array</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="78.5,94.2 96.9,73.1"/>
  <path d="M101.5,67.8L99.9,75.7L93.9,70.5Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="141.5,94.2 123.1,73.1"/>
  <path d="M118.5,67.8L126.1,70.5L120.1,75.7Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="70.0,137.0 70.0,124.0"/>
  <path d="M70.0,117.0L74.0,124.0L66.0,124.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="290.0,91.0 290.0,78.0"/>
  <path d="M290.0,71.0L294.0,78.0L286.0,78.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="110" cy="58" r="13" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="110" y="62.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <circle cx="70" cy="104" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="70" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="150" cy="104" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="150" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="70" cy="150" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="70" y="154.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="290" cy="58" r="13" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="290" y="62.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="290" cy="104" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="290" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="131" y="62" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">root</text>
  <text x="311" y="62" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">root</text>
  <text x="14" y="202" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">x</text>
  <text x="14" y="182" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">parent[x]</text>
  <rect x="98" y="164" width="44" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="120.0" y="182.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="120" y="207" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="142" y="164" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="164.0" y="182.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="164" y="207" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="186" y="164" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="208.0" y="182.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="208" y="207" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="230" y="164" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="252.0" y="182.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="252" y="207" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="274" y="164" width="44" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="296.0" y="182.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="296" y="207" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <rect x="318" y="164" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="340.0" y="182.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="340" y="207" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="200" y="231" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A root is its own parent. Elements that walk up to the</text>
  <text x="200" y="248" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">same root are in the same set: 0 to 3, and 4 to 5.</text>
</svg>
```

### How do find and union work in their basic form?
`find(x)` follows parent pointers from x upward until it reaches a root (a node whose parent is itself) and returns that root. `union(x, y)` finds both roots; if they are equal the elements are already together and nothing happens, otherwise it points one root at the other, merging the two trees into one.

```text
find(x):
  while parent[x] != x:
    x = parent[x]
  return x

union(x, y):
  rx, ry = find(x), find(y)
  if rx != ry:
    parent[rx] = ry
```

### Why can naive Union-Find degrade to O(n) per operation?
Because naive `union` may always attach a tall tree under a small one, building a long chain — in the worst case a linked list of n elements. Then `find` on the deepest element walks all n parent pointers, so both `find` and any `union` that calls it become O(n). A sequence of such unions gives O(n) per operation, no better than a linked list. The two optimizations exist precisely to prevent this pathological chaining.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 232" role="img" aria-label="Four unions, each hanging the big tree under a single node, build a chain of five" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Naive unions can build a chain</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">union(0,1), union(0,2), union(0,3), union(0,4)</text>
  <text x="14" y="60" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Each one hangs the whole tree under a lone node.</text>
  <circle cx="40" cy="104" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="40" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="55.0,104.0 98.0,104.0"/>
  <path d="M105.0,104.0L98.0,108.0L98.0,100.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="120" cy="104" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="120" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="135.0,104.0 178.0,104.0"/>
  <path d="M185.0,104.0L178.0,108.0L178.0,100.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="200" cy="104" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="200" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="215.0,104.0 258.0,104.0"/>
  <path d="M265.0,104.0L258.0,108.0L258.0,100.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="280" cy="104" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="280" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="295.0,104.0 338.0,104.0"/>
  <path d="M345.0,104.0L338.0,108.0L338.0,100.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="360" cy="104" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="360" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="360" y="136" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">root</text>
  <text x="40" y="136" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">deepest</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="40.0,158.0 353.0,158.0"/>
  <path d="M360.0,158.0L353.0,162.0L353.0,154.0Z" fill="var(--accent)"/>
  <text x="200" y="176" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">find(0) walks 4 pointers</text>
  <text x="200" y="205" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">With n elements the chain is n long, so find is O(n),</text>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">and so is every union that calls it.</text>
</svg>
```

### What is union by rank?
Union by rank keeps trees shallow by always attaching the tree of *lower rank* under the root of *higher rank*, where rank is an upper bound on the tree's height. If both roots have equal rank, pick either as the new root and increment its rank by one. Because you never make the taller tree taller unnecessarily, height stays O(log n). Rank is a cheap proxy for height — you don't recompute actual heights, you just carry this bound.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="Joining two trees the wrong way gives height 3, by rank it stays at height 2" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Hang the lower rank under the higher</text>
  <text x="100" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Taller under shorter</text>
  <text x="300" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">Union by rank</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="122.7,101.3 111.3,84.5"/>
  <path d="M107.3,78.7L114.6,82.3L108.0,86.8Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="107.3,145.3 118.7,128.5"/>
  <path d="M122.7,122.7L122.0,130.8L115.4,126.3Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="152.7,145.3 141.3,128.5"/>
  <path d="M137.3,122.7L144.6,126.3L138.0,130.8Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="160.0,187.0 160.0,176.0"/>
  <path d="M160.0,169.0L164.0,176.0L156.0,176.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="68.7,102.4 86.5,82.8"/>
  <path d="M91.3,77.6L89.5,85.5L83.6,80.1Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="100" cy="68" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="100" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">x</text>
  <circle cx="60" cy="112" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="60" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">y</text>
  <circle cx="130" cy="112" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="130" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <circle cx="100" cy="156" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="100" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <circle cx="160" cy="156" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="160" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <circle cx="160" cy="200" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="160" y="204.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">d</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="259.8,103.4 285.0,81.2"/>
  <path d="M290.2,76.6L287.6,84.2L282.3,78.2Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="300.0,99.0 300.0,88.0"/>
  <path d="M300.0,81.0L304.0,88.0L296.0,88.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="300.0,143.0 300.0,132.0"/>
  <path d="M300.0,125.0L304.0,132.0L296.0,132.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="340.2,103.4 315.0,81.2"/>
  <path d="M309.8,76.6L317.7,78.2L312.4,84.2Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="350.0,143.0 350.0,132.0"/>
  <path d="M350.0,125.0L354.0,132.0L346.0,132.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="300" cy="68" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="300" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <circle cx="250" cy="112" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="250" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <circle cx="300" cy="112" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="300" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <circle cx="350" cy="112" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="350" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">x</text>
  <circle cx="300" cy="156" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="300" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">d</text>
  <circle cx="350" cy="156" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="350" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">y</text>
  <text x="60" y="226" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">height 3</text>
  <text x="300" y="226" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">height 2, as before</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="200.0,36.0 200.0,212.0"/>
  <text x="200" y="252" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Equal ranks: pick either root and add one to its rank.</text>
</svg>
```

### What is union by size, and how does it differ from union by rank?
Union by size attaches the tree with *fewer elements* under the root of the larger tree, tracking a `size[]` count per root instead of a rank. It achieves the same O(log n) height bound and the same asymptotic guarantees as union by rank. The practical difference is what you track: size gives you the element count of each set for free (useful when the problem asks "how big is this component?"), whereas rank tracks a height bound. Either works; pick size when you need component sizes.

### What is path compression?
Path compression flattens the tree during `find`: once you locate the root, you re-point every node visited on the way up to point *directly* at the root. Subsequent `find` calls on those nodes then reach the root in one hop. It costs nothing extra asymptotically (you already walked the path) and dramatically shortens future traversals.

```text
find(x):        # with path compression
  if parent[x] != x:
    parent[x] = find(parent[x])   # re-point x straight at root
  return parent[x]
```

### Why do you need both path compression and union by rank/size?
Each optimization alone gives only O(log n) amortized per operation — union by rank bounds height at O(log n), and path compression alone also yields O(log n) amortized. It is the *combination* that collapses the amortized cost to O(alpha(n)), inverse Ackermann, which is effectively constant. They are complementary: union by rank/size keeps trees from growing tall in the first place, and path compression flattens whatever depth does occur. Using only one leaves logarithmic factors on the table.

### What is the inverse Ackermann function and why is it "effectively constant"?
The Ackermann function grows unimaginably fast, so its inverse alpha(n) grows unimaginably *slowly* — alpha(n) is at most 4 for any n up to roughly the number of atoms in the observable universe, and 5 for absurdly larger values. So although O(alpha(n)) is technically not O(1), for every input you will ever run it is bounded by a tiny constant. That is why practitioners describe optimized Union-Find as "near-constant" or "essentially O(1) amortized" per operation.

### How is Union-Find used in Kruskal's algorithm for MST?
Kruskal builds a minimum spanning tree by sorting all edges by weight ascending, then greedily adding each edge *unless* it would create a cycle. Union-Find is the cycle test: for edge (u, v), if `find(u) == find(v)` the endpoints are already connected so adding the edge forms a cycle — skip it; otherwise `union(u, v)` and keep the edge. After sorting (O(E log E)), the DSU work is O(E * alpha(V)), so DSU is the piece that makes the connectivity checks cheap enough for the whole algorithm to be efficient.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 254" role="img" aria-label="A weighted graph and its edges in weight order, each kept or skipped by comparing roots" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Kruskal: Union-Find is the cycle test</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="36.0,84.0 36.0,146.0"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="46.4,150.6 125.6,79.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="50.0,70.0 122.0,70.0"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="136.0,84.0 136.0,146.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="50.0,160.0 122.0,160.0"/>
  <circle cx="36" cy="70" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="36" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <circle cx="36" cy="160" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="36" y="164.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <circle cx="136" cy="70" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="136" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <circle cx="136" cy="160" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="136" y="164.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <text x="26" y="119" text-anchor="end" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="74" y="110" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="86" y="62" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="146" y="119" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="86" y="176" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="180" y="48" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Edges, lightest first</text>
  <rect x="180" y="58" width="66" height="23" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="213.0" y="73.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">AB  1</text>
  <text x="256" y="74" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">keep: union</text>
  <rect x="180" y="87" width="66" height="23" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="213.0" y="102.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">BC  2</text>
  <text x="256" y="103" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">keep: union</text>
  <rect x="180" y="116" width="66" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="213.0" y="131.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">AC  3</text>
  <text x="256" y="132" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">skip: same root</text>
  <rect x="180" y="145" width="66" height="23" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="213.0" y="160.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">CD  4</text>
  <text x="256" y="161" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">keep: union</text>
  <rect x="180" y="174" width="66" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="213.0" y="189.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">BD  5</text>
  <text x="256" y="190" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">skip: same root</text>
  <text x="200" y="227" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Same root means already connected, so the edge would</text>
  <text x="200" y="244" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">close a cycle. Solid edges are the spanning tree.</text>
</svg>
```

### How do you count connected components with Union-Find?
Initialize a counter to n (every element starts as its own singleton set). Each time a `union` actually merges two *different* sets, decrement the counter by one; if the two elements were already in the same set, leave it unchanged. After processing all edges, the counter holds the number of connected components. This gives amortized O(alpha(n)) per edge, ideal for the streaming-edges version of the problem.

### How does Union-Find detect a cycle in an undirected graph?
Process edges one at a time. For each edge (u, v), call `find` on both endpoints: if they already share a root, this edge connects two already-connected vertices and therefore closes a cycle — report it. Otherwise `union(u, v)` and continue. This detects the first cycle-forming edge in amortized O(alpha(n)) per edge, and is exactly the check Kruskal uses to *avoid* cycles. (Note it applies to undirected graphs; directed-cycle detection uses DFS coloring instead.)

### Can Union-Find split a set or remove an element?
Not in its standard form — it supports only *union* (merge), never split or delete. Path compression and lazy tree structure make undoing a merge impossible without extra machinery, because you have thrown away the history of how the tree was built. If you need un-merge, you use a different approach: an offline technique (process operations in reverse so deletions become additions), a *rollback/undoable* DSU that forgoes path compression so it can record and revert changes, or a fully separate dynamic-connectivity structure. Interviewers sometimes probe this limitation to see if you know DSU's boundaries.

### When would you use Union-Find instead of BFS/DFS for connectivity?
Use DSU when connectivity queries and merges are *interleaved and numerous* — edges arrive over time and you must repeatedly answer "are these connected?" or "how many components now?" Each operation is amortized O(alpha(n)) after cheap array updates, far better than re-running an O(V+E) traversal per query. Use BFS/DFS when the graph is static and you need connectivity once, or when you need the *actual path* between nodes — which DSU cannot give you, since it only tracks membership, not routes.

### What are some classic problems where Union-Find is the right tool?
Kruskal's MST (cycle-free greedy edge selection); counting connected components or "number of provinces / friend circles"; detecting a redundant edge that creates a cycle; dynamic equivalence problems like "accounts merge" (unioning accounts sharing an email) and "equations satisfiability" (a==b, b!=c consistency); grid problems like number-of-islands variants and percolation (union adjacent open cells, ask if top connects to bottom); and any "process a stream of merge operations, answer same-group queries" scenario. The tell is *dynamic grouping with same-set queries* — that is DSU's home turf.

## Segment Trees & Fenwick Trees (BIT)

### Summary

**What this topic covers**
This topic covers the two workhorse structures for range queries with updates: the segment tree and the Fenwick tree (Binary Indexed Tree, or BIT). Both answer "aggregate over range `[l, r]`" while the underlying array keeps mutating, in `O(log n)` per operation. The mental model: a plain prefix-sum array gives `O(1)` range-sum but `O(n)` updates; these structures buy back cheap updates by storing partial aggregates in a tree instead of one flat cumulative row.

**Key terms**
*Range query*: fold an associative operation (sum, min, max, gcd) over `a[l..r]`. *Point update*: change one element. *Range update*: add a delta to every element in `[l, r]`. *Prefix sum*: cumulative array where `pre[i] = a[0]+...+a[i]`. *Segment tree*: a binary tree where each node owns an interval and stores its aggregate. *Lazy propagation*: deferring a pending range update on a node until a child is actually visited. *Fenwick tree / BIT*: a flat array that stores partial sums indexed by the low bit trick, supporting prefix-sum and point-update in `O(log n)`.

**Core mechanics**
A segment tree over `n` leaves is a near-complete binary tree with `~2n` to `4n` nodes; each internal node stores `agg(left child, right child)`. A query walks down splitting `[l, r]` into `O(log n)` canonical node-intervals and folds their aggregates. A point update rewrites one leaf and re-folds its `O(log n)` ancestors. Range updates need lazy propagation: you stamp the delta on the highest fully-covered nodes and push it down only when a later query descends through them. A Fenwick tree is subtler and tighter: `tree[i]` holds the sum of a block of length `i & (-i)` ending at `i`. Prefix-sum walks down by `i -= i & (-i)`; update walks up by `i += i & (-i)`. Both loops run `O(log n)` iterations.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 283" role="img" aria-label="A segment tree of sums over eight values; the query over indexes 2 to 6 is answered by three nodes: 5, 14 and 2" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Sum of a[2..6] from three nodes</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="12" y="42" width="373" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="198.5" y="59" text-anchor="middle">31</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="12" y="76" width="185" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="104.5" y="93" text-anchor="middle">9</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="200" y="76" width="185" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="292.5" y="93" text-anchor="middle">22</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="12" y="110" width="91" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="57.5" y="127" text-anchor="middle">4</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="106" y="110" width="91" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="151.5" y="127" text-anchor="middle">5</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="200" y="110" width="91" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="245.5" y="127" text-anchor="middle">14</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="294" y="110" width="91" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="339.5" y="127" text-anchor="middle">8</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="12" y="144" width="44" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="34" y="161" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="59" y="144" width="44" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="81" y="161" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="106" y="144" width="44" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="128" y="161" text-anchor="middle">4</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="153" y="144" width="44" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="175" y="161" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="200" y="144" width="44" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="222" y="161" text-anchor="middle">5</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="247" y="144" width="44" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="269" y="161" text-anchor="middle">9</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="294" y="144" width="44" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="316" y="161" text-anchor="middle">2</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="341" y="144" width="44" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="363" y="161" text-anchor="middle">6</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="34" y="186" text-anchor="middle">0</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="81" y="186" text-anchor="middle">1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="128" y="186" text-anchor="middle">2</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="175" y="186" text-anchor="middle">3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="222" y="186" text-anchor="middle">4</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="269" y="186" text-anchor="middle">5</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="316" y="186" text-anchor="middle">6</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="363" y="186" text-anchor="middle">7</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="106,196 338,196"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="106,190 106,202"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="338,190 338,202"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="223.5" y="218" text-anchor="middle">query: 5 + 14 + 2 = 21</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="242" text-anchor="middle">The bottom row is the array; each box above holds the</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="257" text-anchor="middle">sum of the boxes under it. A query uses O(log n) boxes.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="272" text-anchor="middle">Changing one value re-adds only the boxes above it.</text>
</svg>
```

**Trade-offs**
Prefix-sum array: `O(1)` query, `O(n)` update, `O(n)` space, immutable-friendly. BIT: `O(log n)` both, `~n` words, tiny constant, sums/invertible ops only. Segment tree: `O(log n)` both, `~4n` nodes plus a lazy array, but handles *any* associative op and supports range updates and range-min/max where a BIT struggles. Rule of thumb: static array with only queries, use prefix sums; point-update plus prefix/range-sum, use a BIT for its speed and simplicity; range-min/max, range assignment, or range-add-range-query, reach for a segment tree with lazy propagation.

**Common confusions**
Candidates conflate "prefix sum" with "Fenwick tree" — a prefix-sum array can't be updated cheaply; that's the whole reason BIT exists. Another trap: thinking a BIT does range-min. It can't in general, because min isn't invertible (you can't subtract a prefix), whereas range-sum works because sum is invertible. People also forget a segment tree needs lazy propagation for range updates — without it, a range-add is `O(n log n)`. And the `4n` sizing: a recursive segment tree can touch indices up to `~4n`, so undersizing the array corrupts it.

**Why interviewers ask**
These structures separate candidates who memorized LeetCode from those who understand the query-vs-update tension. The classic angle: "range sum with updates" — a strong candidate names all three options and picks based on op-invertibility and update type, rather than reflexively coding a segment tree. Bit-manipulation fluency (`i & -i`) and the invariant reasoning behind lazy propagation are strong senior signals.

### What problem do segment trees and Fenwick trees solve that a plain array doesn't?

They solve range queries with mutation. A plain array gives `O(1)` element access but `O(n)` range-sum. A prefix-sum array flips that: `O(1)` range-sum but `O(n)` to apply any update, because one changed element invalidates every downstream cumulative entry. Segment trees and BITs sit in the middle: `O(log n)` for both range query and update, which is the right trade when the data mutates and you query ranges repeatedly.

### How does a Fenwick tree compute a prefix sum in O(log n)?

Each index `i` in the BIT stores the sum of a contiguous block ending at `i` whose length is `i & (-i)` — the value of its lowest set bit. To get `prefix(i)`, you accumulate `tree[i]`, then jump to `i -= i & (-i)`, repeating until `i` hits 0. Each step strips one set bit, so the loop runs at most as many times as there are bits in `i`, giving `O(log n)`.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 258" role="img" aria-label="Fenwick tree blocks over eight values, with the three blocks that make up prefix 7 marked" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">prefix(7): three blocks, no gaps</text>
  <rect x="17" y="121" width="44" height="25" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="39.0" y="137.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="17" y="92" width="90" height="25" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="62.0" y="108.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="109" y="121" width="44" height="25" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="131.0" y="137.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="17" y="63" width="182" height="25" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="108.0" y="79.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="201" y="121" width="44" height="25" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="223.0" y="137.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="201" y="92" width="90" height="25" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="246.0" y="108.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">14</text>
  <rect x="293" y="121" width="44" height="25" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="315.0" y="137.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="17" y="34" width="366" height="25" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="50.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">31</text>
  <text x="39.0" y="164" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="85.0" y="164" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="131.0" y="164" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="177.0" y="164" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">4</text>
  <text x="223.0" y="164" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="269.0" y="164" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">6</text>
  <text x="315.0" y="164" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">7</text>
  <text x="361.0" y="164" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">8</text>
  <text x="200" y="192" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7 (111)  →  6 (110)  →  4 (100)  →  0</text>
  <text x="200" y="212" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">2 + 14 + 9 = 25</text>
  <text x="200" y="231" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Block i ends at i and is i &amp; (-i) long. Each step drops</text>
  <text x="200" y="248" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">the lowest set bit, so it lands just before that block.</text>
</svg>
```

```text
prefix(i):
  s = 0
  while i > 0:
    s += tree[i]        # block ending at i
    i -= i & (-i)       # drop lowest set bit
  return s
```

### How does a Fenwick tree apply a point update?

To add `delta` to element `i`, you update every BIT block that covers `i` by walking *up*: `tree[i] += delta`, then `i += i & (-i)`, repeating while `i <= n`. Adding the low bit jumps to the next block that contains `i`. Like the prefix walk, it touches `O(log n)` entries. Note the asymmetry: prefix-sum walks by *subtracting* the low bit, update walks by *adding* it.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 254" role="img" aria-label="Fenwick tree blocks with the three blocks that contain element 3 marked for update" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Add 5 to element 3: climb the blocks</text>
  <rect x="17" y="121" width="44" height="25" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="39.0" y="137.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="17" y="92" width="90" height="25" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="62.0" y="108.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="109" y="121" width="44" height="25" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="131.0" y="137.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4→9</text>
  <rect x="17" y="63" width="182" height="25" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="108.0" y="79.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9 → 14</text>
  <rect x="201" y="121" width="44" height="25" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="223.0" y="137.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="201" y="92" width="90" height="25" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="246.0" y="108.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">14</text>
  <rect x="293" y="121" width="44" height="25" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="315.0" y="137.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="17" y="34" width="366" height="25" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200.0" y="50.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">31 → 36</text>
  <text x="39.0" y="164" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="85.0" y="164" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="131.0" y="164" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">3</text>
  <text x="177.0" y="164" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">4</text>
  <text x="223.0" y="164" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="269.0" y="164" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="315.0" y="164" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <text x="361.0" y="164" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">8</text>
  <text x="200" y="192" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">3 (0011)  →  4 (0100)  →  8 (1000)</text>
  <text x="200" y="227" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Every block that covers element 3 gets the delta.</text>
  <text x="200" y="244" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Adding the low bit jumps to the next one; stop past n.</text>
</svg>
```

### Why is a Fenwick tree 1-indexed?

The low-bit trick `i & (-i)` needs a nonzero index to make progress; at `i = 0` the low bit is 0 and the loop would never advance (or spin). One-indexing makes 0 the natural sentinel that terminates the prefix walk and keeps the block math clean. If your data is 0-indexed, you shift by one when talking to the BIT.

### How do you get a range sum [l, r] from a Fenwick tree?

Compute `prefix(r) - prefix(l-1)`. This works because sum is *invertible*: the contribution of `a[0..l-1]` can be subtracted off. That invertibility requirement is exactly why a vanilla BIT handles sum, xor, and count but not min or max — you can't recover `min(a[l..r])` from `min(prefix r)` and `min(prefix l-1)`.

### How is a segment tree structured in memory?

Usually a flat array of size `~4n`, treating it as an implicit binary tree: node `1` is the root, node `k` has children `2k` and `2k+1`. Each node owns an interval; leaves map to single elements, internal nodes store `agg(children)`. The `4n` sizing comes from the tree not being perfectly balanced when `n` isn't a power of two — the recursion can address indices up to nearly `4n`, so a `2n` array can overflow.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 278" role="img" aria-label="A segment tree over six elements with node numbers, and the flat array slots those nodes use" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Six leaves, but index 13 is used</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="188.3,53.7 121.7,86.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="211.7,53.7 278.3,86.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="100.4,100.8 71.6,127.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="119.6,100.8 148.4,127.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="280.4,100.8 251.6,127.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="299.6,100.8 328.4,127.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="55.4,147.2 42.6,168.8"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="68.6,147.2 81.4,168.8"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="235.4,147.2 222.6,168.8"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="248.6,147.2 261.4,168.8"/>
  <circle cx="200" cy="48" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="200" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="110" cy="92" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="110" y="96.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="290" cy="92" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="290" y="96.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="62" cy="136" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="62" y="140.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="158" cy="136" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="158" y="140.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="242" cy="136" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="242" y="140.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <circle cx="338" cy="136" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="338" y="140.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <circle cx="36" cy="180" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="36" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <circle cx="88" cy="180" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="88" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <circle cx="216" cy="180" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="216" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">12</text>
  <circle cx="268" cy="180" r="13" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="268" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">13</text>
  <text x="220" y="46" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">root owns [0..5]</text>
  <text x="24" y="72" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">node k has children</text>
  <text x="24" y="87" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">2k, 2k+1</text>
  <rect x="11" y="206" width="27" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="24.5" y="222.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="38" y="206" width="27" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="51.5" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="65" y="206" width="27" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="78.5" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="92" y="206" width="27" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="105.5" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="119" y="206" width="27" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="132.5" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="146" y="206" width="27" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="159.5" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="173" y="206" width="27" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="186.5" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <rect x="200" y="206" width="27" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="213.5" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <rect x="227" y="206" width="27" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="240.5" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <rect x="254" y="206" width="27" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="267.5" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="281" y="206" width="27" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="294.5" y="222.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">10</text>
  <rect x="308" y="206" width="27" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="321.5" y="222.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">11</text>
  <rect x="335" y="206" width="27" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="348.5" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">12</text>
  <rect x="362" y="206" width="27" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="375.5" y="222.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">13</text>
  <text x="200" y="251" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Slots 10 and 11 stay empty, yet 13 is needed: an array</text>
  <text x="200" y="268" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">of 2n = 12 slots would overflow. Hence ~4n.</text>
</svg>
```

### How does a segment tree answer a range query in O(log n)?

The query `[l, r]` recurses from the root. If a node's interval is fully inside `[l, r]`, return its stored aggregate. If it's disjoint, return the identity (0 for sum, +inf for min). Otherwise recurse into both children and combine. The key fact: `[l, r]` decomposes into `O(log n)` fully-covered "canonical" nodes across the tree, at most `~2 log n` of them, and the recursion visits at most `~4 log n` nodes.

### What is lazy propagation and why do you need it?

Lazy propagation defers range updates. Without it, adding a delta to `[l, r]` would touch every leaf — `O(n)`. Instead, when a node's interval is fully covered by the update, you adjust that node's aggregate and stamp a "pending" delta in a parallel lazy array, then stop. The pending delta is *pushed down* to children only when a later operation actually descends through that node. This keeps range-update and range-query both at `O(log n)`.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="A segment tree after a range add: two covered nodes carry a pending delta and nodes below are untouched" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Add 3 to a[2..7]: stamp and stop</text>
  <rect x="17" y="34" width="366" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="51.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">49</text>
  <rect x="17" y="66" width="182" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="108.0" y="83.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">15</text>
  <rect x="17" y="98" width="90" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="62.0" y="115.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="17" y="130" width="44" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="39.0" y="147.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="63" y="130" width="44" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="85.0" y="147.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="109" y="98" width="90" height="27" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="154.0" y="115.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">11 (+3)</text>
  <rect x="109" y="130" width="44" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="131.0" y="147.7" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <rect x="155" y="130" width="44" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="177.0" y="147.7" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="201" y="66" width="182" height="27" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="292.0" y="83.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">34 (+3)</text>
  <rect x="201" y="98" width="90" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="246.0" y="115.7" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">14</text>
  <rect x="201" y="130" width="44" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="223.0" y="147.7" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <rect x="247" y="130" width="44" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="269.0" y="147.7" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">9</text>
  <rect x="293" y="98" width="90" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="338.0" y="115.7" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">8</text>
  <rect x="293" y="130" width="44" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="315.0" y="147.7" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="339" y="130" width="44" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="361.0" y="147.7" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="39.0" y="175" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="85.0" y="175" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="131.0" y="175" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="177.0" y="175" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="223.0" y="175" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="269.0" y="175" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="315.0" y="175" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="361.0" y="175" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <text x="200" y="197" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">(+3): owed to the children. Dashed: old sums</text>
  <text x="200" y="218" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A fully covered node fixes its own sum and keeps the</text>
  <text x="200" y="235" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">delta pending. It moves down only when a later</text>
  <text x="200" y="252" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">operation descends through that node.</text>
</svg>
```

### When would you pick a BIT over a segment tree?

When the operation is invertible (sum, count, xor), you only need point updates plus prefix/range queries, and you care about constant factors or code brevity. A BIT is roughly half the memory of a segment tree, has a tiny constant, and is a dozen lines. Reach for a segment tree only when you need non-invertible aggregates (min/max/gcd), range updates with lazy propagation, or you're storing richer per-node state.

### Can a Fenwick tree do range updates?

Yes, with a trick: use a *difference array* representation. To add `delta` to `[l, r]`, do `update(l, +delta)` and `update(r+1, -delta)`; then `prefix(i)` of the BIT gives the current value at index `i`. For range-update *and* range-query, you maintain two BITs (the standard "range update range query" construction). It's elegant but if you also need min/max, a lazy segment tree is the cleaner answer.

### Why is min/max harder than sum for these structures?

Because min and max are not invertible. Range-sum works on a BIT via `prefix(r) - prefix(l-1)` — you subtract off the unwanted prefix. There's no "subtract" for min: knowing `min(a[0..r])` and `min(a[0..l-1])` tells you nothing about `min(a[l..r])`. Segment trees handle min/max fine because they *combine* canonical sub-intervals directly rather than subtracting prefixes, but a plain BIT cannot.

### What's the space complexity of each option?

Prefix-sum array: exactly `n` (or `n+1`). Fenwick tree: `n+1` words — as lean as it gets for a mutable structure. Segment tree: `~2n` to `4n` nodes, doubled again if you carry a lazy array. So for pure point-update sum queries, the BIT is the memory-frugal choice; the segment tree pays for its generality in space.

### How would you find the k-th smallest element with a Fenwick tree?

Build a BIT over value-frequencies (index = value, stored = count). Then binary-search on the bit positions: walk down from the highest bit, at each step tentatively adding the low-bit block and checking whether its cumulative count is still below `k`. This "binary lifting on a BIT" finds the k-th element in `O(log n)` instead of `O(log^2 n)` for a naive binary search over prefix queries — a classic senior follow-up.

### When does a plain prefix-sum array still beat both?

When the data is static (built once, never mutated) and you only run range-sum queries. Then `O(1)` per query with `O(n)` preprocessing and `O(n)` space is unbeatable — no tree needed. The moment updates enter, or you need range-min on a static array (where a sparse table gives `O(1)` min queries), the calculus changes. Always ask "does it mutate?" before reaching for a tree.

### How do you extend a segment tree to store more than one aggregate per node?

Store a small struct per node — for example, sum, min, max, and count — and define a `merge(left, right)` that combines all fields at once. Queries and updates are unchanged in shape; only the combine function grows. This is how you get "range sum and range max simultaneously" or maintain the max-subarray aggregate per node. The rule: as long as your state has an associative `merge` and an identity, a segment tree can carry it.

## Skip Lists & Balanced-Tree Alternatives

### Summary

**What this topic covers**
This topic covers the skip list — a probabilistic, multi-level linked list that delivers `O(log n)` expected search, insert, and delete without the rotation machinery of a balanced binary search tree — plus its cousins the treap and other randomized BSTs. The mental model: take a sorted linked list, then add express lanes above it so search can skip ahead in big strides instead of crawling node by node.

**Key terms**
*Skip list*: a stack of sorted linked lists where each higher level is a sparse "express lane" over the one below. *Level / tower*: how many lanes a given node participates in; chosen randomly at insert. *Promotion probability `p`*: the coin-flip chance (usually `0.5`) a node is copied up to the next level. *Expected time*: average over the randomness, not a guaranteed worst case. *Treap*: a BST that also obeys a heap on random priorities, staying balanced in expectation. *Randomized BST*: any tree that uses randomness (priorities or random rebuild choices) instead of strict balance rules to stay `O(log n)`.

**Core mechanics**
A skip list keeps `~log n` levels. Level 0 is the full sorted list; each node is promoted to level `k+1` with probability `p`, so level 1 has `~n/2` nodes, level 2 has `~n/4`, and so on. Search starts at the top-left, moves right while the next key is `<=` target, and drops a level when it would overshoot — descending `~log n` levels and taking `O(1/p)` expected steps per level, so `O(log n)` overall. Insert finds the position, flips coins to pick the new node's height, and splices it into every level up to that height by rewiring forward pointers. No rotations, no rebalancing pass — just local pointer surgery.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 267" role="img" aria-label="A three level skip list; the search for 17 rides the top lane to 12, drops two levels and steps to 17" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Search for 17: ride high, drop late</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="10" y="61" width="28" height="26" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="24" y="78" text-anchor="middle">L2</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="39,74 182,74"/>
  <path fill="currentColor" fill-opacity=".8" d="M190,74L182,78.5L182,69.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="221,74 376,74"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="192" y="61" width="30" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="207" y="78" text-anchor="middle">12</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="10" y="109" width="28" height="26" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="24" y="126" text-anchor="middle">L1</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="39,122 88,122"/>
  <path fill="currentColor" fill-opacity=".8" d="M96,122L88,126.5L88,117.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="128,122 182,122"/>
  <path fill="currentColor" fill-opacity=".8" d="M190,122L182,126.5L182,117.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="222,122 276,122"/>
  <path fill="currentColor" fill-opacity=".8" d="M284,122L276,126.5L276,117.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="315,122 376,122"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="98" y="109" width="30" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="113" y="126" text-anchor="middle">6</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="192" y="109" width="30" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="207" y="126" text-anchor="middle">12</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="286" y="109" width="30" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="301" y="126" text-anchor="middle">19</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="10" y="157" width="28" height="26" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="24" y="174" text-anchor="middle">L0</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="39,170 41,170"/>
  <path fill="currentColor" fill-opacity=".8" d="M49,170L41,174.5L41,165.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="81,170 88,170"/>
  <path fill="currentColor" fill-opacity=".8" d="M96,170L88,174.5L88,165.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="128,170 135,170"/>
  <path fill="currentColor" fill-opacity=".8" d="M143,170L135,174.5L135,165.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="175,170 182,170"/>
  <path fill="currentColor" fill-opacity=".8" d="M190,170L182,174.5L182,165.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="222,170 229,170"/>
  <path fill="currentColor" fill-opacity=".8" d="M237,170L229,174.5L229,165.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="269,170 276,170"/>
  <path fill="currentColor" fill-opacity=".8" d="M284,170L276,174.5L276,165.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="316,170 323,170"/>
  <path fill="currentColor" fill-opacity=".8" d="M331,170L323,174.5L323,165.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="362,170 376,170"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="51" y="157" width="30" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="66" y="174" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="98" y="157" width="30" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="113" y="174" text-anchor="middle">6</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="145" y="157" width="30" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="160" y="174" text-anchor="middle">9</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="192" y="157" width="30" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="207" y="174" text-anchor="middle">12</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="239" y="157" width="30" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="254" y="174" text-anchor="middle">17</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="286" y="157" width="30" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="301" y="174" text-anchor="middle">19</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="333" y="157" width="30" height="26" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="348" y="174" text-anchor="middle">25</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="39,74 182,74"/>
  <path fill="var(--accent)" d="M190,74L182,78.5L182,69.5Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="207,87 207,99"/>
  <path fill="var(--accent)" d="M207,107L202.5,99L211.5,99Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="207,135 207,147"/>
  <path fill="var(--accent)" d="M207,155L202.5,147L211.5,147Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="222,170 229,170"/>
  <path fill="var(--accent)" d="M237,170L229,174.5L229,165.5Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="227" y="64" text-anchor="start">end of lane: drop</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="215" y="148" text-anchor="start">19 is too far: drop</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="254" y="202" text-anchor="middle">found</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="226" text-anchor="middle">Coin flips choose each tower's height, so a lane has</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="241" text-anchor="middle">about half the nodes of the one below. That gives</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="256" text-anchor="middle">O(log n) expected, with no rotations.</text>
</svg>
```

**Trade-offs**
Versus a red-black or AVL tree, a skip list trades *guaranteed* `O(log n)` for *expected* `O(log n)`, and in return you get dramatically simpler code — no rotation cases, no color invariants. It uses `~1/(1-p)` pointers per node on average (`~2` at `p=0.5`), about the same as a lean BST's two child pointers. It shines for concurrent structures: because updates are local pointer swaps, lock-free and fine-grained-locking implementations are far easier than rebalancing a shared tree. That's why Redis uses skip lists for sorted sets and why `java.util.concurrent` ships `ConcurrentSkipListMap`.

**Common confusions**
The big one: skip lists are `O(log n)` *expected*, not worst case — an unlucky run of coin flips can degrade a search, though the probability is astronomically small for large `n`. Candidates also over-focus on memory ("wasteful pointers") while missing the real win: concurrency and implementation simplicity. Another confusion is thinking treaps and skip lists are unrelated — both replace deterministic balancing with randomness; the treap does it inside a BST via priorities, the skip list via node heights.

**Why interviewers ask**
Skip lists probe whether you understand that randomization can replace complex invariants, and whether you know what real systems actually use (Redis, LevelDB memtables, Java's concurrent maps). The classic angle: "implement an ordered map without a balanced BST" or "why does Redis use a skip list for ZSET instead of a tree?" — the expected answer touches range queries, rank operations, and lock-friendliness.

### What is a skip list in one sentence?

A skip list is a sorted linked list augmented with multiple levels of "express lane" forward pointers, so search can skip over many elements at once and reach any key in `O(log n)` expected time. It's an ordered dictionary built from probabilistic layering rather than tree balancing.

### How does search work in a skip list?

Start at the head of the top (sparsest) level. Move right as long as the next node's key is less than or equal to the target. When the next key would overshoot, drop down one level and continue. You keep dropping until level 0, where you either land on the key or confirm it's absent. Each level contributes `O(1)` expected horizontal steps and there are `~log n` levels, so search is `O(log n)` expected.

### How are node heights chosen, and why randomly?

At insertion, a node's height is set by repeated coin flips: start at level 1, and while a flip comes up heads (probability `p`, typically `0.5`), promote it one level higher. This yields a geometric distribution — about half the nodes stay at level 1, a quarter reach level 2, and so on. The randomness makes the level populations self-balancing *in expectation* without the structure ever inspecting global shape or rebalancing.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 224" role="img" aria-label="Bars showing half the nodes at height 1, a quarter at 2, an eighth at 3 and so on" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Coin flips set the height (p = 0.5)</text>
  <text x="14" y="42" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">height</text>
  <text x="84" y="42" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">share of nodes that stop there</text>
  <text x="34" y="64" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="84" y="50" width="220.0" height="19" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="312.0" y="64" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1/2</text>
  <text x="34" y="90" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="84" y="76" width="110.0" height="19" fill="currentColor" fill-opacity="0.3"/>
  <text x="202.0" y="90" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1/4</text>
  <text x="34" y="116" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="84" y="102" width="55.0" height="19" fill="currentColor" fill-opacity="0.3"/>
  <text x="147.0" y="116" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1/8</text>
  <text x="34" y="142" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="84" y="128" width="27.5" height="19" fill="currentColor" fill-opacity="0.3"/>
  <text x="119.5" y="142" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1/16</text>
  <text x="34" y="168" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="84" y="154" width="13.75" height="19" fill="currentColor" fill-opacity="0.3"/>
  <text x="105.75" y="168" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1/32</text>
  <text x="194" y="146" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Tails at once: height 1.</text>
  <text x="194" y="161" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Each heads adds a level.</text>
  <text x="200" y="197" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">No node looks at the overall shape. The lanes thin out</text>
  <text x="200" y="214" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">by themselves, in expectation.</text>
</svg>
```

### Why is a skip list O(log n) expected but not worst case?

Because heights come from coin flips, a pathological run could, in principle, make many nodes the same height and collapse the express lanes, degrading a search toward `O(n)`. But that requires an extraordinarily unlikely sequence of flips; for large `n` the probability of significant deviation is vanishingly small. So the *expected* and *with-high-probability* bounds are `O(log n)`, while the absolute worst case is `O(n)` — just never observed in practice.

### Why would you choose a skip list over a balanced BST?

Simplicity and concurrency. A red-black tree's insert/delete has many rotation and recoloring cases that are error-prone to implement; a skip list insert is just "find position, flip coins, splice pointers." And because updates are local, concurrent skip lists (lock-free or lane-locked) are far more tractable than concurrently rebalancing a tree. If you need an ordered map under contention, a skip list is often the pragmatic winner.

### Why does Redis use a skip list for sorted sets?

Redis ZSETs need ordered-by-score access, range queries, and rank ("give me elements ranked 10 to 20"). A skip list gives `O(log n)` insert/delete/search plus efficient range scans by walking level 0 forward, and it augments cleanly with span counts to support `O(log n)` rank queries. Redis pairs it with a hash map (member to score) so both point lookups and ordered operations are fast. The authors also cite simpler implementation than a balanced tree.

### How does a skip list support rank / order-statistic queries?

Store, on each forward pointer, the number of level-0 nodes it skips (its "span"). During a search you sum the spans of every forward pointer you traverse; that running sum is the rank of the node you land on. This turns "what's the index of key X?" and "give me the k-th element" into `O(log n)` operations — the same augmentation an order-statistic tree does with subtree sizes.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 226" role="img" aria-label="A three level skip list with a span on each pointer; the search for 17 adds spans 4 and 1" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Rank of 17: add the spans you ride</text>
  <rect x="10" y="50" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="24.0" y="67.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">L2</text>
  <rect x="10" y="102" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="24.0" y="119.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">L1</text>
  <rect x="10" y="154" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="24.0" y="171.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">L0</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="38.0,63.0 185.0,63.0"/>
  <path d="M192.0,63.0L185.0,67.0L185.0,59.0Z" fill="var(--accent)"/>
  <text x="115.0" y="57" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">4</text>
  <rect x="192" y="50" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="207.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">12</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="38.0,115.0 91.0,115.0"/>
  <path d="M98.0,115.0L91.0,119.0L91.0,111.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="68.0" y="109" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="98" y="102" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="113.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="128.0,115.0 185.0,115.0"/>
  <path d="M192.0,115.0L185.0,119.0L185.0,111.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="160.0" y="109" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="192" y="102" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="207.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">12</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="222.0,115.0 279.0,115.0"/>
  <path d="M286.0,115.0L279.0,119.0L279.0,111.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="254.0" y="109" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="286" y="102" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="301.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">19</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="38.0,167.0 44.0,167.0"/>
  <path d="M51.0,167.0L44.0,171.0L44.0,163.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="44.5" y="161" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="51" y="154" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="66.0" y="171.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="81.0,167.0 91.0,167.0"/>
  <path d="M98.0,167.0L91.0,171.0L91.0,163.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="89.5" y="161" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="98" y="154" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="113.0" y="171.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="128.0,167.0 138.0,167.0"/>
  <path d="M145.0,167.0L138.0,171.0L138.0,163.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="136.5" y="161" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="145" y="154" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="160.0" y="171.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="175.0,167.0 185.0,167.0"/>
  <path d="M192.0,167.0L185.0,171.0L185.0,163.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="183.5" y="161" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="192" y="154" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="207.0" y="171.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">12</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="222.0,167.0 232.0,167.0"/>
  <path d="M239.0,167.0L232.0,171.0L232.0,163.0Z" fill="var(--accent)"/>
  <text x="230.5" y="161" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">1</text>
  <rect x="239" y="154" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="254.0" y="171.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">17</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="269.0,167.0 279.0,167.0"/>
  <path d="M286.0,167.0L279.0,171.0L279.0,163.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="277.5" y="161" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="286" y="154" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="301.0" y="171.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">19</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="316.0,167.0 326.0,167.0"/>
  <path d="M333.0,167.0L326.0,171.0L326.0,163.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="324.5" y="161" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="333" y="154" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="348.0" y="171.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">25</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="207.0,76.0 207.0,95.0"/>
  <path d="M207.0,102.0L203.0,95.0L211.0,95.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="207.0,128.0 207.0,147.0"/>
  <path d="M207.0,154.0L203.0,147.0L211.0,147.0Z" fill="var(--accent)"/>
  <text x="230" y="68" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">4 + 1 = rank 5</text>
  <text x="200" y="199" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each number counts the bottom-lane nodes a pointer moves</text>
  <text x="200" y="216" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">past. 17 is the 5th key, found without counting them all.</text>
</svg>
```

### What's the memory overhead of a skip list?

Each node carries forward pointers equal to its height. With promotion probability `p`, the expected number of pointers per node is `1/(1-p)` — at `p=0.5` that's about 2 pointers per node on average. So pointer memory is about the same as a lean BST (which has 2 child pointers regardless), and lowering `p` trades a little speed for less memory.

### What does the promotion probability p control?

`p` tunes the speed/space trade-off. Higher `p` (denser upper levels) means fewer horizontal steps per level but more levels and more pointers — more memory, faster-ish search. Lower `p` means fewer pointers and levels but more steps per level. `p = 0.5` is the common default (halving each level); `p = 0.25` is also popular in practice because it cuts memory with only a modest constant-factor cost to search time.

### What is a treap and how does it stay balanced?

A treap is a binary search tree that is *also* a heap on randomly assigned priorities: it obeys BST order on keys and heap order on priorities. Because priorities are random, the tree's shape matches what you'd get by inserting keys in random order — expected height `O(log n)`. Insertions do a normal BST insert then rotate the node up until its priority satisfies the heap property; the randomness of priorities keeps it balanced in expectation without deterministic rules.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 256" role="img" aria-label="A treap before and after a rotation lifts key 40 above key 30 because its priority is higher" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Treap insert: add a leaf, rotate up</text>
  <text x="98" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1. BST insert of 40</text>
  <text x="300" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">2. Rotate above 30</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="99.4,82.6 70.6,111.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="120.6,82.6 149.4,111.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="69.1,133.9 88.9,160.1"/>
  <circle cx="110" cy="72" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="110" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <text x="129" y="64" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">p90</text>
  <circle cx="60" cy="122" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="60" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <text x="79" y="126" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">p70</text>
  <circle cx="160" cy="122" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="160" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <text x="179" y="126" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">p60</text>
  <circle cx="98" cy="172" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="98" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <text x="117" y="176" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">p80</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="289.4,82.6 260.6,111.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="310.6,82.6 339.4,111.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="240.9,133.9 221.1,160.1"/>
  <circle cx="300" cy="72" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="300" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <text x="319" y="64" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">p90</text>
  <circle cx="250" cy="122" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="250" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <text x="269" y="126" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">p80</text>
  <circle cx="350" cy="122" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="350" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <text x="369" y="126" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">p60</text>
  <circle cx="212" cy="172" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="212" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <text x="231" y="176" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">p70</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="200.0,110.0 219.0,110.0"/>
  <path d="M226.0,110.0L219.0,114.0L219.0,106.0Z" fill="var(--accent)"/>
  <text x="200" y="210" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">80 beats 70, so 40 goes up. 90 beats 80, so it stops.</text>
  <text x="200" y="229" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Keys stay in BST order; priorities (p, random) stay in heap</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">order, here with the largest on top.</text>
</svg>
```

### How does a skip list compare to a treap?

Both replace strict balancing with randomness, so both give `O(log n)` expected operations with simple code. A treap is a genuine BST (pointer-per-child, recursion-friendly, easy to split/merge on a key). A skip list is a layered linked list (better for forward range scans and easier concurrency). Choose a treap when you want tree operations like split/merge; choose a skip list for ordered range iteration and concurrent access.

### Can you delete from a skip list efficiently?

Yes. Search for the node while recording, at each level, the last node before the target (the "update" pointers). If found, unlink it at every level it participates in by rewiring those recorded predecessors' forward pointers past it. Then trim any now-empty top levels. Like insert, it's `O(log n)` expected and involves only local pointer changes — no global rebalancing.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" role="img" aria-label="Deleting node 12 from a skip list by pointing the node before it, on each level, past it" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Delete 12: rewire each lane past it</text>
  <rect x="10" y="50" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="24.0" y="67.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">L2</text>
  <rect x="10" y="106" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="24.0" y="123.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">L1</text>
  <rect x="10" y="162" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="24.0" y="179.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">L0</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="38.0,63.0 185.0,63.0"/>
  <path d="M192.0,63.0L185.0,67.0L185.0,59.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="192" y="50" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="207.0" y="67.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">12</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="38.0,119.0 91.0,119.0"/>
  <path d="M98.0,119.0L91.0,123.0L91.0,115.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="98" y="106" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="113.0" y="123.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="128.0,119.0 185.0,119.0"/>
  <path d="M192.0,119.0L185.0,123.0L185.0,115.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="192" y="106" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="207.0" y="123.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">12</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="222.0,119.0 279.0,119.0"/>
  <path d="M286.0,119.0L279.0,123.0L279.0,115.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="286" y="106" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="301.0" y="123.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">19</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="113.0,106.0 113.0,93.0 301.0,93.0 301.0,99.0"/>
  <path d="M301.0,106.0L297.0,99.0L305.0,99.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="38.0,175.0 44.0,175.0"/>
  <path d="M51.0,175.0L44.0,179.0L44.0,171.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="51" y="162" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="66.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="81.0,175.0 91.0,175.0"/>
  <path d="M98.0,175.0L91.0,179.0L91.0,171.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="98" y="162" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="113.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="128.0,175.0 138.0,175.0"/>
  <path d="M145.0,175.0L138.0,179.0L138.0,171.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="145" y="162" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="160.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="175.0,175.0 185.0,175.0"/>
  <path d="M192.0,175.0L185.0,179.0L185.0,171.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="192" y="162" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="207.0" y="179.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">12</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="222.0,175.0 232.0,175.0"/>
  <path d="M239.0,175.0L232.0,179.0L232.0,171.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="239" y="162" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="254.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">17</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="269.0,175.0 279.0,175.0"/>
  <path d="M286.0,175.0L279.0,179.0L279.0,171.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="286" y="162" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="301.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">19</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="316.0,175.0 326.0,175.0"/>
  <path d="M333.0,175.0L326.0,179.0L326.0,171.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="333" y="162" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="348.0" y="179.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">25</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="160.0,162.0 160.0,149.0 254.0,149.0 254.0,155.0"/>
  <path d="M254.0,162.0L250.0,155.0L258.0,155.0Z" fill="var(--accent)"/>
  <text x="232" y="67" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">lane now empty: trim it</text>
  <text x="200" y="219" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The search noted the last node before 12 on each level:</text>
  <text x="200" y="236" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6 on L1 and 9 on L0. Only their pointers change.</text>
</svg>
```

### Are skip lists cache-friendly?

Less so than a contiguous array or a B-tree. Following forward pointers chases scattered heap nodes, causing cache misses, and the multiple levels add indirection. B-trees pack many keys per cache-line-sized node and are the on-disk/in-memory choice when locality dominates. Skip lists win on implementation simplicity and concurrency, not raw cache locality — which is why databases favor B-trees for indexes but skip lists for in-memory ordered sets.

### Where are skip lists used in real systems besides Redis?

LevelDB and RocksDB use a skip list for the in-memory "memtable" that buffers writes before flushing to disk — its concurrent-friendly, ordered nature fits a write-heavy log. Java's `ConcurrentSkipListMap` and `ConcurrentSkipListSet` are the standard lock-free-ish ordered concurrent collections. Anywhere you need an ordered structure with cheap concurrent updates, a skip list is a common pick.

### If skip lists are only O(log n) expected, why trust them in production?

Because the probability of meaningful deviation shrinks exponentially with `n`, and the randomness is under your control (it comes from an internal RNG, not adversarial input), so there's no user-triggerable worst case the way a hash table has collision attacks. For large `n` the bound holds with overwhelming probability, and the operational simplicity plus concurrency benefits outweigh the theoretical worst case that essentially never materializes.

## Probabilistic Data Structures

### Summary

**What this topic covers**
This topic covers structures that trade exactness for dramatic space savings by allowing controlled, bounded error: Bloom filters (approximate set membership), Count-Min Sketch (approximate frequencies), and HyperLogLog (approximate cardinality). The mental model: instead of storing the elements, store a compact fingerprint that answers a specific question — "have I seen this?", "how many times?", "how many distinct?" — with a small, tunable probability of being wrong.

**Key terms**
*Bloom filter*: a bit array plus `k` hash functions giving membership tests with false positives but no false negatives. *False positive*: says "present" when absent. *False negative*: says "absent" when present. *Counting Bloom filter*: replaces bits with small counters so deletion is possible. *Count-Min Sketch*: a 2D counter grid estimating item frequencies with over-counting only. *HyperLogLog (HLL)*: estimates the number of distinct items using the position of the leftmost set bit in hashes. *Cardinality*: the count of distinct elements.

**Core mechanics**
A Bloom filter hashes each inserted key with `k` independent hashes and sets those `k` bits in an `m`-bit array. Membership hashes the query and checks whether *all* `k` bits are set — if any is 0 the item is definitely absent; if all are 1 it's *probably* present (other items may have set those bits). Nothing is ever removed, so false negatives are impossible. Count-Min Sketch uses `d` rows, each with its own hash into `w` buckets; increment all `d` cells on insert, and estimate a count by taking the *minimum* of the `d` cells (min cancels collision inflation). HyperLogLog buckets hashes and, per bucket, remembers the maximum number of leading zeros seen — a run of `r` leading zeros suggests `~2^r` distinct items — then harmonic-means across buckets for a robust cardinality estimate.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 322" role="img" aria-label="A Bloom filter with twelve bits and three hashes: x and y set bits; z was never added but finds all bits set, w finds a zero" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">A Bloom filter: no is certain, yes is not</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="5" y="120" width="30" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="20" y="138" text-anchor="middle">0</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="37" y="120" width="30" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="52" y="138" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="69" y="120" width="30" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="84" y="138" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="101" y="120" width="30" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="116" y="138" text-anchor="middle">0</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="133" y="120" width="30" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="148" y="138" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="165" y="120" width="30" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="180" y="138" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="197" y="120" width="30" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="212" y="138" text-anchor="middle">0</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="229" y="120" width="30" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="244" y="138" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="261" y="120" width="30" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="276" y="138" text-anchor="middle">0</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="293" y="120" width="30" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="308" y="138" text-anchor="middle">1</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="325" y="120" width="30" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="340" y="138" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="357" y="120" width="30" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="372" y="138" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="90" y="44" width="90" height="30" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="135" y="63.1" text-anchor="middle">add x</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="230" y="44" width="90" height="30" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="275" y="63.1" text-anchor="middle">add y</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="135,74 59.1,114.3"/>
  <path fill="currentColor" fill-opacity=".8" d="M52,118L57,110.3L61.2,118.2Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="135,74 145.7,110.3"/>
  <path fill="currentColor" fill-opacity=".8" d="M148,118L141.4,111.6L150,109.1Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="135,74 236.6,115"/>
  <path fill="currentColor" fill-opacity=".8" d="M244,118L234.9,119.2L238.3,110.8Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="275,74 155.6,115.4"/>
  <path fill="currentColor" fill-opacity=".8" d="M148,118L154.1,111.1L157,119.6Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="275,74 303.2,111.6"/>
  <path fill="currentColor" fill-opacity=".8" d="M308,118L299.6,114.3L306.8,108.9Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="275,74 333.4,113.5"/>
  <path fill="currentColor" fill-opacity=".8" d="M340,118L330.9,117.2L335.9,109.8Z"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="50" y="196" width="130" height="42" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="115" y="213.6" text-anchor="middle">query z</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="115" y="228.6" text-anchor="middle">never added</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="232" y="196" width="130" height="42" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="297" y="213.6" text-anchor="middle">query w</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="297" y="228.6" text-anchor="middle">never added</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="115,196 58.5,154.7"/>
  <path fill="var(--accent)" d="M52,150L61.1,151.1L55.8,158.4Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="115,196 143.3,156.5"/>
  <path fill="var(--accent)" d="M148,150L147,159.1L139.7,153.9Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="115,196 300.2,151.9"/>
  <path fill="var(--accent)" d="M308,150L301.3,156.2L299.2,147.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".65" stroke-width="1.6" stroke-dasharray="5 4" fill="none" points="297,196 306.1,157.8"/>
  <path fill="currentColor" fill-opacity=".8" d="M308,150L310.5,158.8L301.8,156.7Z"/>
  <polyline stroke="currentColor" stroke-opacity=".65" stroke-width="1.6" stroke-dasharray="5 4" fill="none" points="297,196 334.5,155.8"/>
  <path fill="currentColor" fill-opacity=".8" d="M340,150L337.8,158.9L331.2,152.8Z"/>
  <polyline stroke="currentColor" stroke-opacity=".65" stroke-width="1.6" stroke-dasharray="5 4" fill="none" points="297,196 365.2,154.2"/>
  <path fill="currentColor" fill-opacity=".8" d="M372,150L367.5,158L362.8,150.3Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="115" y="256" text-anchor="middle">bits all 1: "probably"</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="115" y="271" text-anchor="middle">a false positive</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="297" y="256" text-anchor="middle">one bit is 0:</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="297" y="271" text-anchor="middle">definitely absent</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="296" text-anchor="middle">Bits are never cleared, so an added key is never</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="311" text-anchor="middle">missed. Clearing one could erase a shared bit.</text>
</svg>
```

**Trade-offs**
The universal trade is space and speed for accuracy. A Bloom filter storing set membership uses `~1.44 * log2(1/epsilon)` bits per element regardless of key size — a URL set that would be gigabytes as strings becomes megabytes of bits — but you accept an `epsilon` false-positive rate and lose the ability to enumerate or (in the plain version) delete. HyperLogLog counts *billions* of distinct items in `~1.5 KB` with a few-percent error — impossible to match exactly without storing every distinct key. The catch is always the same: you cannot get the elements back, and answers carry bounded error, so these fit "big and approximate is fine" workloads, not "must be exact."

**Common confusions**
The classic error is claiming Bloom filters have false negatives — they don't; the asymmetry (false positives yes, false negatives no) is the whole point and dictates where they're safe. People also think you can delete from a plain Bloom filter — you can't, because clearing a bit might unset a bit shared with another key (that's what the Counting Bloom fixes). Another mix-up: conflating Count-Min (frequencies) with HyperLogLog (distinct count) — different questions, different sketches. And overfilling: a Bloom filter's error rate degrades as it fills past its designed load, so you must size for expected `n` up front.

**Why interviewers ask**
These structures reveal whether a candidate can reason about *acceptable error* and space/accuracy trade-offs at scale — a systems-design maturity signal. The classic angle: "how would you check if a URL was already crawled across a billion-page crawl?" or "count unique visitors without storing every visitor ID." A strong answer names the right sketch, states the error type, and places the filter correctly (e.g. Bloom filter in front of a slow disk/DB to skip lookups for definitely-absent keys).

### What is a Bloom filter and what does it answer?

A Bloom filter is a compact probabilistic set that answers "is this element possibly in the set?" It's an `m`-bit array with `k` hash functions. It gives one of two answers: "definitely not present" or "possibly present." It never stores the elements themselves, so it's tiny relative to the data — at the cost of an occasional false positive.

### Why does a Bloom filter have false positives but never false negatives?

Insertion only ever *sets* bits, never clears them. So every bit that should be set for a present element is guaranteed set — a query for a present element always finds all `k` bits set, hence no false negatives. A false positive happens when a *different* set of insertions happens to have set all `k` of a query's bits; the filter can't tell those bits apart from a genuine membership, so it says "possibly present." Absence is certain, presence is probabilistic.

### How does a membership check work mechanically?

Hash the query key with the same `k` hash functions to get `k` bit positions. Check each: if *any* of those bits is 0, the element was definitely never inserted — return "absent." If *all* `k` are 1, return "possibly present." The one-zero-means-absent rule is what makes the no-false-negative guarantee hold.

### Why can't you delete from a standard Bloom filter?

Because bits are shared across elements. Clearing the `k` bits of the element you want to remove might zero a bit that another still-present element also relies on, which would then produce a false *negative* — breaking the core guarantee. Plain Bloom filters are therefore insert-only. To support deletion you use a Counting Bloom filter.

### How does a Counting Bloom filter enable deletion?

It replaces each bit with a small counter (often 4 bits). Insert increments the `k` counters; delete decrements them. A slot is "set" if its counter is greater than 0. Because you decrement rather than blindly clear, removing one element doesn't wipe out a slot another element still needs. The cost is several times more memory than a plain bit-array Bloom filter, plus a small risk of counter overflow.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 254" role="img" aria-label="Counters after adding x and y, then after deleting x; the shared slot drops from 2 to 1" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Counters let one key leave safely</text>
  <text x="14" y="44" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">x hashes to 1, 4, 7</text>
  <text x="386" y="44" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">y hashes to 4, 6, 9</text>
  <text x="14" y="72" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">After adding x and y</text>
  <rect x="20" y="80" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="38.0" y="97.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="56" y="80" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="74.0" y="97.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="92" y="80" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="110.0" y="97.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="128" y="80" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="146.0" y="97.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="164" y="80" width="36" height="27" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="182.0" y="97.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="200" y="80" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="218.0" y="97.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="236" y="80" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="254.0" y="97.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="272" y="80" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="290.0" y="97.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="308" y="80" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="326.0" y="97.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="344" y="80" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="362.0" y="97.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="38" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="74" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="110" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="146" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="182" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="218" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="254" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="290" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <text x="326" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">8</text>
  <text x="362" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">9</text>
  <text x="14" y="152" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">After deleting x: subtract 1 from 1, 4, 7</text>
  <rect x="20" y="160" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="38.0" y="177.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="56" y="160" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="74.0" y="177.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="92" y="160" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="110.0" y="177.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="128" y="160" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="146.0" y="177.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="164" y="160" width="36" height="27" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="182.0" y="177.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="200" y="160" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="218.0" y="177.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="236" y="160" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="254.0" y="177.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="272" y="160" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="290.0" y="177.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="308" y="160" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="326.0" y="177.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="344" y="160" width="36" height="27" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="362.0" y="177.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="200" y="206" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">slot 4: 2 becomes 1, not 0</text>
  <text x="200" y="227" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">y still finds 4, 6 and 9 above zero. Clearing a plain</text>
  <text x="200" y="244" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">bit at 4 would have made y look absent.</text>
</svg>
```

### How do you choose the size m and hash count k?

Given expected element count `n` and target false-positive rate `epsilon`, the optimal bit count is `m = -(n * ln(epsilon)) / (ln 2)^2`, and the optimal number of hashes is `k = (m/n) * ln 2`. Intuitively, `k` should set about half the bits — too few hashes underuses the array, too many saturate it. A handy result: the optimal filter needs about `1.44 * log2(1/epsilon)` bits per element, independent of how big the keys are.

### What determines a Bloom filter's false-positive rate in practice?

The fill ratio. As you insert more elements, more bits flip to 1, so the chance that a random query's `k` bits are all coincidentally set rises. The rate is roughly `(1 - e^(-k*n/m))^k`. This means a filter sized for `n` elements degrades if you push far past `n` — which is why you must size for the expected load up front and, if you can't bound `n`, use a scalable Bloom filter that adds capacity.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" role="img" aria-label="False positive rate rising steeply as a Bloom filter is loaded past its designed size" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Overfill it and the error climbs</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="52.0,46.0 52.0,196.0 384.0,196.0"/>
  <text x="52" y="40" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">false-positive rate</text>
  <path fill="none" stroke="var(--accent)" stroke-width="2.2" d="M52.0,196.0C52.9,196.0 55.5,196.0 57.2,196.0C59.0,196.0 60.8,196.0 62.5,196.0C64.2,196.0 66.0,196.0 67.8,196.0C69.5,196.0 71.2,196.0 73.0,196.0C74.8,196.0 76.5,196.0 78.2,196.0C80.0,196.0 81.8,196.0 83.5,196.0C85.2,196.0 87.0,196.0 88.8,196.0C90.5,196.0 92.2,196.0 94.0,196.0C95.8,196.0 97.5,196.0 99.2,196.0C101.0,196.0 102.8,195.9 104.5,195.9C106.2,195.9 108.0,195.9 109.8,195.9C111.5,195.8 113.2,195.8 115.0,195.8C116.8,195.8 118.5,195.7 120.2,195.7C122.0,195.6 123.8,195.6 125.5,195.5C127.2,195.4 129.0,195.4 130.8,195.3C132.5,195.2 134.2,195.1 136.0,195.0C137.8,194.9 139.5,194.8 141.2,194.6C143.0,194.5 144.8,194.4 146.5,194.2C148.2,194.0 150.0,193.8 151.8,193.6C153.5,193.4 155.2,193.2 157.0,193.0C158.8,192.7 160.5,192.5 162.2,192.2C164.0,191.9 165.8,191.6 167.5,191.3C169.2,191.0 171.0,190.6 172.8,190.3C174.5,189.9 176.2,189.5 178.0,189.1C179.8,188.7 181.5,188.2 183.2,187.7C185.0,187.3 186.8,186.8 188.5,186.2C190.2,185.7 192.0,185.2 193.8,184.6C195.5,184.0 197.2,183.4 199.0,182.8C200.8,182.1 202.5,181.5 204.2,180.8C206.0,180.1 207.8,179.4 209.5,178.6C211.2,177.9 213.0,177.1 214.8,176.3C216.5,175.5 218.2,174.7 220.0,173.9C221.8,173.0 223.5,172.1 225.2,171.2C227.0,170.3 228.8,169.4 230.5,168.4C232.2,167.5 234.0,166.5 235.8,165.5C237.5,164.5 239.2,163.5 241.0,162.4C242.8,161.4 244.5,160.3 246.2,159.2C248.0,158.1 249.8,157.0 251.5,155.8C253.2,154.7 255.0,153.5 256.8,152.4C258.5,151.2 260.2,150.0 262.0,148.8C263.8,147.5 265.5,146.3 267.2,145.1C269.0,143.8 270.8,142.5 272.5,141.3C274.2,140.0 276.0,138.7 277.8,137.4C279.5,136.1 281.2,134.7 283.0,133.4C284.8,132.1 286.5,130.7 288.2,129.3C290.0,128.0 291.8,126.6 293.5,125.2C295.2,123.8 297.0,122.5 298.8,121.1C300.5,119.7 302.2,118.2 304.0,116.8C305.8,115.4 307.5,114.0 309.2,112.6C311.0,111.1 312.8,109.7 314.5,108.3C316.2,106.8 318.0,105.4 319.8,104.0C321.5,102.5 323.2,101.1 325.0,99.6C326.8,98.2 328.5,96.7 330.2,95.3C332.0,93.8 333.8,92.4 335.5,90.9C337.2,89.5 339.0,88.0 340.8,86.6C342.5,85.2 344.2,83.7 346.0,82.3C347.8,80.8 349.5,79.4 351.2,78.0C353.0,76.5 354.8,75.1 356.5,73.7C358.2,72.3 360.0,70.8 361.8,69.4C363.5,68.0 366.1,65.9 367.0,65.2"/>
  <circle cx="157" cy="192.98823470247814" r="3.5" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="157" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">n</text>
  <text x="149" y="183.98823470247814" text-anchor="end" font-size="12.5" font-weight="600" fill="var(--accent)">1%</text>
  <circle cx="262" cy="148.76411960821642" r="3.5" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="262" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2n</text>
  <text x="254" y="139.76411960821642" text-anchor="end" font-size="12.5" font-weight="600" fill="var(--accent)">16%</text>
  <circle cx="367" cy="65.188642046116" r="3.5" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="367" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3n</text>
  <text x="359" y="56.188642046116" text-anchor="end" font-size="12.5" font-weight="600" fill="var(--accent)">44%</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="157.0,170.0 157.0,192.0"/>
  <text x="163" y="164" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">designed load</text>
  <text x="218" y="230" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">elements inserted</text>
  <text x="200" y="253" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">(1 - e^(-kn/m))^k for a filter sized for 1% at n elements,</text>
  <text x="200" y="270" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">k = 7. At 3n, 44% of absent keys get a false yes.</text>
</svg>
```

### Where do Bloom filters actually get used?

As a cheap negative cache in front of an expensive lookup. Examples: a database or LSM-tree (Cassandra, RocksDB) checks a Bloom filter before hitting disk for a key — "definitely not present" skips the disk read entirely. A web crawler uses one to avoid re-fetching URLs. A CDN or browser checks a Bloom filter of malicious URLs. The pattern: put the filter where a "definitely absent" answer lets you skip slow work, and only pay the slow path on a hit (real or false).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 268" role="img" aria-label="A lookup passes a Bloom filter; absent keys return at once and possible hits go to disk" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Skip the disk when the answer is no</text>
  <rect x="20" y="34" width="140" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="90.0" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">lookup(key)</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="90.0,62.0 90.0,79.0"/>
  <path d="M90.0,86.0L86.0,79.0L94.0,79.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="20" y="86" width="140" height="34" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="90.0" y="107.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Bloom filter</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="160.0,103.0 245.0,103.0"/>
  <path d="M252.0,103.0L245.0,107.0L245.0,99.0Z" fill="var(--accent)"/>
  <text x="204" y="96" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">any bit 0</text>
  <rect x="252" y="86" width="138" height="34" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="321.0" y="107.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">definitely absent</text>
  <text x="321" y="137" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">no disk read</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="90.0,120.0 90.0,149.0"/>
  <path d="M90.0,156.0L86.0,149.0L94.0,149.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="98" y="142" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">all bits 1: possibly</text>
  <rect x="20" y="156" width="140" height="34" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="90.0" y="177.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">read the disk</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="160.0,166.0 225.0,166.0"/>
  <path d="M232.0,166.0L225.0,170.0L225.0,162.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="160.0,180.0 190.0,180.0 190.0,206.0 225.0,206.0"/>
  <path d="M232.0,206.0L225.0,210.0L225.0,202.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="238" y="170" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">key is there</text>
  <text x="238" y="210" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">not there: false positive,</text>
  <text x="238" y="225" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">one wasted read</text>
  <text x="200" y="258" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A no is always right, so a real key is never missed.</text>
</svg>
```

### What is a Count-Min Sketch and what does it estimate?

A Count-Min Sketch estimates the frequency of items in a stream using sub-linear space. It's a grid of `d` rows by `w` columns of counters, with one hash function per row. To record an item, increment one cell per row (the column its row-hash picks). To estimate its count, read the cell in each row and take the *minimum*. It over-counts (never under-counts) because collisions only add to counters.

### Why take the minimum in a Count-Min Sketch?

Each row's cell for an item may be inflated by *other* items that collided into the same bucket — so every estimate is greater than or equal to the true count. Since collisions differ across rows, the least-inflated row gives the tightest estimate, so the minimum across rows is the best (and still an over-estimate). More rows lower the chance that *all* rows collided badly, tightening the bound.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" role="img" aria-label="Three rows of counters; item A maps to one cell in each, reading 8, 5 and 10, and the minimum is 5" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Count-Min: trust the least inflated cell</text>
  <text x="14" y="74" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">hash 1</text>
  <rect x="64" y="56" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="83.0" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="102" y="56" width="38" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="121.0" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <rect x="140" y="56" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="159.0" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="178" y="56" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="197.0" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="216" y="56" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="235.0" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="254" y="56" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="273.0" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="14" y="110" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">hash 2</text>
  <rect x="64" y="92" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="83.0" y="110.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="102" y="92" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="121.0" y="110.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="140" y="92" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="159.0" y="110.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="178" y="92" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="197.0" y="110.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="216" y="92" width="38" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="235.0" y="110.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="254" y="92" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="273.0" y="110.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="14" y="146" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">hash 3</text>
  <rect x="64" y="128" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="83.0" y="146.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="102" y="128" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="121.0" y="146.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="140" y="128" width="38" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="159.0" y="146.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <rect x="178" y="128" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="197.0" y="146.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="216" y="128" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="235.0" y="146.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="254" y="128" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="273.0" y="146.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="64" y="46" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">A was added 5 times, B 3, C 1, D 4</text>
  <text x="300" y="74" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">5 + 3 from B</text>
  <text x="300" y="110" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">A alone</text>
  <text x="300" y="146" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">5 + 1 + 4</text>
  <text x="200" y="184" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">estimate(A) = min(8, 5, 10) = 5</text>
  <text x="200" y="219" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Collisions only ever add, so no cell can be too low.</text>
  <text x="200" y="236" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The smallest one has the least added by other items.</text>
</svg>
```

### What is HyperLogLog and what problem does it solve?

HyperLogLog estimates *cardinality* — the number of distinct elements — in a massive stream using a tiny, fixed amount of memory (about 1.5 KB for billions of items with ~2% error). The intuition: hash each element and look at the run of leading zeros in the hash; seeing a hash with `r` leading zeros is evidence you've observed roughly `2^r` distinct values, because such hashes are rare. It answers "how many unique?" without storing the uniques.

### How does HyperLogLog avoid being fooled by one lucky hash?

Two ways. First, it splits elements into many buckets (by the first few hash bits) and tracks the max leading-zero count *per bucket*, then combines the buckets — so one freak long run only affects one bucket. Second, it combines buckets with the *harmonic mean*, which suppresses the influence of outlier buckets. Plus bias corrections for very small and very large cardinalities. The result is a stable estimate with predictable error around `1.04/sqrt(m)` for `m` buckets.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 268" role="img" aria-label="Eight buckets of longest zero runs, one of them a freak 9; the harmonic mean stays small" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">One lucky bucket barely moves it</text>
  <text x="14" y="44" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Longest run of leading zeros, per bucket</text>
  <rect x="30" y="131" width="32" height="33" fill="currentColor" fill-opacity="0.3"/>
  <text x="46" y="125" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="74" y="142" width="32" height="22" fill="currentColor" fill-opacity="0.3"/>
  <text x="90" y="136" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="118" y="131" width="32" height="33" fill="currentColor" fill-opacity="0.3"/>
  <text x="134" y="125" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="162" y="65" width="32" height="99" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="178" y="59" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">9</text>
  <rect x="206" y="142" width="32" height="22" fill="currentColor" fill-opacity="0.3"/>
  <text x="222" y="136" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="250" y="131" width="32" height="33" fill="currentColor" fill-opacity="0.3"/>
  <text x="266" y="125" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="294" y="120" width="32" height="44" fill="currentColor" fill-opacity="0.3"/>
  <text x="310" y="114" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="338" y="142" width="32" height="22" fill="currentColor" fill-opacity="0.3"/>
  <text x="354" y="136" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="22.0,164.0 380.0,164.0"/>
  <text x="212" y="74" text-anchor="start" font-size="11.5" fill="var(--accent)">one freak hash: 2^9 = 512</text>
  <text x="14" y="188" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Averaging the eight 2^r values:</text>
  <text x="14" y="207" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">plain mean 70.5</text>
  <text x="150" y="207" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">harmonic mean 6.7</text>
  <text x="200" y="241" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Without that bucket they would be 7.4 and 5.9, so only</text>
  <text x="200" y="258" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">the plain mean was fooled. Illustrative values.</text>
</svg>
```

### Can you merge two probabilistic structures? Why does that matter?

Yes, and it's a major operational win for distributed systems. Two Bloom filters over the same `m` and hashes merge with a bitwise OR. Two HyperLogLogs merge by taking the per-bucket maximum. Count-Min Sketches merge by adding cells. This means each shard computes its own sketch and you combine them at the end to get a global answer — count unique visitors across 100 servers by merging 100 HLLs, no central set required.

### When should you NOT use a probabilistic structure?

When errors are unacceptable or you need to enumerate elements. Don't use a Bloom filter where a false positive causes a correctness or safety failure with no verification step (e.g. "is this password breached" where a false positive wrongly blocks a valid password — unless you accept that). Don't use HLL when you need the *exact* distinct count for billing or audits. And none of these let you list the members back — if you need the actual data, store the actual data.

### How would you design "has this URL been crawled?" for a billion-page crawl?

Use a Bloom filter as the front-line check. Before crawling a URL, test the filter: "definitely not seen" means crawl it (then insert it); "possibly seen" means skip, accepting a small false-positive rate that occasionally skips a genuinely new URL — usually fine for a crawler. The filter fits in memory (about 1.2 GB for a billion URLs at a 1% error rate) where a real hash set of URL strings would need many gigabytes. If skipping a new URL is unacceptable, back the filter with an exact store checked only on filter hits.

### How do you pick between Bloom, Count-Min, and HyperLogLog?

Match the question to the sketch. "Is X in the set?" — Bloom filter (membership). "How many times has X appeared?" — Count-Min Sketch (frequency). "How many *distinct* things have I seen?" — HyperLogLog (cardinality). They're not interchangeable: a Bloom filter can't count occurrences, an HLL can't test individual membership, and Count-Min can't tell you the number of distinct keys. Interviewers love this triage because it shows you map the problem to the right approximate tool rather than reaching for an exact structure that won't scale.

## B-Trees & B+ Trees

### Summary

**What this topic covers**
B-trees and B+ trees are balanced, multiway search trees built for one specific reality: your data lives on a device where a single access (a disk seek, an SSD page read, a network round-trip to storage) costs thousands of times more than a CPU comparison. Instead of a binary node with 1 key and 2 children, a B-tree node holds hundreds or thousands of keys and children, so the tree stays extremely shallow. The mental model: a self-balancing search tree redesigned to minimize the number of *blocks touched*, not the number of comparisons. This is the structure under almost every relational database index and many filesystems.

**Key terms**
*Order / fanout (b or m)*: the max number of children a node can have; a node with `m` children holds up to `m-1` keys. *Node = page = block*: a node is sized to one storage page (commonly 4KB-16KB). *Fanout*: effective branching factor, often 100-1000+. *B+ tree*: a B-tree variant where all actual records/values live only in the leaves, internal nodes hold *only* keys as a routing directory, and the leaves are chained in a linked list. *Leaf-linking*: sibling leaves point to each other for fast range scans. *External-memory (I/O) model*: cost = number of block transfers, not instructions. *Splitting/merging*: how nodes stay within their fill bounds on insert/delete.

**Core mechanics**
A B-tree of order `m` keeps every node (except root) at least half full (between `ceil(m/2)-1` and `m-1` keys), all leaves at the same depth. Search walks from root, doing a binary search *within* each node's sorted keys, then descending one child. With fanout `b`, height is `O(log_b n)` and that's the number of block reads. Insert descends to a leaf and adds the key; if the node overflows, it *splits* in two and pushes the median key up, possibly cascading to the root (that's how the tree grows a level — from the top). Delete may *borrow* from a sibling or *merge* two nodes to keep the half-full invariant. B+ trees add: values only in leaves, so internal nodes pack more keys (higher fanout), and range queries walk to the first leaf then follow the leaf chain linearly.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 303" role="img" aria-label="A small B+ tree: the root page routes a range query to the first leaf, then the scan follows the linked leaves" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Descend once, then follow the leaves</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="12" y="63" text-anchor="start">keys only, to route</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="140" y="44" width="120" height="30" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="170" y="63" text-anchor="middle">30</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="230" y="63" text-anchor="middle">60</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="10" y="132" width="108" height="30" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="28" y="151" text-anchor="middle">10</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="48" y="134" width="32" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="64" y="151" text-anchor="middle">15</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="84" y="134" width="32" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="100" y="151" text-anchor="middle">20</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="146" y="132" width="108" height="30" rx="4"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="148" y="134" width="32" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="164" y="151" text-anchor="middle">30</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="184" y="134" width="32" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="151" text-anchor="middle">40</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="236" y="151" text-anchor="middle">50</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="282" y="132" width="108" height="30" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="300" y="151" text-anchor="middle">60</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="336" y="151" text-anchor="middle">70</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="372" y="151" text-anchor="middle">80</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="150,74 70.7,125.6"/>
  <path fill="var(--accent)" d="M64,130L68.2,121.9L73.2,129.4Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="200,74 200,122"/>
  <path fill="currentColor" fill-opacity=".8" d="M200,130L195.5,122L204.5,122Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="250,74 329.3,125.6"/>
  <path fill="currentColor" fill-opacity=".8" d="M336,130L326.8,129.4L331.8,121.9Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="118,147 136,147"/>
  <path fill="var(--accent)" d="M144,147L136,151.5L136,142.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="254,147 272,147"/>
  <path fill="currentColor" fill-opacity=".8" d="M280,147L272,151.5L272,142.5Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="92" y="96" text-anchor="end">15 &lt; 30</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="12" y="182" text-anchor="start">rows live in the leaves; every leaf is at the same depth</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="200" y="206" text-anchor="middle">BETWEEN 15 AND 40: one descent, then along the chain</text>
  <polyline stroke="currentColor" stroke-opacity=".65" stroke-width="1.6" stroke-dasharray="5 4" fill="none" points="10,222 390,222"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="10" y="244" text-anchor="start">One billion keys: levels to walk</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="130" y="254" width="200" height="18" rx="3"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="12" y="268" text-anchor="start">binary tree</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="338" y="268" text-anchor="start">about 30</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="130" y="278" width="27" height="18" rx="3"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="12" y="292" text-anchor="start">fanout 500</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="164" y="292" text-anchor="start">about 3 to 4, each one block read</text>
</svg>
```

**Trade-offs**
Versus an in-memory balanced BST (red-black/AVL): a BST has height `O(log2 n)` — for a billion keys that's ~30 pointer chases, each potentially a cache/disk miss. A B+ tree with fanout 500 has height `~3-4`, so 3-4 block reads. Same asymptotic `O(log n)`, but the base of the log is huge, which is the entire point when each level is an I/O. The cost: nodes are partly empty (typically ~50-70% full), so B-trees waste some space and need in-node search. Versus a hash index: B+ trees keep data ordered, so they support range scans, prefix/`ORDER BY`, and `BETWEEN`; a hash index gives `O(1)` point lookups but can't range-scan at all.

**Common confusions**
"B stands for binary" — no; a B-tree is explicitly *not* binary, fanout is high. Confusing B-tree with B+ tree: in a plain B-tree, values can sit in internal nodes and there is no leaf linked-list; the B+ tree's value-in-leaves + linked leaves design is why databases prefer it for range scans. Thinking the tree grows at the leaves — it grows at the *root* via median promotion, which is what keeps all leaves at equal depth. Assuming higher fanout is free — bigger nodes mean more in-node comparison work and larger reads; node size is tuned to the page size, not maximized blindly.

**Why interviewers ask**
It's the cleanest test of whether you understand that *algorithms live on hardware*. Anyone can recite `O(log n)`; the signal is explaining why a database picks a B+ tree over a red-black tree when both are `O(log n)` — because the external-memory model counts block transfers and fanout shrinks the height to 3-4 reads. It also surfaces systems literacy: indexes, pages, why `SELECT ... WHERE x BETWEEN` is fast on a B+ tree index and a hash index can't do it. Great candidates connect the data structure to the machine.

### What problem do B-trees solve that a binary search tree does not?

The cost model. A balanced BST minimizes the number of comparisons, assuming every node access is roughly equal cost — true in RAM. But when data lives on disk or SSD, one node access is a block read costing ~10^4-10^6x a CPU comparison. A BST for a billion keys is ~30 levels deep, so a lookup could be ~30 disk reads. A B-tree packs hundreds of keys per node (one node = one page), so its fanout is large and its height is only 3-4. Fewer levels means fewer block transfers, which is the metric that actually matters on storage.

### What is the difference between a B-tree and a B+ tree?

In a plain B-tree, keys *and their associated values/records* can live in internal nodes as well as leaves, and there's no ordering link between leaves. In a B+ tree: (1) internal nodes store *only keys*, acting as a pure routing directory; all values live in the leaves. (2) Because internal nodes carry no payload, they fit more keys per page, giving higher fanout and a shallower tree. (3) Leaves are connected in a doubly linked list. The payoff is range queries — find the start leaf via the tree, then walk the leaf chain linearly instead of re-traversing from the root. This is why nearly all database indexes are B+ trees, not classic B-trees.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 302" role="img" aria-label="A B-tree with rows in every node, and a B+ tree with rows only in its linked leaves" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Where the rows live</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">B-tree: rows in every node</text>
  <rect x="170" y="50" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="185.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <rect x="176" y="79" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="215.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <rect x="206" y="79" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="170.0,76.0 76.8,100.2"/>
  <path d="M70.0,102.0L75.8,96.4L77.8,104.1Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="40" y="102" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="55.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <rect x="46" y="131" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="85.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <rect x="76" y="131" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,76.0 200.0,95.0"/>
  <path d="M200.0,102.0L196.0,95.0L204.0,95.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="170" y="102" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="185.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <rect x="176" y="131" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="215.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <rect x="206" y="131" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="230.0,76.0 323.2,100.2"/>
  <path d="M330.0,102.0L322.2,104.1L324.2,96.4Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="300" y="102" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="315.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <rect x="306" y="131" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="345.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">80</text>
  <rect x="336" y="131" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="14" y="166" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">B+ tree: keys above, rows in the leaves</text>
  <rect x="170" y="174" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="185.0" y="191.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <text x="215.0" y="191.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="170.0,200.0 56.9,218.8"/>
  <path d="M50.0,220.0L56.2,214.9L57.6,222.8Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="20" y="220" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="35.0" y="237.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <rect x="26" y="249" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="65.0" y="237.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <rect x="56" y="249" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,200.0 189.2,214.4"/>
  <path d="M185.0,220.0L186.0,212.0L192.4,216.8Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="140" y="220" width="90" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="155.0" y="237.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <rect x="146" y="249" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="185.0" y="237.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <rect x="176" y="249" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="215.0" y="237.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <rect x="206" y="249" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="230.0,200.0 328.1,218.7"/>
  <path d="M335.0,220.0L327.4,222.6L328.9,214.8Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="290" y="220" width="90" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="305.0" y="237.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <rect x="296" y="249" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="335.0" y="237.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <rect x="326" y="249" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="365.0" y="237.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">80</text>
  <rect x="356" y="249" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="87.0,233.0 133.0,233.0"/>
  <path d="M140.0,233.0L133.0,237.0L133.0,229.0Z" fill="var(--accent)"/>
  <path d="M80.0,233.0L87.0,229.0L87.0,237.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="237.0,233.0 283.0,233.0"/>
  <path d="M290.0,233.0L283.0,237.0L283.0,229.0Z" fill="var(--accent)"/>
  <path d="M230.0,233.0L237.0,229.0L237.0,237.0Z" fill="var(--accent)"/>
  <rect x="296" y="57" width="18" height="6" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="320" y="64" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">= a row</text>
  <text x="200" y="275" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Without rows, an upper page fits more keys. The links let</text>
  <text x="200" y="292" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">a range scan walk from leaf to leaf.</text>
</svg>
```

### Why do databases and filesystems use B+ trees?

Because their workload is dominated by storage I/O and by both point *and* range queries. B+ trees minimize block reads (shallow, high-fanout) and keep keys sorted, so `WHERE x = 5`, `WHERE x BETWEEN 5 AND 50`, `ORDER BY x`, and prefix lookups all use the same index. The linked leaves make range scans a sequential walk — very cache- and prefetch-friendly. Nodes map cleanly to pages, so the buffer pool caches hot internal nodes (often the top 2-3 levels stay resident in RAM), meaning a lookup is frequently just 1 real disk read at the leaf. Filesystems (NTFS, HFS+, ext4's htree, XFS) use them for directory indexing and extent maps for the same reasons.

### What is fanout, and how does it determine the height of the tree?

Fanout is the effective branching factor — how many children a node has. Height is `O(log_fanout n)`. The base of the logarithm is the fanout, so raising it collapses the height fast. With fanout 2 (a BST), a billion keys need ~30 levels. With fanout 500, `log_500(10^9) ≈ 3.3`, so ~4 levels. Since each level typically costs one block read, high fanout directly converts to fewer I/Os per query. Fanout is set by how many keys fit in one page: `fanout ≈ page_size / (key_size + pointer_size)`.

### Why is node size chosen to match the disk/page size?

Because storage transfers happen in fixed-size blocks (a 4KB page, an SSD page, a filesystem block) — you can't read half a page cheaply; the device fetches the whole block regardless. So you make one node exactly one block: every node access is exactly one transfer, and you pack as many keys into that block as possible to maximize fanout. Making nodes smaller than a page wastes the transfer (you paid for a full block but used part of it and got lower fanout). Making them larger means multiple block reads per node and larger in-node scans, negating the benefit.

### Walk through what happens when you insert into a full B-tree node.

You always insert at a leaf. Descend from the root to the correct leaf. If the leaf has room, insert the key in sorted position — done. If the leaf is full (already `m-1` keys), *split*: divide it into two half-full nodes and promote the *median* key up into the parent as a separator. If that parent is now also full, it splits too, promoting its median — this can cascade up. If the root splits, a new root is created with a single key and the tree gains one level. This top-down growth is exactly why every leaf stays at the same depth and the tree stays balanced.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 282" role="img" aria-label="A full leaf receives key 25, splits in two, and its median 25 moves to the parent" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Insert 25: split, push the median up</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Before: this leaf is full (4 keys, order 5)</text>
  <rect x="245" y="50" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="260.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="245.0,70.0 141.9,90.6"/>
  <path d="M135.0,92.0L141.1,86.7L142.6,94.5Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="275.0,70.0 313.7,88.9"/>
  <path d="M320.0,92.0L312.0,92.5L315.5,85.3Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="75" y="92" width="120" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="90.0" y="109.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <text x="120.0" y="109.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <text x="150.0" y="109.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <text x="180.0" y="109.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <rect x="290" y="92" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="305.0" y="109.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <text x="335.0" y="109.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <text x="14" y="109" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">25 →</text>
  <text x="14" y="146" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">10  20  25  30  40: 25 is the median</text>
  <text x="14" y="170" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">After</text>
  <rect x="170" y="164" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="172" y="166" width="26" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="185.0" y="181.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">25</text>
  <text x="215.0" y="181.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="172.0,190.0 86.9,206.7"/>
  <path d="M80.0,208.0L86.1,202.7L87.6,210.6Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,190.0 200.0,201.0"/>
  <path d="M200.0,208.0L196.0,201.0L204.0,201.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="228.0,190.0 313.1,206.7"/>
  <path d="M320.0,208.0L312.4,210.6L313.9,202.7Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="50" y="208" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="65.0" y="225.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <text x="95.0" y="225.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <rect x="170" y="208" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="185.0" y="225.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <text x="215.0" y="225.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <rect x="290" y="208" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="305.0" y="225.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <text x="335.0" y="225.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <text x="200" y="255" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A full parent splits the same way. Only a root split adds</text>
  <text x="200" y="272" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">a level, so all leaves stay at the same depth.</text>
</svg>
```

### How does deletion keep the tree balanced?

Deletion must preserve the invariant that every non-root node is at least half full. Remove the key from its leaf; if the leaf still has at least `ceil(m/2)-1` keys, you're done. If it *underflows*, first try to *borrow* (rotate) a key from an adjacent sibling that has spare keys, moving through the parent separator. If no sibling can spare one, *merge* the underflowing node with a sibling and pull the separator key down from the parent, which shrinks the parent by one key — this can cascade up and, at the root, may remove a level. Borrow-then-merge mirrors the split logic of insertion in reverse.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 284" role="img" aria-label="Two deletions that leave a leaf too small: one borrows through the parent, one merges with a sibling" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Delete 10: borrow first, else merge</text>
  <text x="14" y="42" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Order 5: at least 2 keys a leaf</text>
  <text x="14" y="64" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Sibling has a spare: borrow</text>
  <rect x="72" y="72" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="86.0" y="89.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <rect x="14" y="116" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="28.0" y="133.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <text x="56.0" y="133.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <rect x="92" y="116" width="84" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="106.0" y="133.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <text x="134.0" y="133.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <text x="162.0" y="133.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="76.0,98.0 52.0,112.4"/>
  <path d="M46.0,116.0L49.9,109.0L54.1,115.8Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="96.0,98.0 123.8,112.7"/>
  <path d="M130.0,116.0L121.9,116.3L125.7,109.2Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="184.0,106.0 209.0,106.0"/>
  <path d="M216.0,106.0L209.0,110.0L209.0,102.0Z" fill="var(--accent)"/>
  <rect x="290" y="72" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="292" y="74" width="24" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="304.0" y="89.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <rect x="236" y="116" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="250.0" y="133.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <rect x="266" y="118" width="24" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="278.0" y="133.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <rect x="314" y="116" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="328.0" y="133.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <text x="356.0" y="133.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="294.0,98.0 271.9,112.2"/>
  <path d="M266.0,116.0L269.7,108.8L274.1,115.6Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="314.0,98.0 334.2,112.0"/>
  <path d="M340.0,116.0L332.0,115.3L336.5,108.7Z" fill="currentColor" fill-opacity=".75"/>
  <text x="14" y="170" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">No spare: merge, and pull the 30 down</text>
  <rect x="60" y="178" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="74.0" y="195.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <text x="102.0" y="195.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <rect x="14" y="222" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="28.0" y="239.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <text x="56.0" y="239.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <rect x="78" y="222" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="92.0" y="239.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <text x="120.0" y="239.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <rect x="142" y="222" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="156.0" y="239.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <text x="184.0" y="239.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">80</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="64.0,204.0 49.2,217.3"/>
  <path d="M44.0,222.0L46.5,214.3L51.9,220.3Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="88.0,204.0 99.3,216.8"/>
  <path d="M104.0,222.0L96.4,219.4L102.3,214.1Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="112.0,204.0 159.4,219.8"/>
  <path d="M166.0,222.0L158.1,223.6L160.6,216.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="204.0,212.0 219.0,212.0"/>
  <path d="M226.0,212.0L219.0,216.0L219.0,208.0Z" fill="var(--accent)"/>
  <rect x="306" y="178" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="320.0" y="195.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">60</text>
  <rect x="236" y="222" width="88" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="247.0" y="239.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <rect x="260" y="224" width="18" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="269.0" y="239.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <text x="291.0" y="239.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">40</text>
  <text x="313.0" y="239.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">50</text>
  <rect x="332" y="222" width="56" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="346.0" y="239.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">70</text>
  <text x="374.0" y="239.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">80</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="312.0,204.0 288.0,218.4"/>
  <path d="M282.0,222.0L285.9,215.0L290.1,221.8Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="328.0,204.0 352.0,218.4"/>
  <path d="M358.0,222.0L349.9,221.8L354.1,215.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="200" y="274" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A merge takes a key from the parent, so it can cascade up.</text>
</svg>
```

### What is the external-memory (I/O) model and why does it favor B-trees?

The external-memory model measures cost as the number of block transfers between fast memory and slow storage, not the number of CPU instructions. Under this model, an in-node binary search over hundreds of keys is "free" (it happens in RAM once the block is loaded), while descending to a child is "expensive" (a potential block read). B-trees are optimal here: they minimize the number of nodes on the root-to-leaf path by maximizing keys per block. This is the formal justification for why `O(log_b n)` block reads beats `O(log2 n)` in practice — the model counts the thing that actually costs milliseconds.

### Roughly how many disk reads does a lookup in a large B+ tree take?

Usually 3-4 in the worst case, and often just 1 in practice. A B+ tree with fanout ~500 holding a billion rows is only ~4 levels deep, so ≤4 block reads. But the top levels are tiny and hot — the root is one page, level 2 is a few hundred pages — so the buffer pool keeps the upper internal nodes resident in RAM. The only guaranteed physical read is the leaf. That's why a well-tuned index lookup on a huge table is effectively one I/O.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" role="img" aria-label="A four level B+ tree: the upper levels sit in memory and only the leaf page is read from disk" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Four levels, about one disk read</text>
  <rect x="8" y="32" width="384" height="118" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="210.0" y="40" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="150.0" y="78" width="180" height="26" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="240.0" y="95.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">level 2: a few hundred pages</text>
  <rect x="100.0" y="116" width="280" height="26" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="240.0" y="133.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">more internal pages</text>
  <text x="278" y="57" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">root: one page</text>
  <text x="18" y="54" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Buffer pool</text>
  <text x="18" y="70" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">in RAM</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="240.0,66.0 240.0,71.0"/>
  <path d="M240.0,78.0L236.0,71.0L244.0,71.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="240.0,104.0 240.0,109.0"/>
  <path d="M240.0,116.0L236.0,109.0L244.0,109.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="240.0,142.0 240.0,165.0"/>
  <path d="M240.0,172.0L236.0,165.0L244.0,165.0Z" fill="var(--accent)"/>
  <text x="250" y="166" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">1 physical read</text>
  <rect x="8" y="172" width="384" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200.0" y="190.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">leaf pages, on disk</text>
  <text x="200" y="219" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Every lookup passes the upper levels, so they stay cached.</text>
  <text x="200" y="236" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Worst case is 3 to 4 reads; often only the leaf is one.</text>
</svg>
```

### Why can a B+ tree do fast range queries when a hash index cannot?

A hash index scatters keys across buckets by hash value, deliberately destroying any ordering — so "give me all keys between 5 and 50" has no locality; there's no way to enumerate a range without scanning everything. A B+ tree keeps keys in sorted order and links the leaves. A range query finds the first qualifying leaf with one `O(log n)` descent, then walks the leaf linked-list sequentially until it passes the upper bound. That's `O(log n + k)` for `k` results, and the sequential leaf walk is prefetch-friendly. Ordering is the feature hashing throws away.

### What determines whether internal nodes stay cached in memory?

The shape of the tree. Internal nodes are a tiny fraction of total nodes — with fanout `b`, only about `1/b` of nodes are non-leaf, and the top levels are a handful of pages. The buffer pool (a fixed-size RAM cache of pages) naturally keeps the frequently traversed upper levels resident because *every* query touches the root and level 2. So even a multi-terabyte index keeps its top ~2-3 levels in RAM for free, and physical I/O is confined to the leaf level. This is why B+ tree height, not total size, drives real latency.

### How does a clustered index differ from a secondary index in B+ tree terms?

A *clustered* index stores the full row data directly in the B+ tree leaves, ordered by the index key — so the table *is* the tree, and a range scan over the key reads whole rows sequentially. A *secondary* (non-clustered) index stores only the index key plus a pointer (or the primary key) in its leaves; resolving the full row requires a second lookup into the clustered index (a "bookmark lookup"). This is why range scans on the clustered key are fast, why secondary-index queries that fetch many columns can be slow, and why a *covering* index (one that includes all needed columns in its leaves) avoids the second lookup.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 270" role="img" aria-label="A secondary index leaf gives a primary key, which is looked up in the clustered index for the full row" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A secondary index needs a second trip</text>
  <text x="100" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Secondary index</text>
  <text x="300" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Clustered index</text>
  <rect x="60" y="52" width="80" height="26" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="100.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">root</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="100.0,78.0 100.0,105.0"/>
  <path d="M100.0,112.0L96.0,105.0L104.0,105.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="260" y="52" width="80" height="26" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="300.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">root</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="300.0,78.0 300.0,105.0"/>
  <path d="M300.0,112.0L296.0,105.0L304.0,105.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="14" y="112" width="172" height="50" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="100" y="133" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">leaf: index key</text>
  <text x="100" y="150" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">+ primary key</text>
  <rect x="214" y="112" width="172" height="50" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="300" y="133" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">leaf: the full row</text>
  <text x="300" y="150" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">rows in key order</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="186.0,146.0 200.0,146.0 200.0,65.0 253.0,65.0"/>
  <path d="M260.0,65.0L253.0,69.0L253.0,61.0Z" fill="var(--accent)"/>
  <text x="100" y="182" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1. first descent</text>
  <text x="300" y="182" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2. second descent</text>
  <text x="200" y="206" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Fetching many columns this way can be slow.</text>
  <text x="200" y="243" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A covering index keeps every needed column in its own</text>
  <text x="200" y="260" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">leaves, so the query stops after step 1.</text>
</svg>
```

### Why are B-tree nodes typically only 50-70% full rather than packed tight?

Because splits and merges leave slack. After a split, two nodes are each about half full; nodes fill up again as more keys arrive, so the steady-state average is around 50-70% occupancy for random inserts. This is a deliberate trade: some wasted space in exchange for cheap `O(log n)` inserts/deletes that only touch one path. If you need higher density (read-mostly data), *bulk-loading* builds a densely packed tree bottom-up, and some systems use a "fill factor" or B*-tree redistribution (share keys across three siblings before splitting) to push occupancy toward ~66-75%.

### When would you NOT use a B-tree?

When your workload doesn't need ordering and data fits in RAM. For pure point lookups on in-memory data, a hash table gives `O(1)` and beats a B-tree's `O(log n)` with no need for range support. For write-heavy workloads with lots of random inserts, an *LSM-tree* (log-structured merge tree, as in RocksDB/Cassandra) often wins because it turns random writes into sequential appends and defers ordering to background compaction — B-trees suffer write amplification from in-place page updates and splits. And for tiny datasets, the constant factors and page overhead of a B-tree aren't worth it over a sorted array.

### How does a B-tree compare to a red-black tree, given both are O(log n)?

They optimize different cost models. A red-black tree is a binary balanced tree tuned for *in-memory* use: fanout 2, height `~2*log2 n`, each node a small heap allocation with two child pointers. A B-tree is tuned for *block* storage: high fanout, height `log_b n`, each node a full page. In RAM with random access, the red-black tree's simpler nodes and pointer chasing are fine. On disk, the red-black tree is a disaster — 30+ pointer dereferences could be 30 seeks. Same Big-O, radically different constant factor because the base of the log differs by two orders of magnitude. Choose by where the data lives.

### What is write amplification in a B-tree, and how do LSM-trees address it?

Write amplification is the ratio of bytes actually written to storage versus bytes of logical data changed. In a B-tree, updating a single row rewrites its entire page (and split/merge cascades rewrite more pages, plus write-ahead log entries), so a tiny logical write can cost several full-page physical writes — hard on SSDs and throughput. LSM-trees instead buffer writes in a memtable and flush them as sorted, immutable runs appended sequentially, then merge runs in the background (compaction). This makes writes sequential and batched, cutting write amplification for insert-heavy loads — at the cost of read amplification (a read may check several runs) and background compaction I/O. It's the classic read-optimized (B-tree) vs write-optimized (LSM) trade.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 276" role="img" aria-label="A B-tree rewrites a whole page for one row; an LSM-tree buffers writes and flushes sorted runs" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Update in place, or append and merge</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">B-tree: one row changes</text>
  <rect x="14" y="52" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="36" y="52" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="58" y="52" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="80" y="52" width="22" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="102" y="52" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="124" y="52" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="146" y="52" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="168" y="52" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="190.0,65.0 223.0,65.0"/>
  <path d="M230.0,65.0L223.0,69.0L223.0,61.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="230" y="52" width="160" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="310.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">whole page rewritten</text>
  <text x="311" y="95" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">plus a log entry</text>
  <text x="14" y="124" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">LSM-tree: many rows change</text>
  <rect x="14" y="134" width="104" height="34" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="66.0" y="155.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">memtable</text>
  <text x="66" y="184" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">buffers writes</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="118.0,151.0 159.0,151.0"/>
  <path d="M166.0,151.0L159.0,155.0L159.0,147.0Z" fill="var(--accent)"/>
  <text x="142" y="143" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">flush</text>
  <rect x="166" y="134" width="92" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="212.0" y="148.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">sorted run</text>
  <rect x="166" y="158" width="92" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="212.0" y="172.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">sorted run</text>
  <rect x="166" y="182" width="92" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="212.0" y="196.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">sorted run</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="258.0,168.0 289.0,168.0"/>
  <path d="M296.0,168.0L289.0,172.0L289.0,164.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="296" y="151" width="92" height="34" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="342.0" y="172.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">merged run</text>
  <text x="342" y="202" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">compaction,</text>
  <text x="342" y="217" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">in background</text>
  <text x="212" y="217" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">never edited</text>
  <text x="200" y="249" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Runs are written in sequence, in batches. The price:</text>
  <text x="200" y="266" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">a read may have to check several runs.</text>
</svg>
```

## Specialized & Composite Structures

### Summary

**What this topic covers**
Sometimes no single textbook structure hits your complexity target, so you *compose* two or more primitives kept in sync, each covering the other's weakness. The canonical example: a hash map gives `O(1)` lookup but no ordering; a doubly linked list gives `O(1)` splice but no lookup — glue them and you get an LRU cache with `O(1)` get *and* eviction. This topic is the pattern of "combine structures to buy an operation you couldn't get from either alone," plus the standard composites interviewers expect: LRU, LFU, monotonic deque, sparse table, interval tree, and order-statistics tree.

**Key terms**
*Composite structure*: two structures maintained together so an operation missing from one is served by the other. *LRU (least-recently-used)*: evicts the entry unused for the longest time. *LFU (least-frequently-used)*: evicts the entry with the fewest accesses. *Monotonic deque/stack*: a deque whose contents stay sorted, used for sliding-window min/max. *Sparse table*: a precomputed table for `O(1)` static range queries on idempotent operations (min, max, gcd). *Interval tree*: an augmented BST for "which intervals overlap this point/range." *Order-statistics tree*: a balanced BST augmented with subtree sizes to answer rank/select. *Augmentation*: storing extra derived data in nodes to answer richer queries.

**Core mechanics**
The recurring trick is a *back-pointer* or *index* that lets one structure locate an element inside the other in `O(1)`. In LRU, the hash map maps key -> the list node, so on `get` you find the node instantly and splice it to the front in `O(1)`; eviction pops the tail. In a monotonic deque, you pop elements from the back that can never again be the answer, so each element is pushed and popped once — `O(1)` amortized per step, `O(n)` for a whole window sweep. A sparse table precomputes answers for every power-of-two length in `O(n log n)` time / space, then answers any range in `O(1)` by overlapping two intervals. Order-statistics and interval trees augment each BST node with a summary (subtree size, or max endpoint) maintained during rotations.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340" role="img" aria-label="An LRU cache: a hash map points at nodes of a doubly linked list; get(C) moves C to the front, the tail is evicted" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">LRU: a map glued to a list</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="10" y="52" text-anchor="start">Hash map: finds the node in O(1)</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="10" y="206" text-anchor="start">Doubly linked list: order is recency</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="20" y="62" width="64" height="28" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="52" y="80" text-anchor="middle">key A</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="52,90 52,130"/>
  <path fill="currentColor" fill-opacity=".8" d="M52,138L47.5,130L56.5,130Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="20" y="140" width="64" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="52" y="160.1" text-anchor="middle">A</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="118" y="62" width="64" height="28" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="150" y="80" text-anchor="middle">key B</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="150,90 150,130"/>
  <path fill="currentColor" fill-opacity=".8" d="M150,138L145.5,130L154.5,130Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="118" y="140" width="64" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="150" y="160.1" text-anchor="middle">B</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="216" y="62" width="64" height="28" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="248" y="80" text-anchor="middle">key C</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="248,90 248,130"/>
  <path fill="var(--accent)" d="M248,138L243.5,130L252.5,130Z"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="216" y="140" width="64" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="248" y="160.1" text-anchor="middle">C</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="314" y="62" width="64" height="28" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="346" y="80" text-anchor="middle">key D</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="346,90 346,130"/>
  <path fill="currentColor" fill-opacity=".8" d="M346,138L341.5,130L350.5,130Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="314" y="140" width="64" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="346" y="160.1" text-anchor="middle">D</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="84,150 108,150"/>
  <path fill="currentColor" fill-opacity=".8" d="M116,150L108,154.5L108,145.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="118,162 94,162"/>
  <path fill="currentColor" fill-opacity=".8" d="M86,162L94,157.5L94,166.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="182,150 206,150"/>
  <path fill="currentColor" fill-opacity=".8" d="M214,150L206,154.5L206,145.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="216,162 192,162"/>
  <path fill="currentColor" fill-opacity=".8" d="M184,162L192,157.5L192,166.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="280,150 304,150"/>
  <path fill="currentColor" fill-opacity=".8" d="M312,150L304,154.5L304,145.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="314,162 290,162"/>
  <path fill="currentColor" fill-opacity=".8" d="M282,162L290,157.5L290,166.5Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="52" y="188" text-anchor="middle">front</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="346" y="188" text-anchor="middle">tail</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="200" y="234" text-anchor="middle">get(C)</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="20" y="246" width="64" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="52" y="266.1" text-anchor="middle">C</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="118" y="246" width="64" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="150" y="266.1" text-anchor="middle">A</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="216" y="246" width="64" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="248" y="266.1" text-anchor="middle">B</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="314" y="246" width="64" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="346" y="266.1" text-anchor="middle">D</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="84,256 108,256"/>
  <path fill="currentColor" fill-opacity=".8" d="M116,256L108,260.5L108,251.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="118,268 94,268"/>
  <path fill="currentColor" fill-opacity=".8" d="M86,268L94,263.5L94,272.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="182,256 206,256"/>
  <path fill="currentColor" fill-opacity=".8" d="M214,256L206,260.5L206,251.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="216,268 192,268"/>
  <path fill="currentColor" fill-opacity=".8" d="M184,268L192,263.5L192,272.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="280,256 304,256"/>
  <path fill="currentColor" fill-opacity=".8" d="M312,256L304,260.5L304,251.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="314,268 290,268"/>
  <path fill="currentColor" fill-opacity=".8" d="M282,268L290,263.5L290,272.5Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="52" y="294" text-anchor="middle">newest</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="346" y="294" text-anchor="middle">evicted next</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="314" text-anchor="middle">The map jumps to C; the list splices it to the front.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="329" text-anchor="middle">Neither structure can do both in O(1) alone.</text>
</svg>
```

**Trade-offs**
Composites buy speed with memory and complexity: LRU stores a hash map *and* a linked list (roughly 2x pointers per entry) to get `O(1)` on both operations. LFU adds a third layer (frequency buckets) for `O(1)` at the cost of more bookkeeping and trickier code. Sparse tables give `O(1)` queries but only for *static* data and idempotent operations — one update forces a full rebuild, so a segment tree (`O(log n)` query, `O(log n)` update) wins the moment data changes. Augmented trees add `O(1)` maintenance per rotation for powerful queries but demand you keep the augmentation correct through every insert/delete. The meta-trade: more moving parts to keep in sync, more ways to introduce bugs.

**Common confusions**
Thinking LRU needs a sorted structure or a timestamp scan — it doesn't; the linked-list *order* is recency, so no comparison or sort is needed. Believing a monotonic deque stores the whole window — it stores only candidates that could still be the max/min, often far fewer. Confusing sparse table with segment tree — sparse table is static and `O(1)`; segment tree is dynamic and `O(log n)`. Forgetting that sparse table's `O(1)` trick needs an *idempotent* operation (min/max/gcd, where overlapping the two halves is harmless); sum is *not* idempotent, so range-sum needs a prefix-sum array or Fenwick tree instead. Forgetting to update the hash map's back-pointer when you move or delete the list node — a classic LRU bug.

**Why interviewers ask**
Composite-structure questions (LRU is the most-asked design question in the industry) test whether you can reason about complexity *targets* and reach them by combination, not memorization. Anyone can describe a hash map; the signal is realizing that hitting `O(1)` for both lookup and eviction *requires* two structures glued by a back-pointer, and articulating exactly how they stay in sync. It reveals whether you think in invariants, whether you handle the fiddly delete/move cases, and whether you can pick the right specialized tool (sparse table vs segment tree vs Fenwick) for a stated constraint.

### How does an LRU cache achieve O(1) for both get and put?

Combine a hash map with a doubly linked list. The list holds entries in recency order — most-recently-used at the head, least-recently-used at the tail. The hash map maps `key -> the list node`. On `get(key)`: look up the node via the map (`O(1)`), unlink it and splice it to the head (`O(1)` because it's doubly linked and you have the node directly). On `put`: if the key exists, update and move to head; if not, create a head node and add to the map, and if over capacity, evict the tail node and remove its key from the map (`O(1)`). The map gives instant location; the doubly linked list gives instant reordering and eviction. Neither alone suffices.

### Why a doubly linked list and not a singly linked one for LRU?

Because eviction and reordering require removing a node *in place* in `O(1)`, and to unlink a node you must fix its predecessor's `next` pointer. A singly linked list doesn't give you the predecessor without an `O(n)` scan from the head. A doubly linked list stores `prev`, so given a node (which the hash map hands you directly), you splice it out in `O(1)` by rewiring `node.prev.next` and `node.next.prev`. That constant-time in-place removal is exactly what makes both the "move to front on access" and "drop the tail on evict" operations `O(1)`.

### How does an LFU cache work, and why is it harder than LRU?

LFU evicts the *least-frequently-used* entry, so it must track an access count per key and, on eviction, find the key with the minimum count — breaking ties by recency. The `O(1)` design uses three parts: a `key -> (value, freq)` map, a `freq -> doubly-linked-list of keys at that frequency` map, and a `minFreq` pointer. On access, bump the key's freq, move it from its old freq-list to the `freq+1` list, and update `minFreq` if its old list emptied. On eviction, drop the LRU tail of the `minFreq` list. It's harder than LRU because you maintain buckets *by frequency*, keep recency order *within* each bucket, and carefully track `minFreq` — three interlocking structures instead of two.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="Keys grouped in lists by frequency, before and after get(B) moves B from count 1 to count 2" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">LFU: one list per access count</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Before get(B)</text>
  <rect x="84" y="52" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="115.0" y="68.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">freq 1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="146.0,64.0 157.0,64.0"/>
  <path d="M164.0,64.0L157.0,68.0L157.0,60.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="164" y="52" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="182.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,64.0 211.0,64.0"/>
  <path d="M218.0,64.0L211.0,68.0L211.0,60.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="218" y="52" width="36" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="236.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="14" y="68" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">minFreq</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="66.0,64.0 77.0,64.0"/>
  <path d="M84.0,64.0L77.0,68.0L77.0,60.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="264" y="68" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">B is evicted next</text>
  <rect x="84" y="82" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="115.0" y="98.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">freq 2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="146.0,94.0 157.0,94.0"/>
  <path d="M164.0,94.0L157.0,98.0L157.0,90.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="164" y="82" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="182.0" y="98.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="84" y="112" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="115.0" y="128.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">freq 3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="146.0,124.0 157.0,124.0"/>
  <path d="M164.0,124.0L157.0,128.0L157.0,120.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="164" y="112" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="182.0" y="128.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="386" y="42" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">newest key first</text>
  <text x="14" y="158" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">After get(B): B moves to the freq 2 list</text>
  <rect x="84" y="168" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="115.0" y="184.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">freq 1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="146.0,180.0 157.0,180.0"/>
  <path d="M164.0,180.0L157.0,184.0L157.0,176.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="164" y="168" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="182.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <text x="14" y="184" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">minFreq</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="66.0,180.0 77.0,180.0"/>
  <path d="M84.0,180.0L77.0,184.0L77.0,176.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="210" y="184" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">D is evicted next</text>
  <rect x="84" y="198" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="115.0" y="214.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">freq 2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="146.0,210.0 157.0,210.0"/>
  <path d="M164.0,210.0L157.0,214.0L157.0,206.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="164" y="198" width="36" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="182.0" y="214.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,210.0 211.0,210.0"/>
  <path d="M218.0,210.0L211.0,214.0L211.0,206.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="218" y="198" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="236.0" y="214.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="84" y="228" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="115.0" y="244.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">freq 3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="146.0,240.0 157.0,240.0"/>
  <path d="M164.0,240.0L157.0,244.0L157.0,236.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="164" y="228" width="36" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="182.0" y="244.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="200" y="273" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A map finds the key, the lists keep recency within a count,</text>
  <text x="200" y="290" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">and minFreq says which list to evict from.</text>
</svg>
```

### What is a monotonic deque and what problem does it solve?

A monotonic deque is a double-ended queue whose elements are kept in monotonic (increasing or decreasing) order by *value*, used to answer sliding-window maximum/minimum in `O(n)` total. For window max, you keep a decreasing deque of *candidate indices*: before pushing a new element at the back, pop all smaller elements off the back (they can never be the max while this larger, newer element is in the window). The front is always the current window's max. You also pop the front when its index falls out of the window. Each element is pushed once and popped once, so the whole sweep is `O(n)` — beating the naive `O(n*k)` recompute or an `O(n log k)` heap.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 282" role="img" aria-label="Seven steps of a monotonic deque: smaller values leave the back, expired ones leave the front" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Window maximum, window size 3</text>
  <text x="34" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">add</text>
  <text x="124" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">leaves</text>
  <text x="256" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">deque</text>
  <text x="358" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">max</text>
  <rect x="18" y="50" width="32" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="34.0" y="65.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="216" y="50" width="34" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="233.0" y="65.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="18" y="76" width="32" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="34.0" y="91.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="216" y="76" width="34" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="233.0" y="91.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="250" y="76" width="34" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="267.0" y="91.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="18" y="102" width="32" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="34.0" y="117.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="124" y="118" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2, 4 (smaller)</text>
  <rect x="216" y="102" width="34" height="23" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="233.0" y="117.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="358" y="118" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">5</text>
  <rect x="18" y="128" width="32" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="34.0" y="143.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="216" y="128" width="34" height="23" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="233.0" y="143.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="250" y="128" width="34" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="267.0" y="143.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="358" y="144" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">5</text>
  <rect x="18" y="154" width="32" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="34.0" y="169.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="124" y="170" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1 (smaller)</text>
  <rect x="216" y="154" width="34" height="23" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="233.0" y="169.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="250" y="154" width="34" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="267.0" y="169.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="358" y="170" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">5</text>
  <rect x="18" y="180" width="32" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="34.0" y="195.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="124" y="196" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5 (too old)</text>
  <rect x="216" y="180" width="34" height="23" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="233.0" y="195.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="250" y="180" width="34" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="267.0" y="195.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="358" y="196" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">3</text>
  <rect x="18" y="206" width="32" height="23" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="34.0" y="221.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="124" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2, 3 (smaller)</text>
  <rect x="216" y="206" width="34" height="23" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="233.0" y="221.7" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="358" y="222" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">6</text>
  <text x="200" y="255" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The front is always the maximum. Each value enters once</text>
  <text x="200" y="272" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">and leaves once, so the whole sweep is O(n).</text>
</svg>
```

### Why does a monotonic deque give O(1) amortized per element?

Because each element enters the deque exactly once (one push) and leaves exactly once (one pop) over the entire pass. Within a single step you might pop several elements off the back, but every one of those was pushed by some earlier step and can only be popped once — the total number of pops across all `n` steps is at most `n`. Summing, the whole traversal does `O(n)` deque operations for `n` elements, hence `O(1)` amortized per element even though an individual step's worst case is `O(k)`. This is the classic amortized-analysis "each element pays for its own push and pop" argument.

### What is a sparse table and when is it the right choice?

A sparse table precomputes range answers for every interval whose length is a power of two, storing `table[k][i] = answer for the range starting at i of length 2^k`. It's built in `O(n log n)` time and space. A query on `[l, r]` picks the largest `k` with `2^k <= (r-l+1)` and combines two overlapping intervals of length `2^k` that together cover `[l, r]` — an `O(1)` answer. It's the right choice for *static* arrays (no updates) with an *idempotent* associative operation like min, max, or gcd, where you want the fastest possible query. If the array changes, or the operation isn't idempotent (like sum), use something else.

### Why does the sparse table O(1) query only work for idempotent operations?

Because the `O(1)` query covers `[l, r]` with two power-of-two blocks that *overlap* in the middle when the range length isn't itself a power of two. For min/max/gcd, counting the overlapping region twice is harmless — `min(a, a) = a` — so overlap is fine. For sum, counting elements twice gives the wrong total, so you can't overlap; you'd need to tile with non-overlapping blocks, which reintroduces an `O(log n)` factor. That's why range-min uses a sparse table but range-sum uses a prefix-sum array (`O(1)` query, also static) or a Fenwick/segment tree if updates are needed.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" role="img" aria-label="A range of six covered by two blocks of four that share two elements" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Overlap is safe for min, not for sum</text>
  <rect x="24" y="42" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="46.0" y="60.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <text x="46.0" y="85" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="68" y="42" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="90.0" y="60.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="90.0" y="85" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="112" y="42" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="134.0" y="60.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <text x="134.0" y="85" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="156" y="42" width="44" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="178.0" y="60.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="178.0" y="85" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="200" y="42" width="44" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="222.0" y="60.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <text x="222.0" y="85" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <rect x="244" y="42" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="266.0" y="60.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="266.0" y="85" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <rect x="288" y="42" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="310.0" y="60.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="310.0" y="85" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <rect x="332" y="42" width="44" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="354.0" y="60.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="354.0" y="85" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="70" y="94" width="172" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="156.0" y="110.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">block of 4: min 3</text>
  <rect x="158" y="124" width="172" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="244.0" y="140.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">block of 4: min 3</text>
  <text x="14" y="172" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">min of [1..6]: min(3, 3) = 3, correct</text>
  <text x="14" y="192" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">sum of [1..6]: 24 + 23 = 47, but the true sum is 35</text>
  <text x="200" y="219" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The two shared cells, 3 and 9, are used twice. That is</text>
  <text x="200" y="236" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">harmless for min, but adds 12 to the sum.</text>
</svg>
```

### Sparse table vs segment tree — how do you choose?

By whether the data changes. A sparse table gives `O(1)` queries but is static — any update forces an `O(n log n)` rebuild — and only works for idempotent operations. A segment tree gives `O(log n)` queries *and* `O(log n)` point/range updates, works for any associative operation (sum, min, max, xor), and supports lazy propagation for range updates. So: static array, idempotent op, want the absolute fastest query -> sparse table. Data mutates, or you need sums, or you need range updates -> segment tree. For static range *sum* specifically, a plain prefix-sum array beats both.

### What is an interval tree and what query is it built for?

An interval tree is a balanced BST of intervals, keyed by their low endpoints and *augmented* so each node stores the maximum high endpoint in its subtree. It answers "which stored intervals overlap a given point or query interval" in `O(k log n)` for `k` matches (or `O(log n)` to find just one overlap). The augmented `max` lets you prune: while searching, if a subtree's stored max-high is less than your query's low, no interval in it can overlap, so you skip it entirely. It's the go-to for scheduling/calendar conflict detection, "find all events active at time t," and computational-geometry range problems.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 258" role="img" aria-label="An interval tree with the largest end stored per subtree; the left subtree is skipped" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">What overlaps 13 to 16?</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="180.0,78.0 100.0,106.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="220.0,78.0 310.0,106.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="80.0,144.0 54.0,172.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="120.0,144.0 150.0,172.0"/>
  <rect x="158" y="40" width="84" height="38" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200" y="56" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">[15, 20]</text>
  <text x="200" y="71" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">max 30</text>
  <rect x="58" y="106" width="84" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="100" y="122" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">[5, 9]</text>
  <text x="100" y="137" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">max 12</text>
  <rect x="268" y="106" width="84" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="310" y="122" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">[25, 30]</text>
  <text x="310" y="137" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">max 30</text>
  <rect x="12" y="172" width="84" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="54" y="188" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">[2, 6]</text>
  <text x="54" y="203" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">max 6</text>
  <rect x="108" y="172" width="84" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="150" y="188" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">[8, 12]</text>
  <text x="150" y="203" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">max 12</text>
  <text x="250" y="58" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">overlaps: a match</text>
  <text x="26" y="84" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">max 12 &lt; 13:</text>
  <text x="26" y="99" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">skip</text>
  <text x="310" y="160" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">starts at 25: no</text>
  <text x="200" y="231" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each node keeps the largest end in its subtree. If that</text>
  <text x="200" y="248" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">is below the query's start, nothing in there can overlap.</text>
</svg>
```

### What is an order-statistics tree and how does the augmentation work?

An order-statistics tree is a balanced BST (red-black or AVL) where each node stores the *size of its subtree*. That single augmentation unlocks two `O(log n)` operations: *select(k)* — find the k-th smallest element — by comparing `k` to the left subtree's size and descending left or right; and *rank(x)* — how many elements are `< x` — by summing left-subtree sizes along the search path. The subtree-size field is cheap to maintain: on insert/delete and during rotations you adjust counts along the path in `O(1)` per node. It turns a plain ordered set into one that also answers "what's the median" or "how many are below this value" in log time.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="An order-statistics tree; the search for the 5th smallest key goes right, then left, to 25" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">select(5): steer by subtree size</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="167.3,63.9 102.7,104.1"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="80.6,123.7 54.4,156.3"/>
  <circle cx="45" cy="168" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="45" y="172.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="45" y="198" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">size 1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="99.4,123.7 125.6,156.3"/>
  <circle cx="135" cy="168" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="135" y="172.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">15</text>
  <text x="135" y="198" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">size 1</text>
  <circle cx="90" cy="112" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="90" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <text x="70" y="116" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">size 3</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="192.7,63.9 251.3,100.4"/>
  <path d="M257.3,104.1L249.2,103.8L253.4,97.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="260.6,123.7 238.8,150.9"/>
  <path d="M234.4,156.3L235.7,148.3L241.9,153.4Z" fill="var(--accent)"/>
  <circle cx="225" cy="168" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="225" y="172.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">25</text>
  <text x="225" y="198" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">size 1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="279.4,123.7 305.6,156.3"/>
  <circle cx="315" cy="168" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="315" y="172.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">35</text>
  <text x="315" y="198" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">size 1</text>
  <circle cx="270" cy="112" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="270" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">30</text>
  <circle cx="180" cy="56" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="180" y="60.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <text x="202" y="50" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">size 7. Left holds 3, so 20 is</text>
  <text x="202" y="65" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">4th. Go right for the 1st.</text>
  <text x="291" y="109" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">size 3. Left has</text>
  <text x="291" y="124" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">1, so go left.</text>
  <text x="225" y="215" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">5th smallest</text>
  <text x="200" y="235" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Sizes say how many keys each turn leaves behind, so one</text>
  <text x="200" y="252" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">walk from the root answers it: O(log n).</text>
</svg>
```

### What is the general pattern behind these composite structures?

Identify the operation each primitive can't do cheaply, then pair it with a structure that can, linked so one can find elements in the other in `O(1)`. Hash map (fast lookup, no order) + linked list (fast splice, no lookup) = LRU. BST (ordered) + subtree-size augmentation = rank/select. BST (ordered) + max-endpoint augmentation = interval overlap. Array + power-of-two precomputation = `O(1)` range-min. The unifying idea is either a *back-pointer/index* connecting two containers, or an *augmentation* storing derived summaries in nodes — both maintained as an invariant on every mutation.

### What is augmentation and what is the rule for keeping it correct?

Augmentation is storing extra derived data in each node so the structure answers richer queries — subtree size for rank/select, max endpoint for interval overlap, subtree sum for range sums. The rule (from CLRS): an augmentation is maintainable in a balanced BST if each node's augmented value can be computed *from the node's own key plus its children's augmented values*. If that holds, you can restore all augmentations after an insert, delete, or rotation by recomputing along the `O(log n)` affected path — keeping every operation's asymptotic cost unchanged. Violate it (need info from the whole tree, not just children) and you can't maintain it cheaply.

### How would you design a data structure with O(1) insert, delete, and getRandom?

Combine a dynamic array with a hash map. The array stores the elements; the hash map maps `value -> its index in the array`. Insert: append to the array, record its index in the map — `O(1)`. `getRandom`: pick a random array index — `O(1)`. Delete is the clever part: to remove a value in `O(1)` without leaving a hole, look up its index, swap that element with the *last* array element (updating the moved element's index in the map), then pop the last element and erase the key. The array gives uniform random access; the map gives `O(1)` location; swap-with-last gives `O(1)` deletion. It's the same "two structures with a back-pointer index" pattern as LRU.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 272" role="img" aria-label="An array and an index map; deleting B moves the last element E into its slot and updates the map" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Delete B: fill the hole with the last</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Before</text>
  <rect x="80" y="48" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="105.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <text x="105" y="91" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="130" y="48" width="50" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="155.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="155" y="91" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="180" y="48" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="205.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="205" y="91" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="230" y="48" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="255.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <text x="255" y="91" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="280" y="48" width="50" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="305.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <text x="305" y="91" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="14" y="66" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">array</text>
  <text x="14" y="113" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">map</text>
  <text x="80" y="113" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">A:0   B:1   C:2   D:3   E:4</text>
  <text x="14" y="144" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">After</text>
  <rect x="80" y="150" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="105.0" y="168.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <text x="105" y="193" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="130" y="150" width="50" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="155.0" y="168.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <text x="155" y="193" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="180" y="150" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="205.0" y="168.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="205" y="193" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="230" y="150" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="255.0" y="168.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <text x="255" y="193" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="280" y="150" width="50" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="338" y="168" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">popped</text>
  <text x="14" y="168" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">array</text>
  <text x="14" y="215" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">map</text>
  <text x="80" y="215" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">A:0   C:2   D:3</text>
  <text x="206" y="215" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">E:1</text>
  <text x="238" y="215" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">B erased, E updated</text>
  <text x="200" y="245" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">No holes, so getRandom is one random index. Nothing</text>
  <text x="200" y="262" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">shifts, so delete is O(1).</text>
</svg>
```

### When is composing two structures the wrong call?

When a single structure already meets the target, or when the sync overhead outweighs the benefit. Two structures mean double the memory, double the mutation points, and a maintained invariant that's easy to break (forget to update the back-pointer on delete and you get a dangling reference or a stale cache). If your access pattern is simple point lookups, a plain hash map beats an LRU's map+list. If the data is small or the operation is rare, `O(n)` on one structure can be simpler and faster in practice than the constant-factor overhead of a composite. Reach for composition only when a stated complexity target genuinely can't be met by one primitive.

### How does the "swap with last" trick enable O(1) array deletion, and what's its limitation?

To delete an element from the middle of an array without an `O(n)` shift, you overwrite it with the last element and shrink the array by one — moving the last element into the gap in `O(1)`. Paired with a `value -> index` hash map, you can locate the target instantly and update the moved element's index. The limitation: it *destroys ordering*. The array no longer reflects insertion or sorted order, so it only works when order doesn't matter (sets, random-access pools). If you need to preserve order, you can't swap-with-last; you're back to `O(n)` shifting or a linked structure.

### Why do these composite structures show up so often in system design and caching?

Because caches and hot-path systems have hard `O(1)` requirements per request and multiple simultaneous access patterns — look up by key, evict by policy, sample randomly — that no single structure satisfies. LRU/LFU are the eviction policies behind CPU caches, database buffer pools, CDNs, and Redis `maxmemory` policies, all needing `O(1)` per operation at high throughput. The composite pattern is how you meet several `O(1)` guarantees at once. Interviewers lean on them because they mirror real production constraints: a slow eviction policy stalls every request behind it, so the constant factor and the `O(1)` guarantee genuinely matter.

## Choosing the Right Data Structure — Interview Playbook

### Summary

**What this topic covers**
This is the meta-skill: given a problem, systematically pick the data structure that hits the required complexity, and *reason it out loud* so an interviewer follows your logic. The framework is a pipeline — enumerate the operations you need, attach a complexity target to each, then choose the structure whose costs match. It ties together everything in the primer (arrays, hashes, trees, heaps, graphs, composites) into a decision procedure and a fluent Big-O recall table, plus the classic trade-offs and the "what would you use for X" drills interviewers actually run.

**Key terms**
*Operation profile*: the set of operations a problem needs (insert, lookup, delete, min, range, ordered iteration) and their frequencies. *Complexity target*: the acceptable Big-O per operation, usually implied by input size and time limits. *Access pattern*: random vs sequential, read-heavy vs write-heavy, point vs range. *Amortized*: average cost per operation over a sequence (dynamic-array append is `O(1)` amortized). *Ordered vs unordered*: whether you need keys sorted / range queries. *Stability of data*: static (build once) vs dynamic (frequent mutation). *Constant factors*: the hidden multiplier Big-O ignores, which decides ties in practice.

**Core mechanics**
Run the pipeline: (1) List the operations and roughly how often each runs. (2) Assign each a target from the input size — `n` up to ~10^8 suggests `O(n)`; `n` up to ~10^5 to 10^6 tolerates `O(n log n)`; huge `n` with per-op queries demands `O(1)` or `O(log n)`. (3) Match: need `O(1)` keyed lookup -> hash table; need ordering + `O(log n)` ops -> balanced BST / skip list; need fast min/max + insert -> heap; need range-min on static data -> sparse table; need both `O(1)` lookup and ordered eviction -> composite (hash map + linked list). (4) Sanity-check the loser cases: what's the worst-case, does it degrade (hash collisions -> `O(n)`), does it fit in memory.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 345" role="img" aria-label="A decision path: prefix search, keyed lookup only, sorted order or ranges, repeated minimum, position, each leading to a structure" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Start from the operation you need</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="10" y="42" width="182" height="34" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="101" y="63.1" text-anchor="middle">Look up by exact key only?</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="242" y="42" width="148" height="34" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="316" y="63.1" text-anchor="middle">Hash table:  O(1) average</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="192,59 232,59"/>
  <path fill="var(--accent)" d="M240,59L232,63.5L232,54.5Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="214" y="53" text-anchor="middle">yes</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="105,76 105,84"/>
  <path fill="currentColor" fill-opacity=".8" d="M105,92L100.5,84L109.5,84Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="113" y="89" text-anchor="start">no</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="10" y="94" width="182" height="34" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="101" y="115.1" text-anchor="middle">Sorted order or ranges?</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="242" y="94" width="148" height="34" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="316" y="115.1" text-anchor="middle">Balanced BST:  O(log n)</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="192,111 232,111"/>
  <path fill="var(--accent)" d="M240,111L232,115.5L232,106.5Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="214" y="105" text-anchor="middle">yes</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="105,128 105,136"/>
  <path fill="currentColor" fill-opacity=".8" d="M105,144L100.5,136L109.5,136Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="113" y="141" text-anchor="start">no</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="10" y="146" width="182" height="34" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="101" y="167.1" text-anchor="middle">Only the min or max, often?</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="242" y="146" width="148" height="34" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="316" y="167.1" text-anchor="middle">Heap:  O(1) peek</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="192,163 232,163"/>
  <path fill="var(--accent)" d="M240,163L232,167.5L232,158.5Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="214" y="157" text-anchor="middle">yes</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="105,180 105,188"/>
  <path fill="currentColor" fill-opacity=".8" d="M105,196L100.5,188L109.5,188Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="113" y="193" text-anchor="start">no</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="10" y="198" width="182" height="34" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="101" y="219.1" text-anchor="middle">Search by prefix?</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="242" y="198" width="148" height="34" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="316" y="219.1" text-anchor="middle">Trie:  O(length)</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="192,215 232,215"/>
  <path fill="var(--accent)" d="M240,215L232,219.5L232,210.5Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="214" y="209" text-anchor="middle">yes</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="105,232 105,240"/>
  <path fill="currentColor" fill-opacity=".8" d="M105,248L100.5,240L109.5,240Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="113" y="245" text-anchor="start">no</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="10" y="250" width="182" height="34" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="101" y="271.1" text-anchor="middle">Access by position?</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="242" y="250" width="148" height="34" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="316" y="271.1" text-anchor="middle">Array:  O(1) index</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="192,267 232,267"/>
  <path fill="var(--accent)" d="M240,267L232,271.5L232,262.5Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="214" y="261" text-anchor="middle">yes</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="304" text-anchor="middle">Need two of these at once, such as lookup by key and</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="319" text-anchor="middle">eviction order? Combine two structures. Then check the</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="334" text-anchor="middle">worst case: a hash table can fall to O(n).</text>
</svg>
```

**Trade-offs**
The recurring axes: *Array vs linked list* — arrays give `O(1)` random access and cache locality but `O(n)` middle insert; lists give `O(1)` splice-with-a-reference but `O(n)` indexing and poor locality. *Hash vs balanced tree* — hash is `O(1)` average but unordered with `O(n)` worst case; tree is `O(log n)` guaranteed with ordered iteration and range queries. *Heap vs sorted array* — heap gives `O(1)` peek and `O(log n)` insert but no full ordering; sorted array gives `O(log n)` search and ordered scan but `O(n)` insert. *Memory vs speed* — hash tables and composites trade extra memory (and pointer chasing) for time; tries trade memory for prefix speed. Constant factors and cache behavior break ties Big-O can't see.

**Common confusions**
Quoting hash-table `O(1)` as if it were guaranteed — it's `O(1)` *average*; adversarial or bad-hash collisions make it `O(n)`, which matters in security contexts. Assuming a linked list is faster than an array for insertions — only if you already hold a reference to the position; finding the position is `O(n)`, and arrays often win in practice on cache locality. Reaching for a balanced BST when a hash table suffices, paying `O(log n)` for ordering you don't need. Forgetting that "sorted" is a feature you pay for — if you never range-query or iterate in order, an unordered structure is cheaper. Optimizing the wrong operation — pick the structure for the operation on the hot path, not the rare one.

**Why interviewers ask**
"What structure would you use for X" is the fastest probe of whether you can map requirements to tools under pressure — the daily work of engineering. It's not about reciting Big-O (necessary but not sufficient); it's the reasoning: naming the operations, attaching targets, comparing two candidates, and justifying the winner including its worst case. Strong candidates think out loud: "I need lookups and ordered range scans, so hash is out despite `O(1)` — I'll use a balanced BST at `O(log n)`; if I only needed point lookups I'd switch to a hash." That narrated trade-off reasoning is the entire signal.

### What is the framework for choosing a data structure in an interview?

Work backwards from operations to structure. First, enumerate every operation the problem needs and how often each runs — insert, lookup, delete, find-min, range query, ordered iteration. Second, attach a complexity target to the hot-path operations, inferred from input size and the time limit. Third, match: pick the structure whose costs meet those targets, comparing the two closest candidates. Fourth, check the failure modes — worst case, memory footprint, does it degrade. Then say the reasoning out loud: "I need `O(1)` lookup by key and I don't need ordering, so a hash map beats a tree." The narration is what the interviewer is grading.

### How do you infer the complexity target from the input size?

Use the time budget (~10^8 simple operations per second as a rule of thumb) and the constraint on `n`. If `n <= ~10^8`, you need linear, `O(n)`. If `n <= ~10^5-10^6`, `O(n log n)` is comfortable and `O(n^2)` is too slow (`10^10` operations or more). If `n <= ~500`, `O(n^2)` or even `O(n^3)` is fine. If `n <= ~20`, exponential `O(2^n)` is expected (subset search); `O(n!)` (permutation search) only fits up to about `n = 11`. If there are many queries `q` over the data, the target is *per-query*: `q` queries at `O(log n)` or `O(1)` each. Reading the constraints tells you the target before you pick the tool.

### Array vs linked list — how do you decide?

Ask whether you need random access and how you insert. An array (dynamic array/vector) gives `O(1)` indexed access and excellent cache locality, with `O(1)` amortized append but `O(n)` insert/delete in the middle (elements shift). A linked list gives `O(1)` insert/delete *if you already hold a reference to the node*, but `O(n)` to index or search, and poor cache locality from scattered nodes. Choose the array by default — locality makes it faster in practice for most workloads, including many insertions. Choose the linked list only when you frequently splice at positions you already hold a reference to (LRU's recency list, a free-list, an intrusive queue).

### Hash table vs balanced BST — when does each win?

Hash table wins when you need fast keyed access and *don't* need order: `O(1)` average insert/lookup/delete, at the cost of no ordering, `O(n)` worst case under collisions, and no efficient range queries. Balanced BST (red-black, AVL) or skip list wins when you need *ordering*: `O(log n)` guaranteed insert/lookup/delete plus ordered iteration, range queries (`BETWEEN`, floor/ceiling, successor/predecessor), and a hard worst-case bound. Rule of thumb: point lookups only -> hash; range queries, ordered iteration, or worst-case guarantees -> tree. Databases use B+ trees (not hashes) for exactly this reason — they need range scans.

### Heap vs sorted array vs balanced BST for priority access?

If you only ever need the min (or max) repeatedly plus inserts, use a *heap*: `O(1)` peek, `O(log n)` insert and extract-min, but no efficient search or full ordering. If the data is static and you need ordered traversal and binary search, use a *sorted array*: `O(log n)` search, `O(1)` ordered scan, but `O(n)` insert. If you need dynamic ordering *and* arbitrary search/delete/range, use a *balanced BST*: `O(log n)` everything, ordered iteration, at higher constant factors and memory. The heap is the specialist — cheapest for "give me the extreme repeatedly," but it can't answer "is x present" or "give me sorted order" cheaply.

### What structure would you use to detect duplicates in a stream?

A hash set. Insert each element and check membership in `O(1)` average; if it's already present, it's a duplicate. Total `O(n)` time, `O(n)` space. If memory is tight and a small false-positive rate is acceptable, a *Bloom filter* gives probabilistic membership in far less space (no false negatives, occasional false positives). If the stream is sorted or you need to know *which* duplicates and how many, a hash *map* to counts works. If you need duplicates within a sliding window of size `k`, keep a hash set of the last `k` elements, evicting as the window slides.

### What structure would you use for autocomplete / prefix search?

A *trie* (prefix tree). Each node represents a character; a path from the root spells a prefix, and you store words along the paths. Looking up all completions of a prefix is `O(p)` to walk to the prefix node (where `p` is prefix length), then a traversal of that subtree to collect words — independent of the total dictionary size. Tries also naturally deduplicate shared prefixes, saving space when many keys share leading characters. For ranked autocomplete, augment each node with the top-k completions or their frequencies. Alternatives: a sorted array + binary search for prefix range works but is worse for incremental typing; a ternary search tree trades some speed for less memory than a wide trie.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 274" role="img" aria-label="A trie of five words; the prefix car is walked letter by letter and the subtree below it is collected" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Typing "car": walk, then collect</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="158.9,52.7 121.1,75.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="182.1,50.8 247.9,77.2"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="110.0,95.0 110.0,109.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="260.0,95.0 260.0,109.0"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="119.2,131.2 140.8,152.8"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="100.4,130.7 75.6,153.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="260.0,135.0 260.0,149.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="142.7,172.7 127.3,195.3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="157.6,172.5 174.4,195.5"/>
  <circle cx="170" cy="46" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="110" cy="82" r="13" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="110" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <circle cx="260" cy="82" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="260" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">d</text>
  <circle cx="110" cy="122" r="13" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="110" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <circle cx="260" cy="122" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="260" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">o</text>
  <circle cx="150" cy="162" r="13" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="150" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">r</text>
  <circle cx="66" cy="162" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="66" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">t</text>
  <circle cx="260" cy="162" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="260" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">g</text>
  <circle cx="120" cy="206" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="120" y="210.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">d</text>
  <circle cx="182" cy="206" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="182" y="210.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <text x="190" y="50" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">root</text>
  <text x="170" y="166" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">car</text>
  <text x="120" y="234" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">card</text>
  <text x="182" y="234" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">care</text>
  <text x="66" y="190" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">cat</text>
  <text x="260" y="190" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">dog</text>
  <text x="288" y="118" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">3 steps for 3</text>
  <text x="288" y="133" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">letters: O(p)</text>
  <text x="200" y="264" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The cost of the walk does not depend on dictionary size.</text>
</svg>
```

### What structure gives you the running median of a stream?

Two heaps: a max-heap holding the smaller half and a min-heap holding the larger half, kept balanced in size (differ by at most one). The median is the top of the larger heap (or the average of both tops when sizes are equal). Each insert rebalances in `O(log n)`, and reading the median is `O(1)`. This "two heaps straddling the middle" pattern is the standard answer — it beats re-sorting (`O(n log n)` per query) and beats a single sorted structure with `O(n)` inserts. An order-statistics tree also works (`O(log n)` insert, `O(log n)` select-median) and additionally supports arbitrary rank queries.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 254" role="img" aria-label="A max-heap holds the smaller half and a min-heap the larger half; the median is between their tops" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">The median sits between two heaps</text>
  <text x="200" y="40" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Stream so far: 5, 2, 8, 1, 9, 4</text>
  <text x="95" y="66" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Max-heap: smaller half</text>
  <text x="305" y="66" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Min-heap: larger half</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="85.9,107.9 66.1,134.1"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="104.1,107.9 123.9,134.1"/>
  <circle cx="95" cy="96" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="95" y="100.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="57" cy="146" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="57" y="150.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="133" cy="146" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="133" y="150.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="295.9,107.9 276.1,134.1"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="314.1,107.9 333.9,134.1"/>
  <circle cx="305" cy="96" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="305" y="100.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="267" cy="146" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="267" y="150.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <circle cx="343" cy="146" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="343" y="150.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="110.0,96.0 161.0,96.0"/>
  <path d="M168.0,96.0L161.0,100.0L161.0,92.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="290.0,96.0 239.0,96.0"/>
  <path d="M232.0,96.0L239.0,92.0L239.0,100.0Z" fill="var(--accent)"/>
  <text x="200" y="101" text-anchor="middle" font-size="15" font-weight="600" fill="var(--accent)">4.5</text>
  <text x="200" y="184" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">median = (4 + 5) / 2 = 4.5</text>
  <text x="200" y="227" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Sizes differ by at most one. If they differ, the median</text>
  <text x="200" y="244" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">is the top of the larger heap.</text>
</svg>
```

### How would you design a structure for range-sum queries with updates?

If the array is *static* (no updates), a prefix-sum array answers any range sum in `O(1)` after `O(n)` preprocessing. If there are *point updates* and range-sum queries, use a *Fenwick tree (BIT)*: `O(log n)` update and `O(log n)` prefix-sum, with tiny constant factors and simple code. If you need *range updates* as well as range queries, use a *segment tree with lazy propagation*: `O(log n)` for both. Choose by mutation: static -> prefix sums; point-update -> Fenwick; range-update -> segment tree. Note range *sum* rules out a sparse table (sum isn't idempotent), unlike range *min*.

### When do you reach for a graph structure instead of a tree or array?

When the relationships form a network with cycles, many-to-many connections, or arbitrary edges — not a strict hierarchy or a linear sequence. Signals: "connections," "dependencies," "routes/paths," "network," "who is reachable from whom," "shortest path," "cycle detection," "ordering with prerequisites" (topological sort). Represent it as an adjacency list for sparse graphs (`O(V + E)` space, efficient traversal) or an adjacency matrix for dense graphs or `O(1)` edge lookups. A tree is just the special case of a connected acyclic graph, so if the problem has cycles or multiple paths between nodes, you're in graph territory.

### How do you reason about memory vs speed when choosing?

Name the trade explicitly and tie it to the constraint. Hash tables, tries, and composite structures (LRU) spend extra memory — load-factor slack, per-node pointers, duplicated indices — to buy `O(1)` operations. If memory is the binding constraint (embedded, massive dataset, tight cache), you may accept slower `O(log n)` structures with less overhead (a compact sorted array over a hash map), or probabilistic structures (Bloom filter, count-min sketch, HyperLogLog) that trade exactness for tiny footprints. Also weigh *cache locality*: a contiguous array can beat an asymptotically-equal pointer-based structure because it avoids cache misses. State which resource is scarce, then pick the side of the trade that protects it.

### Why can't you just use a hash table for everything?

Because hashing throws away order and offers no worst-case guarantee. It can't do range queries, ordered iteration, floor/ceiling/successor, or "k-th smallest" — all `O(n)` on a hash table but `O(log n)` on a balanced tree. Its `O(1)` is *average*; adversarial input or a poor hash collapses it to `O(n)` per operation (a real denial-of-service vector — algorithmic complexity attacks). It has no cheap min/max (a heap does that in `O(1)` peek). And its memory overhead (load-factor slack + buckets) can exceed a compact array. Hash tables are the right default for unordered point lookups — and the wrong tool the moment you need ordering, ranges, extremes, or hard guarantees.

### How should you talk through a data-structure choice out loud in an interview?

Narrate the pipeline. State the operations: "I need to insert, look up by key, and get the minimum, all frequently." Attach targets: "with `n` up to a million and many queries, I want `O(log n)` or better per op." Name candidates and compare: "a hash map gives `O(1)` lookup but can't give me the min cheaply; a heap gives me the min but not keyed lookup — so I'll combine them, or use a balanced BST for `O(log n)` on both." Justify including the downside: "the tree costs `O(log n)` versus the hash's `O(1)`, but I need ordering, so it's worth it." Then mention the worst case. That explicit requirement -> target -> comparison -> justification chain is the whole point.

### What is the difference between amortized, average, and worst-case complexity, and why does it matter for choosing?

*Worst case* bounds any single operation. *Average case* is the expected cost over random inputs (hash-table `O(1)` lookup). *Amortized* is the average over a *sequence* of operations, guaranteed regardless of input (dynamic-array append is `O(1)` amortized — occasional `O(n)` resizes averaged across many `O(1)` appends). It matters because they fail differently: a hash table's `O(1)` average degrades to `O(n)` on adversarial collisions (bad for latency-sensitive or security-sensitive systems); a dynamic array's amortized `O(1)` is robust but has occasional `O(n)` spikes (bad for hard-real-time). If tail latency or worst-case guarantees matter, prefer a balanced tree's guaranteed `O(log n)` over a hash's average `O(1)`.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="Cost of 17 appends to a doubling array: mostly 1, with spikes at each resize, and a low average" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Appends: rare spikes, low average</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="44.0,48.0 44.0,184.0 388.0,184.0"/>
  <text x="44" y="42" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">cost of each append</text>
  <rect x="50" y="176.4" width="14" height="7.6" fill="currentColor" fill-opacity="0.3"/>
  <rect x="70" y="168.8" width="14" height="15.2" fill="var(--accent)" fill-opacity="0.6"/>
  <rect x="90" y="161.2" width="14" height="22.799999999999997" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="97" y="156.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="110" y="176.4" width="14" height="7.6" fill="currentColor" fill-opacity="0.3"/>
  <rect x="130" y="146.0" width="14" height="38.0" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="137" y="141.0" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="150" y="176.4" width="14" height="7.6" fill="currentColor" fill-opacity="0.3"/>
  <rect x="170" y="176.4" width="14" height="7.6" fill="currentColor" fill-opacity="0.3"/>
  <rect x="190" y="176.4" width="14" height="7.6" fill="currentColor" fill-opacity="0.3"/>
  <rect x="210" y="115.60000000000001" width="14" height="68.39999999999999" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="217" y="110.60000000000001" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="230" y="176.4" width="14" height="7.6" fill="currentColor" fill-opacity="0.3"/>
  <rect x="250" y="176.4" width="14" height="7.6" fill="currentColor" fill-opacity="0.3"/>
  <rect x="270" y="176.4" width="14" height="7.6" fill="currentColor" fill-opacity="0.3"/>
  <rect x="290" y="176.4" width="14" height="7.6" fill="currentColor" fill-opacity="0.3"/>
  <rect x="310" y="176.4" width="14" height="7.6" fill="currentColor" fill-opacity="0.3"/>
  <rect x="330" y="176.4" width="14" height="7.6" fill="currentColor" fill-opacity="0.3"/>
  <rect x="350" y="176.4" width="14" height="7.6" fill="currentColor" fill-opacity="0.3"/>
  <rect x="370" y="54.80000000000001" width="14" height="129.2" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="377" y="49.80000000000001" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">17</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="44.0,162.5 386.0,162.5"/>
  <text x="212" y="200" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">17 appends, one after another</text>
  <text x="160" y="92" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">average (dashed): 48 / 17 = 2.8</text>
  <text x="200" y="223" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Full array: copy everything into one twice the size.</text>
  <text x="200" y="240" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Worst case is O(n), but any sequence averages O(1).</text>
</svg>
```

### Give a quick Big-O recall for the common structures.

Dynamic array: index `O(1)`, append `O(1)` amortized, insert/delete-middle `O(n)`, search `O(n)` (`O(log n)` if sorted). Hash table: insert/lookup/delete `O(1)` average, `O(n)` worst; unordered. Balanced BST / skip list: insert/lookup/delete `O(log n)`; ordered iteration and range queries supported. Binary heap: peek `O(1)`, insert/extract `O(log n)`; no search. Trie: insert/lookup `O(L)` in key length `L`; prefix queries efficient. Stack/queue/deque: push/pop/enqueue/dequeue `O(1)`. Fenwick tree: update/prefix-sum `O(log n)`. Segment tree: query/update `O(log n)`. Sparse table: build `O(n log n)`, query `O(1)` (static, idempotent). Union-Find: near-`O(1)` amortized (inverse-Ackermann) per op with path compression + union by rank.

### What's a common mistake candidates make when choosing structures?

Optimizing the wrong operation. Candidates pick a structure that's fast on an operation the problem rarely does while ignoring the hot path — e.g. choosing a sorted array (fast search) when the workload is insert-heavy (`O(n)` inserts kill it), or a balanced tree when the problem never range-queries and a hash map's `O(1)` would win. The other frequent mistake is quoting average-case as guaranteed — assuming hash-table `O(1)` holds under adversarial input, or forgetting that a linked-list insert is only `O(1)` once you've already paid `O(n)` to find the position. Always identify the *most frequent* operation first, and always state the worst case, not just the happy path.

### How do you choose between a B-tree, a hash index, and an LSM-tree for a storage engine?

By the read/write/range mix. A *B+ tree* is the default for read-heavy or mixed workloads that need range scans and ordered access — `O(log n)` block reads, shallow, cache-friendly for point *and* range queries; databases use it for general indexes. A *hash index* is for pure point lookups with no range needs — `O(1)` but can't range-scan or order. An *LSM-tree* is for write-heavy workloads — it batches random writes into sequential appends and compacts in the background, minimizing write amplification (RocksDB, Cassandra), trading higher read amplification and background compaction cost. So: mixed with ranges -> B+ tree; point-only -> hash; write-dominated -> LSM. The choice is driven by which operation dominates and whether ordering is required.
