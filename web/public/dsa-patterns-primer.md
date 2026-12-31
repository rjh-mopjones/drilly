---
type: interview-prep
---

# DSA Patterns Primer — Recognition-First Drill Sheet

Companion to NeetCode 150. Where NeetCode gives you worked example problems, this primer is the *pattern recognition* layer that sits underneath. The goal isn't to grind 500 problems — it's to **see the pattern in 30 seconds** so the problem decomposes itself. Signals → pattern → template → complexity → traps.

Each topic opens with a Summary block (mental model, key terms, why interviewers ask, common confusions) and then runs through 5-8 drill questions: recognition, template walkthrough, variants, traps, a representative hard problem, and the senior follow-up the interviewer pushes on once you've solved it.

Drill the **Recognition & Decision Tree** and the **Pattern Signal Tables** until they're reflex. Most senior candidates lose interviews not because they can't write the code, but because they spend 20 minutes recognising what pattern it is. Get that down to 30 seconds and the rest is mechanical.

---

## Recognition & Decision Tree

### Summary

**What this topic covers**

The mental decision tree a senior candidate walks the moment a coding problem is read out. Four passes — **constraints** (what's N, what's the time budget?), **input shape** (sorted array, linked list, graph, grid, stream, string?), **objective** (yes/no, count, max/min, shortest, longest, all possible, Kth, range query, ordering?), and **constraint clues** (palindrome, brackets, cycle, prefix, in-place, O(1) space, numbers in 1..N, XOR). Each branch lands on a small set of candidate patterns. The tree compresses what most candidates do over five minutes of staring into a structured ten-second scan that produces a shortlist before the brute force is written. The 7 questions in this topic are pure recognition drills — read the signal, name the pattern, justify the choice with complexity.

**Mental model**

Think of it as four lenses applied in sequence, each one halving the search space. The **constraint lens** tells you the target complexity: N ≤ 20 means backtracking or bitmask DP is fine; N ≤ 10⁵ means you're forced into O(N log N); N ≤ 10⁶ means O(N) only; N ≤ 10⁸ means math, bit tricks, or binary search on the answer. The **shape lens** narrows by data structure: sorted arrays scream two pointers or binary search; linked lists scream fast/slow; graphs scream BFS/DFS/Dijkstra; grids are just graphs with a directions array; streams scream heap or running aggregate. The **objective lens** narrows by what's being asked: "shortest in unweighted graph" is BFS, "longest contiguous" is sliding window, "all subsets" is backtracking, "Kth" is heap or quickselect. The **clue lens** then drops the final hint — "palindrome" means two pointers or expand-from-center, "prerequisites" means topological sort, "O(1) space with values in 1..N" means cyclic sort, "XOR / single number / power of 2" means bit manipulation. Most senior candidates can name the pattern from the problem statement alone, without even reading the constraints — the tree is what makes that reflex possible.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="Subarray and subsequence lead to different patterns on the same input" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">One word changes the pattern</text>
  <text x="14" y="46" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">"longest increasing subarray"</text>
  <rect x="33" y="74" width="40" height="28" rx="4" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="53.0" y="92.5" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">10</text>
  <rect x="75" y="74" width="40" height="28" rx="4" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="95.0" y="92.5" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">9</text>
  <rect x="117" y="74" width="40" height="28" rx="4" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="137.0" y="92.5" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="159" y="74" width="40" height="28" rx="4" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="179.0" y="92.5" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <rect x="201" y="74" width="40" height="28" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="221.0" y="92.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="243" y="74" width="40" height="28" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="263.0" y="92.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <rect x="285" y="74" width="40" height="28" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="305.0" y="92.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">101</text>
  <rect x="327" y="74" width="40" height="28" rx="4" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="347.0" y="92.5" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">18</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="201.0,70.0 201.0,64.0 325.0,64.0 325.0,70.0"/>
  <text x="263.0" y="59" text-anchor="middle" font-size="11.5" fill="var(--accent)">no gaps: length 3</text>
  <text x="14" y="124" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">One block, two edges that only move right.</text>
  <text x="14" y="142" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">Sliding window, O(n)</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1" points="14.0,158.0 386.0,158.0"/>
  <text x="14" y="180" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">"longest increasing subsequence"</text>
  <rect x="33" y="212" width="40" height="28" rx="4" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="53.0" y="230.5" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">10</text>
  <rect x="75" y="212" width="40" height="28" rx="4" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="95.0" y="230.5" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">9</text>
  <rect x="117" y="212" width="40" height="28" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="137.0" y="230.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="159" y="212" width="40" height="28" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="179.0" y="230.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="201" y="212" width="40" height="28" rx="4" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="221.0" y="230.5" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="243" y="212" width="40" height="28" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="263.0" y="230.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <rect x="285" y="212" width="40" height="28" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="305.0" y="230.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">101</text>
  <rect x="327" y="212" width="40" height="28" rx="4" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="347.0" y="230.5" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">18</text>
  <path d="M140.0,210C145.0,198.3 171.0,198.3 176.0,210" fill="none" stroke="var(--accent)" stroke-width="2"/>
  <path d="M182.0,210C187.0,189.2 255.0,189.2 260.0,210" fill="none" stroke="var(--accent)" stroke-width="2"/>
  <path d="M266.0,210C271.0,198.3 297.0,198.3 302.0,210" fill="none" stroke="var(--accent)" stroke-width="2"/>
  <text x="296.0" y="188" text-anchor="start" font-size="11.5" fill="var(--accent)">may skip: length 4</text>
  <text x="14" y="262" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Skipping breaks the window, so take or leave each item.</text>
  <text x="14" y="280" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">DP, O(n²): fine for n ≤ 2500</text>
</svg>
```

**Key terms**

- **Constraint scan** — read N, time limit, memory limit first; they bound the acceptable complexity.
- **Input shape** — the data structure of the input (sorted array, linked list, tree, graph, grid, stream, string) is the first big branch in the tree.
- **Objective verb** — the verb in the prompt ("find", "count", "return all", "minimum", "shortest", "Kth", "median") is the second big branch.
- **Constraint clues** — keywords like "palindrome", "in-place", "O(1) space", "numbers 1..N" eliminate or favour specific patterns.
- **Brute-force baseline** — even if you spot the pattern, state the O(N²) or O(2^N) baseline first; the interviewer wants to see the comparison.
- **Target complexity** — derived from N; if N = 10⁵ then O(N²) = 10¹⁰ ops is too slow, you need O(N log N).
- **Binary search on the answer** — when the answer space is monotonic and the brute search isn't, search on the answer rather than the input. The senior-level lever.
- **Pattern shortlist** — output of the tree: 1-3 candidate patterns, ranked. You commit to one after stating tradeoffs.
- **Reflex pattern recognition** — the goal state; pattern is named within 30 seconds of reading the prompt.
- **Decision symmetry** — the tree's branches mirror the standard problem taxonomy (NeetCode, Sean Prashad), which is why drilling it once pays compounding interest.

**Why interviewers ask this**

Three signals. (1) **Process visibility** — interviewers want to *see* you scan the constraints first, name the brute force, then walk a recognition tree. Candidates who jump straight to code without that scan signal junior; candidates who narrate the four passes (constraint, shape, objective, clues) signal senior. (2) **Complexity discipline** — the constraint scan forces you to commit to a target complexity *before* coding, so you don't waste time writing an O(N²) solution when N = 10⁶. Senior candidates who do this never write the wrong-complexity solution. (3) **Pattern fluency under uncertainty** — for ambiguous prompts the tree gives you a shortlist of 2-3 candidate patterns and a way to disambiguate (clarifying questions about edge cases, expected return type, mutability of the input). That's the signal that you've internalised the taxonomy, not just memorised individual problems.

**Common confusions**

- "Pattern recognition is about memorising more problems" — it's about memorising the *signals that map to patterns*, not the problems themselves. 30 patterns cover ~95% of LeetCode.
- "I should derive the answer from first principles" — sometimes useful, usually slow. Recognising you're looking at LIS (longest increasing subsequence) saves you twenty minutes of dead ends.
- "Constraints don't matter until you've written the code" — they're the *first* thing to look at; N = 12 vs N = 10⁶ is a different problem entirely.
- "If two patterns fit, the harder one is correct" — usually the simpler one is correct; the harder pattern is the optimiser, not the first move.
- "Binary search on the answer is a trick for hard problems" — it's a tool; the signal ("smallest X such that condition is true", "find the boundary") is what tells you to reach for it.
- "Greedy is the same as DP" — greedy commits locally, DP enumerates all states; greedy must be *proved* correct (exchange argument), DP doesn't need proof.

**What follows from this topic**

Every later topic in the primer maps directly onto a branch of this tree. The Pattern Signal Tables (next topic) are the lookup table for the tree. The 23 individual pattern topics (Arrays & Hashing through Math, Geometry & Stream Patterns) are the leaves — each one expands a tree branch into the full template, traps, and problem family. If you can't walk this tree on a cold prompt, fix it first; drilling the leaves before the trunk doesn't compound. Practise on five random prompts a day: read the prompt, walk the tree out loud, name the pattern in 30 seconds. The mechanical coding comes after.

### The full decision tree, in order

Run this top to bottom on any cold prompt. Answer question 1, then 2, then 3; each answer either names a pattern or hands you a narrower question.

```text
1. WHAT IS THE INPUT SHAPE?
   ├─ Array / string
   │   ├─ sorted, or sortable for free? ................ two pointers, binary search
   │   ├─ answer is a contiguous run? .................. sliding window, prefix sum, Kadane
   │   ├─ answer is a subsequence (include-vs-exclude)?  DP
   │   ├─ asks "next/previous greater or smaller"? ..... monotonic stack
   │   ├─ values are a permutation of 1..n, O(1) space?  cyclic sort
   │   └─ otherwise ................................... hash set / map / counter
   ├─ Linked list .................................... fast-slow pointers, dummy head, in-place reversal
   ├─ Tree
   │   ├─ level by level, or shallowest depth? ........ BFS
   │   ├─ path or subtree aggregate? .................. DFS post-order
   │   └─ BST plus ordering or kth? ................... in-order traversal
   ├─ Graph, unweighted .............................. BFS for shortest, DFS for reachability,
   │                                                    union-find if only connectivity matters
   ├─ Graph, weighted
   │   ├─ non-negative, single source ................. Dijkstra
   │   ├─ negative edges, or "at most k hops" ......... Bellman-Ford
   │   └─ connect every node as cheaply as possible ... MST (Kruskal / Prim)
   ├─ Graph, directed dependencies ................... topological sort (Kahn or DFS post-order)
   ├─ Grid ........................................... BFS/DFS with a directions array;
   │                                                    multi-source BFS when many starts
   ├─ Intervals ...................................... sort by start to merge, by end to keep
   │                                                    the most non-overlapping, then sweep
   ├─ Stream ......................................... heap; two heaps for median;
   │                                                    monotonic deque for windowed extremum
   └─ Pure number, no container ...................... bit manipulation, math,
                                                        binary search on the answer

2. WHAT IS THE OBJECTIVE?
   ├─ yes/no feasibility ............................. greedy check, boolean DP, union-find
   ├─ count of ways .................................. DP
   ├─ count of pairs / subarrays ..................... prefix sum + hash map
   ├─ min or max over a contiguous run ............... sliding window or Kadane
   ├─ min or max over choices ........................ greedy if an exchange argument holds,
   │                                                    otherwise DP
   ├─ shortest ....................................... BFS unweighted, Dijkstra weighted
   ├─ kth / top-k .................................... heap of size k, or quickselect
   ├─ enumerate all of them .......................... backtracking
   └─ smallest X such that P(X) holds ................ binary search on the answer

3. WHAT DO THE CONSTRAINTS ALLOW?
   ├─ n ≤ 20 ......................................... 2ⁿ backtracking, bitmask DP
   ├─ n ≤ 500 ........................................ n³ (Floyd-Warshall, interval DP)
   ├─ n ≤ 5000 ....................................... n²
   ├─ n ≤ 10⁵ ........................................ n log n
   ├─ n ≤ 10⁶ ........................................ n
   └─ value range up to 10⁹ (not the count) .......... log of the range: binary search, math
```

Four branch points account for most wrong turns. **Contiguous vs subsequence** is the first: "substring" and "subarray" are contiguous and open the sliding-window branch, "subsequence" is not and forces DP. The words look interchangeable in a prompt read aloud; they are not, and picking wrong costs you the whole interview. **Unweighted vs weighted shortest path** is the second: BFS is correct only when every edge costs the same, so the moment edge weights differ you must move to Dijkstra — and candidates routinely keep BFS because the graph "looks like a grid". A grid with per-cell costs is a weighted graph. **Greedy vs DP** is the third: greedy is only correct if you can state an exchange argument (swapping any locally-optimal choice for another never improves the answer). If you cannot say that sentence out loud, you are guessing, and DP is the safe branch. **Which number the constraint bounds** is the fourth: `n ≤ 10⁵` bounds the input, but a prompt whose *values* run to 10⁹ while `n` stays small is telling you the answer space, not the input, is what you search — that is the binary-search-on-the-answer signal, and it is the single most commonly missed branch in the tree.

One discipline note: run all three questions even when question 1 already produced a pattern. Question 3 is the cheap sanity check that catches the case where you recognised a real pattern that is nonetheless too slow for the given bounds.

### Q1. A problem says N ≤ 20 and asks for "the maximum value over all subsets". What's your move?

Backtracking or **bitmask DP**. At N = 20, 2^N = ~10⁶ which is fine, and a bitmask state lets you precompute or cache results for each subset. Classic signals here: "assign N tasks to N people" (minimum cost), "shortest superstring", "TSP". State is `dp[mask]` or `dp[mask][last_visited]`. If the subset itself has no order ("any subset works"), pure backtracking with include/exclude pruning is also fine and writes faster.

### Q2. Prompt: "given sorted array, find the pair summing to target." What pattern and why?

**Two pointers**, opposite ends converging. The array is sorted, so if `nums[left] + nums[right]` is too small, advance left; if too big, retreat right. O(N) time, O(1) space — strictly better than the O(N) hash-map version because the hash overhead and allocation cost go away. Note: if the input were *unsorted*, the right call would flip to a hash map (`value → index`) because sorting would cost O(N log N). The "sorted" signal in the prompt is what makes two pointers correct; without it, hash map wins.

### Q3. "Find the longest substring with at most K distinct characters." Which pattern?

**Variable-size sliding window**. Signal: "contiguous" (substring) + "longest" + "at most" / "exactly" condition. Expand the right pointer to include the new character, shrink the left pointer while the window violates the constraint, track the max length seen. Use a frequency hash map to know when `len(map) > K`. O(N) — each character is added once and removed at most once, so the inner while loop is amortised O(1) per outer iteration. Common trap: forgetting to delete from the map when count hits zero — that breaks `len(map)`.

### Q4. "Find the next greater element for each entry in an array." What's the move?

**Monotonic stack**. The signal "next greater / previous smaller / nearest larger" is one of the hardest patterns to derive from scratch but trivial to recognise. Keep a stack of indices with monotonically decreasing values. When the new element is greater than `stack.top()`, pop and record — the popped index's "next greater" is the current element. O(N) because each index is pushed and popped at most once. Same pattern: Daily Temperatures, Largest Rectangle in Histogram (with width = stack-distance), Stock Span, 132 Pattern, Sum of Subarray Minimums.

### Q5. "Find the minimum capacity that can ship all packages within D days." Binary search or DP?

**Binary search on the answer**. The signal phrase "minimum capacity such that..." or "largest minimum / smallest maximum" plus a monotonic predicate (`can_ship(cap)` is true for all cap above some threshold) is the lever. The answer space is `[max(weights), sum(weights)]`. Binary search: for each candidate capacity, simulate shipping in O(N), check if ≤ D days. Total O(N log(sum-max)). The senior-level recognition is that the underlying decision problem is monotonic — once a capacity works, all larger capacities also work — and that's what makes binary search applicable. Related: Koko Eating Bananas, Split Array Largest Sum, Smallest Divisor.

### Q6. "Given course prerequisites, return a valid build order." Which pattern?

**Topological sort**. Signal: "prerequisites / dependencies / build order" + directed graph. Two flavours: Kahn's algorithm (BFS with in-degree tracking — start with all zero-in-degree nodes, repeatedly remove) or DFS with post-order (DFS each node, append on completion, reverse at end). Kahn's also detects cycles naturally — if the output order has fewer than N nodes, a cycle exists and no valid build order is possible. O(V + E). Course Schedule I/II, Alien Dictionary, Parallel Courses are all topo sort variations.

### Q7. "Find the median of a stream of integers as numbers arrive." What's the data structure?

**Two heaps** — a max-heap for the lower half and a min-heap for the upper half, kept balanced (sizes differ by at most one). The median is either the top of the larger heap or the average of both tops. Each `addNum` is O(log N) for heap operations, `findMedian` is O(1). In Python, `heapq` is min-only, so the max-heap stores negated values. The recognition signal here is **"median of stream"** specifically; for a static array, quickselect (O(N) average) is the right call.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 226" role="img" aria-label="A max-heap of the lower half and a min-heap of the upper half, with the median between their roots" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Two heaps meet at the median</text>
  <text x="200" y="36" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">stream so far: 5, 2, 8, 1, 9, 7</text>
  <text x="100" y="62" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">max-heap: lower half</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="91.6,103.2 72.4,128.8"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="108.4,103.2 127.6,128.8"/>
  <circle cx="100" cy="92" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="100" y="96.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="64" cy="140" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="64" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="136" cy="140" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="136" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="300" y="62" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">min-heap: upper half</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="291.6,103.2 272.4,128.8"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="308.4,103.2 327.6,128.8"/>
  <circle cx="300" cy="92" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="300" y="96.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <circle cx="264" cy="140" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="264" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <circle cx="336" cy="140" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="336" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-dasharray="5 4" points="116.0,92.0 284.0,92.0"/>
  <text x="200" y="84" text-anchor="middle" font-size="11.5" fill="var(--accent)">the two tops</text>
  <text x="200" y="180" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Median = (5 + 7) / 2 = 6</text>
  <text x="200" y="200" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">findMedian only reads the tops: O(1). addNum: O(log N).</text>
  <text x="200" y="217" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">With an odd count, the larger heap's top is the median.</text>
</svg>
```

### Q8. Senior interview angle: how do you tell the difference between a sliding window problem and a DP problem when both involve subarrays?

The disambiguator is **contiguous vs subsequence**. Sliding window works only when the subarray is **contiguous** *and* the condition is monotonic in the window size (e.g. "longest substring with at most K distinct" — expanding can violate, shrinking restores). DP is correct when the subarray can be a **subsequence** (non-contiguous, like LIS), or when the condition isn't monotonic in window size (e.g. "maximum subarray sum" with negatives is Kadane's, a 1D DP that *coincidentally* uses a sliding-window-shaped recurrence but isn't sliding window). Rule of thumb: if "shrink the left pointer when condition violates" makes sense, it's sliding window; if you need to compare include-vs-exclude at each index, it's DP.

### Worked cold reads — walking the tree end to end

Three problems you have never seen, walked one question at a time. Narrate it exactly like this in the room.

**LeetCode 567, Permutation in String** — *"Given two strings `s1` and `s2`, return true if `s2` contains a permutation of `s1`."*

1. **Input shape** — two strings, no sorting implied, so I'm in the array/string branch.
2. **Objective** — a yes/no feasibility question, not a max or a count.
3. **Contiguous?** — a permutation of `s1` occupies consecutive characters, so yes, contiguous. Sliding window branch.
4. **Candidates** — sliding window, or backtracking that generates every permutation of `s1`.
5. **Disambiguator** — the window length is *fixed* at `len(s1)`, and I only need character counts, not the order. Generating permutations is `O(m!)`; a fixed-size window is linear. Fixed size also means no shrink loop, just slide.

Pattern: fixed-size sliding window with a frequency count. Approach: build a count of `s1`, slide a window of that width over `s2`, add the entering character and remove the leaving one, and compare counts (track a `matches` counter so the compare is `O(1)`). `O(n + m)` time, `O(1)` space — the alphabet is bounded at 26.

**LeetCode 300, Longest Increasing Subsequence** — *"Given an integer array `nums`, return the length of the longest strictly increasing subsequence."* **This is the one the tree has to correct.**

1. **Input shape** — an unsorted integer array.
2. **Objective** — "longest". The reflex fires immediately: longest plus array equals sliding window.
3. **The tree stops me at question 1's second branch** — is the answer *contiguous*? The word is "subsequence", not "subarray". Elements can be skipped. Sliding window is structurally impossible here: there is no left pointer whose advance restores a violated condition, because the window isn't the answer.
4. **Re-route** — subsequence with include-vs-exclude at each index is the DP branch. `dp[i]` = length of the longest increasing subsequence ending at `i`, `dp[i] = 1 + max(dp[j])` over all `j < i` with `nums[j] < nums[i]`.
5. **Constraint check** — `n ≤ 2500`, so `O(n²)` passes. State it, then offer the upgrade.

Pattern: DP, `O(n²)` time and `O(n)` space. The `O(n log n)` upgrade keeps a `tails` array where `tails[k]` is the smallest possible tail of an increasing subsequence of length `k + 1`; binary search each element into it. That array is not the subsequence — it only has the right *length* — and saying so unprompted is the senior signal.

**LeetCode 743, Network Delay Time** — *"Send a signal from node `k`; return the time for all `n` nodes to receive it, or -1 if impossible."*

1. **Input shape** — `times[i] = [u, v, w]`, a directed graph with weights.
2. **Objective** — "time for all nodes to receive it" is the *maximum* over per-node shortest arrival times, so the core sub-problem is single-source shortest path.
3. **Disambiguator** — BFS would be right if every edge cost the same; weights differ, so BFS's layer order no longer matches cost order. Weights are all positive, which rules out needing Bellman-Ford.
4. **Constraints** — `n ≤ 100`, edges `≤ 6000`. Even Floyd-Warshall at `n³` would pass, which is worth naming as the two-line fallback.

Pattern: Dijkstra from `k`. Approach: min-heap of `(dist, node)`, pop the closest unsettled node, relax its outgoing edges; the answer is `max(dist)` over all `n` nodes, or -1 if any is unreachable. `O(E log V)` time, `O(V + E)` space.

**Where the implementation lives** — the Algorithms primer's *Algorithm Design & Interview Playbook* topic has the constraint→complexity lookup table and the full problem-attack checklist.

---

## Pattern Signal Tables

### Summary

**What this topic covers**

The lookup tables that compress the Recognition Decision Tree into two reference grids you can scan mid-interview without re-deriving. The first grid is **by keyword** — for every common phrase that appears in coding-interview prompts ("sorted array", "pair sums", "contiguous subarray", "next greater", "subarray sum equals K", "Kth largest", "merge intervals", "course prerequisites", "shortest path", "single number", "palindrome", "permutations"), it lists the pattern you reach for. The second grid is **by return type** — `bool`, single `int`, `int[]`, `List<List<T>>`, `Node`, `String` — each return shape maps to a small candidate set. These tables aren't a substitute for understanding the patterns, but they cut the recognition latency from minutes to seconds once internalised. The 6 questions in this topic are scenario drills: given a one-line problem fragment, name the pattern and justify the choice with a constraint argument.

**Mental model**

The signal tables work because most coding interview prompts use a small vocabulary — there are maybe 50 phrases that show up across the entire LeetCode corpus, and each maps to 1-2 patterns. "Sorted array" + "pair / triplet" = two pointers. "Contiguous subarray" + "longest / shortest with constraint" = sliding window. "Range query" = prefix sum or segment tree. "Top K" = heap. "Permutations / combinations / subsets" = backtracking. The tables are the compiled form of this vocabulary. Crucially, the **return type** of the function is the second strongest signal: when the prompt says "return a list of lists of integers", that's almost always backtracking (all solutions) or BFS level order; when it says "return a boolean", that's reachability (DFS/BFS/Union Find) or hash-set membership. Combining keyword + return type narrows to one pattern in 80% of cases. The interviewer phrasing of the prompt is itself diagnostic — they're not trying to hide the pattern, they're testing whether you can hear it.

**Key terms**

- **Keyword signal** — a specific word or phrase in the prompt that maps to a pattern (e.g. "next greater" → monotonic stack).
- **Return-type signal** — the function signature's return type (`bool`, `int`, `List<List<T>>`) narrows the candidate set.
- **"At most K" vs "exactly K"** — variable-size sliding window; the "exactly" version often uses `atMost(K) - atMost(K-1)`.
- **"Find the boundary"** — binary search on the answer, especially in monotonic predicate problems.
- **"In-place / O(1) space"** — two pointers, cyclic sort, Floyd's cycle, XOR tricks.
- **"All possible / generate all"** — backtracking (or, rarely, DP with reconstruction).
- **"Number of ways"** — DP, almost always.
- **"Connected / groups / components"** — DFS / BFS / Union Find; pick by whether edges are dynamic.
- **"Schedule / room / arrows"** — interval problem; sort by start (merge) or end (greedy pick) + heap.
- **"Median of stream"** — two heaps. Static array: quickselect.
- **"Shortest in unweighted graph"** — BFS, always.

**Why interviewers ask this**

Two signals fold into one: (1) **vocabulary fluency** — staff candidates speak in the same dialect as the prompts. When the interviewer says "find the longest substring with at most K distinct characters", a fluent candidate has already started writing the sliding-window template by the end of the sentence. (2) **Disambiguation discipline** — many prompts have *two* valid patterns (e.g. "shortest path in weighted graph with non-negative weights" is Dijkstra; with negative weights, Bellman-Ford; with K-stop constraint, modified Bellman-Ford or Dijkstra on `(node, hops)` state). Senior candidates ask the disambiguating clarifying questions ("are the weights non-negative?", "is the graph dense or sparse?", "do edges change over time?") before committing — that's the signal that you've internalised the tables not as a flat lookup but as a decision tree with branches.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 264" role="img" aria-label="The word shortest leads to BFS, topological order DP, Dijkstra or Bellman-Ford depending on the graph" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">One keyword, four patterns</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="20" y="32" width="120" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="80" y="52.1" text-anchor="middle">"shortest path"</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="80,65 80,71"/>
  <path fill="var(--accent)" d="M80,79L75.5,71L84.5,71Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="20" y="80" width="120" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="80" y="100.1" text-anchor="middle">Weights?</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="142,96 240,96"/>
  <path fill="currentColor" fill-opacity=".8" d="M248,96L240,100.5L240,91.5Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="194" y="90" text-anchor="middle">no</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="250" y="80" width="130" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="315" y="100.1" text-anchor="middle">BFS</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="80,113 80,119"/>
  <path fill="var(--accent)" d="M80,127L75.5,119L84.5,119Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="20" y="128" width="120" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="80" y="148.1" text-anchor="middle">Is it a DAG?</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="142,144 240,144"/>
  <path fill="currentColor" fill-opacity=".8" d="M248,144L240,148.5L240,139.5Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="194" y="138" text-anchor="middle">yes</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="250" y="128" width="130" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="315" y="148.1" text-anchor="middle">Topological DP</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="92" y="124" text-anchor="start">yes</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="80,161 80,167"/>
  <path fill="var(--accent)" d="M80,175L75.5,167L84.5,167Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="20" y="176" width="120" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="80" y="196.1" text-anchor="middle">Any negative?</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="142,192 240,192"/>
  <path fill="currentColor" fill-opacity=".8" d="M248,192L240,196.5L240,187.5Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="194" y="186" text-anchor="middle">no</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="250" y="176" width="130" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="315" y="196.1" text-anchor="middle">Dijkstra</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="92" y="172" text-anchor="start">no</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="80,209 80,240 240,240"/>
  <path fill="var(--accent)" d="M248,240L240,244.5L240,235.5Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="194" y="234" text-anchor="middle">yes</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="250" y="224" width="130" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="315" y="244.1" text-anchor="middle">Bellman-Ford</text>
</svg>
```

**Common confusions**

- "These tables are a cheat sheet, not real understanding" — they're a *compiled* form of the understanding. You still need the templates and the proofs; the tables just compress the recognition step.
- "If two keywords match, pick the first one alphabetically" — pick the *most specific* one; "next greater in circular array" is monotonic stack with `2N` iterations, not just monotonic stack.
- "Return type is just a Python/Java detail" — it's a major signal; `List<List<T>>` almost guarantees backtracking or BFS level order, never sliding window.
- "Keyword 'shortest' always means BFS" — only in *unweighted* graphs. With weights it's Dijkstra; with negative weights, Bellman-Ford; in a DAG, topological-order DP.
- "Two pointers and sliding window are the same" — both use left/right indices, but two pointers converge on a sorted array; sliding window expands and shrinks based on a window-property condition.
- "The tables make the patterns optional" — no; the tables tell you *which* pattern, the topic sections tell you *how* to write it.

**What follows from this topic**

The 23 individual pattern topics that follow are the expansion of each row in these tables. Drilling them in order is wasted effort; instead, drill them in *frequency order* — the patterns that appear most often in interviews (arrays & hashing, two pointers, sliding window, binary search, trees, graph traversals, DP) deserve 80% of your practice budget. The advanced topics (segment tree, KMP, Tarjan's) are recognition-only — you should know the name and the signal but not feel you need to write them from scratch unprepared. If you can read a prompt and name the pattern within 30 seconds using these tables, the rest of the interview is mechanical execution.

### Master keyword to pattern table

The compiled vocabulary. Interviewers aren't hiding the pattern — they're testing whether you can hear it. Scan the prompt for these phrasings; the **Why** column is the part worth memorising, because it's what you say out loud to justify the choice.

| Phrase in the prompt | Pattern it implies | Why |
|---|---|---|
| "contiguous subarray" / "substring" | Sliding window or prefix sum | Contiguity means a window has a start and an end you can move incrementally instead of re-scanning |
| "longest / shortest ... such that" | Variable-size sliding window | The constraint is monotonic in window size, so shrinking from the left restores feasibility |
| "at most K distinct" | Sliding window (shrink-when-violates) | Adding elements only ever increases distinct count, so the violation is repaired from the left |
| "exactly K" (on a contiguous range) | Sliding window, twice | `exactly(K) = atMost(K) − atMost(K−1)`; "exactly" isn't monotonic but "at most" is |
| "subarray sum equals K" (negatives allowed) | Prefix sum + hash map | With negatives the running sum isn't monotonic, so a window can't shrink correctly |
| "range sum query", called many times | Prefix sum (static) or Fenwick/segment tree (with updates) | Precompute once to answer each query in `O(1)` or `O(log n)` |
| "range update, then read" | Difference array | Record deltas at the two boundaries; one `O(n)` sweep materialises every update |
| "sorted array" + "pair / triplet summing to" | Two pointers | Sortedness makes the sum monotonic in each pointer, so each step provably discards candidates |
| "sorted array" + "`O(1)` extra space" | Two pointers | Rules out the hash map that would otherwise be the obvious answer |
| "remove duplicates in-place" | Two pointers (slow/fast write index) | One pointer reads, one writes; no extra allocation |
| "palindrome" | Two pointers from both ends, or expand-around-centre | The definition is literally a two-ended comparison |
| "next greater / next smaller element" | Monotonic stack | Each element is pushed once and popped once by the first element that dominates it |
| "largest rectangle" / "trapping water" / "stock span" | Monotonic stack | All are "find the nearest boundary on each side that breaks the trend" in disguise |
| "maximum / minimum of every window of size K" | Monotonic deque | The stack must also evict from the front as the window slides |
| "sorted" + "find / search" | Binary search | Each comparison halves the candidate space |
| "minimise the maximum" / "maximise the minimum" | Binary search on the answer | The feasibility check is monotonic in the answer, which is the only precondition binary search needs |
| "smallest capacity / speed / K such that ..." | Binary search on the answer | Same shape: you're searching a value range, not an index range |
| "rotated sorted array" | Modified binary search | One half is always still sorted; test which, then decide the side |
| "kth largest / smallest" | Heap of size `k`, or quickselect | A size-`k` heap costs `O(n log k)`; quickselect is `O(n)` expected but unstable |
| "top K frequent" | Hash map count + heap or bucket sort | Counting is `O(n)`; only the selection step needs ordering |
| "median of a stream" | Two heaps | A max-heap of the low half and a min-heap of the high half keep the middle at the two tops |
| "merge K sorted ..." | Heap of size `k` | Only the `k` current heads can be the next output |
| "schedule" / "meeting rooms" / "minimum number of X to cover" | Intervals + heap or greedy | Sort by one endpoint, then sweep |
| "merge overlapping intervals" | Sort by **start** | Overlap can only occur with the interval you just placed |
| "maximum number of non-overlapping intervals" | Sort by **end**, greedy | Finishing earliest leaves the most room for everything after |
| "prerequisite" / "before and after" / "dependency" | Topological sort | The prompt is describing a DAG's edges in words |
| "is it possible to finish / order them" | Topological sort with cycle detection | Impossible exactly when a cycle exists |
| "shortest path" + unweighted or "each move costs 1" | BFS | The first time BFS reaches a node it has used the fewest edges |
| "shortest path" + non-negative weights | Dijkstra | Greedy settling is only valid when no edge can lower a finished distance |
| "shortest path" + negative weights | Bellman-Ford | Needs repeated relaxation, and detects negative cycles |
| "shortest path between every pair" | Floyd-Warshall | `O(V³)` all-pairs beats running a single-source algorithm `V` times on dense graphs |
| "connected components" / "number of islands" / "groups" | DFS/BFS flood fill, or union-find | Union-find wins when edges arrive incrementally or connectivity is queried repeatedly |
| "grid" / "matrix" + "reach / spread / fill" | BFS or DFS (the grid *is* the graph) | Cells are nodes, adjacency is the four or eight neighbours |
| "minimum cost to connect all" | Minimum spanning tree | Connect everything for the least total weight, no path guarantees |
| "detect a cycle" (linked list) | Floyd's tortoise and hare | `O(1)` space; the pointers must meet inside a loop |
| "detect a cycle" (graph) | DFS with three colours (directed) or parent tracking (undirected) | A back edge to a node still on the stack is the cycle |
| "reverse the list" / "reorder in place" | Linked-list pointer manipulation with a dummy head | The dummy removes the head special case |
| "nth from the end" / "middle of the list" | Fast and slow pointers | One traversal instead of measuring the length first |
| "return all / generate every" | Backtracking | You're enumerating a decision tree, not optimising over it |
| "all permutations / combinations / subsets" | Backtracking (choose, explore, un-choose) | Each recursion level is one decision |
| "number of ways to ..." | Dynamic programming | Counting decomposes into sums over subproblems |
| "minimum / maximum cost to ..." over choices | Dynamic programming | Optimal substructure with overlapping subproblems |
| "can you partition / reach / make up exactly" | DP (subset-sum family) | A reachability table over the target value |
| "longest increasing / common subsequence" | DP | Subsequence (non-contiguous) rules out sliding window immediately |
| "prefix" / "autocomplete" / "starts with" | Trie | Shared prefixes are shared paths, so lookup is `O(word length)` regardless of dictionary size |
| "array of n integers in the range `[1, n]`" | Cyclic sort / index-as-hash | Each value has a natural home index, so the array is its own hash table |
| "appears twice except one" / "appears once" | XOR | `x ^ x = 0`, so pairs cancel and the loner survives |
| "without using the `+` operator" | Bit manipulation | XOR is addition without carry; AND-then-shift is the carry |
| "subsets of a set with `n ≤ 20`" | Bitmask enumeration or bitmask DP | `2²⁰ ≈ 10⁶` is small enough to enumerate |
| "in-place" / "`O(1)` extra space" | Two pointers, cyclic sort, XOR, Floyd | These are exactly the techniques that avoid an auxiliary structure |
| "stream" / "you can't re-read the input" | Heap, reservoir sampling, or running aggregate | You get one pass and bounded memory |

**When two rows match, take the more specific one.** "Next greater element in a *circular* array" is monotonic stack with a `2n` pass, not plain monotonic stack. "Shortest path in a *weighted* grid" is Dijkstra, not BFS.

**The genuinely ambiguous phrases**, and what breaks the tie:

- **"subarray sum"** — all-positive values means sliding window; negatives present means prefix sum plus a hash map. Ask about the value range.
- **"find the pair"** — sorted input means two pointers; unsorted means a hash map, unless `O(1)` space is demanded, in which case sort first and accept `O(n log n)`.
- **"shortest"** — unweighted means BFS, non-negative weights mean Dijkstra, negative weights mean Bellman-Ford, and a DAG means topological-order DP. Always ask about the weights.
- **"maximum"** — over a contiguous range with negatives allowed is Kadane, not sliding window; over choices is DP; over a greedy-safe structure is greedy, but only if you can defend it.
- **"count the ways"** — DP if choices compose; combinatorics if there's a closed form. Check whether the constraints allow a formula.

### Q1. "Subarray sum equals K" — keyword scan, pattern, why.

**Prefix sum + hash map**. The keyword "subarray sum equals K" is the canonical signal. Naive O(N²) checks every (i, j) pair. The trick: maintain `prefix[i]` = sum of first `i` elements; then `sum(nums[l..r]) = prefix[r+1] - prefix[l]`. So "subarray summing to K" becomes "two prefix sums differ by K", which is a Two-Sum-style hash-map lookup. One pass, O(N) time, O(N) space. Critical seed: initialise `seen = {0: 1}` to cover the case where the prefix itself equals K. Same trick generalises to subarray sum divisible by K (store `prefix % K`), subarray XOR equals K (store prefix XOR), contiguous array of 0s and 1s (treat 0 as -1).

### Q2. Return type is `List<List<Integer>>` and the prompt says "all subsets of nums". Pattern?

**Backtracking** — almost certain. The return-type signal `List<List<T>>` plus the keyword "all" (subsets, combinations, permutations, partitions) is the dead-on signature of backtracking. Skeleton: choose, explore, unchoose. For subsets, the canonical version is the include/exclude binary recursion — at each index, either include `nums[i]` in the current subset or skip it. Total work is O(N · 2^N) — there are 2^N subsets, each takes O(N) to build. The alternative interpretation as "BFS level order" only applies if the prompt is on a tree, which it isn't here.

### Q3. "Find the Kth largest element in an unsorted array." Pattern choice and the senior follow-up.

Three valid answers. (1) **Heap of size K** — keep a min-heap of K elements; if a new value beats the root, pop and push. O(N log K). (2) **Quickselect** — partition-based, O(N) average but O(N²) worst case. (3) **Sorting** — O(N log N), simplest, often "good enough" for small N. Senior follow-up: "what if N is 10⁹ and you can't fit it in memory?" — then external streaming with a heap of size K is the answer; quickselect doesn't work on a stream. "What if values are bounded in [0, M]?" — counting sort / bucket sort, O(N + M). The right pick depends on N, K, value range, and whether the input is streaming.

### Q4. "Find shortest path in a maze with walls." Recognise and pick.

**BFS**. The graph is unweighted (each step has cost 1), so BFS guarantees the first time you reach the target is the shortest path. Use a queue, a visited set, and a directions array `[(-1,0), (1,0), (0,-1), (0,1)]` for grid neighbours. O(rows × cols) time and space. Common variants: multi-source BFS (seed the queue with all sources at distance 0, then BFS — used for "rotting oranges" and "walls and gates"); 0-1 BFS (when steps have 0 or 1 cost, use a deque with 0-edges pushed to front, 1-edges to back, still O(V+E)). For *weighted* edges, this becomes Dijkstra.

### Q5. "Course Schedule — can you finish all courses given prerequisites?" Pattern and the cycle-detection angle.

**Topological sort**, specifically Kahn's algorithm (BFS) for the "can finish" boolean variant. Build the graph + in-degree array; seed the queue with all zero-in-degree nodes; repeatedly remove a node and decrement its neighbours' in-degrees. If the final count of processed nodes equals N, no cycle, return true. If fewer, a cycle exists, return false. The DFS alternative uses three-colour marking (white/grey/black) — a back-edge to a grey node is a cycle. Both are O(V+E). Course Schedule II asks for the order itself (just return the Kahn output if N matches), Alien Dictionary builds the graph from character ordering then runs topo, Parallel Courses asks for the number of semesters (use layered Kahn).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 292" role="img" aria-label="A four-course graph and the in-degrees after each course is removed" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Kahn's algorithm: remove what has no prerequisites</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="123.4,70.1 179.8,53.8"/>
  <path d="M186.6,51.9L180.9,57.7L178.7,50.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="123.4,77.9 179.8,94.2"/>
  <path d="M186.6,96.1L178.7,98.0L180.9,90.3Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="213.4,51.9 269.8,68.2"/>
  <path d="M276.6,70.1L268.7,72.0L270.9,64.3Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="213.4,96.1 269.8,79.8"/>
  <path d="M276.6,77.9L270.9,83.7L268.7,76.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="110" cy="74" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="110" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <circle cx="200" cy="48" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="200" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="200" cy="100" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="200" y="104.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="290" cy="74" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="290" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="14" y="140" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">removed</text>
  <text x="180" y="140" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">in-degree of 0 1 2 3</text>
  <text x="290" y="140" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">queue</text>
  <text x="14" y="163" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">start</text>
  <rect x="124" y="148" width="28" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="138.0" y="162.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="152" y="148" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="166.0" y="162.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="180" y="148" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="194.0" y="162.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="208" y="148" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="222.0" y="162.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="290" y="163" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="14" y="185" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">course 0</text>
  <rect x="124" y="170" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="138.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="152" y="170" width="28" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="166.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="180" y="170" width="28" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="194.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="208" y="170" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="222.0" y="184.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="290" y="185" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">1, 2</text>
  <text x="14" y="207" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">course 1</text>
  <rect x="124" y="192" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="138.0" y="206.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="152" y="192" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="166.0" y="206.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="180" y="192" width="28" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="194.0" y="206.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="208" y="192" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="222.0" y="206.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="290" y="207" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="14" y="229" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">course 2</text>
  <rect x="124" y="214" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="138.0" y="228.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="152" y="214" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="166.0" y="228.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="180" y="214" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="194.0" y="228.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="208" y="214" width="28" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="222.0" y="228.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="290" y="229" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="14" y="251" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">course 3</text>
  <rect x="124" y="236" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="138.0" y="250.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="152" y="236" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="166.0" y="250.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="180" y="236" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="194.0" y="250.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="208" y="236" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="222.0" y="250.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="290" y="251" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">empty</text>
  <text x="200" y="274" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">All 4 removed: true. Add an edge 3 → 1 and only 2 of 4</text>
  <text x="200" y="288" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">are ever removed, because 1 and 3 wait on each other.</text>
</svg>
```

### Q6. Senior interview angle: prompt says "merge K sorted lists" — three solutions, pick.

(1) **Brute concat + sort** — O(N log N) where N is total elements. Easy but ignores the "sorted" structure. (2) **Heap of size K** — push the head of each list; pop the smallest, advance that list, push the new head. O(N log K). The canonical answer. (3) **Divide and conquer** — pairwise merge K lists down to 1 in log K rounds. Also O(N log K) but with better cache behaviour for very large K. The interviewer is testing whether you reach for the heap reflexively from the "K sorted" signal, and whether you can articulate why it beats brute concat (you avoid re-sorting elements that are already in order). The space difference also matters: heap is O(K), brute is O(N).


### Constraint and complexity signal tables

The keyword table tells you *which family*. The constraints tell you *which complexity you're allowed*, and that often eliminates every candidate but one. Read the constraints before you finish reading the problem statement.

**Input size → target complexity → likely patterns**

| `n` up to | Target complexity | What that usually means |
|---|---|---|
| 10 | `O(n!)` or `O(2ⁿ)` | Full enumeration is expected — permutations, backtracking over every ordering |
| 20 | `O(2ⁿ)` or `O(2ⁿ·n)` | Bitmask enumeration or bitmask DP over subsets; `2²⁰ ≈ 10⁶` |
| 100 | `O(n³)` | Floyd-Warshall, interval DP, matrix-chain-shaped problems |
| 1,000 | `O(n²)` | Pairwise DP (edit distance, LCS), the quadratic LIS, all-pairs comparison |
| 10⁵ | `O(n log n)` | Sorting, heap, binary search on the answer, sweep line, segment tree |
| 10⁶ | `O(n)` or `O(n log n)` | Single pass — sliding window, prefix sums, counting, two pointers |
| 10⁸ and up | `O(n)` with a tiny constant | Bit tricks, counting sort, streaming; nothing that allocates per element |
| 10⁹ and up | `O(log n)`, `O(√n)`, or closed form | You cannot touch every element. Binary search the answer, factorise to `√n`, or find the formula |

The reverse reading is the one that wins interviews: **`n = 10⁵` with a required `O(n log n)` tells you a sort or a heap is in the answer before you know what the problem is.** Say that out loud — it's the cheapest way to show you reason from constraints.

**Data-structure tell → pattern**

| What the input looks like | What it points at | Why |
|---|---|---|
| Already sorted | Two pointers or binary search | Sortedness is free monotonicity; using a hash map instead wastes it |
| "You may not modify the array" | Extra structure allowed, `O(1)`-space tricks ruled out | Cyclic sort and in-place marking are off the table |
| "`O(1)` extra space" required | Two pointers, cyclic sort, XOR, Floyd's cycle detection | These are the only families that avoid an auxiliary structure |
| Values bounded to a small range | Counting sort, bucketing, index-as-hash | A `k`-sized array replaces the comparison or the hash |
| Values in exactly `[1, n]` with `n` elements | Cyclic sort / index-as-hash | Every value has a home index; the array is its own hash table |
| Negative numbers present | Prefix sum + hash map, Bellman-Ford, Kadane | Rules out sliding window on sums and rules out Dijkstra |
| Duplicates allowed | Lower/upper bound rather than plain binary search; dedup logic in backtracking | "Find it" becomes "find the boundary of the run" |
| A stream you can't re-read | Heap, reservoir sampling, running aggregate | One pass, bounded memory, no random access |
| Queries interleaved with updates | Fenwick tree, segment tree, or balanced BST | A static prefix array is invalidated by every update |
| Many queries on static data | Precompute — prefix sums, sparse table, sorted copy | Amortise the build across the query count |
| Very sparse graph (`E ≈ V`) | Adjacency list + BFS/DFS/Dijkstra | An adjacency matrix wastes `O(V²)` |
| Very dense graph (`E ≈ V²`) | Adjacency matrix, Floyd-Warshall | The matrix is no longer wasteful and the constants are better |
| The input is a grid | Treat it as an implicit graph | Cells are nodes and neighbours are edges; no explicit graph is built |

**Read combinations, not single signals.** One signal narrows; two usually decide:

- **"sorted" + "`O(1)` space"** — hashing is out, two pointers is in. This pair alone solves most "find the pair" prompts.
- **"contiguous" + "negatives allowed"** — sliding window is out, prefix sum plus hash map is in.
- **"all solutions" + "`n ≤ 20`"** — exponential is expected; backtracking, not DP.
- **"shortest" + "unweighted"** — BFS, and mentioning Dijkstra here reads as not having noticed the weights.
- **"`n ≤ 10⁵`" + "count pairs satisfying ..."** — the `O(n²)` double loop is `10¹⁰` operations and won't pass; you need sorting, a BIT, or a hash-map counting trick.
- **"in the range `[1, n]`" + "`O(1)` space" + "find the duplicate"** — cyclic sort or Floyd's cycle detection on the value-as-pointer graph. Almost nothing else fits all three.

**Where the implementation lives** — the Algorithms primer's *Algorithm Design & Interview Playbook* topic carries the same constraint-to-complexity table alongside the full problem-attack checklist and worked brute-force-to-optimal transcripts.

---

## Arrays & Hashing

### Summary

**What this topic covers**

The bread-and-butter pattern that opens nearly every coding interview: using hash sets and hash maps to convert an O(N²) brute-force search into O(N) with O(N) extra space. Three sub-patterns live here: (1) **hash set for membership** — `seen = set()`, the foundation of Contains Duplicate and the O(N) Longest Consecutive Sequence trick; (2) **hash map for counting** — `Counter(s)` for frequency, anagram detection, Top K Frequent; (3) **hash map for index lookup** — store `value → index`, check for complement (classic Two Sum). A fourth, less-named pattern is **group by signature** — bucket items by a canonical key (sorted string for anagrams, character count tuple for Group Anagrams). The 6 questions in this topic cover the templates, the edge cases (hashing tuples vs lists, defaultdict vs dict.get), and the senior follow-ups (when does hashing fall apart, and what are the alternatives).

**Mental model**

Think of hashing as the universal **time-for-space trade**. Whenever the brute force is "for each element, search for a matching element", hashing collapses the inner loop from O(N) to O(1) average — you've paid O(N) space to save O(N) time, ending up at O(N) instead of O(N²). The mental shift is that "search for X" is a hash lookup, "is X here" is a hash set check, and "what's the count of X" is a hash map increment. The Two Sum pattern formalises the trick: instead of checking every pair, store each seen value with its index; for each new value, check if `target - value` is already in the map. This works in one pass because hashing turns a quadratic search into a linear scan. The deeper insight is that **hashing assumes equality is cheap and well-defined** — primitives, strings, tuples are fine, but mutable objects (lists, dicts) can't be keys because their hash would change on mutation. This is the source of Python's "unhashable type: 'list'" errors and Java's `Object.hashCode()` contract bugs.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 264" role="img" aria-label="Two Sum: at value 7 the needed complement 2 is looked up in a map of earlier values instead of scanning back" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Two Sum: look up, do not search</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="108" y="66" text-anchor="end">nums</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="120" y="48" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="142" y="66.3" text-anchor="middle">11</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="164" y="48" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="186" y="66.3" text-anchor="middle">2</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="208" y="48" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="230" y="66.3" text-anchor="middle">15</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="252" y="48" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="274" y="66.3" text-anchor="middle">7</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="296" y="48" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="318" y="66.3" text-anchor="middle">4</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="142" y="42" text-anchor="middle">0</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="186" y="42" text-anchor="middle">1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="230" y="42" text-anchor="middle">2</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="274" y="42" text-anchor="middle">3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="318" y="42" text-anchor="middle">4</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="108" y="42" text-anchor="end">index</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="274,78 274,100"/>
  <path fill="var(--accent)" d="M274,108L269.5,100L278.5,100Z"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="192" y="110" width="164" height="30" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="274" y="129.1" text-anchor="middle">need = 9 - 7 = 2</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="244,142 244,158"/>
  <path fill="var(--accent)" d="M244,166L239.5,158L248.5,158Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="254" y="158" text-anchor="start">O(1) lookup</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="20" y="192" text-anchor="start">map</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="20" y="207" text-anchor="start">seen so far</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="104" y="168" width="88" height="46" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="148" y="187.6" text-anchor="middle">value 11</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="148" y="202.6" text-anchor="middle">index 0</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="200" y="168" width="88" height="46" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="244" y="187.6" text-anchor="middle">value 2</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="244" y="202.6" text-anchor="middle">index 1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="296" y="168" width="88" height="46" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="340" y="187.6" text-anchor="middle">value 15</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="340" y="202.6" text-anchor="middle">index 2</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="236" text-anchor="middle">Found: indices 1 and 3 add up to 9.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="253" text-anchor="middle">O(N) extra space replaces the O(N) inner scan.</text>
</svg>
```

**Key terms**

- **Hash set** — `set()`; O(1) average membership test, dedup, intersection.
- **Hash map / dictionary** — `dict` / `Map`; O(1) average insert, lookup, delete by key.
- **Counter** — Python's `collections.Counter`; multiset implementation with `most_common(k)` for top-K.
- **defaultdict** — `defaultdict(int)`, `defaultdict(list)`; avoids the `if key not in d` boilerplate.
- **Group by signature** — bucket items by a canonical key (sorted string, char-count tuple, frozenset).
- **Index lookup map** — `value → index` for "find pair / find complement" problems (Two Sum).
- **Frequency map** — `value → count`; used in anagram checks, sliding-window with counts, Top K.
- **Longest Consecutive Sequence trick** — only start counting from numbers `n` where `n-1` is *not* in the set; that makes it O(N) instead of O(N log N).
- **Hashable keys** — immutable types only; convert lists to tuples, sets to frozensets, before hashing.
- **Hash collision** — multiple keys map to the same bucket; standard libraries use chaining or open addressing.
- **Hash flooding** — an adversarial attack that forces collisions; modern hash maps use randomised seeds to mitigate.

**Why interviewers ask this**

Three signals. (1) **Reflex pattern recognition** — Two Sum is the hello-world of pattern recognition; if you don't reach for the hash map within 30 seconds, the interviewer downgrades. (2) **Complexity articulation** — saying "the brute force is O(N²) — we can do O(N) time with O(N) space using a hash map" out loud is the senior tell. Junior candidates jump to code; senior candidates state the trade. (3) **Edge case discipline** — the duplicate-key handling, the `{0: 1}` seed for prefix-sum-equals-K, the "only count from numbers with no n-1 in set" trick for Longest Consecutive Sequence — these are the details that separate "writes working code" from "writes correct code". Interviewers ask about Anagrams precisely to see whether you reach for sorted-string or character-count tuple (both work; the count version is O(N) per word vs O(L log L) for sort).

**Common confusions**

- "Hash maps are O(1)" — *average*. Worst case is O(N) under adversarial collisions; in interview context, state "O(1) amortised average".
- "Set and dict are different things" — they're the same structure underneath; a set is a dict where values are ignored.
- "Counter is just a fancy dict" — it has `most_common(k)`, multiset arithmetic (`c1 + c2`, `c1 - c2`), and zero-default reads.
- "Hashing a list works in Python" — no; lists are mutable, not hashable. Convert to tuple first.
- "Defaultdict and dict.get are equivalent" — defaultdict mutates on read-via-`[]`, which can leak entries. Use `dict.get(k, 0)` if you don't want side effects.
- "Two Sum needs two passes" — one pass works: for each element, check if complement is already in the map *before* inserting current.

**What follows from this topic**

This is the foundation for Prefix Sum (which is hash map + cumulative sum), for Sliding Window (which often uses a frequency map for window state), for Trie (which generalises the hash to a tree of character maps), for Union Find (which is a parent-pointer map). The Top K Frequent problem links directly to Heap. Group Anagrams links to canonical-form thinking that recurs in problems like Isomorphic Strings, Word Pattern, and Substring Anagram. If you internalise that hashing is the universal time-for-space trade, every later topic that uses it (which is most of them) will feel like the same move with different decorations.

### Recognition — signals that map to this pattern

- **Keyword phrases** — *"two numbers that add up to"* → you need each element's complement, and complement lookup is exactly what a `value → index` map gives you in `O(1)`. *"contains a duplicate"* / *"appears more than once"* → membership over already-seen elements, so a hash set. *"group together"* → each group needs a canonical key, which is a map from key to list. *"how many times"* / *"most frequent"* → a frequency map. *"unique"*, *"distinct"*, *"deduplicate"* → set semantics stated in English. *"in any order"* on the output is a quiet permission slip: hashing destroys order, so if none is demanded, hashing is not disqualified.
- **Input shape** — an **unsorted** array or string with no exploitable structure, and no promise you may reorder it. Sorted input would send you to two pointers or binary search; the *absence* of order is what makes hashing the cheapest way to buy `O(1)` lookup. Also: two collections you must compare (intersection, difference, "is `s` a permutation of `t`"), or a stream where you only ever ask "seen before?".
- **Objective verbs** — *count pairs*, *check existence*, *deduplicate*, *group by*, *find the missing or duplicated element*, *top `k` frequent*, *first non-repeating*, *longest run of consecutive values*. Each is "for every element, ask a question about the rest of the collection" — the shape hashing exists to collapse.
- **Constraint clues** — `n ≤ 10⁵`–`10⁶` with an obvious `O(n²)` brute force is the loudest signal: `n²` is `10¹⁰`, far past budget, so the target is `O(n)` and `O(n)` extra space is implicitly sanctioned. A small stated value range (`0 ≤ nums[i] < 26`, or "lowercase English letters") means you can swap the map for a fixed-size array — same pattern, better constants, and interviewers notice. A stated `O(1)` extra space bans hashing outright: go to cyclic sort, XOR, or in-place sorting.
- **Disambiguators** — **vs two pointers**: ask *"is it sorted, or may I sort it?"* If yes and you need the pair's *values* (not original indices), two pointers is `O(n log n)` time at `O(1)` space and wins on memory; if you must return original indices, hash. **vs sorting for grouping**: ask *"must the groups come out ordered?"* Hash grouping is `O(n·L)`, sort-to-adjacency is `O(n log n)` — sort only when order or memory forces it. **vs heap for top-`k`**: ask *"do I need counts, or the ranking?"* You need the count map either way; the heap only decides extraction — `O(n log k)` heap versus `O(n)` bucketing when counts are bounded by `n`. **vs prefix sums**: ask *"individual elements, or contiguous ranges?"* Ranges mean cumulative sums, usually stored *in* a hash map — those two compose rather than compete.
- **Anti-signals** — *"contiguous subarray"* or *"substring"* means sliding window or prefix sum; a bare frequency map without window bookkeeping will not answer it. Any *`k`-th smallest* or order statistic: hashing has no ordering, so use a heap, quickselect, or binary search. An array of `1..n` with one missing or duplicated value under `O(1)` space: cyclic sort or XOR, not a set. And "pair summing to a target" **in a sorted array** is 167, not 1 — spend the sortedness on two pointers.

### Q1. When do you reach for a hash set vs a hash map vs Counter?

**Hash set** when you only care about membership ("have I seen this before?", "does this exist?"). Contains Duplicate, Longest Consecutive Sequence, intersection of two arrays. **Hash map** when you need a value associated with the key — typically an index, a count, or a list of items. Two Sum (value → index), Group Anagrams (canonical key → list of words). **Counter** when you specifically need frequency counts plus convenience operations like `most_common(k)` — Valid Anagram, Top K Frequent, Reorganize String. Counter also supports multiset arithmetic (`c1 + c2`, `c1 & c2`) which is handy for problems like "minimum window contains all characters of T".

### Q2. Walk me through Two Sum in one pass.

```python
def two_sum(nums, target):
    seen = {}  # value → index
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []
```

The trick is to check for the complement *before* inserting the current value — that way if there are duplicates (`nums = [3, 3]`, `target = 6`), you don't accidentally pair an element with itself. O(N) time, O(N) space. The two-pass version is also valid: first pass build the map, second pass look up complements. One pass is preferred because it short-circuits as soon as the pair is found.

### Q3. Walk me through the Longest Consecutive Sequence O(N) trick.

The naive O(N log N) sorts and scans. The O(N) trick: put all numbers in a set, then for each number `n`, only start counting **if `n - 1` is not in the set** (so `n` is the start of a sequence). Then walk `n, n+1, n+2, ...` while each is in the set, counting length. Each element is touched at most twice across the whole algorithm — once when checking "am I a start?", once when walked from a start — so it's amortised O(N).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200" role="img" aria-label="The set 1, 2, 3, 4, 100, 200, with counting done only from 1, 100 and 200" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Only count from the start of a run</text>
  <text x="200" y="36" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">nums = [100, 4, 200, 1, 3, 2], held in a set</text>
  <rect x="24" y="74" width="46" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="47.0" y="93.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="47" y="138" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">no</text>
  <text x="47" y="158" text-anchor="middle" font-size="11" fill="var(--accent)">length 4</text>
  <rect x="74" y="74" width="46" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="97.0" y="93.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="97" y="138" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">yes</text>
  <text x="97" y="158" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">skip</text>
  <rect x="124" y="74" width="46" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="147.0" y="93.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="147" y="138" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">yes</text>
  <text x="147" y="158" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">skip</text>
  <rect x="174" y="74" width="46" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="197.0" y="93.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="197" y="138" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">yes</text>
  <text x="197" y="158" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">skip</text>
  <rect x="254" y="74" width="46" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="277.0" y="93.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">100</text>
  <text x="277" y="138" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">no</text>
  <text x="277" y="158" text-anchor="middle" font-size="11" fill="var(--accent)">length 1</text>
  <rect x="324" y="74" width="46" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="347.0" y="93.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">200</text>
  <text x="347" y="138" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">no</text>
  <text x="347" y="158" text-anchor="middle" font-size="11" fill="var(--accent)">length 1</text>
  <text x="200" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Is n − 1 in the set?</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="47.0,74.0 47.0,58.0 197.0,58.0 197.0,67.0"/>
  <path d="M197.0,74.0L193.0,67.0L201.0,67.0Z" fill="var(--accent)"/>
  <text x="122" y="53" text-anchor="middle" font-size="11.5" fill="var(--accent)">walk 1, 2, 3, 4</text>
  <text x="200" y="188" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2, 3 and 4 never start a walk, so the total stays O(N).</text>
</svg>
```

```python
def longest_consecutive(nums):
    s = set(nums)
    best = 0
    for n in s:
        if n - 1 not in s:  # n is the start of a sequence
            length = 1
            while n + length in s:
                length += 1
            best = max(best, length)
    return best
```

The subtle thing is the `if n - 1 not in s` guard — without it, every number would walk its full sequence, giving O(N²) on a degenerate case like `[1, 2, 3, ..., N]`.

### Q4. How do you handle Group Anagrams without sorting each string?

Sort-the-string is O(N · L log L). The O(N · L) alternative uses a **character count tuple** as the canonical key — count occurrences of each of the 26 letters, convert to a tuple, use that as the dict key.

```python
from collections import defaultdict

def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        key = tuple(w.count(c) for c in 'abcdefghijklmnopqrstuvwxyz')
        groups[key].append(w)
    return list(groups.values())
```

Pros over sort: linear in word length, no allocation churn. Cons: assumes lowercase ASCII; for Unicode you'd use a frozen Counter or sorted-string after all. Senior follow-up: how does this generalise to "find all anagram pairs across a 10⁶-word dictionary"? Answer: same canonical key, group, then for each group emit `len(group) choose 2` pairs.

### Q5. What's the trap with using `dict.get(k, 0)` vs `defaultdict(int)` inside a hot loop?

`dict.get(k, 0)` performs one lookup and returns 0 if absent — no side effect. `defaultdict(int)` performs the lookup *and inserts the default* into the dict when you use `d[k]` syntax. This matters in two ways: (1) **memory** — if you read many keys that may never be written, defaultdict bloats with zero entries. (2) **iteration / `len()`** — `len(defaultdict_used_with_brackets)` will be larger than the meaningful entries. In sliding-window patterns where you're tracking "distinct keys in window", forgetting to delete a key when its count hits zero breaks `len(map)` — use `if d[k] == 0: del d[k]` after each decrement.

### Q6. Senior interview angle: when does hashing fall apart, and what are the alternatives?

Three failure modes. (1) **Worst-case O(N) lookup** under adversarial inputs (hash flooding) — modern hash maps mitigate with randomised seeds but it's still a theoretical worst case. Alternative: balanced BST (`std::map`, `TreeMap`) for guaranteed O(log N). (2) **Memory overhead** — hash maps have 30-50% overhead from load factor + bucket arrays. For dense integer keys in `[0, M]`, a plain array indexed by key is faster and tighter. (3) **No ordering** — Java's `HashMap` doesn't preserve insertion order (`LinkedHashMap` does; Python's `dict` does since 3.7). For "Kth smallest", a heap or sorted structure beats hashing. The senior tell is naming these tradeoffs explicitly: "I'd use a hash map here because we need O(1) membership and don't care about order; for ordered iteration I'd switch to TreeMap or a sorted list."

### Worked LeetCode mappings

> **LeetCode 217, Contains Duplicate** — return `true` if any value appears at least twice. Signals: "appears twice" is a pure membership question, and the array is unsorted with `n ≤ 10⁵`, so the `O(n²)` pairwise scan is out. Therefore: hash set. Approach: stream the array into a `set`, returning `true` the moment an insert finds the value already present. `O(n)` time, `O(n)` space. The one-liner `len(set(nums)) != len(nums)` is the same idea without the early exit — say the early-exit version out loud, since it stops on the first duplicate rather than always paying full cost.

> **LeetCode 1, Two Sum** — return the **indices** of the two numbers adding to `target`. Signals: "two numbers that add up to" → complement lookup; "return indices" → you may not sort, which kills two pointers; unsorted input. Therefore: hash map from `value → index`. Approach: one pass, and for each `x` check whether `target - x` is already in the map *before* inserting `x`, so an element is never paired with itself and duplicate values like `[3, 3]` resolve correctly. `O(n)` time, `O(n)` space. Contrast with **LeetCode 167, Two Sum II - Input Array Is Sorted**: same objective, but the sortedness buys two pointers at `O(1)` space — the disambiguator in action.

> **LeetCode 347, Top K Frequent Elements** — return the `k` most frequent values. Signals: "most frequent" → frequency map; "top `k`" → an extraction step layered on that map. Therefore: hash map, then a selection strategy. Approach: build `Counter(nums)`, then either push into a size-`k` min-heap for `O(n log k)`, or exploit the fact that no count can exceed `n` and **bucket by count** into an array of `n + 1` lists, walking it from the back for `O(n)`. `O(n)` space either way. Naming both, and explaining that the bucket version wins because the counts are bounded, is the senior answer — sorting the whole count map at `O(n log n)` is the answer to beat.

> **LeetCode 128, Longest Consecutive Sequence** — the length of the longest run of consecutive integers, in `O(n)`. Signals: "consecutive" over an **unsorted** array plus an explicit `O(n)` requirement — the requirement is the tell, because it forbids the obvious sort-and-scan. Therefore: hash set used for `O(1)` neighbour probing. Approach: load everything into a set, and start a walk only from values `n` where `n - 1` is absent (so `n` begins a run), then extend while `n + 1, n + 2, …` are present. Each element is visited at most twice overall, giving `O(n)` time and `O(n)` space. Without the `n - 1` guard the same code is `O(n²)` on `[1, 2, …, n]` — that guard is the entire problem.

**Where the implementation lives** — the Algorithms primer's *Linear-Time & Advanced Sorting* topic has the commented reference implementation and complexity derivation.

---

## Two Pointers

### Summary

**What this topic covers**

The pattern that converts many O(N²) brute-force scans on sorted or symmetric data into O(N) with O(1) space. Three variants live here: (1) **opposite ends converging** — left and right pointers march inward on a sorted array, used for Two Sum II, 3Sum, Container With Most Water, Valid Palindrome, Trapping Rain Water; (2) **same direction (fast/slow)** — both pointers move forward, used for in-place mutation problems like Remove Duplicates from Sorted Array, Move Zeroes, Sort Colors (Dutch National Flag); (3) **fast/slow on linked lists** — the linked-list specialisation, used for cycle detection (Floyd's tortoise and hare), finding the middle of the list, and removing the Nth node from the end. The 6 questions in this topic cover the templates, the duplicate-skipping trick that makes 3Sum correct, the off-by-one traps with `<` vs `<=`, and the senior-level proof that 3SUM is conjecturally optimal at O(N²).

**Mental model**

Two pointers works when the data has **monotonic structure you can exploit by moving one pointer based on a comparison**. On a sorted array, if `nums[left] + nums[right] < target`, increasing left makes the sum larger (because the array is sorted); decreasing right makes it smaller. That monotonicity is what lets you discard half the search space per step without sorting or hashing. The mental shift from brute force is "I don't need to check every pair — moving the pointer in the right direction eliminates an entire row of the pair matrix in O(1)". For in-place mutation, the slow pointer marks the "write position" and the fast pointer marks the "read position"; you read with fast, decide whether to keep, and only advance slow when you keep. This is the universal "compact in place" pattern that beats the obvious O(N²) shift-everything-right approach. For linked lists, the fast/slow speed ratio (2:1) is what gives you the middle-of-list trick — when fast hits the end, slow is at the middle — and Floyd's cycle detection (they must meet inside the cycle if one exists).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="Matrix of pair sums for a sorted array; each pointer move crosses off a whole row or column, so four checks find the target 10" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Each move rules out a row or column</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="20" y="34" text-anchor="start">Target 10</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="178" y="44" text-anchor="middle">right</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="52" y="162" text-anchor="end">left</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="106" y="60" text-anchor="middle">1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="78" y="90" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="124" y="68" width="36" height="36" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="142" y="90.3" text-anchor="middle">4</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="160" y="68" width="36" height="36" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="178" y="90.3" text-anchor="middle">5</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="196" y="68" width="36" height="36" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="214" y="90.3" text-anchor="middle">7</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="232" y="68" width="36" height="36" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="250" y="90.3" text-anchor="middle">9</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="142" y="60" text-anchor="middle">3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="78" y="126" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="160" y="104" width="36" height="36" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="178" y="126.3" text-anchor="middle">7</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="196" y="104" width="36" height="36" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="214" y="126.3" text-anchor="middle">9</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="232" y="104" width="36" height="36" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="250" y="126.3" text-anchor="middle">11</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="178" y="60" text-anchor="middle">4</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="78" y="162" text-anchor="middle">4</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="196" y="140" width="36" height="36" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="214" y="162.3" text-anchor="middle">10</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="232" y="140" width="36" height="36" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="250" y="162.3" text-anchor="middle">12</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="214" y="60" text-anchor="middle">6</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="78" y="198" text-anchor="middle">6</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="232" y="176" width="36" height="36" rx="2"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="250" y="198.3" text-anchor="middle">14</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="250" y="60" text-anchor="middle">8</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="78" y="234" text-anchor="middle">8</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="250,97 250,103"/>
  <path fill="var(--accent)" d="M250,111L245.5,103L254.5,103Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="239,122 233,122"/>
  <path fill="var(--accent)" d="M225,122L233,117.5L233,126.5Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="214,133 214,139"/>
  <path fill="var(--accent)" d="M214,147L209.5,139L218.5,139Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="284" y="100" text-anchor="start">Sum too small:</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="284" y="115" text-anchor="start">left moves up,</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="284" y="130" text-anchor="start">its row is done</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="284" y="160" text-anchor="start">Sum too big:</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="284" y="175" text-anchor="start">right moves down,</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="284" y="190" text-anchor="start">its column is done</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="268" text-anchor="middle">4 checks instead of all 10 pairs: 4 + 6 = 10</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="286" text-anchor="middle">Only works because the array is sorted.</text>
</svg>
```

**Key terms**

- **Converging pointers** — left and right start at opposite ends and meet; used for sorted-array problems.
- **Fast/slow pointers** — both move forward but at different speeds; used for in-place compaction and linked-list cycle detection.
- **In-place mutation** — modifying the input array without extra storage; the slow pointer is the write head.
- **Dutch National Flag** — three-pointer partition for sorting an array with three colours/values (low/mid/high).
- **Floyd's tortoise and hare** — fast moves 2 steps, slow moves 1; they meet inside a cycle if one exists.
- **Cycle start** — after Floyd's meeting, reset one pointer to head and advance both by 1; they meet at the cycle start.
- **Middle of list** — when fast hits the end (or `fast.next == None`), slow is at the middle.
- **Nth from end** — advance fast by N, then move both until fast hits the end; slow is at the Nth-from-end.
- **3SUM duplicate skip** — `if i > 0 and nums[i] == nums[i-1]: continue`; the trick that makes 3Sum correct without a hash set of triples.
- **Off-by-one** — `left < right` vs `left <= right`; pick one style for your problem and never mix.

**Why interviewers ask this**

Three signals. (1) **Pattern recognition on sorted inputs** — the moment the prompt says "sorted array" + "find pair / triplet", a senior candidate should reach for two pointers, not a hash map. The pointer version is strictly better (O(1) space vs O(N)) when the array is already sorted. (2) **In-place reasoning** — many interview problems specify "O(1) extra space"; two pointers is the universal answer for compaction problems. Candidates who can write Remove Duplicates from Sorted Array in-place without a temporary buffer show they understand the slow-pointer-as-write-head idiom. (3) **Linked-list mastery** — Floyd's cycle detection is a senior interview staple because it requires careful pointer arithmetic *and* a mathematical proof that the meeting point + head-distance reveals the cycle start. Getting the algorithm right is junior-level; explaining the math is senior-level.

**Common confusions**

- "Two pointers always means converging from ends" — no, fast/slow (same direction) is equally valid; pick by problem shape.
- "I need to skip duplicates after `left += 1`, not before" — actually both work; the canonical version skips on the *outer* loop (the fixed index in 3Sum) and after each match in the inner loop.
- "Floyd's only detects cycles, not the start" — the second phase (reset slow to head, advance both by 1, they meet at cycle start) is what makes it useful for Linked List Cycle II.
- "Two pointers is O(N²)" — it's O(N) for opposite-ends and fast/slow; the O(N²) version is 3Sum which has an outer loop fixing one index plus inner two pointers.
- "I can use two pointers on unsorted arrays" — only with hash map as backup; the sorted property is what gives you the directional move.
- "Middle of list is `len/2`" — that needs a length count first; fast/slow finds it in one pass without counting.

**What follows from this topic**

Two pointers underpins Sliding Window (which is a constrained variant — both pointers move forward, the right expands and the left shrinks based on a window condition). The linked-list variant feeds into Linked List Patterns (cycle detection, reversal, dummy nodes). The in-place compaction pattern recurs in Cyclic Sort & Index-as-Hash (where the "swap to correct index" is a same-direction two-pointer move). And the 3Sum template generalises to 4Sum, K-Sum, and Closest 3Sum — all variants of "fix N-2 indices, two-pointer the rest". If you internalise two pointers as "exploit monotonic structure with O(1) space", every later pattern that uses it will feel familiar.

### Recognition — signals that map to this pattern

- **Keyword phrases** — *"the array is sorted"* is the single loudest signal: sortedness is the monotonic structure that makes a directional pointer move safe, so a comparison at the ends tells you which side can be discarded. *"in-place"* or *"O(1) extra space"* rules out the hash map and the copy-to-new-array solution, leaving the slow-as-write-head idiom. *"without using extra memory"* on a linked list means Floyd's, because you cannot keep a visited set. *"palindrome"* implies symmetry around a centre — converging pointers by definition. *"pair / triplet / quadruplet that sums to"* means fix `k−2` indices and two-pointer the remaining suffix. *"remove / move / partition the elements"* with the array returned in place is fast/slow compaction.
- **Input shape** — a sorted array (or one you may sort because the output is a set of values, not indices); a linked list where you get one forward pass and no random access; a string read from both ends; an array of small bounded categories (Dutch National Flag). If the prompt returns **original indices** on an unsorted array, sorting destroys them and this pattern is off the table unless you sort `(value, index)` pairs.
- **Objective verbs** — "find the pair/triplet summing to `x`", "count pairs with sum `< x`", "maximise the area / container / product between two positions", "remove duplicates in place", "partition into three groups", "detect a cycle", "find the middle", "find the `n`th node from the end", "is it a palindrome".
- **Constraint clues** — `n ≤ 10⁵` with a pair question and a sorted input means `O(n)` or `O(n log n)` is expected, so nested loops are out. `n ≤ 3000` with a *triplet* question quietly authorises `O(n²)` — that is the 3Sum budget. An explicit `O(1)` space bound on a linked-list question is almost always Floyd's or fast/slow. "Values in `[0, 2]`" or "three colours" is Dutch National Flag stated in disguise.
- **Disambiguators** — **Two pointers vs hashing:** ask *"is the input already sorted?"* If yes, pointers win on space (`O(1)` vs `O(n)`); if not, sorting costs `O(n log n)` and the hash map's `O(n)` scan wins outright. **Two pointers vs sliding window:** ask *"do both pointers move forward, or do they converge?"* Converging from opposite ends is two pointers; both advancing left-to-right while maintaining a window predicate is sliding window — the window's constraint must be monotone in width for it to work. **Two pointers vs binary search:** ask *"am I moving one boundary per comparison, or halving the space per comparison?"* Halving requires a predicate that is monotone over the whole index range; two pointers only needs a local comparison to be decisive. **Two pointers vs a hash set on a linked list:** ask *"is `O(1)` space required?"* Only Floyd's meets that bar.
- **Anti-signals** — the array is unsorted **and** you must return original indices (use a hash map — that is LeetCode 1, not 167). The subarray must be **contiguous** and the predicate can improve as you extend (sliding window). You need the `k` best, not a pair (heap). The "pointers" would need to jump backwards to re-examine a discarded region — that is a sign the monotonicity argument does not hold and you actually need DP or a monotonic stack.

### Q1. When do you reach for two pointers vs hash map on a "find pair" problem?

**Two pointers** when the array is already sorted (or sorting cost is amortised across many queries). O(N) time, O(1) space, beats hash map's O(N) space. **Hash map** when the array is unsorted and you can't afford to sort. O(N) time, O(N) space, beats two pointers' O(N log N) sort cost. The break-even: if you have to sort *just* for two pointers, hash map wins because sort is O(N log N) and hash is O(N). If the array is sorted as input (Two Sum II), two pointers strictly wins. For 3Sum and above, sort + two pointers wins because hashing triples is messy and dedup is harder.

### Q2. Walk me through the 3Sum template and explain the duplicate-skip trick.

```python
def three_sum(nums):
    nums.sort()
    result = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i-1]:  # skip duplicates at the outer index
            continue
        left, right = i + 1, len(nums) - 1
        while left < right:
            s = nums[i] + nums[left] + nums[right]
            if s == 0:
                result.append([nums[i], nums[left], nums[right]])
                left += 1
                right -= 1
                while left < right and nums[left] == nums[left-1]:
                    left += 1
            elif s < 0:
                left += 1
            else:
                right -= 1
    return result
```

The duplicate skip is needed in two places: (1) outer loop — if `nums[i] == nums[i-1]`, the triplets starting with this value are already in `result`. (2) inner loop after a match — if `nums[left] == nums[left-1]`, skip; otherwise you'd emit `[0, 0, 0]` multiple times for `[0, 0, 0, 0, 0]`. Without these skips you'd need a set of triples for dedup, which is messier and slower. O(N²) time, O(1) extra space (output excluded).

### Q3. Walk me through Floyd's cycle detection — both phases.

**Phase 1: detect the cycle.** Move `slow` 1 step, `fast` 2 steps. If there's a cycle, they meet inside it (because fast gains 1 step per iteration). If `fast` or `fast.next` is None, no cycle.

**Phase 2: find the cycle start.** Reset `slow` to `head`. Advance both `slow` and `fast` one step at a time. They meet at the cycle start.

```python
def detect_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            break
    else:
        return None
    slow = head
    while slow != fast:
        slow = slow.next
        fast = fast.next
    return slow
```

The math: let `H` = distance from head to cycle start, `D` = distance from cycle start to meeting point (in the direction of motion), `L` = cycle length. At meeting, slow has moved `H + D`, fast has moved `H + D + kL` for some `k ≥ 1`, and `fast = 2 × slow`, so `H + D + kL = 2(H + D)`, giving `H = kL - D`. That is, starting one pointer at head and advancing `H` steps lands at the cycle start; advancing the other pointer from the meeting point by `H` steps also lands at the cycle start (it goes `kL - D` steps around the cycle from offset `D`). They meet at the start.

### Q4. What's the trap with Container With Most Water?

The greedy move: always advance the *shorter* pointer inward. Why? The water area is `min(height[l], height[r]) × (r - l)`. If you move the taller pointer inward, the width strictly decreases and the height is still capped by the shorter pointer — so the area can only get worse. Moving the shorter pointer is the only move that can possibly improve the area (because the new pointer might be taller, removing the height cap). The trap is forgetting this and trying to move both, or moving the taller pointer "because it might find a taller neighbour" — that's wrong, you've already established the shorter pointer is the bottleneck.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 236" role="img" aria-label="Three copies of the same bars, comparing the area now, after moving the taller wall and after moving the shorter wall" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Move the shorter wall</text>
  <text x="70" y="42" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Now</text>
  <rect x="22" y="126" width="96" height="42" fill="var(--accent)" fill-opacity="0.6"/>
  <rect x="18" y="126" width="8" height="42" fill="currentColor" fill-opacity="0.3"/>
  <text x="22" y="183" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="42" y="70" width="8" height="98" fill="currentColor" fill-opacity="0.3"/>
  <text x="46" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="66" y="140" width="8" height="28" fill="currentColor" fill-opacity="0.3"/>
  <text x="70" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="90" y="112" width="8" height="56" fill="currentColor" fill-opacity="0.3"/>
  <text x="94" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <rect x="114" y="84" width="8" height="84" fill="currentColor" fill-opacity="0.3"/>
  <text x="118" y="183" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="70" y="201" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3 × 4 = 12</text>
  <text x="200" y="42" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Move the taller</text>
  <rect x="152" y="126" width="72" height="42" fill="var(--accent)" fill-opacity="0.6"/>
  <rect x="148" y="126" width="8" height="42" fill="currentColor" fill-opacity="0.3"/>
  <text x="152" y="183" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="172" y="70" width="8" height="98" fill="currentColor" fill-opacity="0.3"/>
  <text x="176" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="196" y="140" width="8" height="28" fill="currentColor" fill-opacity="0.3"/>
  <text x="200" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="220" y="112" width="8" height="56" fill="currentColor" fill-opacity="0.3"/>
  <text x="224" y="183" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="244" y="84" width="8" height="84" fill="currentColor" fill-opacity="0.3"/>
  <text x="248" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="200" y="201" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3 × 3 = 9</text>
  <text x="330" y="42" text-anchor="middle" font-size="12" font-weight="600" fill="var(--accent)">Move the shorter</text>
  <rect x="306" y="84" width="72" height="84" fill="var(--accent)" fill-opacity="0.6"/>
  <rect x="278" y="126" width="8" height="42" fill="currentColor" fill-opacity="0.3"/>
  <text x="282" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="302" y="70" width="8" height="98" fill="currentColor" fill-opacity="0.3"/>
  <text x="306" y="183" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <rect x="326" y="140" width="8" height="28" fill="currentColor" fill-opacity="0.3"/>
  <text x="330" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="350" y="112" width="8" height="56" fill="currentColor" fill-opacity="0.3"/>
  <text x="354" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <rect x="374" y="84" width="8" height="84" fill="currentColor" fill-opacity="0.3"/>
  <text x="378" y="183" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="330" y="201" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">6 × 3 = 18</text>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Moving the taller wall: less width, still capped at 3.</text>
</svg>
```

### Q5. Walk me through Sort Colors (Dutch National Flag).

Three pointers: `low` (next position for 0), `mid` (current scan), `high` (next position for 2, scanning right). Invariant: `nums[:low]` is all 0s, `nums[low:mid]` is all 1s, `nums[mid:high+1]` is unknown, `nums[high+1:]` is all 2s.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 292" role="img" aria-label="The four regions kept by low, mid and high, and a trace on 2, 0, 1" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Sort Colors: four regions, three pointers</text>
  <rect x="14" y="34" width="78" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="53.0" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">all 0s</text>
  <rect x="92" y="34" width="78" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="131.0" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">all 1s</text>
  <rect x="170" y="34" width="138" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="239.0" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">unknown</text>
  <rect x="308" y="34" width="78" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="347.0" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">all 2s</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="102.0,82.0 102.0,69.0"/>
  <path d="M102.0,62.0L106.0,69.0L98.0,69.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="102" y="95" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">low</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="180.0,82.0 180.0,69.0"/>
  <path d="M180.0,62.0L184.0,69.0L176.0,69.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="180" y="95" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">mid</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="298.0,82.0 298.0,69.0"/>
  <path d="M298.0,62.0L302.0,69.0L294.0,69.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="298" y="95" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">high</text>
  <rect x="14" y="112" width="34" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="31.0" y="128.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="48" y="112" width="34" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="65.0" y="128.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="82" y="112" width="34" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="99.0" y="128.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="126" y="123" text-anchor="start" font-size="11.5" font-weight="600" fill="currentColor">low 0, mid 0, high 2</text>
  <text x="274" y="123" text-anchor="start" font-size="10.5" fill="currentColor" fill-opacity=".85">see 2: swap with high</text>
  <rect x="14" y="154" width="34" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="31.0" y="170.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="48" y="154" width="34" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="65.0" y="170.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="82" y="154" width="34" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="99.0" y="170.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="126" y="165" text-anchor="start" font-size="11.5" font-weight="600" fill="currentColor">low 0, mid 0, high 1</text>
  <text x="126" y="180" text-anchor="start" font-size="11.5" fill="var(--accent)">mid stays: new value unseen. </text>
  <text x="274" y="165" text-anchor="start" font-size="10.5" fill="currentColor" fill-opacity=".85">see 1: just step mid</text>
  <rect x="14" y="196" width="34" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="31.0" y="212.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="48" y="196" width="34" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="65.0" y="212.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="82" y="196" width="34" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="99.0" y="212.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="126" y="207" text-anchor="start" font-size="11.5" font-weight="600" fill="currentColor">low 0, mid 1, high 1</text>
  <text x="274" y="207" text-anchor="start" font-size="10.5" fill="currentColor" fill-opacity=".85">see 0: swap with low</text>
  <rect x="14" y="238" width="34" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="31.0" y="254.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="48" y="238" width="34" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="65.0" y="254.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="82" y="238" width="34" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="99.0" y="254.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="126" y="249" text-anchor="start" font-size="11.5" font-weight="600" fill="currentColor">low 1, mid 2, high 1</text>
  <text x="126" y="264" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">low and mid both step. </text>
  <text x="274" y="249" text-anchor="start" font-size="10.5" fill="currentColor" fill-opacity=".85">mid &gt; high: done</text>
  <text x="200" y="286" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Shaded cell: the value mid is about to examine.</text>
</svg>
```

```python
def sort_colors(nums):
    low = mid = 0
    high = len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:  # nums[mid] == 2
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
            # don't increment mid — the swapped-in value is unknown
```

The trap: when you swap with `high`, don't advance `mid` — the swapped-in value hasn't been examined yet. When you swap with `low`, you *can* advance `mid` because the swapped-in value was a 1 (it's behind `low` ≤ `mid`, which we already established is 1s). One pass, O(N), O(1) space.

### Q6. Senior interview angle: prove 3Sum is O(N²) optimal.

The conjecture (open for decades, widely believed) is that 3SUM has no O(N^(2-ε)) algorithm for any ε > 0. The intuition: there are O(N³) possible triples but only O(N²) distinct pair sums, and you must check each pair against the third element. The known general algorithms beat O(N²) only by logarithmic factors. For small/bounded value ranges, FFT-based convolution can do O(N log N), but that's a special case. The interview-correct answer: "it's conjecturally optimal at O(N²); sort + two pointers is the standard solution. The hardness reduction is from 3SUM to many computational geometry problems (3 collinear points, etc.) — if you could beat any of them you'd beat 3SUM." Don't try to claim a sub-quadratic algorithm unless you can name the specific bounded-input trick.

### Worked LeetCode mappings

> **LeetCode 125, Valid Palindrome** — decide whether a string reads the same forwards and backwards, ignoring non-alphanumeric characters and case. Signals: "palindrome" is symmetry around a centre, and the comparison you need is always *first remaining* against *last remaining*. Therefore: converging pointers. Approach: `left` at `0`, `right` at `n−1`; skip non-alphanumeric characters on either side, compare the lowercased characters, and step both inward. Return `False` on the first mismatch. `O(n)` time, `O(1)` space — the trap is building a cleaned copy of the string first, which is correct but silently costs `O(n)` space.

> **LeetCode 141, Linked List Cycle** — decide whether a linked list contains a cycle. Signals: a linked list (no random access, one forward pass) plus an implied or explicit `O(1)` space bound, which forbids a visited set. Therefore: fast/slow pointers. Approach: advance `slow` one node and `fast` two per iteration; if `fast` or `fast.next` becomes `None` there is no cycle, and if they ever reference the same node there is one. It terminates because `fast` gains exactly one position on `slow` per step, so inside a cycle of length `L` it closes any gap within `L` steps. `O(n)` time, `O(1)` space. The follow-up — return the node where the cycle begins — is the two-phase version in Q3.

> **LeetCode 15, 3Sum** — return all unique triplets summing to zero. Signals: "triplet" + "sums to" + the answer is a set of *values*, not indices, so you are free to sort. `n ≤ 3000` authorises `O(n²)`. Therefore: sort, then fix one index and run converging pointers over the suffix. Approach: for each `i`, set `left = i+1`, `right = n−1`, and move `left` up when the sum is too small, `right` down when it is too big. Skip equal neighbours at `i` and after each hit so duplicates never reach the output. `O(n²)` time, `O(1)` extra space beyond the result. The failure mode is dedup, not the search — see Q2.

> **LeetCode 42, Trapping Rain Water** — given bar heights, compute the water trapped after rain. Signals: the water above index `i` is `min(maxLeft, maxRight) − height[i]`, so every answer depends on a boundary from each side — the classic converging-pointer shape. Therefore: two pointers carrying running maxima. Approach: keep `left`, `right`, `leftMax`, `rightMax`; whichever side has the smaller bar is the *provably* limiting side, so add `leftMax − height[left]` (or the mirror) and step that pointer inward. `O(n)` time, `O(1)` space, versus the `O(n)`-space prefix/suffix-max arrays — the same "advance the shorter side" argument that makes Q4 work.

**Where the implementation lives** — the Algorithms primer's *Algorithm Design & Interview Playbook* topic has the commented reference implementation and complexity derivation.

---

## Sliding Window

### Summary

**What this topic covers**

The pattern for "contiguous subarray / substring with constraint" problems — the second most common pattern after Arrays & Hashing. Three flavours: (1) **fixed-size window** — exactly K elements, used for Maximum Average Subarray of Size K, Maximum Sum Subarray of Size K, Permutation in String; (2) **variable-size, shrink when condition violates** — Longest Substring with At Most K Distinct, Minimum Window Substring, Fruit Into Baskets; (3) **variable-size, expand to satisfy** — Smallest Subarray with Sum ≥ S, Minimum Operations to Reduce X to Zero (via complement). The 6 questions cover the standard templates, the "at most K = exactly K via subtraction" trick (atMost(K) - atMost(K-1)), the amortised O(N) analysis (each element added and removed at most once), and the Minimum Window Substring trap with required/formed counts.

**Mental model**

Sliding window works when the problem has the shape "find the longest/shortest contiguous subarray such that condition C holds" and **the condition is monotonic in the window size** — expanding the window can only make the condition fail (or only make it succeed), never both. That monotonicity is what makes the two-pointer move correct: when the window violates, shrink from the left; when it satisfies, expand to the right and update the best. The mental shift from brute force is "I don't need to recompute the window state from scratch — I incrementally add the right element and (sometimes) remove the left, maintaining a constant-time state update". The amortised O(N) comes from the fact that each element is added once (when right advances) and removed at most once (when left advances), so the total work across all iterations is 2N. The trap: when condition C is *non-monotonic* in window size (e.g. "maximum subarray sum with negatives possible"), sliding window doesn't apply — that's a DP / Kadane's problem. Always check monotonicity before committing.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 272" role="img" aria-label="Longest substring of e c e b a with at most two distinct letters: the right edge advances five times and the left edge three times" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">At most 2 distinct letters</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="70" y="34" width="34" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="87" y="51.3" text-anchor="middle">e</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="104" y="34" width="34" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="121" y="51.3" text-anchor="middle">c</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="138" y="34" width="34" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="155" y="51.3" text-anchor="middle">e</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="172" y="34" width="34" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="189" y="51.3" text-anchor="middle">b</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="206" y="34" width="34" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="223" y="51.3" text-anchor="middle">a</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="20" y="88" text-anchor="start">step 1</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="70" y="72" width="34" height="24" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="87" y="88.5" text-anchor="middle">e</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="256" y="88" text-anchor="start">add right</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="20" y="120" text-anchor="start">step 2</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="70" y="104" width="68" height="24" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="104" y="120.5" text-anchor="middle">ec</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="256" y="120" text-anchor="start">add right</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="20" y="152" text-anchor="start">step 3</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="70" y="136" width="102" height="24" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="121" y="152.5" text-anchor="middle">ece</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="256" y="152" text-anchor="start">add right, best 3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="20" y="184" text-anchor="start">step 4</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="70" y="168" width="68" height="24" rx="3"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="138" y="168" width="68" height="24" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="172" y="184.5" text-anchor="middle">eb</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="256" y="184" text-anchor="start">add b, drop 2</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="20" y="216" text-anchor="start">step 5</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="138" y="200" width="34" height="24" rx="3"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="172" y="200" width="68" height="24" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="206" y="216.5" text-anchor="middle">ba</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="256" y="216" text-anchor="start">add a, drop 1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="250" text-anchor="middle">Both edges only move right: each letter enters</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="265" text-anchor="middle">once and leaves at most once, so O(N).</text>
</svg>
```

**Key terms**

- **Fixed-size window** — window of exactly K elements; right always moves, left advances when window reaches K.
- **Variable-size window** — window grows and shrinks based on a condition.
- **Window state** — running sum, frequency map, distinct count; updated incrementally as the window moves.
- **Shrink-when-violates** — for "at most K" problems; while window is bad, advance left.
- **Expand-to-satisfy** — for "smallest such that ≥ S" problems; advance right until condition holds, then try to shrink.
- **At most K trick** — exactly K = atMost(K) - atMost(K-1); converts "exactly" problems to two "at most" runs.
- **Frequency map** — `char → count`; used for substring problems with character constraints.
- **Required vs formed** — for Minimum Window Substring; required = how many distinct chars T has, formed = how many of those have the right count in the window.
- **Monotonic predicate** — the condition must be monotonic in window size for sliding window to be applicable.
- **Amortised analysis** — each element touched at most twice (add once, remove once); total O(N) despite the inner while loop.

**Why interviewers ask this**

Three signals. (1) **Pattern recognition on contiguous problems** — "contiguous", "substring", "window of size K", "longest with at most" are dead giveaway keywords. A senior candidate names sliding window in 10 seconds. (2) **Amortised complexity reasoning** — the inner while loop *looks* like O(N²) on first glance, but each element is processed at most twice. Articulating "this is O(N) because each character is added and removed at most once across the whole loop" is the senior tell. Junior candidates either miss it or state O(N²). (3) **Tricky state management** — Minimum Window Substring is the test case where naive `len(window_map) == len(t_map)` is wrong (counts matter, not just presence). The required/formed pattern is the senior-level workaround that gets it right in one pass. Interviewers reach for this problem specifically because the gap between "knows sliding window" and "knows Minimum Window Substring" is exactly the gap between junior and senior.

**Common confusions**

- "Sliding window works on any subarray problem" — only contiguous + monotonic. Subsequence problems are DP. Non-monotonic conditions are DP/Kadane.
- "Shrinking should use `if`, not `while`" — needs `while` for "at most K" problems where the condition might still be violated after one shrink.
- "I can use sliding window with negative numbers" — generally no; the running sum is no longer monotonic. There are exceptions (Minimum Window Substring works with positive counts).
- "Window state is just a sum or count" — for substring problems it's a frequency map; tracking just `len(map)` misses the "counts must match" requirement.
- "Fixed window doesn't need a `while`" — correct; just slide by one each iteration after reaching size K.
- "atMost(K) and exactly(K) are the same algorithm" — different in spirit; the subtraction trick is the bridge.

**What follows from this topic**

Sliding window underpins Monotonic Deque (which is sliding window max/min — the deque maintains the window's extrema in O(1) amortised). It pairs with Prefix Sum for problems like "longest subarray with sum equal to K" (where the window isn't strictly monotonic but prefix-sum-diff lookup gives a one-pass solution). The "expand-to-satisfy" variant generalises to two-pointer problems on streams. And the amortised analysis here is the same idea that underpins Monotonic Stack (each index pushed and popped at most once). If you can articulate why sliding window is O(N) and not O(N²), you've internalised the amortised mindset that recurs across the whole curriculum.

### Recognition — signals that map to this pattern

- **Keyword phrases** — "**contiguous subarray**" and "**substring**" are the strongest tells: both mean the answer is a *span* `[left, right]`, and adjacent spans differ by one add and one remove, which is exactly what a window maintains. "**Window of size k**" names the pattern outright. "**At most k distinct / replacements / flips**" describes a *budget* that only gets harder to satisfy as the window widens — that one-directional behaviour is the licence to shrink from the left. "**Longest … such that**" versus "**smallest window … such that**" picks the flavour: longest means shrink only while invalid; smallest means shrink while still valid. "**In every window of size k**" means fixed size, no inner loop needed.
- **Input shape** — a single flat array or string walked left to right, and, when the constraint is a sum, values that are **non-negative**. Frequency-based versions want a bounded alphabet (`a`–`z`, ASCII) so the window state is `O(1)`. A read-once stream is a giveaway too: a window needs only constant state and a bounded lookback, which is all a stream affords.
- **Objective verbs** — "longest", "shortest", "minimum window", "maximum sum/average of size `k`", "count the subarrays that …", "does a permutation of `t` appear in `s`", "how many distinct values in each window". Anything asking you to return **a span, or the length of a span** — rather than a freely chosen set of elements — points here.
- **Constraint clues** — `n ≤ 10⁵`–`10⁶` with a one-second limit rules out enumerating all `O(n²)` spans and demands `O(n)`; for contiguous problems that is the window. A tiny value range (`k ≤ 26`, lowercase only) says use a fixed count array, not a hash map. A stated bound like `0 ≤ nums[i] ≤ 10⁴` quietly confirms the sum is monotonic in window width — the precondition for shrinking.
- **Disambiguators** —
  - *Window vs DP*: ask "if the window is invalid, could widening it ever make it valid again?" If no, window. If yes — negatives in a sum, or a condition that toggles — the shrink rule is unsound and you want DP or Kadane.
  - *Window vs prefix sum + hash map*: ask "are the values non-negative?" If so the running sum grows with width and two pointers decide correctly; with negatives you cannot decide locally whether to shrink, so store prefixes in a map and look up `prefix - k`.
  - *Variable vs fixed window*: ask "does the problem fix the **length** or the **constraint**?" Fixed length means one pointer plus an index-`k` lookback; fixed constraint means two pointers and an inner `while`.
  - *Window vs monotonic deque*: ask "is the window state **reversible**?" A sum or count is undone by subtracting the departing element; a max or min cannot be un-taken, so extrema need a deque.
  - *Window vs two pointers*: two-pointer problems usually converge from both ends of a sorted array and the pointers are the answer; window pointers both march left → right and the *region between them* is the answer.
- **Anti-signals** — "**subsequence**" (non-contiguous, so DP or greedy, not a window). "Subarray with sum exactly `k`" when negatives are allowed (prefix sum + hash map). "Maximum subarray sum" with negatives (Kadane). "Maximum in each window" (monotonic deque). "**Exactly** `k` distinct" is not monotonic on its own — reach for `atMost(k) - atMost(k-1)`, two ordinary windows subtracted.

### Q1. Walk me through the variable-size sliding window template ("longest substring with at most K distinct").

```python
def longest_substring_at_most_k_distinct(s, k):
    count = {}
    left = 0
    best = 0
    for right in range(len(s)):
        count[s[right]] = count.get(s[right], 0) + 1
        while len(count) > k:
            count[s[left]] -= 1
            if count[s[left]] == 0:
                del count[s[left]]
            left += 1
        best = max(best, right - left + 1)
    return best
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" role="img" aria-label="The window over the string eceba at each step of right" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">At most 2 distinct: grow right, shrink left</text>
  <text x="14" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">right</text>
  <text x="130" y="40" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">window after shrink</text>
  <text x="226" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">what happened</text>
  <text x="350" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">best</text>
  <text x="24" y="67" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="60" y="50" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="74.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="88" y="50" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="102.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <rect x="116" y="50" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="130.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="144" y="50" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="158.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <rect x="172" y="50" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="186.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <text x="226" y="67" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">add e</text>
  <text x="364" y="67" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="24" y="99" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="60" y="82" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="74.0" y="98.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="88" y="82" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="102.0" y="98.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <rect x="116" y="82" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="130.0" y="98.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="144" y="82" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="158.0" y="98.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <rect x="172" y="82" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="186.0" y="98.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <text x="226" y="99" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">add c</text>
  <text x="364" y="99" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="24" y="131" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="60" y="114" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="74.0" y="130.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="88" y="114" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="102.0" y="130.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <rect x="116" y="114" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="130.0" y="130.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="144" y="114" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="158.0" y="130.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <rect x="172" y="114" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="186.0" y="130.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <text x="226" y="131" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">add e</text>
  <text x="364" y="131" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="24" y="163" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="60" y="146" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="74.0" y="162.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="88" y="146" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="102.0" y="162.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <rect x="116" y="146" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="130.0" y="162.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="144" y="146" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="158.0" y="162.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <rect x="172" y="146" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="186.0" y="162.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <text x="226" y="163" text-anchor="start" font-size="11.5" fill="var(--accent)">3 distinct: left → 2</text>
  <text x="364" y="163" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="24" y="195" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <rect x="60" y="178" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="74.0" y="194.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="88" y="178" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="102.0" y="194.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <rect x="116" y="178" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="130.0" y="194.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="144" y="178" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="158.0" y="194.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <rect x="172" y="178" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="186.0" y="194.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <text x="226" y="195" text-anchor="start" font-size="11.5" fill="var(--accent)">3 distinct: left → 3</text>
  <text x="364" y="195" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="200" y="224" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">best is read after the shrink, so the window is always valid.</text>
  <text x="200" y="240" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A key whose count hits zero is deleted, or len(count) lies.</text>
</svg>
```

The structure: outer for-loop over right (always advances), inner while-loop shrinks left while the window violates the constraint. Update `best` after the shrink so the window is always valid when measured. The critical detail: delete the key when count hits zero, otherwise `len(count)` overcounts and breaks the shrink condition.

### Q2. Why is this O(N) and not O(N²)?

The outer loop runs N times. The inner while-loop *can* run multiple times per outer iteration — but each character is added to the window exactly once (when right advances) and removed at most once (when left advances). So across the entire algorithm, the total work in the inner loop is bounded by N. Total: O(N) amortised. The mistake junior candidates make is looking at "for loop with while loop inside" and assuming O(N²); the senior tell is naming the amortised argument out loud.

### Q3. Walk me through Minimum Window Substring — what's the required/formed trick?

You need the window to contain every character of T with the right counts. Naive approach: shrink when `window_map == t_map` — wrong because window can have extra characters of T (and that's still valid). Correct: track `required` (number of distinct chars in T) and `formed` (number of distinct chars in T whose window count matches the t_map count). Shrink when `formed == required`.

```python
from collections import Counter

def min_window(s, t):
    if not t: return ""
    t_count = Counter(t)
    required = len(t_count)
    window = {}
    formed = 0
    left = 0
    best = (float('inf'), 0, 0)
    for right, c in enumerate(s):
        window[c] = window.get(c, 0) + 1
        if c in t_count and window[c] == t_count[c]:
            formed += 1
        while formed == required:
            if right - left + 1 < best[0]:
                best = (right - left + 1, left, right)
            window[s[left]] -= 1
            if s[left] in t_count and window[s[left]] < t_count[s[left]]:
                formed -= 1
            left += 1
    return s[best[1]:best[2]+1] if best[0] != float('inf') else ""
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 254" role="img" aria-label="Three moments when the window holds A, B and C, each after shrinking from the left" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Minimum window: shrink only while formed = 3</text>
  <text x="200" y="36" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">t = ABC, so required = 3 distinct characters</text>
  <text x="18" y="62" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">right = 5: shrunk to ADOBEC, length 6</text>
  <rect x="18" y="69" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="32.0" y="85.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="46" y="69" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="60.0" y="85.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="74" y="69" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="88.0" y="85.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">O</text>
  <rect x="102" y="69" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="116.0" y="85.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="130" y="69" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="144.0" y="85.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <rect x="158" y="69" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="172.0" y="85.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <rect x="186" y="69" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="85.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">O</text>
  <rect x="214" y="69" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="228.0" y="85.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="242" y="69" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="256.0" y="85.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <rect x="270" y="69" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="284.0" y="85.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="298" y="69" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="312.0" y="85.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="326" y="69" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="340.0" y="85.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">N</text>
  <rect x="354" y="69" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="368.0" y="85.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="18" y="118" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">right = 10: shrunk to CODEBA, length 6</text>
  <rect x="18" y="125" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="32.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="46" y="125" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="60.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="74" y="125" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="88.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">O</text>
  <rect x="102" y="125" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="116.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="130" y="125" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="144.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <rect x="158" y="125" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="172.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <rect x="186" y="125" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">O</text>
  <rect x="214" y="125" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="228.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="242" y="125" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="256.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <rect x="270" y="125" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="284.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="298" y="125" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="312.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="326" y="125" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="340.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">N</text>
  <rect x="354" y="125" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="368.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="18" y="174" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">right = 12: shrunk to BANC, length 4, best</text>
  <rect x="18" y="181" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="32.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="46" y="181" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="60.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="74" y="181" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="88.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">O</text>
  <rect x="102" y="181" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="116.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="130" y="181" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="144.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <rect x="158" y="181" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="172.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <rect x="186" y="181" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="200.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">O</text>
  <rect x="214" y="181" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="228.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="242" y="181" width="28" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="256.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <rect x="270" y="181" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="284.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="298" y="181" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="312.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="326" y="181" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="340.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">N</text>
  <rect x="354" y="181" width="28" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="368.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="200" y="230" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">formed rises when a count first reaches what t needs,</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">and falls when it drops below. Extra copies change nothing.</text>
</svg>
```

The trap: incrementing `formed` only when the window count *first reaches* the required count (not when it exceeds). Decrementing `formed` only when the window count *drops below* the required count. Get those off-by-one comparisons right and the rest follows.

### Q4. The "at most K = exactly K via subtraction" trick — when do you use it?

For problems like "Subarrays with K Different Integers" (LeetCode 992), the "exactly K" variant doesn't fit cleanly into a sliding window because the count of distinct chars isn't monotonically increasing or decreasing as you extend. The trick: `exactly(K) = atMost(K) - atMost(K-1)`. Each `atMost(X)` is a standard sliding window. Total still O(N) (two passes). This converts a hard problem into two easy ones — recognise the signal "exactly K [some count]" on a contiguous subarray and reach for it.

### Q5. Walk me through "smallest subarray with sum ≥ S" (expand-to-satisfy).

```python
def min_subarray_sum(nums, s):
    left = 0
    total = 0
    best = float('inf')
    for right, x in enumerate(nums):
        total += x
        while total >= s:
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return best if best != float('inf') else 0
```

Same shape as the "at most K" template but flipped: extend until condition holds, then shrink while it still holds, recording the minimum length. Note this assumes positive numbers — with negatives the running sum isn't monotonic and you need a different approach (deque + prefix sum). O(N) amortised.

### Q6. Senior interview angle: when does sliding window break, and what's the fallback?

Sliding window breaks when the condition is **non-monotonic in window size** or when the array contains **negative numbers** in a sum-based problem. Example: "longest subarray with sum equal to K" — adding more elements can either increase or decrease the sum (with negatives), so shrinking from the left isn't guaranteed to restore feasibility. Fallback: **prefix sum + hash map**. Compute `prefix[i]`, store each prefix in a map (or set), check if `prefix[i] - K` was seen earlier. Same O(N) but doesn't rely on monotonicity. Another fallback for max/min over a fixed window: monotonic deque. The interviewer is testing whether you know sliding window has limits, not just that you know it.

### Worked LeetCode mappings

**LeetCode 209, Minimum Size Subarray Sum** — find the shortest contiguous subarray whose sum is `≥ target`, all values positive. Signals: "minimal length" + "subarray" (contiguous) + a threshold over **positive** numbers, so widening can only raise the sum. Therefore: expand-to-satisfy window. Approach: add `nums[right]`; while `total ≥ target`, record `right - left + 1` and subtract `nums[left]` as `left` advances. `O(n)` time, `O(1)` space. Allow negatives and the pattern dies — that variant needs prefix sums plus a monotonic deque.

**LeetCode 567, Permutation in String** — does any permutation of `s1` appear as a substring of `s2`? Signals: "permutation" pins the length to `len(s1)`, "substring" makes it contiguous, and the alphabet is 26 letters. Therefore: **fixed-size** window over a count array. Approach: build the target counts, slide a window of exactly `len(s1)`, add the entering character and remove the leaving one, and keep a `matches` counter so the comparison is `O(1)` rather than re-scanning 26 slots each step. `O(n)` time, `O(1)` space.

**LeetCode 424, Longest Repeating Character Replacement** — longest substring you can make uniform using at most `k` replacements. Signals: "longest" + "substring" + an explicit budget `k` that only tightens as the window widens. Therefore: variable window, shrink while invalid. Approach: the window is valid when `windowLength - maxFreq` is `≤ k`, where `maxFreq` is the most common character's count inside the window; grow `right`, shrink `left` while the test fails, track the best length. The subtlety that trips people: `maxFreq` need not be recomputed on shrink, because a stale-high `maxFreq` can only keep the window at a length already achieved, never make it longer, and the answer is a maximum. `O(n)` time, `O(26)` space.

**LeetCode 76, Minimum Window Substring** — smallest substring of `s` containing every character of `t` with the right multiplicities. Signals: "minimum window" + "contains all of" → shrink-while-valid. Therefore: variable window with a required/formed counter. Approach: expand until `formed == required`, then shrink from the left while the window still satisfies, recording the minimum. The trap is comparing whole maps for equality: extra copies of a needed character are harmless, so compare per-character counts and bump `formed` only on the exact tick from `count - 1` to `count`. `O(|s| + |t|)` time, `O(alphabet)` space.

**Where the implementation lives** — the Algorithms primer's *Prefix Sums, Difference Arrays & Range Techniques* topic has the commented reference implementation and complexity derivation.

---

## Prefix Sum

### Summary

**What this topic covers**

The pattern for "range sum query / subarray with property" problems — converting per-query O(N) range scans into O(1) lookups via cumulative sums. Five sub-patterns live here: (1) **cumulative sum array** — `prefix[i] = sum(nums[:i])`, range sum `[l, r]` = `prefix[r+1] - prefix[l]`; (2) **prefix sum + hash map** — the killer variant for "subarray sum equals K", stores `prefix_value → count`, the most important variation in the family; (3) **2D prefix sum** — for matrix range queries, `prefix[i][j] = sum of submatrix [0..i][0..j]`; (4) **difference array** — the inverse, for "increment range [l, r] by v" operations in O(1) per update with O(N) integration at the end; (5) **prefix XOR** — same trick as prefix sum but with XOR for "subarray XOR equals K" problems. The 6 questions cover the templates, the `{0: 1}` seed trap, the inclusive/exclusive bounds discipline, and the bridge to segment trees when the array is mutable.

**Mental model**

Prefix sum is the **arithmetic precomputation** that makes range queries O(1). The cumulative-sum array exploits the fact that `sum(nums[l..r]) = sum(nums[0..r]) - sum(nums[0..l-1])` — once you have the cumulative array, every range sum is one subtraction. The killer extension is **prefix sum + hash map**: if you're looking for subarrays summing to K, it's equivalent to finding two prefix sums that differ by K, which is a Two-Sum problem on the prefix array — one pass with a hash map gives O(N) total. The dual concept is the **difference array**: instead of computing cumulative sums forward, you encode "increment range [l, r] by v" as `diff[l] += v; diff[r+1] -= v`; integrating with a running sum at the end materialises the actual values. This is the right pattern when you have many range updates and one final query — flips the cost structure of prefix sum. Both ideas extend to 2D matrices, where the inclusion-exclusion formula `prefix[i][j] = nums[i][j] + prefix[i-1][j] + prefix[i][j-1] - prefix[i-1][j-1]` handles the overlap. And the trick generalises beyond sums: prefix XOR for XOR queries, prefix product for product queries (with division-handling caveats).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 286" role="img" aria-label="Running total 0 1 3 4 7 8 drawn as steps; two totals that differ by 4 mark a subarray that sums to 4" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Subarray sum K = two totals K apart</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="50,206 50,50"/>
  <path fill="currentColor" fill-opacity=".8" d="M50,42L54.5,50L45.5,50Z"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="50,206 348,206"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="60,196 102,196"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="81" y="190" text-anchor="middle">0</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="108,180 150,180"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="129" y="174" text-anchor="middle">1</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="156,148 198,148"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="177" y="142" text-anchor="middle">3</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="204,132 246,132"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="225" y="126" text-anchor="middle">4</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="252,84 294,84"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="273" y="78" text-anchor="middle">7</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="300,68 342,68"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="321" y="62" text-anchor="middle">8</text>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="198,148 352,148"/>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="294,84 352,84"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="348,116 348,139"/>
  <path fill="var(--accent)" d="M348,147L343.5,139L352.5,139Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="348,116 348,93"/>
  <path fill="var(--accent)" d="M348,85L352.5,93L343.5,93Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="356" y="120" text-anchor="start">K = 4</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="52" y="40" text-anchor="middle">total</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="20" y="232" text-anchor="start">nums</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="103" y="214" width="48" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="127" y="232.3" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="151" y="214" width="48" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="175" y="232.3" text-anchor="middle">2</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="199" y="214" width="48" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="223" y="232.3" text-anchor="middle">1</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="247" y="214" width="48" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="271" y="232.3" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="295" y="214" width="48" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="319" y="232.3" text-anchor="middle">1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="262" text-anchor="middle">At total 7, look up 7 - 4 = 3 in the map: seen once.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="277" text-anchor="middle">The 1 and 3 in between sum to 4.</text>
</svg>
```

**Key terms**

- **Cumulative sum array** — `prefix[i] = nums[0] + nums[1] + ... + nums[i-1]`; length N+1 with `prefix[0] = 0`.
- **Range sum** — `sum(nums[l..r]) = prefix[r+1] - prefix[l]`; inclusive of both ends.
- **Prefix sum + hash map** — for "subarray sum equals K"; store `prefix_value → count` seen so far.
- **`{0: 1}` seed** — initialise the hash map with `{0: 1}` to handle subarrays starting at index 0.
- **2D prefix sum** — `prefix[i][j] = sum of submatrix [0..i][0..j]`; uses inclusion-exclusion to build.
- **Range sum 2D query** — `sum(r1, c1, r2, c2) = prefix[r2+1][c2+1] - prefix[r1][c2+1] - prefix[r2+1][c1] + prefix[r1][c1]`.
- **Difference array** — encodes range updates; `diff[l] += v; diff[r+1] -= v`; integrate to materialise.
- **Prefix XOR** — same as prefix sum but with XOR; "subarray XOR equals K" uses the same hash-map trick.
- **Prefix modulo** — `prefix[i] % K` for "subarray sum divisible by K" or "continuous subarray sum is multiple of K".
- **Static vs mutable** — prefix sum is for static arrays; for mutable arrays, switch to segment tree or Fenwick tree.

**Why interviewers ask this**

Three signals. (1) **Recognising "range" or "subarray" + "sum / count / property"** — the hash-map variant is one of the most common medium problems, and senior candidates spot it from the keyword "subarray sum equals K". (2) **Hash-map seed discipline** — the `{0: 1}` initialisation is the off-by-one trap that catches juniors. Without it, the subarray starting at index 0 isn't counted. Naming this trap out loud is the senior tell. (3) **Bridge to segment trees / Fenwick** — the senior follow-up is "what if the array changes between queries?" — that's the cue to introduce segment tree or Fenwick tree (binary indexed tree). Knowing when prefix sum is enough and when it isn't is exactly the staff-level boundary call.

**Common confusions**

- "Range sum is `prefix[r] - prefix[l]`" — depends on whether prefix is 0-indexed or 1-indexed and whether ends are inclusive. Pick one convention and stick to it.
- "I don't need the `{0: 1}` seed" — you do, for subarrays starting at index 0.
- "Prefix sum works on a stream" — only if you don't need range queries on past windows; otherwise you need to store the prefix array.
- "2D prefix sum is just nested 1D" — no, the build step uses inclusion-exclusion to avoid double-counting.
- "Difference array is just for updates" — it's the dual of prefix sum; updates are O(1), final materialisation is O(N). Useful when updates >> queries.
- "Prefix XOR doesn't work the same way" — it does, because XOR is its own inverse: `prefix[r] ^ prefix[l-1]` gives the XOR of nums[l..r].

**What follows from this topic**

Prefix sum is the gateway to **Segment Trees** and **Fenwick Trees** (when the array is mutable), which are advanced topics in the Less-Common section. It pairs naturally with hash maps (the Two-Sum-on-prefix variant), and it's the canonical preprocessing step for problems like Range Sum Query Immutable and Range Sum Query 2D Immutable. The difference-array variant is the foundation of sweep-line algorithms (Q22, Intervals) — same idea (start +1, end -1, integrate) generalises to "max concurrent meetings" and "min arrows to burst balloons". If you see "many range queries on static data" or "many range updates with one final query", prefix-sum thinking should be the first move.

### Recognition — signals that map to this pattern

- **Keyword phrases** — "**sum of the subarray between `left` and `right`**" plus "**multiple queries**" is the giveaway: repeated range questions over data that never changes is exactly what precomputation is for. "**How many subarrays sum to `k`**" means counting, not finding, so you need every prefix seen so far in a hash map rather than a scanning window. "**Divisible by `k`**" / "**multiple of `k`**" swaps equality for congruence — key on `prefix % k`, not `prefix`. "**XOR of the subarray**" is the same trick with XOR's self-inverse property. "**Increment every element in `[l, r]`**" repeated many times, then "**return the final array**", is the difference array, prefix sum run backwards. "**Submatrix**" or "**rectangle sum**" means the 2D build with inclusion-exclusion.
- **Input shape** — a **static** 1D array (or a matrix, or a list of `(start, end, value)` range updates). Values may be negative — that is the point, and it is what kills the alternatives. No sortedness required; the array is read-only for the lifetime of the queries.
- **Objective verbs** — "count subarrays with…", "answer `q` range-sum queries", "return the running/cumulative total", "apply `q` range updates then report", "find the shortest/longest subarray summing to `k`", "sum this rectangle".
- **Constraint clues** — `n ≤ 10⁵` with `q ≤ 10⁵` queries rules out `O(n·q)` and demands `O(n + q)` — precompute once, answer in `O(1)`. A matrix up to `200 × 200` with `10⁴` queries points at the 2D variant. Explicitly stating that values can be negative (`-10⁴ ≤ nums[i] ≤ 10⁴`) is the strongest single hint: it is the constraint that forbids sliding window.
- **Disambiguators**
  - **Prefix sum + hash map vs sliding window** — can values be negative? If yes, prefix sum. A window only works when growing it moves the sum monotonically; with negatives, shrinking `left` can *increase* the sum, so the two-pointer invariant collapses. Positive-only "subarray sums to `k`" is a window; mixed-sign is prefix sum.
  - **Prefix sum vs Fenwick / segment tree** — does the array change between queries? Static → prefix sum, `O(1)` queries and no code. Point updates interleaved with range queries → Fenwick tree, `O(log n)` both. You pay `log n` only to buy mutability, so don't pay it for free.
  - **Prefix sum vs difference array** — count the updates against the reads. Many reads over fixed data → prefix sum (build once, read `O(1)`). Many range *writes* then one read → difference array (write `O(1)`, integrate once at the end). They are duals; picking the wrong one flips your complexity from `O(n + q)` to `O(n·q)`.
  - **Prefix hash map vs Two Sum hashing** — if the target is a pair of *elements*, that is plain hashing. If it is a pair of *cumulative boundaries*, it is prefix sum — which is literally Two Sum run over the prefix array.
- **Anti-signals** — "maximum subarray sum" with no target value is Kadane, not prefix sum (though prefix-min tracking also solves it). "Sum of any `k` elements" without contiguity is sorting or a heap — prefix sum only ever describes *contiguous* ranges. "Range minimum query" is not prefix sum: min has no inverse, so you cannot subtract two prefixes — use a sparse table or segment tree.

### Q1. Walk me through "subarray sum equals K" with a hash map.

```python
def subarray_sum(nums, k):
    count = 0
    prefix = 0
    seen = {0: 1}  # seed
    for num in nums:
        prefix += num
        count += seen.get(prefix - k, 0)
        seen[prefix] = seen.get(prefix, 0) + 1
    return count
```

For each prefix sum, check how many earlier prefix sums equal `prefix - k`; that count is the number of subarrays ending here that sum to K. The `{0: 1}` seed handles subarrays starting at index 0 — without it, `prefix == k` at the first match wouldn't count. O(N) time, O(N) space. This trick generalises: "subarray XOR equals K" uses `prefix ^ k`, "subarray sum divisible by K" uses `prefix % k`.

### Q2. Why does `{0: 1}` matter — give a failing example without it.

Take `nums = [3, 1, 2]`, `k = 3`. The subarray `[3]` (just the first element) sums to 3. Without the seed, after the first iteration `prefix = 3` and we look up `seen.get(0, 0) = 0` — miss. With the seed, `seen.get(0, 0) = 1` — hit, count incremented. The seed encodes "the empty prefix has sum 0, and there's one such prefix" — without it, you miss every subarray that starts at index 0.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 232" role="img" aria-label="Prefix sums of 3, 1, 2 with the two pairs that differ by 3, one of which needs the empty prefix" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">The seed is the prefix before index 0</text>
  <text x="8" y="77" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">nums</text>
  <rect x="74" y="60" width="76" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="112.0" y="77.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="162" y="60" width="76" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="77.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="250" y="60" width="76" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="288.0" y="77.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="8" y="124" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">prefix</text>
  <circle cx="68" cy="120" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="68" y="124.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <circle cx="156" cy="120" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="156" y="124.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="244" cy="120" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="244" y="124.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="332" cy="120" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="332" y="124.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="68" y="45" text-anchor="middle" font-size="11.5" fill="var(--accent)">empty prefix</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-dasharray="5 4" points="68.0,50.0 68.0,99.0"/>
  <path d="M68.0,106.0L64.0,99.0L72.0,99.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="68.0,134.0 68.0,154.0 152.0,154.0 152.0,140.0"/>
  <path d="M152.0,133.0L156.0,140.0L148.0,140.0Z" fill="var(--accent)"/>
  <text x="110" y="170" text-anchor="middle" font-size="11.5" fill="var(--accent)">3 − 0 = 3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="160.0,133.0 160.0,154.0 332.0,154.0 332.0,141.0"/>
  <path d="M332.0,134.0L336.0,141.0L328.0,141.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="244.0" y="170" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6 − 3 = 3</text>
  <text x="200" y="200" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">k = 3. With {0: 1} the count is 2: [3] and [1, 2].</text>
  <text x="200" y="217" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Without it the count is 1: [3] starts at index 0 and is missed.</text>
</svg>
```

### Q3. Walk me through 2D prefix sum.

Build:
```python
def build_2d_prefix(matrix):
    rows, cols = len(matrix), len(matrix[0])
    prefix = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(rows):
        for c in range(cols):
            prefix[r+1][c+1] = (matrix[r][c]
                                + prefix[r][c+1]
                                + prefix[r+1][c]
                                - prefix[r][c])
    return prefix
```

Query `sum(r1, c1, r2, c2)` (inclusive, 0-indexed):
```python
def query(prefix, r1, c1, r2, c2):
    return (prefix[r2+1][c2+1]
            - prefix[r1][c2+1]
            - prefix[r2+1][c1]
            + prefix[r1][c1])
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" role="img" aria-label="A four by four matrix with a query rectangle, and the four prefix rectangles that combine to give its sum" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A rectangle sum from four prefix sums</text>
  <rect x="148" y="30" width="26" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="161.0" y="47.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="174" y="30" width="26" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="187.0" y="47.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="200" y="30" width="26" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="213.0" y="47.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="226" y="30" width="26" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="239.0" y="47.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="148" y="56" width="26" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="161.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="174" y="56" width="26" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="187.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="200" y="56" width="26" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="213.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="226" y="56" width="26" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="239.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="148" y="82" width="26" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="161.0" y="99.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="174" y="82" width="26" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="187.0" y="99.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="200" y="82" width="26" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="213.0" y="99.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="226" y="82" width="26" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="239.0" y="99.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="148" y="108" width="26" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="161.0" y="125.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="174" y="108" width="26" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="187.0" y="125.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="200" y="108" width="26" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="213.0" y="125.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="226" y="108" width="26" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="239.0" y="125.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="262" y="74" text-anchor="start" font-size="11.5" fill="var(--accent)">query (1, 1, 2, 2)</text>
  <text x="262" y="92" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">sum = 7</text>
  <rect x="26" y="156" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="41" y="156" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="56" y="156" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="71" y="156" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="26" y="171" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="41" y="171" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="56" y="171" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="71" y="171" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="26" y="186" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="41" y="186" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="56" y="186" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="71" y="186" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="26" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="41" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="56" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="71" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="56" y="234" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">whole: 16</text>
  <rect x="124" y="156" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="139" y="156" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="154" y="156" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="169" y="156" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="124" y="171" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="139" y="171" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="154" y="171" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="169" y="171" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="124" y="186" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="139" y="186" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="154" y="186" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="169" y="186" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="124" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="139" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="154" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="169" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="154" y="234" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">top: 3</text>
  <text x="105" y="191" text-anchor="middle" font-size="18" font-weight="600" fill="currentColor">−</text>
  <rect x="222" y="156" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="237" y="156" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="252" y="156" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="267" y="156" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="222" y="171" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="237" y="171" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="252" y="171" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="267" y="171" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="222" y="186" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="237" y="186" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="252" y="186" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="267" y="186" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="222" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="237" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="252" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="267" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="252" y="234" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">left: 7</text>
  <text x="203" y="191" text-anchor="middle" font-size="18" font-weight="600" fill="currentColor">−</text>
  <rect x="320" y="156" width="15" height="15" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="335" y="156" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="350" y="156" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="365" y="156" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="320" y="171" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="335" y="171" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="350" y="171" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="365" y="171" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="320" y="186" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="335" y="186" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="350" y="186" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="365" y="186" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="320" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="335" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="350" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="365" y="201" width="15" height="15" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="350" y="234" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">corner: 1</text>
  <text x="301" y="191" text-anchor="middle" font-size="18" font-weight="600" fill="currentColor">+</text>
  <text x="200" y="256" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">16 − 3 − 7 + 1 = 7</text>
  <text x="200" y="273" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The corner was subtracted twice, so add it back once.</text>
</svg>
```

The inclusion-exclusion: subtract the top rectangle, subtract the left rectangle, add back the doubly-subtracted top-left corner. O(rows·cols) build, O(1) per query.

### Q4. Walk me through the difference array trick.

When you have many range updates "increment nums[l..r] by v" and one final read of the whole array, naive O(N) per update gives O(N·Q). Difference array gives O(1) per update + O(N) final integration.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="A difference array after two range updates and the running sum that recovers the final array" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Two writes per update, one sweep at the end</text>
  <text x="144" y="42" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="180" y="42" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="216" y="42" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="252" y="42" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="288" y="42" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="324" y="42" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="360" y="42" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="10" y="42" text-anchor="start" font-size="10.5" fill="currentColor" fill-opacity=".85">index</text>
  <text x="10" y="62" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">add 2 to 1..3</text>
  <text x="10" y="77" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">diff</text>
  <rect x="126" y="50" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="144.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="162" y="50" width="36" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="180.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">+2</text>
  <rect x="198" y="50" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="216.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="234" y="50" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="252.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="270" y="50" width="36" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="288.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">−2</text>
  <rect x="306" y="50" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="324.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="342" y="50" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="360.0" y="68.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="10" y="108" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">add 3 to 2..5</text>
  <text x="10" y="123" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">diff</text>
  <rect x="126" y="96" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="144.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="162" y="96" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="180.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">+2</text>
  <rect x="198" y="96" width="36" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="216.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">+3</text>
  <rect x="234" y="96" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="252.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="270" y="96" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="288.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">−2</text>
  <rect x="306" y="96" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="324.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="342" y="96" width="36" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="360.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">−3</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="126.0,157.0 335.0,157.0"/>
  <path d="M342.0,157.0L335.0,161.0L335.0,153.0Z" fill="var(--accent)"/>
  <text x="10" y="161" text-anchor="start" font-size="11.5" fill="var(--accent)">running sum</text>
  <text x="10" y="190" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">final nums</text>
  <rect x="126" y="172" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="144.0" y="190.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="162" y="172" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="180.0" y="190.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="198" y="172" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="216.0" y="190.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="234" y="172" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="252.0" y="190.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="270" y="172" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="288.0" y="190.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="306" y="172" width="36" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="324.0" y="190.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="200" y="224" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">+v at l switches the increment on, −v at r + 1 switches it off.</text>
  <text x="200" y="241" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Q updates cost O(Q), the sweep costs O(N).</text>
</svg>
```

```python
def apply_range_updates(n, updates):
    diff = [0] * (n + 1)
    for l, r, v in updates:
        diff[l] += v
        diff[r + 1] -= v
    nums = [0] * n
    running = 0
    for i in range(n):
        running += diff[i]
        nums[i] = running
    return nums
```

Total: O(Q + N) instead of O(N·Q). The senior application is sweep-line: encode "meeting starts at L, ends at R" as `diff[L] += 1, diff[R] -= 1`, integrate to get concurrent count at each time, take the max — gives Meeting Rooms II in O(N log N) sort + O(N) sweep.

### Q5. What's the trap with "subarray sum divisible by K"?

You can't just use `prefix - k` because divisibility isn't equality. Store `prefix % K` in the hash map; two prefixes with the same remainder differ by a multiple of K, so the subarray between them sums to a multiple of K. Trap: negative numbers give negative remainders in Java and C++ (not in Python, where `%` takes the sign of the divisor). Use `((prefix % k) + k) % k` to normalise. Same `{0: 1}` seed for subarrays starting at index 0.

```python
def subarrays_div_by_k(nums, k):
    count = 0
    prefix = 0
    seen = {0: 1}
    for num in nums:
        prefix += num
        r = ((prefix % k) + k) % k
        count += seen.get(r, 0)
        seen[r] = seen.get(r, 0) + 1
    return count
```

### Q6. Senior interview angle: when does prefix sum fall apart and what's the upgrade?

Prefix sum is **for static arrays**. The moment the array becomes mutable (point updates between range queries), every update would require recomputing the suffix of the prefix array — O(N) per update. The upgrade is **Fenwick tree (Binary Indexed Tree)** for range-sum + point-update, both O(log N). For more general operations (range min, range max, range GCD, range update with lazy propagation), **segment tree** is the answer, also O(log N) per op but more flexible. The interviewer signal: "what if the array changes?" → "Fenwick or segment tree, depending on operation". Stating that progression is the staff-level move.

### Worked LeetCode mappings

> **LeetCode 303, Range Sum Query - Immutable** — build a structure that answers `sumRange(left, right)` for a fixed array. Signals: the class name says *Immutable*, the array never changes, and the constraints promise up to `10⁴` calls. Therefore: the plain cumulative-sum array. Approach: in the constructor build `prefix` of length `n + 1` with `prefix[0] = 0` and `prefix[i+1] = prefix[i] + nums[i]`; each query returns `prefix[right+1] - prefix[left]`. `O(n)` build, `O(1)` per query, `O(n)` space. The `n + 1` length is what removes the `left == 0` special case.

> **LeetCode 238, Product of Array Except Self** — for each index, return the product of everything else, without division and in `O(n)`. Signals: "except self" is a range query over *everything but one position*, and banning division bans the "total ÷ nums[i]" shortcut. Therefore: prefix and suffix accumulation, the same idea with `×` instead of `+`. Approach: one left-to-right pass writing the running prefix product into `answer[i]`, then one right-to-left pass multiplying in the running suffix product. `O(n)` time, `O(1)` extra space if the output array is not counted. This is the drill that teaches you the technique is about *invertible accumulation*, not about addition.

> **LeetCode 560, Subarray Sum Equals K** — count the contiguous subarrays summing to exactly `k`. Signals: "count" (not "find one"), "subarray" (contiguous), and constraints allowing `nums[i]` to be negative — so no sliding window. Therefore: prefix sum + hash map, i.e. Two Sum over the prefix array. Approach: walk the array keeping a running `prefix`; add `seen[prefix - k]` to the count, then increment `seen[prefix]`; seed `seen = {0: 1}` so subarrays starting at index 0 are counted. `O(n)` time, `O(n)` space. The seed is the single most-missed line in this problem.

> **LeetCode 974, Subarray Sums Divisible by K** — count the subarrays whose sum is a multiple of `k`. Signals: identical to 560 except the target is a congruence, not a value. Therefore: the same hash map keyed on `prefix % k`, because two prefixes sharing a remainder differ by a multiple of `k`. Approach: key on `((prefix % k) + k) % k` to normalise the negative remainders that Java and C++ produce, count `seen[r]` before incrementing it, and keep the `{0: 1}` seed. `O(n)` time, `O(k)` space — the map holds at most `k` distinct remainders, which is a nice tightening to volunteer.

**Where the implementation lives** — the Algorithms primer's *Prefix Sums, Difference Arrays & Range Techniques* topic has the commented reference implementation and complexity derivation.

---

## Monotonic Stack

### Summary

**What this topic covers**

The pattern for "next greater / previous smaller / nearest larger" problems and the family of histogram-rectangle problems that look like O(N²) but resolve to O(N). The core invariant: maintain a stack where values are monotonically increasing or decreasing; when a new element violates the invariant, pop — and the popped element's "next greater/smaller" is the current element. Four canonical applications: (1) **Next Greater Element** family — Daily Temperatures, Stock Span, Next Greater Element I/II; (2) **Histogram / rectangle problems** — Largest Rectangle in Histogram, Maximal Rectangle, Sum of Subarray Minimums; (3) **Lexicographic monotonic** — Remove K Digits, Smallest Subsequence of Distinct Characters; (4) **Trapping Rain Water** — solvable with monotonic stack as an alternative to two pointers. The 6 questions cover the canonical template, the variant for "previous" instead of "next", the circular-array trick, the contribution technique for Sum of Subarray Minimums, and the senior-level amortised analysis.

**Mental model**

Monotonic stack works on **"for each index, find the nearest index in some direction satisfying a comparison"** problems. The brute force is O(N²) — for each index, scan in the chosen direction. The stack trick: as you iterate, you maintain a stack of indices whose answers are *still unknown*. When you encounter a new element that resolves some pending question (i.e. it's the "next greater" for elements in the stack), you pop those elements and record the answer. The stack invariant — strictly decreasing for "next greater", strictly increasing for "next smaller" — is what guarantees that when you pop, the current element really is the nearest qualifying neighbour. The amortised analysis: each index is pushed once and popped at most once, so the total inner-loop work across the whole algorithm is O(N), even though it looks like nested loops. The deeper insight is that monotonic stack is the **algorithmic dual of the brute-force scan** — instead of scanning forward from each index, you let the new index "pull" the answer back to all the indices it resolves. For histogram problems, the trick is that for each bar `h[i]`, the largest rectangle containing it has width = (next smaller index) - (previous smaller index) - 1; once you can compute next-smaller and previous-smaller for each bar in O(N), the rectangle problem is O(N).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 256" role="img" aria-label="Values 6 5 3 2 4: the 2 and 3 wait on the stack until 4 arrives and resolves both, while 5 and 6 keep waiting" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Next greater: the new value answers</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="24" y="76" width="32" height="120" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="40" y="190" text-anchor="middle">6</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="66" y="96" width="32" height="100" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="82" y="190" text-anchor="middle">5</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="108" y="136" width="32" height="60" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="124" y="190" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="150" y="156" width="32" height="40" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="166" y="190" text-anchor="middle">2</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="192" y="116" width="32" height="80" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="208" y="190" text-anchor="middle">4</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="202,113 202,102 166,102 166,145"/>
  <path fill="var(--accent)" d="M166,153L161.5,145L170.5,145Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="212,113 212,90 124,90 124,125"/>
  <path fill="var(--accent)" d="M124,133L119.5,125L128.5,125Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="149.8" y="82" text-anchor="middle">4 answers both</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="240,40 240,200"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="318" y="58" text-anchor="middle">stack</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="286" y="68" width="64" height="26" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="318" y="85.1" text-anchor="middle">2</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="286" y="98" width="64" height="26" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="318" y="115.1" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="286" y="128" width="64" height="26" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="318" y="145.1" text-anchor="middle">5</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="286" y="158" width="64" height="26" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="318" y="175.1" text-anchor="middle">6</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="318" y="200" text-anchor="middle">4 pops 2, then 3;</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="318" y="215" text-anchor="middle">5 and 6 still wait</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="232" text-anchor="middle">Waiting values stay in decreasing order.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="247" text-anchor="middle">Each index is pushed once and popped at most once.</text>
</svg>
```

**Key terms**

- **Monotonic stack** — stack whose values (or values indexed by stack contents) are monotonic.
- **Next Greater Element (NGE)** — for each index, the value of the closest larger element to the right.
- **Next Smaller Element (NSE)** — closest smaller to the right; uses an increasing stack.
- **Previous Greater / Previous Smaller** — symmetric; iterate left-to-right but query the stack top before pushing.
- **Histogram rectangle** — for each bar, the largest rectangle containing it is bounded by the nearest smaller bars on each side.
- **Contribution technique** — for "sum over all subarrays of f(subarray)", compute each element's contribution = how many subarrays it's the min/max of.
- **Circular array** — for "next greater in circular array", iterate `2N` times with `i % N` and only push real indices into the stack on the first pass.
- **Lexicographic monotonic** — for "smallest result string" problems, pop characters that are bigger than the new one (subject to budget constraints).
- **Stack of indices vs values** — indices are usually more useful because they let you compute distances/widths.
- **Strict vs non-strict monotonic** — strict (`<`) vs non-strict (`<=`); the difference matters for "first equal vs first strictly greater" semantics.

**Why interviewers ask this**

Three signals. (1) **Pattern recognition on a hard-to-derive-from-scratch family** — Next Greater is the kind of pattern almost no one invents in an interview; recognising it from the keyword "next greater" or "stock span" is the test. Junior candidates implement O(N²); senior candidates write the stack template from memory. (2) **Amortised complexity reasoning** — Largest Rectangle in Histogram looks like O(N²) (outer loop over bars, inner while loop popping) but is actually O(N) because each index is pushed and popped at most once. Articulating this is the senior tell. (3) **Variant fluency** — circular arrays, "previous" instead of "next", strict vs non-strict, contribution technique. The interviewer pushes on variants to see whether you can adapt the template, not just memorise it. The Histogram → Maximal Rectangle escalation (per-row histogram across a binary matrix) is a senior-level reach.

**Common confusions**

- "Monotonic increasing stack means push values in increasing order" — no; it means *after every push and pop*, the stack contents are monotonic. The stack pops happen *during* the push.
- "Next greater needs a decreasing stack — that's backwards" — yes it's backwards: you keep candidates whose NGE hasn't been found yet, and they must be in decreasing order so the next-bigger element resolves all of them.
- "I need two passes for next-greater-and-previous-greater" — for symmetric problems you can; for problems where you need both per index, one pass with two stacks or two passes with one stack both work.
- "Stack-of-values is fine, I don't need indices" — usually you need indices for width/distance calculations; values alone work only for "what's the next greater value" without "at what index".
- "Histogram is too hard, I'll just brute force" — the template is short and very standard; not knowing it is a senior tell in the wrong direction.
- "Trapping Rain Water needs monotonic stack" — it's one valid approach; the two-pointer approach is shorter and O(1) space.

**What follows from this topic**

Monotonic stack is the close cousin of **Monotonic Deque** (next topic) — same idea but with O(1) access to both ends, used for sliding-window max/min. The amortised analysis here is the same idea that underpins Sliding Window (each element added and removed at most once). The "contribution technique" for Sum of Subarray Minimums recurs in many subarray-aggregate problems and pairs well with prefix-sum thinking. And the histogram-rectangle template is the building block for Maximal Rectangle (apply per-row to a binary matrix). If you can write the Next Greater template from memory and explain the amortised analysis, you've earned the pattern.

### Recognition — signals that map to this pattern

- **Keyword phrases** — "**next greater**", "**next smaller**", "**previous greater/smaller**", "**nearest larger to the right**" are the literal giveaways: each names a *directional nearest-neighbour comparison*, which is precisely what one monotonic pass resolves. "**How many days until a warmer temperature**" and "**stock span**" are the same query in disguise — a *distance* to the next qualifying element, so you stack indices rather than values. "**Largest rectangle**", "**maximal rectangle**", "**how much water is trapped**" mark the histogram family, where each bar's answer is fenced by its nearest smaller neighbour on each side. "**Lexicographically smallest after removing k**" is the lexicographic variant: pop a bigger character when a smaller one arrives, on a budget. "**Sum over all subarrays of the minimum**" is the contribution technique — each element's weight is (span left) × (span right), both spans from a stack.
- **Input shape** — a single flat array or string of comparable values, **unsorted**, where position matters and the answer at index `i` depends on the nearest index in one direction satisfying a comparison. Heights, temperatures, prices, digits. A binary matrix is the same shape once each row becomes a histogram of column heights. On *sorted* input the pattern is pointless — the nearest greater element is just the next one.
- **Objective verbs** — "find the next/previous …", "count days until …", "maximise the rectangle/area", "trap", "remove `k` to minimise", "sum over all subarrays of the min/max", "span of …".
- **Constraint clues** — `n ≤ 10⁵`–`10⁶` alongside an obvious `O(n²)` double loop is the classic setup: the bound kills brute force and demands `O(n)`. Value ranges rarely matter (nothing is sorted or bucketed) except for overflow — subarray-minimum sums need a modulus.
- **Disambiguators**
  - **Monotonic stack vs monotonic deque** — ask: *is the query anchored to a fixed window, or to "wherever the nearest qualifying element happens to be"?* A window of fixed size `k` needs eviction from the **front** as the window slides, so you need a deque; "next greater anywhere to the right" has no left boundary to evict, so a stack suffices. One-ended access ⇒ stack.
  - **Monotonic stack vs two pointers** — ask: *does each index need its own answer, or does the problem need one global answer?* Trapping Rain Water has a two-pointer solution because you only need the total; per-index next-greater has no two-pointer form because there is no monotone convergence to exploit. Per-index answers ⇒ stack; single aggregate over a converging pair ⇒ two pointers.
  - **Monotonic stack vs sorting or heap** — ask: *does the answer depend on the nearest qualifying element, or on rank?* "Next greater" is about **adjacency in index order**, and sorting destroys index order; "kth largest" is about rank and wants a heap. If reordering the input would change the answer, don't reorder it.
  - **Monotonic stack vs DP** — ask: *does the recurrence look back to the nearest index satisfying a predicate, or over all previous indices?* If a transition scans backwards for the nearest smaller/greater element, the stack replaces that inner loop and collapses `O(n²)` → `O(n)`; if it genuinely needs every previous state, it stays DP.
- **Anti-signals** — balanced parentheses and expression evaluation use a stack but **not a monotonic** one: nothing is ordered by value, so there is no invariant to maintain. "Maximum in every window of size `k`" reads like next-greater but is the deque pattern, because elements also leave from the left.

### Q1. Walk me through Next Greater Element.

```python
def next_greater_elements(nums):
    n = len(nums)
    result = [-1] * n
    stack = []  # stack of indices; values nums[stack[i]] are strictly decreasing
    for i in range(n):
        while stack and nums[stack[-1]] < nums[i]:
            result[stack.pop()] = nums[i]
        stack.append(i)
    return result
```

Walk through `[2, 1, 2, 4, 3]`:
- i=0, push 0. stack=[0]
- i=1, nums[1]=1 < nums[0]=2, push. stack=[0,1]
- i=2, nums[2]=2 > nums[1]=1, pop 1, result[1]=2. 2 == nums[0]=2, not strictly greater, push. stack=[0,2]
- i=3, nums[3]=4 > nums[2]=2, pop 2, result[2]=4. 4 > nums[0]=2, pop 0, result[0]=4. push. stack=[3]
- i=4, nums[4]=3 < 4, push. stack=[3,4]

result = [4, 2, 4, -1, -1]. Stack invariant: nums at stack indices are strictly decreasing (top is smallest).

### Q2. Walk me through Largest Rectangle in Histogram and the amortised O(N).

For each bar, the largest rectangle containing it spans from "previous smaller bar + 1" to "next smaller bar - 1". Compute these in one pass with a monotonic increasing stack.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 252" role="img" aria-label="A histogram whose largest rectangle is height 5 and width 2, bounded by a smaller bar on each side" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Each bar stretches to the nearest smaller bars</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="50.0,176.0 350.0,176.0"/>
  <rect x="58" y="134" width="44" height="42" fill="currentColor" fill-opacity="0.3"/>
  <text x="80" y="129" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="80" y="191" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <rect x="106" y="155" width="44" height="21" fill="currentColor" fill-opacity="0.3"/>
  <text x="128" y="150" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="128" y="191" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">1</text>
  <rect x="154" y="71" width="44" height="105" fill="currentColor" fill-opacity="0.3"/>
  <text x="176" y="66" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="176" y="191" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="202" y="50" width="44" height="126" fill="currentColor" fill-opacity="0.3"/>
  <text x="224" y="45" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="224" y="191" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="250" y="134" width="44" height="42" fill="currentColor" fill-opacity="0.3"/>
  <text x="272" y="129" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="272" y="191" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">4</text>
  <rect x="298" y="113" width="44" height="63" fill="currentColor" fill-opacity="0.3"/>
  <text x="320" y="108" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="320" y="191" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <rect x="152" y="71" width="96" height="105" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200" y="136" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5 × 2 = 10</text>
  <text x="128" y="120" text-anchor="middle" font-size="11" fill="var(--accent)">smaller</text>
  <text x="272" y="106" text-anchor="middle" font-size="11" fill="var(--accent)">smaller</text>
  <text x="200" y="214" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Bar 2 (height 5): smaller bars sit at index 1 and index 4.</text>
  <text x="200" y="231" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">width = i − stack[-1] − 1 = 4 − 1 − 1 = 2</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Both ends are known at the moment the bar is popped.</text>
</svg>
```

```python
def largest_rectangle(heights):
    stack = []  # increasing stack of indices
    best = 0
    heights = heights + [0]  # sentinel forces final pop
    for i, h in enumerate(heights):
        while stack and heights[stack[-1]] > h:
            top = stack.pop()
            # width: from (previous in stack + 1) to (i - 1), inclusive
            width = i if not stack else i - stack[-1] - 1
            best = max(best, heights[top] * width)
        stack.append(i)
    return best
```

Why O(N)? Each index is pushed exactly once and popped at most once across the whole algorithm. Total inner-loop work ≤ 2N. The sentinel `+ [0]` ensures everything left in the stack at the end gets popped (since 0 is smaller than any bar).

### Q3. Walk me through "Next Greater Element in a Circular Array".

Trick: iterate `2N` times, using `i % N` as the actual index. On the first pass push real indices, treating their NGE as unknown; on the second pass, only do the popping (the value comparison wraps around). Or, more idiomatically:

```python
def next_greater_circular(nums):
    n = len(nums)
    result = [-1] * n
    stack = []
    for i in range(2 * n):
        idx = i % n
        while stack and nums[stack[-1]] < nums[idx]:
            result[stack.pop()] = nums[idx]
        if i < n:
            stack.append(idx)
    return result
```

The `if i < n` guard prevents pushing indices on the second pass (they'd never resolve since we've already seen everything). O(N) — each index is pushed once and popped at most once.

### Q4. Walk me through the "contribution technique" for Sum of Subarray Minimums.

For each element `nums[i]`, count how many subarrays have `nums[i]` as their minimum. If that count is `C_i`, the answer is `sum(nums[i] * C_i)`. The count: let `L_i` = distance to previous strictly smaller element (or beginning), `R_i` = distance to next smaller-or-equal element (or end). Then `C_i = L_i * R_i`. Use monotonic stack to compute both in O(N).

```python
def sum_subarray_mins(nums):
    n = len(nums)
    MOD = 10**9 + 7
    # Previous less (strictly)
    pl = [-1] * n
    stack = []
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] >= x:
            stack.pop()
        if stack: pl[i] = stack[-1]
        stack.append(i)
    # Next less or equal (avoids double-counting equal mins)
    nl = [n] * n
    stack = []
    for i in range(n - 1, -1, -1):
        while stack and nums[stack[-1]] > nums[i]:
            stack.pop()
        if stack: nl[i] = stack[-1]
        stack.append(i)
    total = 0
    for i in range(n):
        total = (total + nums[i] * (i - pl[i]) * (nl[i] - i)) % MOD
    return total
```

The strict/non-strict asymmetry (`>=` on one side, `>` on the other) is what prevents double-counting when there are equal values — without it, a subarray with two equal mins would be counted twice. O(N).

### Q5. Walk me through Remove K Digits (lexicographic monotonic).

Goal: remove K digits from a number string to get the smallest possible remaining number. Greedy: scan left to right; whenever the new digit is smaller than the stack top, pop (subject to budget K). At the end, if K > 0, pop from the right.

```python
def remove_k_digits(num, k):
    stack = []
    for d in num:
        while stack and k > 0 and stack[-1] > d:
            stack.pop()
            k -= 1
        stack.append(d)
    # If we still have removals left, pop from the end
    while k > 0:
        stack.pop()
        k -= 1
    # Strip leading zeros
    return ''.join(stack).lstrip('0') or '0'
```

The intuition: at each position, removing a larger digit in favour of a smaller one to its right is locally optimal and (by an exchange argument) globally optimal. The stack enforces the monotonic-increasing prefix. O(N).

### Q6. Senior interview angle: why is Largest Rectangle in Histogram O(N) despite the nested-looking while loop?

Each index `i` is pushed onto the stack exactly once (when the outer loop reaches it) and popped at most once (either by some later index resolving it or by the sentinel at the end). The total number of pop operations across all outer iterations is therefore bounded by N. The total work in the while loop is O(N) summed over the whole algorithm. The outer loop is O(N). Total: O(N). This is **amortised analysis**: an individual iteration of the outer loop can do up to N pops, but they're "paid for" by earlier pushes. Articulating this — and naming "amortised" out loud — is what separates senior from junior. The same analysis applies to sliding window (each element added once, removed at most once) and to monotonic deque (next topic).

### Worked LeetCode mappings

**LeetCode 496, Next Greater Element I** — for each element of `nums1` (a subset of `nums2`), find its next greater element in `nums2`. Signals: the phrase "next greater element" is the pattern's own name, and the answer is per-index and position-dependent. Therefore: monotonic stack over `nums2`, plus a hash map from value → answer so the `nums1` lookups are `O(1)`. Approach: iterate `nums2` left to right holding a strictly **decreasing** stack of unresolved values; when `nums2[i]` exceeds the top, pop and record `top → nums2[i]`. Anything left on the stack has no next greater, so it maps to `-1`. `O(n + m)` time, `O(n)` space. This is the template problem — write it from memory.

**LeetCode 739, Daily Temperatures** — for each day, how many days until a warmer temperature. Signals: "how many days **until**" is a *distance* to the next qualifying element, not just its value, so you push **indices**, not temperatures. Therefore: the same decreasing stack, with `answer[popped] = i - popped`. Approach: one left-to-right pass; days still on the stack at the end keep their default `0`. `O(n)` time, `O(n)` space. The only delta from LeetCode 496 is storing indices — that substitution is the thing to internalise, because every width/distance variant depends on it.

**LeetCode 84, Largest Rectangle in Histogram** — the largest axis-aligned rectangle fitting under a bar chart. Signals: "largest rectangle" over heights, and the observation that the maximal rectangle **containing bar `i`** extends until it hits a strictly smaller bar on each side. Therefore: previous-smaller and next-smaller for every bar, which is a monotonic **increasing** stack. Approach: push indices while heights rise; on a drop, pop and score `height[top] × width`, where `width = i - stack[-1] - 1` (or `i` if the stack empties). Append a `0` sentinel so the stack drains. `O(n)` time, `O(n)` space. Say "amortised" out loud: the inner `while` looks nested but each index is pushed once and popped once, so total pops ≤ `n`.

**LeetCode 42, Trapping Rain Water** — total water trapped between bars. Signals: "trapped between" means each position is bounded by taller bars on both sides — the same two-sided-boundary structure as the histogram. Therefore: a decreasing stack that fills water **layer by layer**; every pop identifies a horizontal basin whose floor is the popped bar, whose walls are the new bar and the new stack top, and whose depth is `min(left, right) - floor`. `O(n)` time, `O(n)` space. Worth naming the alternative: converging two pointers solve it in `O(n)` time and `O(1)` space, so the stack is the *illustrative* answer here, not the optimal one — flagging that trade-off yourself is the senior move.

**Where the implementation lives** — the Algorithms primer's *Algorithmic Analysis & Recurrences* topic has the commented reference implementation and complexity derivation.

---

## Monotonic Deque

### Summary

**What this topic covers**

The pattern for "max or min in a sliding window of size K" problems — the cousin of monotonic stack with O(1) access to both ends. The deque maintains indices in monotonic order (decreasing values for window-max, increasing for window-min); the front is always the current window's extremum. Key applications: (1) **Sliding Window Maximum** — the canonical LeetCode hard; (2) **Shortest Subarray with Sum at Least K** — prefix-sum + monotonic deque, the hard variant that breaks pure sliding window because negatives make the sum non-monotonic; (3) **Constrained Subsequence Sum** — DP + monotonic deque, where the deque tracks the best `dp[j]` value within a window of K back-references; (4) **Jump Game VI** — same DP + deque trick for "max reachable score with jump ≤ K". The 5 questions cover the template, the eviction logic (front-of-deque expires when out of window), the prefix-sum-plus-deque combination, and the senior-level "why deque, not heap" question.

**Mental model**

A monotonic deque is a sliding window's *max/min query engine*. Whereas sliding window tracks a running aggregate (sum, count, distinct), monotonic deque tracks the **current window's extremum** with O(1) per element amortised. The key insight: when a new element enters the window, any older element smaller than it (for a window-max problem) is dominated forever — it can never be the window's max as long as the new element is in the window. So you pop them from the back. When the front-of-deque index falls out of the window (becomes < `i - K + 1`), you pop it from the front. The invariant: the deque always contains indices of the window's "still-contenders" in monotonically decreasing value order. The front is the current max. The amortised analysis is the same as monotonic stack — each index enters the deque once and leaves at most once, so total work is O(N) despite the inner while loops. The mental shift from monotonic stack is that you also need to evict the *front* (not just the back) when the window moves past it; that's the only difference, and it's why deque (double-ended) instead of stack (single-ended) is the right structure.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="Window of three over 8 6 4 5: the new 5 pops 4 from the back and 8 expires from the front, leaving 6 as the maximum" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Window max, K = 3: one step</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="98" y="63" text-anchor="end">nums</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="108" y="44" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="131" y="62.3" text-anchor="middle">8</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="154" y="44" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="177" y="62.3" text-anchor="middle">6</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="200" y="44" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="223" y="62.3" text-anchor="middle">4</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="246" y="44" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="269" y="62.3" text-anchor="middle">5</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="154,78 292,78"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="223" y="93" text-anchor="middle">window</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="98" y="129" text-anchor="end">before</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="108" y="110" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="131" y="128.3" text-anchor="middle">8</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="154" y="110" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="177" y="128.3" text-anchor="middle">6</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="200" y="110" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="223" y="128.3" text-anchor="middle">4</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="104" y="154" text-anchor="middle">8 left the window</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="250" y="154" text-anchor="middle">4 beaten by 5</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="177,142 177,166"/>
  <path fill="var(--accent)" d="M177,174L172.5,166L181.5,166Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="98" y="195" text-anchor="end">after</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="154" y="176" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="177" y="194.3" text-anchor="middle">6</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="200" y="176" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="223" y="194.3" text-anchor="middle">5</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="256" y="195" text-anchor="start">max = 6, the front</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="226" text-anchor="middle">Back: drop what the new value beats, for good.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="241" text-anchor="middle">Front: drop what has slid out of the window.</text>
</svg>
```

**Key terms**

- **Monotonic deque** — double-ended queue maintaining indices in monotonic order of values.
- **Window max** — front of decreasing-value deque is the current window's max.
- **Window min** — front of increasing-value deque is the current window's min.
- **Back eviction** — when a new element exceeds (or is below, for min) the back, pop from the back.
- **Front eviction** — when the front index falls outside the window (`< i - K + 1`), pop from the front.
- **Indices, not values** — deque stores indices so you can check window membership.
- **Prefix sum + deque** — for "shortest subarray with sum ≥ K" with negatives, deque holds prefix-sum indices in increasing order.
- **DP + deque** — for "best dp[j] within K back-references", deque speeds the inner max from O(K) to O(1) amortised.
- **Heap alternative** — heap also works for window max/min but costs O(N log K) instead of O(N); also can't evict by index directly.
- **Strict vs non-strict** — strict (`>`) keeps equal values; non-strict (`>=`) drops them. Matters for "first equal index" semantics.

**Why interviewers ask this**

Three signals. (1) **Senior pattern recognition** — Sliding Window Maximum is a LeetCode hard, but the monotonic-deque template is just 8 lines once you've seen it. A senior candidate writes it from memory; a junior candidate reaches for a heap or recomputes max for each window in O(NK). (2) **Amortised reasoning** — same as monotonic stack, naming "each index enters and leaves the deque at most once, so total O(N)" is the senior tell. (3) **Recognising when sliding window alone isn't enough** — for "shortest subarray with sum ≥ K" with negatives, naive sliding window fails because the sum isn't monotonic in window size. The fix is prefix sum + monotonic deque on prefix indices, which is hard to derive from scratch but trivial to recognise. The interviewer reaches for this problem to test whether you can compose patterns.

**Common confusions**

- "Monotonic deque is the same as monotonic stack" — same invariant, but deque needs O(1) front access for eviction-on-window-move; stack can't do that.
- "Heap is fine for sliding window max" — heap is O(N log K) and can't directly evict by index; deque is O(N) and supports the moving window cleanly.
- "I push values, not indices" — push indices; you need them to check window membership for front eviction.
- "Sliding window max needs to maintain sorted order" — only at the back. Inserting at the back may pop multiple elements; the deque ends up containing only "future contender" indices.
- "Prefix sum + sliding window solves shortest-subarray-sum-≥-K" — fails with negative numbers; you need the deque to track minimum prefix candidates.
- "Deque is just two stacks" — you can simulate it that way (Queue Using Two Stacks pattern), but Python's `collections.deque` is O(1) on both ends natively.

**What follows from this topic**

Monotonic deque pairs naturally with **Prefix Sum** for the shortest-subarray-sum problem and with **Dynamic Programming** for the constrained-DP family (Jump Game VI, Constrained Subsequence Sum). The amortised analysis here is the same recurring theme that links Sliding Window, Monotonic Stack, and Monotonic Deque — three patterns sharing one analytical move (each element processed at most twice across the whole algorithm). If you can write Sliding Window Maximum from memory and articulate why deque beats heap, you've earned this pattern.

### Recognition — signals that map to this pattern

- **Keyword phrases** — "the **maximum of each sliding window** of size `k`" is the pattern's own name in the wild: one extremum query per shift, and the windows overlap heavily, which is why a rescan wastes work. "Longest subarray such that **`max − min ≤ limit`**" names both extrema, so you run *two* deques side by side — decreasing for the max, increasing for the min. "Sum **at least `k`**" alongside "`nums[i]` may be **negative**" is the loudest phrase pair here: negatives make prefix sums non-monotone, which is exactly what breaks two-pointer sliding window. "Consecutive chosen indices differ by **at most `k`**" describes a DP recurrence whose inner term is a max over the last `k` states; the deque replaces that inner scan.
- **Input shape** — a 1-D array, or a prefix-sum array derived from one, plus a width `k`. Also a DP table where `dp[i]` reads only `dp[i-k] … dp[i-1]`. Access is left-to-right and only the last `k` indices matter, so it works on a stream. Not trees, grids, or graphs.
- **Objective verbs** — "report the max/min of every window", "longest subarray where the spread stays bounded", "shortest subarray with sum `≥ k`", "maximum score reachable with jumps of `≤ k`".
- **Constraint clues** — `n ≤ 10⁵` with `k` allowed up to `n` kills the `O(n·k)` rescan (`10¹⁰` operations). A heap's `O(n log k)` usually squeaks through, so the tell that `O(n)` is intended is `n` at `10⁵`–`10⁶` *plus* an explicit ask for the optimal bound. A range that includes negatives alone rules out plain sliding window for any sum-based objective.
- **Disambiguators**
  - *Deque vs sliding window*: ask "is the tracked quantity **reversible** on shrink?" A sum or count is undone by subtracting the departing element. An extremum is not — drop the max and you cannot recover the new one — so you must have kept the runner-up contenders, which is what the deque holds.
  - *Deque vs monotonic stack*: ask "does anything ever leave from the **left** end?" A stack evicts only by *domination* (next-greater-element, no window). A deque evicts by domination **and** by *age*; needing age-expiry is the whole justification for the second end.
  - *Deque vs heap*: ask "can I delete **by index** in `O(1)`?" A heap cannot, so it needs lazy deletion and costs `O(n log k)`. If the window advances by exactly one per step, the deque's amortised `O(1)` wins outright.
  - *Deque vs sparse table / segment tree*: ask "are the query ranges **sliding forward monotonically**?" Sliding → deque, `O(n)`. Arbitrary ranges on immutable data → sparse table. Mutable array → segment tree.
  - *Deque vs two-pointer prefix sums*: ask "are all values **positive**?" Positive means the window sum grows monotonically with width, so two pointers suffices. One negative destroys that monotonicity and hands the problem to the deque.
- **Anti-signals** — "maximum of the entire array" is one pass, no structure. "**k-th largest** in each window" is *not* deque-able: the deque exposes only the extremum, so use two heaps or an ordered multiset. "Next greater element" with no window bound is monotonic stack — no front eviction exists. A subsequence problem with **no** adjacency bound has no window, so it is plain DP or a heap. A sum-based window on strictly positive values is ordinary sliding window; a deque there is over-engineering.

### Q1. Walk me through Sliding Window Maximum.

```python
from collections import deque

def max_sliding_window(nums, k):
    dq = deque()  # indices; nums[dq[0]] is current window max
    result = []
    for i, x in enumerate(nums):
        # Evict expired front
        while dq and dq[0] <= i - k:
            dq.popleft()
        # Evict dominated back
        while dq and nums[dq[-1]] < x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            result.append(nums[dq[0]])
    return result
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" role="img" aria-label="The window of three, the deque of values and the maximum at each index" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Window maximum: the front of the deque</text>
  <text x="118" y="40" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">window, k = 3</text>
  <text x="240" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">deque</text>
  <text x="350" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">max</text>
  <rect x="14" y="48" width="26" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="27.0" y="62.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">1</text>
  <text x="53" y="62" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="79" y="62" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">−1</text>
  <text x="105" y="62" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">−3</text>
  <text x="131" y="62" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="157" y="62" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="183" y="62" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="209" y="62" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="240" y="48" width="28" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="254.0" y="62.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">1</text>
  <text x="364" y="62" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">not full</text>
  <rect x="14" y="72" width="26" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="27.0" y="86.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">1</text>
  <rect x="40" y="72" width="26" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="53.0" y="86.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3</text>
  <text x="79" y="86" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">−1</text>
  <text x="105" y="86" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">−3</text>
  <text x="131" y="86" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="157" y="86" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="183" y="86" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="209" y="86" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="240" y="72" width="28" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="254.0" y="86.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3</text>
  <text x="364" y="86" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">not full</text>
  <rect x="14" y="96" width="26" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="27.0" y="110.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">1</text>
  <rect x="40" y="96" width="26" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="53.0" y="110.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3</text>
  <rect x="66" y="96" width="26" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="79.0" y="110.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">−1</text>
  <text x="105" y="110" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">−3</text>
  <text x="131" y="110" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="157" y="110" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="183" y="110" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="209" y="110" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="240" y="96" width="28" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="254.0" y="110.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3</text>
  <rect x="268" y="96" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="282.0" y="110.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">−1</text>
  <text x="364" y="110" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="27" y="134" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="40" y="120" width="26" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="53.0" y="134.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3</text>
  <rect x="66" y="120" width="26" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="79.0" y="134.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">−1</text>
  <rect x="92" y="120" width="26" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="105.0" y="134.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">−3</text>
  <text x="131" y="134" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="157" y="134" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="183" y="134" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="209" y="134" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="240" y="120" width="28" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="254.0" y="134.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3</text>
  <rect x="268" y="120" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="282.0" y="134.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">−1</text>
  <rect x="296" y="120" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="310.0" y="134.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">−3</text>
  <text x="364" y="134" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="27" y="158" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="53" y="158" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="66" y="144" width="26" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="79.0" y="158.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">−1</text>
  <rect x="92" y="144" width="26" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="105.0" y="158.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">−3</text>
  <rect x="118" y="144" width="26" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="131.0" y="158.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">5</text>
  <text x="157" y="158" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="183" y="158" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="209" y="158" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="240" y="144" width="28" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="254.0" y="158.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">5</text>
  <text x="364" y="158" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="27" y="182" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="53" y="182" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="79" y="182" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">−1</text>
  <rect x="92" y="168" width="26" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="105.0" y="182.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">−3</text>
  <rect x="118" y="168" width="26" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="131.0" y="182.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">5</text>
  <rect x="144" y="168" width="26" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="157.0" y="182.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3</text>
  <text x="183" y="182" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="209" y="182" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="240" y="168" width="28" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="254.0" y="182.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">5</text>
  <rect x="268" y="168" width="28" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="282.0" y="182.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3</text>
  <text x="364" y="182" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="27" y="206" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="53" y="206" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="79" y="206" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">−1</text>
  <text x="105" y="206" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">−3</text>
  <rect x="118" y="192" width="26" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="131.0" y="206.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">5</text>
  <rect x="144" y="192" width="26" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="157.0" y="206.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3</text>
  <rect x="170" y="192" width="26" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="183.0" y="206.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">6</text>
  <text x="209" y="206" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="240" y="192" width="28" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="254.0" y="206.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">6</text>
  <text x="364" y="206" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="27" y="230" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="53" y="230" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="79" y="230" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">−1</text>
  <text x="105" y="230" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">−3</text>
  <text x="131" y="230" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".85">5</text>
  <rect x="144" y="216" width="26" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="157.0" y="230.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3</text>
  <rect x="170" y="216" width="26" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="183.0" y="230.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">6</text>
  <rect x="196" y="216" width="26" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="209.0" y="230.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">7</text>
  <rect x="240" y="216" width="28" height="20" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="254.0" y="230.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">7</text>
  <text x="364" y="230" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <text x="200" y="257" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A new value evicts smaller ones from the back: they can never</text>
  <text x="200" y="273" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">be the maximum again. The front leaves when it expires.</text>
</svg>
```

Two while loops: front-eviction (window slid past) and back-eviction (dominated by new element). Output `nums[dq[0]]` once the window is full. O(N) amortised — each index pushed and popped at most once.

### Q2. Why deque instead of heap for window max?

Heap gives O(N log K) and can't easily evict by index — you'd have to use a "lazy deletion" approach where you tag entries as stale and skip them on pop, which works but is messier. Deque is O(N) (each element pushed and popped once across the whole algorithm) and supports the "evict from front when index out of window" operation in O(1) per eviction. If the interviewer asks "can heap work?", say yes with lazy deletion at O(N log K); but deque is the canonical answer.

### Q3. Walk me through Shortest Subarray with Sum at Least K.

The trap: with positive-only numbers, sliding window works (O(N)). With negatives, the prefix sum isn't monotonic and sliding window fails. Instead, use prefix sum + monotonic deque on prefix indices.

```python
from collections import deque

def shortest_subarray(nums, k):
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, x in enumerate(nums):
        prefix[i + 1] = prefix[i] + x
    dq = deque()  # indices into prefix; values prefix[dq[i]] increasing
    best = float('inf')
    for i in range(n + 1):
        # Try to satisfy with the smallest prefix in the deque
        while dq and prefix[i] - prefix[dq[0]] >= k:
            best = min(best, i - dq.popleft())
        # Maintain increasing-prefix invariant
        while dq and prefix[dq[-1]] >= prefix[i]:
            dq.pop()
        dq.append(i)
    return best if best != float('inf') else -1
```

The invariant: deque holds prefix indices in increasing prefix-value order. For each new index `i`, repeatedly check if the smallest-prefix in the deque (front) yields a subarray summing ≥ K — if yes, pop it (we have the best answer using that front; any later index gives a longer subarray). Then maintain the invariant by popping back-elements ≥ current prefix. O(N).

### Q4. Walk me through Constrained Subsequence Sum (DP + monotonic deque).

`dp[i] = nums[i] + max(0, max(dp[i-K], dp[i-K+1], ..., dp[i-1]))`. Naive: O(NK). With monotonic deque maintaining the max `dp[j]` in the K-back window: O(N).

```python
from collections import deque

def constrained_subset_sum(nums, k):
    n = len(nums)
    dp = nums[:]
    dq = deque([0])
    for i in range(1, n):
        # Evict expired
        while dq and dq[0] < i - k:
            dq.popleft()
        # Use front (best dp in window)
        dp[i] = nums[i] + max(0, dp[dq[0]])
        # Maintain decreasing-dp deque
        while dq and dp[dq[-1]] <= dp[i]:
            dq.pop()
        dq.append(i)
    return max(dp)
```

The pattern: DP recurrence with a max-over-window subexpression → use monotonic deque to make the max O(1) amortised. Jump Game VI is the same pattern with a slightly different recurrence.

### Q5. Senior interview angle: when do you reach for monotonic deque vs sparse table vs segment tree for range max?

**Monotonic deque** — when the window slides forward by 1 each step (sliding-window queries). O(N) total, O(K) space.

**Sparse table** — for *arbitrary* range-max queries on an immutable array. O(N log N) precomputation, O(1) per query. Use when you have many queries and the queries aren't sliding.

**Segment tree** — when the array is mutable. O(log N) per query and per update. More general but slower constants.

The signal: sliding window of size K → deque. Many arbitrary queries on static data → sparse table. Mutable array → segment tree. Naming this hierarchy is the staff-level move.

### Worked LeetCode mappings

> **LeetCode 239, Sliding Window Maximum** — return the maximum of every contiguous window of size `k`. Signals: fixed window width, one extremum query per shift, and `n ≤ 10⁵` so the `O(n·k)` rescan is out. Therefore: the base monotonic-deque template. Approach: hold indices in decreasing value order; pop the front once it falls below `i − k + 1`, pop the back while it is dominated by the incoming value, push `i`, and read `nums[dq[0]]` once `i ≥ k − 1`. `O(n)` time amortised (each index is pushed and popped at most once), `O(k)` space. This is the one to be able to write from memory.

> **LeetCode 1438, Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit** — longest subarray whose `max − min ≤ limit`. Signals: "longest" + variable width + a condition stated on *both* extrema. Therefore: variable-size sliding window driven by **two** deques. Approach: push each new element onto a decreasing max-deque and an increasing min-deque; while `maxDq[0] − minDq[0] > limit`, advance `left` and pop whichever front has expired; track the best width. `O(n)` time, `O(n)` space. The recognition step is noticing that the shrink condition is itself an extremum query.

> **LeetCode 862, Shortest Subarray with Sum at Least K** — shortest subarray with sum `≥ k`, values may be negative. Signals: "shortest" + "at least" + explicitly permitted negatives. That last clause is decisive — the two-pointer solution to LeetCode 209 relies on the sum only growing as the window widens, and a negative value breaks it. Therefore: prefix sums plus a monotonic deque over prefix *indices*. Approach: build `prefix`; keep indices with increasing prefix values; for each `i`, pop from the front while `prefix[i] − prefix[dq[0]] ≥ k` (recording the width, since no later `i` beats it), then pop from the back while `prefix[dq[-1]] ≥ prefix[i]` — a larger earlier prefix is dominated forever. `O(n)` time, `O(n)` space.

> **LeetCode 1425, Constrained Subsequence Sum** — maximum subsequence sum where consecutive chosen indices are at most `k` apart. Signals: an explicit `j − i ≤ k` adjacency bound, which is a window in disguise; the recurrence `dp[i] = nums[i] + max(0, max(dp[i-k] … dp[i-1]))` has a max-over-window inner term. Therefore: DP with a monotonic deque replacing the inner scan. Approach: run the deque over `dp` values in decreasing order, evict the front when `dq[0] < i − k`, read `dp[dq[0]]` in `O(1)`, and answer `max(dp)`. Turns `O(n·k)` into `O(n)` time, `O(k)` space. LeetCode 1696, *Jump Game VI*, is the same recurrence with a different framing.

**Where the implementation lives** — the Algorithms primer's *Prefix Sums, Difference Arrays & Range Techniques* topic has the commented reference implementation and complexity derivation.

---

## Binary Search

### Summary

**What this topic covers**

The pattern for "find element in sorted data in O(log N)" and its more powerful cousin "binary search on the answer" — the senior-level lever that makes many seemingly intractable problems solvable in O(N log range). Two flavours: (1) **search on array** — classic find-target / lower-bound / upper-bound on a sorted array, including the rotated-sorted-array variants; (2) **binary search on the answer** — when the answer space is bounded and the predicate `can_we_do_it_with_X(x)` is monotonic. Examples: Minimum Capacity to Ship Packages, Koko Eating Bananas, Split Array Largest Sum, Smallest Divisor, Median of Two Sorted Arrays. The 7 questions cover the canonical lower-bound template, the inclusive-vs-exclusive bounds discipline, the "predicate monotonicity" recognition signal, the rotated-array variant, and the senior follow-up on Median of Two Sorted Arrays.

**Mental model**

Binary search is the universal **divide-by-half search** on any monotonic structure. The classic version searches on a sorted array; the senior-level extension is **searching on the answer space**. Whenever the problem asks for "the minimum X such that some predicate is true" or "the maximum X such that ...", and the predicate is **monotonic** in X (true for all X above some threshold, false below — or vice versa), you can binary search on X. You don't need a sorted array; you need a monotonic predicate. The brute force iterates every X and tests; binary search does it in O(log range × cost-per-test). The mental shift is "the answer itself is the thing to search over, not the input array". The canonical template uses inclusive-exclusive bounds (`left = 0, right = len(nums)`) and the half-open invariant (`nums[left:right]` is the candidate range); this convention prevents the off-by-one errors that plague the inclusive-inclusive style. The other invariant discipline: pick "lower bound" vs "upper bound" semantics deliberately and stick with one — mixing them is the second-most-common bug. Modern interview problems lean heavily on binary-search-on-answer because it tests whether you can recognise monotonicity in an unfamiliar problem, not just write a textbook search.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 270" role="img" aria-label="Searching capacities 10 to 55 for the smallest that ships weights 1 to 10 in five days; the range halves until only 15 is left" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Search the answer, not the array</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="34" text-anchor="middle">Weights 1 to 10, 5 days: smallest capacity that works?</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="24" y="50" width="225" height="18" rx="3"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="134,47 134,71"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="199" y="63.5" text-anchor="middle">10 to 55</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="308" y="63.5" text-anchor="start">try 32: yes</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="24" y="80" width="110" height="18" rx="3"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="79,77 79,101"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="142" y="93.5" text-anchor="start">10 to 32</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="308" y="93.5" text-anchor="start">try 21: yes</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="24" y="110" width="55" height="18" rx="3"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="49,107 49,131"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="87" y="123.5" text-anchor="start">10 to 21</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="308" y="123.5" text-anchor="start">try 15: yes</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="24" y="140" width="25" height="18" rx="3"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="34,137 34,161"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="57" y="153.5" text-anchor="start">10 to 15</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="308" y="153.5" text-anchor="start">try 12: no</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="39" y="170" width="10" height="18" rx="3"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="44,167 44,191"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="57" y="183.5" text-anchor="start">13 to 15</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="308" y="183.5" text-anchor="start">try 14: no</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="24" y="204" width="25" height="22" rx="3"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="49" y="204" width="200" height="22" rx="3"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="36.5" y="219" text-anchor="middle">no</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="149" y="219" text-anchor="middle">yes from 15 upwards</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="246" text-anchor="middle">No sorted array: the yes or no test is monotonic,</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="261" text-anchor="middle">and that is all binary search needs.</text>
</svg>
```

**Key terms**

- **Lower bound** — smallest index `i` such that `nums[i] >= target`; returns `len(nums)` if all are smaller.
- **Upper bound** — smallest index `i` such that `nums[i] > target`; returns `len(nums)` if all are ≤ target.
- **Inclusive-exclusive bounds** — `left = 0, right = len(nums)`; loop while `left < right`.
- **Inclusive-inclusive bounds** — `left = 0, right = len(nums) - 1`; loop while `left <= right`. Different shape; pick one.
- **Monotonic predicate** — `can_we_do_it_with_X(x)` is true for all x ≥ threshold (or all x ≤); the precondition for binary search on the answer.
- **Binary search on answer** — search over the answer space (e.g. capacity, days, divisor), not the input array.
- **Rotated sorted array** — sorted array rotated at some pivot; modified binary search figures out which half is sorted.
- **Peak element** — local maximum; binary search by checking neighbour.
- **Overflow** — `(left + right) // 2` overflows in Java/C++; use `left + (right - left) // 2`. Python is safe.
- **Off-by-one** — `<` vs `<=` and `mid + 1` vs `mid` are the two common bug sources.

**Why interviewers ask this**

Three signals. (1) **Template discipline** — getting binary search right under interview pressure requires picking a convention (inclusive-exclusive) and sticking with it. Candidates who muddle bounds and write infinite loops are an instant downgrade. (2) **Predicate-monotonicity recognition** — the senior tell is naming "this is binary search on the answer because the predicate `can_ship(cap)` is monotonic in cap". Junior candidates don't see the binary-search opportunity in problems like Koko Eating Bananas because the input isn't sorted; senior candidates see it because the *answer space* is monotonic. (3) **Edge case discipline** — rotated arrays, all-same elements, single-element arrays, target outside the range — interviewers test these specifically. The canonical Median of Two Sorted Arrays problem requires binary searching on the partition point, which is an interview classic for testing whether you can adapt binary search to a non-obvious search space.

**Common confusions**

- "Binary search needs a sorted array" — the *predicate* needs to be monotonic; that's often achievable without sorted input.
- "`mid = (left + right) // 2` is fine" — overflows in Java/C++; use `left + (right - left) // 2`. Python's arbitrary precision integers are safe.
- "Lower bound and upper bound are interchangeable" — they return different indices when the target is present multiple times. Use lower for "first occurrence", upper for "first after".
- "Binary search on rotated array is too hard" — it's a standard template: check which half is sorted by comparing `nums[mid]` to `nums[left]`, recurse on the sorted half if target is in range.
- "Inclusive-inclusive is simpler" — both styles work; inclusive-exclusive is more consistent because `right = len` is always "one past the end".
- "If my binary search doesn't terminate, the bug is in `<` vs `<=`" — that's one cause; another is incorrect `mid` update (`left = mid` instead of `left = mid + 1`).

**What follows from this topic**

Binary search is the foundation of **patience-sorting LIS in O(N log N)**, of **Kth Smallest in Sorted Matrix** (binary search on the value), of **Find Peak Element**, of **Search in Rotated Sorted Array**. The binary-search-on-answer pattern recurs across many DP-like optimisation problems (Capacity to Ship, Koko, Split Array Largest Sum). It pairs with prefix sum (Maximum Size Subarray Sum Equals K), with the median-of-two-sorted-arrays template, with sparse tables (range-min query on immutable data). And the discipline you build here — pick a convention, name the invariant, never mix bounds — pays off in every other O(log N) algorithm you write.

### Recognition — signals that map to this pattern

- **Keyword phrases** — "sorted array" plus "find" is the shallow tell, and it only covers half the pattern. The deeper tells are optimisation wordings: *"minimum X such that …"*, *"maximum X such that …"*, *"smallest capacity/speed/divisor that still works"*, *"largest value we can guarantee"*, *"the k-th smallest value"* (value, not index), *"minimise the maximum"* / *"maximise the minimum"*. Each of those implies a threshold in an ordered answer space, and a threshold is exactly what binary search finds. Also literal: *"in `O(log n)` time"* or *"better than linear"* in the constraints section — that phrasing rules out a scan and leaves halving as the only realistic shape.
- **Input shape** — a sorted array; a rotated sorted array; a sorted matrix (row- and column-sorted); an implicitly sorted domain such as "all integers from `1` to `max(piles)`"; or **no array at all**, just a numeric parameter with a legal range and a feasibility check. The last case is the one candidates miss: the searchable structure is the answer axis, not the input.
- **Objective verbs** — *find*, *locate*, *insert position*, *first index ≥ target*, *count occurrences* (upper bound − lower bound), *minimise the maximum load*, *maximise the minimum distance*, *how few days/hours/machines*, *k-th smallest in a value range*.
- **Constraint clues** — `n ≤ 10⁵` with a per-check cost of `O(n)` means `O(n log n)` is comfortable, so an `O(n)` predicate inside a `log`-many-iteration search is the intended solution. A huge *value* bound (`1 ≤ w ≤ 10⁹`) next to a modest `n` is the loudest binary-search-on-answer signal there is: you cannot enumerate `10⁹` candidates, but `log₂(10⁹) ≈ 30` checks is nothing. Conversely `n ≤ 2000` with no value bound points at DP or `n²`, not this.
- **Disambiguators** — **Binary search vs linear scan**: ask "does testing a candidate answer tell me which side the true answer is on?" If a failed check only says *no* and gives no direction, the space isn't monotonic and halving is invalid. **Binary search on the answer vs DP**: ask "am I *choosing* a value and then verifying it greedily, or am I *building* the optimum from subproblems?" If a cheap greedy pass can verify a guess, search the guess; if verification itself needs the optimum, it's DP. **Binary search vs heap**: for "k-th smallest", ask "is `k` small, or is the value range small?" Small `k` → heap in `O(n log k)`; wide `n` but bounded values → binary search the value with a counting predicate. **Binary search vs two pointers**: on a sorted array, if you need one target, search `O(log n)`; if you need all pairs meeting a condition, the two-pointer sweep is `O(n)` and beats `n` searches.
- **Anti-signals** — an unsorted array where you need an exact element and the predicate has no monotonicity: that's hashing, `O(n)`. Sorted data but you must return *every* match in a range: find the bounds once, then scan; the scan dominates. A predicate that flickers true/false as `x` grows (non-monotonic) — halving is simply wrong there, and the fix is to reformulate the predicate, not to patch the bounds. Finally, "sorted" input that you sorted yourself just to search once: the `O(n log n)` sort already cost more than the linear scan you avoided.

### Q1. Walk me through the canonical lower-bound template.

```python
def lower_bound(nums, target):
    """Smallest index i where nums[i] >= target."""
    left, right = 0, len(nums)  # right is exclusive
    while left < right:
        mid = (left + right) // 2
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid
    return left
```

Invariant: the answer is in `[left, right)`. When `nums[mid] < target`, the answer is strictly right of mid → `left = mid + 1`. When `nums[mid] >= target`, the answer is at mid or left of it → `right = mid` (not `mid - 1`!). Loop ends when `left == right`; that's the answer. For upper bound (smallest index where `nums[i] > target`), change `<` to `<=`.

### Q2. Walk me through Binary Search on the Answer with Capacity to Ship Packages.

```python
def smallest_capacity(weights, days):
    def can_ship(cap):
        d = 1; load = 0
        for w in weights:
            if load + w > cap:
                d += 1
                load = 0
            load += w
        return d <= days
    left, right = max(weights), sum(weights)
    while left < right:
        mid = (left + right) // 2
        if can_ship(mid):
            right = mid
        else:
            left = mid + 1
    return left
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 254" role="img" aria-label="Days needed at every capacity from 4 to 16, with a single switch from fail to pass at 6" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Search the answers, not the array</text>
  <text x="200" y="36" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">weights 3, 2, 2, 4, 1, 4 in at most 3 days</text>
  <text x="6" y="71" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">capacity</text>
  <text x="6" y="97" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">days</text>
  <text x="84" y="71" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <rect x="72" y="80" width="24" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="84.0" y="97.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">5</text>
  <text x="108" y="71" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <rect x="96" y="80" width="24" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="108.0" y="97.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">4</text>
  <text x="132" y="71" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--accent)">6</text>
  <rect x="120" y="80" width="24" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="132.0" y="97.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3</text>
  <text x="156" y="71" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="144" y="80" width="24" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="156.0" y="97.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3</text>
  <text x="180" y="71" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">8</text>
  <rect x="168" y="80" width="24" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="180.0" y="97.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3</text>
  <text x="204" y="71" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">9</text>
  <rect x="192" y="80" width="24" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="204.0" y="97.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">2</text>
  <text x="228" y="71" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">10</text>
  <rect x="216" y="80" width="24" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="228.0" y="97.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">2</text>
  <text x="252" y="71" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">11</text>
  <rect x="240" y="80" width="24" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="252.0" y="97.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">2</text>
  <text x="276" y="71" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">12</text>
  <rect x="264" y="80" width="24" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="276.0" y="97.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">2</text>
  <text x="300" y="71" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">13</text>
  <rect x="288" y="80" width="24" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="300.0" y="97.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">2</text>
  <text x="324" y="71" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">14</text>
  <rect x="312" y="80" width="24" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="324.0" y="97.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">2</text>
  <text x="348" y="71" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">15</text>
  <rect x="336" y="80" width="24" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="348.0" y="97.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">2</text>
  <text x="372" y="71" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">16</text>
  <rect x="360" y="80" width="24" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="372.0" y="97.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">1</text>
  <text x="96.0" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">too slow</text>
  <text x="252.0" y="122" text-anchor="middle" font-size="11.5" fill="var(--accent)">can_ship is true</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="120.0,52.0 120.0,110.0"/>
  <text x="72" y="150" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">range 4..16, try 10: works, right = 10</text>
  <text x="72" y="167" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">range 4..10, try 7: works, right = 7</text>
  <text x="72" y="184" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">range 4..7, try 5: fails, left = 6</text>
  <text x="72" y="201" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">range 6..7, try 6: works, right = 6</text>
  <text x="200" y="226" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">left meets right at 6, the smallest capacity that works.</text>
  <text x="200" y="244" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">It starts at max(weights) and ends at sum(weights).</text>
</svg>
```

The answer space is `[max(weights), sum(weights)]` — minimum capacity is max single package (else that package doesn't fit), maximum is total sum (one day). `can_ship(cap)` is monotonic: true for all capacities above the answer, false below. Binary search on `cap`. Each `can_ship` is O(N); total O(N log(sum-max)).

### Q3. Walk me through Search in Rotated Sorted Array.

Trick: at each step, one of the two halves `[left, mid]` and `[mid+1, right]` is guaranteed sorted (because the rotation only happens at one pivot). Check which:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 292" role="img" aria-label="A rotated array drawn as bars, and the search range at each of three steps for target 0" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">One half is always sorted</text>
  <rect x="64" y="84" width="32" height="50" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="80" y="149" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="104" y="73" width="32" height="61" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="120" y="149" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="144" y="62" width="32" height="72" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="160" y="149" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <rect x="184" y="51" width="32" height="83" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="200" y="149" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <rect x="224" y="128" width="32" height="6" fill="currentColor" fill-opacity="0.3"/>
  <text x="240" y="149" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="264" y="117" width="32" height="17" fill="currentColor" fill-opacity="0.3"/>
  <text x="280" y="149" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="304" y="106" width="32" height="28" fill="currentColor" fill-opacity="0.3"/>
  <text x="320" y="149" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="120" y="40" text-anchor="middle" font-size="11.5" fill="var(--accent)">left..mid is sorted</text>
  <text x="228" y="96" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">rotation point</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="220.0,84.0 220.0,127.0"/>
  <path d="M220.0,134.0L216.0,127.0L224.0,127.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="14" y="179" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1.</text>
  <text x="34" y="179" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">mid = 3</text>
  <text x="98" y="179" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">4..7 is sorted, 0 is not in it: go right</text>
  <text x="14" y="211" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">2.</text>
  <text x="34" y="211" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">mid = 5</text>
  <text x="98" y="211" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">0..1 is sorted, 0 is in it: go left</text>
  <text x="14" y="243" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">3.</text>
  <text x="34" y="243" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">mid = 4</text>
  <text x="98" y="243" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">found at index 4</text>
  <text x="200" y="266" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Ask which half is sorted, then whether the target lies in it.</text>
  <text x="200" y="283" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Duplicates break this: you can no longer tell which half.</text>
</svg>
```

```python
def search_rotated(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        if nums[left] <= nums[mid]:  # left half sorted
            if nums[left] <= target < nums[mid]:
                right = mid - 1
            else:
                left = mid + 1
        else:  # right half sorted
            if nums[mid] < target <= nums[right]:
                left = mid + 1
            else:
                right = mid - 1
    return -1
```

Edge case: duplicates break the "one half is sorted" guarantee (you can't tell which half). For arrays with duplicates, you may need to linearly skip equal elements at the boundary — O(N) worst case.

### Q4. Walk me through Find Peak Element.

A "peak" is any index `i` such that `nums[i] > nums[i-1]` and `nums[i] > nums[i+1]` (with virtual `-∞` at boundaries). Multiple peaks may exist; return any. Binary search works because of the slope argument: at each `mid`, if `nums[mid] < nums[mid+1]`, the slope is going up, so a peak must exist to the right (because the array is bounded above and below); if `nums[mid] > nums[mid+1]`, a peak exists at mid or to the left.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 278" role="img" aria-label="A line of seven values with peaks at index 2 and 5, and the three steps that find the first" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Always walk uphill</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="56.0,126.0 104.0,94.0 152.0,62.0 200.0,78.0 248.0,110.0 296.0,46.0 344.0,126.0"/>
  <circle cx="56" cy="126" r="5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="56" y="160" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="56" y="176" text-anchor="middle" font-size="10" fill="currentColor" fill-opacity=".85">0</text>
  <circle cx="104" cy="94" r="5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="104" y="160" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="104" y="176" text-anchor="middle" font-size="10" fill="currentColor" fill-opacity=".85">1</text>
  <circle cx="152" cy="62" r="5" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="152" y="160" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">5</text>
  <text x="152" y="176" text-anchor="middle" font-size="10" fill="currentColor" fill-opacity=".85">2</text>
  <circle cx="200" cy="78" r="5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="200" y="160" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="200" y="176" text-anchor="middle" font-size="10" fill="currentColor" fill-opacity=".85">3</text>
  <circle cx="248" cy="110" r="5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="248" y="160" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="248" y="176" text-anchor="middle" font-size="10" fill="currentColor" fill-opacity=".85">4</text>
  <circle cx="296" cy="46" r="5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="296" y="160" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="296" y="176" text-anchor="middle" font-size="10" fill="currentColor" fill-opacity=".85">5</text>
  <circle cx="344" cy="126" r="5" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="344" y="160" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="344" y="176" text-anchor="middle" font-size="10" fill="currentColor" fill-opacity=".85">6</text>
  <text x="152" y="50" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">found</text>
  <text x="296" y="35" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">also a peak</text>
  <text x="6" y="160" text-anchor="start" font-size="10" fill="currentColor" fill-opacity=".85">value</text>
  <text x="6" y="176" text-anchor="start" font-size="10" fill="currentColor" fill-opacity=".85">index</text>
  <text x="60" y="200" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">mid = 3: 4 &gt; 2, downhill, right = 3</text>
  <text x="60" y="217" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">mid = 1: 3 &lt; 5, uphill to the right, left = 2</text>
  <text x="60" y="234" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">mid = 2: 5 &gt; 4, downhill, right = 2</text>
  <text x="200" y="254" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The higher side must contain a peak, because the ends</text>
  <text x="200" y="270" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">count as −∞. The array never has to be sorted.</text>
</svg>
```

```python
def find_peak(nums):
    left, right = 0, len(nums) - 1
    while left < right:
        mid = (left + right) // 2
        if nums[mid] < nums[mid + 1]:
            left = mid + 1
        else:
            right = mid
    return left
```

O(log N). The trick is seeing that binary search applies even though the array isn't sorted — what's monotonic is the "is there a peak to my right" predicate.

### Q5. Walk me through Koko Eating Bananas — what's the predicate?

Koko eats at speed `k` bananas/hour; she finishes pile of size `p` in `ceil(p/k)` hours. Given piles and `H` hours, find minimum `k` such that she finishes in time. Predicate: `can_finish(k)` = sum of `ceil(p/k)` over piles ≤ H. Monotonic: higher `k` is faster (or equal), so once `can_finish(k)` is true, it's true for all higher `k`. Binary search on `k` in `[1, max(piles)]`.

```python
def min_eating_speed(piles, h):
    def can_finish(k):
        return sum((p + k - 1) // k for p in piles) <= h
    left, right = 1, max(piles)
    while left < right:
        mid = (left + right) // 2
        if can_finish(mid):
            right = mid
        else:
            left = mid + 1
    return left
```

Same shape as Capacity to Ship Packages — recognise the family.

### Q6. What's the trap with `(left + right) // 2`?

In Java/C++/Rust with fixed-width integers, `left + right` can overflow when both are large (e.g. near INT_MAX). The fix: `left + (right - left) // 2` — same value, no overflow. In Python, integers are arbitrary precision, so this is a non-issue, but the habit is worth keeping for portability. The other trap: forgetting `+ 1` in `left = mid + 1` — without it, `left` and `right` get stuck when they're adjacent and the loop never terminates. Always trace your binary search by hand on a 3-element array to catch these.

### Q7. Senior interview angle: walk me through Median of Two Sorted Arrays.

Brute O(N+M) merges and finds the median. The O(log(min(N,M))) trick: binary search on the **partition point** of the smaller array. Partition both arrays into left and right halves of equal size; if `max(leftA, leftB) <= min(rightA, rightB)`, you've found the median split.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 236" role="img" aria-label="Two sorted arrays aligned at the cut, with 9 and 11 on the left and 15 and 18 on the right" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Median: cut both arrays into equal halves</text>
  <text x="116" y="40" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">left half: 4 + 2 = 6 values</text>
  <text x="294" y="40" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">right half: 5 values</text>
  <rect x="38" y="54" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="57.0" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="76" y="54" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="95.0" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="114" y="54" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="133.0" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">8</text>
  <rect x="152" y="54" width="38" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="171.0" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="202" y="54" width="38" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="221.0" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">15</text>
  <text x="10" y="72" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <rect x="114" y="104" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="133.0" y="122.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <rect x="152" y="104" width="38" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="171.0" y="122.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">11</text>
  <rect x="202" y="104" width="38" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="221.0" y="122.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">18</text>
  <rect x="240" y="104" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="259.0" y="122.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">19</text>
  <rect x="278" y="104" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="297.0" y="122.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">21</text>
  <rect x="316" y="104" width="38" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="335.0" y="122.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">25</text>
  <text x="10" y="122" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-dasharray="5 4" points="196.0,46.0 196.0,142.0"/>
  <text x="200" y="164" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Valid cut: 9 ≤ 18 and 11 ≤ 15</text>
  <text x="200" y="184" text-anchor="middle" font-size="11.5" fill="var(--accent)">11 values in total, so the median is max(9, 11) = 11</text>
  <text x="200" y="206" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">First try took 2 from a and 4 from b: 19 &gt; 8, so take more</text>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">from a. Only the count taken from the shorter array is searched.</text>
</svg>
```

```python
def find_median(a, b):
    if len(a) > len(b): a, b = b, a  # binary search on smaller
    n, m = len(a), len(b)
    total = n + m
    half = (total + 1) // 2
    left, right = 0, n
    while left <= right:
        i = (left + right) // 2
        j = half - i
        a_left = a[i-1] if i > 0 else float('-inf')
        a_right = a[i] if i < n else float('inf')
        b_left = b[j-1] if j > 0 else float('-inf')
        b_right = b[j] if j < m else float('inf')
        if a_left <= b_right and b_left <= a_right:
            if total % 2:
                return max(a_left, b_left)
            return (max(a_left, b_left) + min(a_right, b_right)) / 2
        elif a_left > b_right:
            right = i - 1
        else:
            left = i + 1
    return -1
```

The senior point: this is binary search where the *thing you're searching for* is "how many elements from A go into the left half"; the predicate "the partition is valid" is monotonic in that count. Hardest part is the boundary handling with `inf` sentinels for "the partition includes all / none of A". O(log(min(N, M))).

### Worked LeetCode mappings

> **LeetCode 704, Binary Search** — given a sorted array of distinct integers and a `target`, return its index or `-1`. Signals: "sorted" + "return the index" + an explicit `O(log n)` requirement in the constraints. Therefore: the textbook template. Approach: half-open bounds `left = 0`, `right = n`, compute `mid = left + (right - left) // 2`, move `left = mid + 1` when `nums[mid] < target` and `right = mid` otherwise, then check `nums[left]` once at the end. Writing it as a lower bound rather than a bespoke equality search means the same code answers "insert position" and "count occurrences" for free. `O(log n)` time, `O(1)` space.

> **LeetCode 33, Search in Rotated Sorted Array** — a sorted array rotated at an unknown pivot; find `target` in `O(log n)`. Signals: "sorted" but *not* globally ordered, plus the log-time demand — so the halving must survive a broken total order. Therefore: modified binary search on the sorted half. Approach: at each `mid`, compare `nums[left]` to `nums[mid]` to learn which side is cleanly sorted, test whether `target` lies inside that side's range, and recurse into it or its complement. The invariant is "one half is always sorted", which the single pivot guarantees. `O(log n)` time, `O(1)` space. Duplicates break the guarantee and degrade the worst case to `O(n)`.

> **LeetCode 875, Koko Eating Bananas** — pick the smallest eating speed `k` that clears all piles within `h` hours. Signals: the array is **not sorted** and never gets sorted; the ask is "minimum `k` such that …"; and `piles[i]` runs to `10⁹` while `n ≤ 10⁴`. That pairing — tiny `n`, enormous value range, a "minimum such that" objective — is the binary-search-on-the-answer fingerprint. Therefore: search the answer axis `[1, max(piles)]` under the predicate `can_finish(k) = Σ ceil(p / k) ≤ h`, which is monotonic because a faster Koko is never slower. Approach: lower-bound template over `k`, each probe an `O(n)` pass. `O(n log(max piles))` time, `O(1)` space. Recognising that the searchable structure is `k` and not the array is the whole problem.

> **LeetCode 4, Median of Two Sorted Arrays** — median of two sorted arrays in `O(log(m+n))`. Signals: two sorted inputs plus a log bound that forbids even touching every element, so neither merging nor two pointers qualifies. Therefore: binary search on the *partition point* of the shorter array. Approach: choose `i` elements from `a` into the left half, forcing `j = half − i` from `b`; the split is correct when `a[i−1] ≤ b[j]` and `b[j−1] ≤ a[i]`, and that validity predicate is monotonic in `i`, so a failed comparison tells you which way to move. Use `±∞` sentinels for empty sides. `O(log(min(m, n)))` time, `O(1)` space.

**Where the implementation lives** — the Algorithms primer's *Binary Search & Searching* topic has the commented reference implementation and complexity derivation.

---

## Linked List Patterns

### Summary

**What this topic covers**

The pattern family for problems where the input is a `ListNode` and the answer requires careful pointer manipulation without random access. Four sub-patterns: (1) **dummy node** — prepend a sentinel when the head can change, to avoid edge-case branches; (2) **fast/slow pointers** — find the middle, detect cycles, find Nth from end; (3) **in-place reversal** — `prev`, `curr`, `next` shuffle to flip pointers without extra memory; (4) **merge with tail pointer** — combine two sorted lists by appending to a dummy-head tail. The 7 questions cover the canonical reverse template, Floyd's cycle detection with the meeting-point proof, the dummy-node idiom for Reverse Nodes in K-Group, the Reorder List composition (find middle, reverse second half, weave), and the LRU Cache implementation as the senior-level "linked list + hash map" problem.

**Mental model**

Linked lists test two things at once: **pointer hygiene** and **edge-case fluency**. The pointer hygiene is mechanical — you need three variables (`prev`, `curr`, `next`) to reverse, you need to save `curr.next` before clobbering it, you need to check `fast and fast.next` before `fast = fast.next.next`. The edge-case fluency is what separates senior from junior: the head can change (use a dummy node), the list can be empty (return immediately), the list can have one or two nodes (degenerate cases for fast/slow), cycles can start at the head (Floyd's still works). The dummy-node idiom is the universal painkiller — it converts "what if the operation changes the head?" into "the dummy never changes, return `dummy.next`". The fast/slow trick exploits the 2:1 speed ratio: when fast hits the end, slow is at the middle; when fast wraps in a cycle, slow and fast meet inside the cycle (Floyd's). The deeper insight is that linked-list problems compose: Reorder List = find middle (fast/slow) + reverse second half (in-place reversal) + weave (dummy-tail merge). Senior candidates decompose the problem into these primitives; junior candidates write a single 50-line function.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="Reversing a list in place: before, midway with prev and curr either side of the break, and after" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Reverse in place: flip one arrow at a time</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="50" cy="54" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="50" y="58.3" text-anchor="middle">A</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="140" cy="54" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="140" y="58.3" text-anchor="middle">B</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="230" cy="54" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="230" y="58.3" text-anchor="middle">C</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="320" cy="54" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="320" y="58.3" text-anchor="middle">D</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="67,54 115,54"/>
  <path fill="currentColor" fill-opacity=".8" d="M123,54L115,58.5L115,49.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="157,54 205,54"/>
  <path fill="currentColor" fill-opacity=".8" d="M213,54L205,58.5L205,49.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="247,54 295,54"/>
  <path fill="currentColor" fill-opacity=".8" d="M303,54L295,58.5L295,49.5Z"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="50" cy="124" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="50" y="128.3" text-anchor="middle">A</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="140" cy="124" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="140" y="128.3" text-anchor="middle">B</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="230" cy="124" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="230" y="128.3" text-anchor="middle">C</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="320" cy="124" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="320" y="128.3" text-anchor="middle">D</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="123,124 75,124"/>
  <path fill="var(--accent)" d="M67,124L75,119.5L75,128.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="247,124 295,124"/>
  <path fill="currentColor" fill-opacity=".8" d="M303,124L295,128.5L295,119.5Z"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="50" cy="214" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="50" y="218.3" text-anchor="middle">A</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="140" cy="214" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="140" y="218.3" text-anchor="middle">B</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="230" cy="214" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="230" y="218.3" text-anchor="middle">C</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="320" cy="214" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="320" y="218.3" text-anchor="middle">D</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="123,214 75,214"/>
  <path fill="var(--accent)" d="M67,214L75,209.5L75,218.5Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="213,214 165,214"/>
  <path fill="var(--accent)" d="M157,214L165,209.5L165,218.5Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="303,214 255,214"/>
  <path fill="var(--accent)" d="M247,214L255,209.5L255,218.5Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="84" text-anchor="middle">before</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="140" y="156" text-anchor="middle">prev</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="230" y="156" text-anchor="middle">curr</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="320" y="156" text-anchor="middle">next</text>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="224,109 224,96 146,96 146,99"/>
  <path fill="var(--accent)" d="M146,107L141.5,99L150.5,99Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="185" y="115" text-anchor="middle">flip</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="177" text-anchor="middle">Save next first, or the rest of the list is lost.</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="320" y="246" text-anchor="middle">new head</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="50" y="246" text-anchor="middle">tail</text>
</svg>
```

**Key terms**

- **Dummy node** — sentinel prepended to the list; head never changes, simplifies edge cases.
- **Fast/slow pointers** — fast moves 2 steps, slow moves 1; meet inside cycles, slow reaches middle when fast reaches end.
- **Floyd's cycle detection (tortoise and hare)** — two-phase: detect meeting, then find cycle start by resetting one pointer to head.
- **In-place reversal** — `prev = None; curr = head; while curr: nxt = curr.next; curr.next = prev; prev = curr; curr = nxt`.
- **K-group reversal** — reverse every K nodes; use dummy + group-by-group reversal with `group_prev` pointer.
- **Merge two sorted lists** — dummy + tail pointer; advance the smaller head, attach to tail.
- **Nth from end** — advance fast by N, then move both until fast hits end; slow is at Nth from end.
- **Middle of list** — fast/slow; when `fast` or `fast.next` is None, slow is at middle.
- **Random pointer** — for Copy List with Random Pointer; hash map old→new, two passes.
- **LRU Cache** — doubly linked list (for O(1) removal) + hash map (for O(1) lookup).

**Why interviewers ask this**

Three signals. (1) **Pointer arithmetic under pressure** — interviewers reach for linked lists because they test attention to detail without algorithmic complexity. A candidate who writes `curr.next = prev` *before* saving `curr.next` to `nxt` has a working code that produces a broken list; a senior candidate catches this in the moment. (2) **Decomposition skill** — Reorder List is the classic "decompose into three sub-problems" test. Junior candidates write one 50-line tangle; senior candidates call `find_middle`, `reverse`, `merge`. The interviewer is testing whether you reach for composition. (3) **Senior-tier LRU Cache** — this is the staff-level interview standard for "design a data structure". Doubly linked list for O(1) eviction-of-LRU, hash map for O(1) lookup; get this design right, articulate the invariants, and you signal staff-readiness.

**Common confusions**

- "I don't need a dummy node, I'll special-case the head" — every special case is a bug surface; the dummy eliminates them.
- "Floyd's only detects cycles" — phase 2 (reset slow to head, advance both by 1) finds the cycle start.
- "Reversing is O(N) space if I use recursion" — yes, recursion uses O(N) stack; iterative is O(1).
- "Middle of list is at `len/2`" — that needs a length count first; fast/slow does it in one pass.
- "Singly linked lists are enough for LRU" — they're not; eviction-of-LRU needs O(1) removal of an arbitrary node, which requires the `prev` pointer. Doubly linked.
- "Random pointer copy needs two passes" — yes, the canonical solution does: pass 1 build hash map old→new (with random=None), pass 2 fill in `next` and `random`.

**What follows from this topic**

Linked-list patterns are the foundation of LRU Cache, LFU Cache, and many "design X" problems. The fast/slow idiom recurs in array problems (Find the Duplicate Number with Floyd's). The merge-with-dummy-tail pattern extends to Merge K Sorted Lists (with a heap of head pointers). The reversal template is the building block for Reverse Nodes in K-Group, Reverse Linked List II (reverse between positions m and n), and Reorder List. If you can write Floyd's cycle detection with the meeting-point proof and implement LRU Cache from scratch with the doubly-linked-list + hash-map design, you've earned the pattern.

### Recognition — signals that map to this pattern

- **Keyword phrases** — *"given the `head` of a linked list"* outranks every other signal: it says there is no index, no `len`, no random access, so the array reflexes (sort it, binary search it, two-pointer by index) are off the table. *"Return the head of the modified list"* means the head can move — the dummy-node trigger. *"Using `O(1)` extra space"* or *"in one pass"* forbids copying values into an array and pushes you onto fast/slow pointers or in-place reversal. *"Without modifying the values, only the nodes may be changed"* is LeetCode's way of saying *do the pointer surgery, don't swap payloads*. *"The `nᵗʰ` node from the end"* means an offset fast/slow pair, because you cannot count backwards. *"`get` and `put` in `O(1)` average time"* is the LRU design signal: hash map for lookup, doubly linked list for ordering.
- **Input shape** — a chain of `ListNode` objects: sometimes two sorted chains to merge, sometimes `k` of them, sometimes a chain with a cycle, a `random` pointer, or a `prev` pointer you add yourself. The disguised case matters — an array where every value is a valid index (`i → nums[i]`) *is* a linked list, and cycle detection applies to it unchanged.
- **Objective verbs** — reverse, merge, detect, remove, reorder, rotate, split, partition, copy, and "design a structure with `O(1)` operations". These are all *structural* verbs. Nothing asks for a maximum, a count, or an optimum, and that absence is itself the signal.
- **Constraint clues** — `n ≤ 5·10⁴` or `10⁵` plus an explicit `O(1)`-space requirement means one pass and a fixed set of pointers: no hash set, no array copy. `n ≤ 5000` with no space bound means the hash-map solution is fine and you should take it. `2·10⁵` calls to `get`/`put` means per-operation cost must be `O(1)`, which disqualifies a linear scan for the LRU element before you write it. Depth matters too: `n = 10⁵` rules out recursive reversal in Python, whose stack dies at roughly 1000 frames.
- **Disambiguators** — *Floyd's fast/slow vs a visited hash set:* ask "is `O(1)` space required?" The set is easier and equally correct at `O(n)` space; the 2:1 speed ratio is what buys constant space, because the hare lapping the tortoise implicitly remembers what the set would store. *Dummy node vs special-casing the head:* ask "can this operation delete or replace the first node?" If yes, use a dummy — it gives every real node a predecessor, and deletion is only expressible via a predecessor. *Reverse in place vs push onto a stack:* ask "must the original order survive?" A stack reads the list backwards in `O(n)` space non-destructively; reversal is `O(1)` space but mutates. *Heap vs repeated pairwise merge for `k` lists:* ask "how large is `k`?" One at a time is `O(nk)`; a heap of `k` heads is `O(n log k)`, which only pays once `k` grows.
- **Anti-signals** — the word *"list"* meaning a Python list. Check the signature: `nums: List[int]` is an array problem, `head: ListNode` is this one. "Find the middle" when the length is already known is just `len // 2` — fast/slow only earns its keep in a single pass or over a stream. Palindrome-checking a linked list *looks* like the two-pointer palindrome scan, but you cannot walk left, so reverse the second half first. "`kᵗʰ` smallest across sorted lists" is a heap problem, not pointer surgery. And sorting a linked list is merge sort, never quicksort — partitioning needs the random access a list does not have.

### Q1. Walk me through reversing a linked list iteratively.

```python
def reverse(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next       # save next BEFORE clobbering
        curr.next = prev       # reverse pointer
        prev = curr            # advance prev
        curr = nxt             # advance curr
    return prev                # prev is new head
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 284" role="img" aria-label="The list 1, 2, 3 at the start and after each of three steps, as the arrows turn round" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Reversing a list, one arrow per step</text>
  <text x="10" y="52" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">start</text>
  <rect x="150" y="34" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="170.0" y="51.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="190.0,47.0 223.0,47.0"/>
  <path d="M230.0,47.0L223.0,51.0L223.0,43.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="170" y="74" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">curr</text>
  <rect x="230" y="34" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="250.0" y="51.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="270.0,47.0 303.0,47.0"/>
  <path d="M310.0,47.0L303.0,51.0L303.0,43.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="310" y="34" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="330.0" y="51.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="10" y="105" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">after step 1</text>
  <rect x="150" y="87" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="170.0" y="104.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="170" y="127" text-anchor="middle" font-size="11.5" fill="var(--accent)">prev</text>
  <rect x="230" y="87" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="250.0" y="104.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="270.0,100.0 303.0,100.0"/>
  <path d="M310.0,100.0L303.0,104.0L303.0,96.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="250" y="127" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">curr</text>
  <rect x="310" y="87" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="330.0" y="104.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="10" y="158" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">after step 2</text>
  <rect x="150" y="140" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="170.0" y="157.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="230" y="140" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="250.0" y="157.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="230.0,153.0 197.0,153.0"/>
  <path d="M190.0,153.0L197.0,149.0L197.0,157.0Z" fill="var(--accent)"/>
  <text x="250" y="180" text-anchor="middle" font-size="11.5" fill="var(--accent)">prev</text>
  <rect x="310" y="140" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="330.0" y="157.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="330" y="180" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">curr</text>
  <text x="10" y="211" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">after step 3</text>
  <rect x="150" y="193" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="170.0" y="210.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="230" y="193" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="250.0" y="210.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="230.0,206.0 197.0,206.0"/>
  <path d="M190.0,206.0L197.0,202.0L197.0,210.0Z" fill="var(--accent)"/>
  <rect x="310" y="193" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="330.0" y="210.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="310.0,206.0 277.0,206.0"/>
  <path d="M270.0,206.0L277.0,202.0L277.0,210.0Z" fill="var(--accent)"/>
  <text x="330" y="233" text-anchor="middle" font-size="11.5" fill="var(--accent)">prev</text>
  <text x="200" y="256" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Save curr.next first: after the turn, nothing else</text>
  <text x="200" y="272" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">points at the rest. At the end prev is the new head.</text>
</svg>
```

Three pointers (`prev`, `curr`, `next`), one swap per iteration. O(N), O(1). The order matters: save `next` first, then redirect `curr.next`, then advance. Reversing the order corrupts the chain.

### Q2. Walk me through Floyd's cycle detection — both phases plus the math.

Phase 1: fast moves 2, slow moves 1. If fast (or fast.next) becomes None, no cycle. Else they meet inside the cycle.

Phase 2: reset slow to head; advance both by 1. They meet at the cycle start.

```python
def detect_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            break
    else:
        return None
    slow = head
    while slow != fast:
        slow = slow.next
        fast = fast.next
    return slow
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 288" role="img" aria-label="A list with a tail of three nodes into a cycle of five, the meeting point two nodes past the start" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Why the second walk meets at the cycle start</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="50.0,122.0 75.0,122.0"/>
  <path d="M82.0,122.0L75.0,126.0L75.0,118.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="110.0,122.0 135.0,122.0"/>
  <path d="M142.0,122.0L135.0,126.0L135.0,118.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="170.0,122.0 207.0,122.0"/>
  <path d="M214.0,122.0L207.0,126.0L207.0,118.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="236.2,110.7 258.5,80.0"/>
  <path d="M262.6,74.4L261.7,82.4L255.3,77.7Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="284.2,67.4 320.2,79.1"/>
  <path d="M326.8,81.2L319.0,82.9L321.4,75.3Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="340.2,99.6 340.2,137.4"/>
  <path d="M340.2,144.4L336.2,137.4L344.2,137.4Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="326.8,162.8 290.8,174.5"/>
  <path d="M284.2,176.6L289.6,170.7L292.0,178.3Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="262.6,169.6 240.3,139.0"/>
  <path d="M236.2,133.3L243.6,136.6L237.1,141.3Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="36" cy="122" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="36" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <circle cx="96" cy="122" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="96" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="156" cy="122" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="156" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="228.0" cy="122.00000000000001" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="228.0" y="126.20000000000002" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="270.8409463487533" cy="63.03449598970048" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="270.8409463487533" y="67.23449598970048" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="340.1590536512467" cy="85.55731435786666" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="340.1590536512467" y="89.75731435786666" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="340.1590536512467" cy="158.4426856421333" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="340.1590536512467" y="162.6426856421333" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <circle cx="270.8409463487533" cy="180.96550401029953" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="270.8409463487533" y="185.16550401029951" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <text x="36" y="152" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">head</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="43.0,96.0 207.0,96.0"/>
  <path d="M214.0,96.0L207.0,100.0L207.0,92.0Z" fill="currentColor" fill-opacity=".75"/>
  <path d="M36.0,96.0L43.0,92.0L43.0,100.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="118" y="88" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">H = 3</text>
  <text x="178" y="152" text-anchor="start" font-size="11.5" fill="var(--accent)">start</text>
  <text x="340.1590536512467" y="44" text-anchor="middle" font-size="11.5" fill="var(--accent)">they meet</text>
  <text x="218" y="74" text-anchor="middle" font-size="11.5" fill="var(--accent)">D = 2</text>
  <text x="296" y="126" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">L = 5</text>
  <text x="200" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Phase 1: slow walked H + D = 5, fast walked 10: one lap more.</text>
  <text x="200" y="230" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">So H = kL − D. Here k = 1: 3 = 5 − 2.</text>
  <text x="200" y="250" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Phase 2: slow restarts at head, both now move one step.</text>
  <text x="200" y="267" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3 steps later both stand on node 3, the cycle start.</text>
</svg>
```

The math: let `H` = distance head→cycle start, `D` = distance cycle start→meeting point, `L` = cycle length. At meeting, slow has moved `H + D`, fast has moved `H + D + kL` (k loops around). Fast is twice slow, so `2(H + D) = H + D + kL`, giving `H = kL - D`. Starting one pointer at head and advancing H steps lands at the cycle start; advancing the other H steps from the meeting point lands at the cycle start (it goes around the cycle `kL - D` steps). They meet there.

### Q3. Walk me through Reverse Nodes in K-Group.

The trick: dummy node + group-by-group reversal, with `group_prev` pointing to the node before the current group. Reverse the K nodes in place, then reattach the reversed group's head and tail.

```python
def reverse_k_group(head, k):
    dummy = ListNode(0, head)
    group_prev = dummy
    while True:
        # Find Kth node from group_prev
        kth = group_prev
        for _ in range(k):
            kth = kth.next
            if not kth: return dummy.next
        group_next = kth.next
        # Reverse [group_prev.next, kth]
        prev, curr = group_next, group_prev.next
        while curr != group_next:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        # Reattach
        tmp = group_prev.next  # this is now the tail of reversed group
        group_prev.next = kth   # kth was old tail, now new head
        group_prev = tmp
    return dummy.next
```

The dummy node is essential — the first group's reversal changes the head, and the dummy absorbs that change. O(N).

### Q4. Walk me through Reorder List — decompose into three primitives.

Reorder `L0 → L1 → ... → Ln` into `L0 → Ln → L1 → Ln-1 → ...`. Decompose:

1. **Find middle** with fast/slow.
2. **Reverse second half** in place.
3. **Weave** the two halves together with dummy-tail merge.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 256" role="img" aria-label="The list 1 to 5 is cut at the middle, its second half reversed, and the halves woven together" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Reorder List: three small steps</text>
  <text x="10" y="50" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1. Find the</text>
  <text x="10" y="112" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">2. Cut, reverse</text>
  <text x="10" y="174" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">3. Weave them</text>
  <text x="10" y="66" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">middle</text>
  <text x="10" y="128" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">the second half</text>
  <text x="10" y="190" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">one by one</text>
  <rect x="136" y="40" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="151.0" y="57.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="186" y="40" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="201.0" y="57.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="166.0,53.0 179.0,53.0"/>
  <path d="M186.0,53.0L179.0,57.0L179.0,49.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="236" y="40" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="251.0" y="57.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="216.0,53.0 229.0,53.0"/>
  <path d="M236.0,53.0L229.0,57.0L229.0,49.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="286" y="40" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="301.0" y="57.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="266.0,53.0 279.0,53.0"/>
  <path d="M286.0,53.0L279.0,57.0L279.0,49.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="336" y="40" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="351.0" y="57.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="316.0,53.0 329.0,53.0"/>
  <path d="M336.0,53.0L329.0,57.0L329.0,49.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="251" y="82" text-anchor="middle" font-size="11.5" fill="var(--accent)">slow stops here</text>
  <rect x="136" y="102" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="151.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="186" y="102" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="201.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="166.0,115.0 179.0,115.0"/>
  <path d="M186.0,115.0L179.0,119.0L179.0,111.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="236" y="102" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="251.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="216.0,115.0 229.0,115.0"/>
  <path d="M236.0,115.0L229.0,119.0L229.0,111.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="304" y="102" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="319.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="354" y="102" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="369.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="334.0,115.0 347.0,115.0"/>
  <path d="M354.0,115.0L347.0,119.0L347.0,111.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="136" y="164" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="151.0" y="181.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="186" y="164" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="201.0" y="181.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="166.0,177.0 179.0,177.0"/>
  <path d="M186.0,177.0L179.0,181.0L179.0,173.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="236" y="164" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="251.0" y="181.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="216.0,177.0 229.0,177.0"/>
  <path d="M236.0,177.0L229.0,181.0L229.0,173.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="286" y="164" width="30" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="301.0" y="181.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="266.0,177.0 279.0,177.0"/>
  <path d="M286.0,177.0L279.0,181.0L279.0,173.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="336" y="164" width="30" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="351.0" y="181.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="316.0,177.0 329.0,177.0"/>
  <path d="M336.0,177.0L329.0,181.0L329.0,173.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each step is a list primitive you already know:</text>
  <text x="200" y="239" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">fast and slow pointers, in-place reversal, merge.</text>
</svg>
```

```python
def reorder_list(head):
    # 1. Find middle
    slow, fast = head, head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    # 2. Reverse second half (starting from slow.next)
    prev, curr = None, slow.next
    slow.next = None  # cut the list
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    # 3. Weave
    first, second = head, prev
    while second:
        f_next, s_next = first.next, second.next
        first.next = second
        second.next = f_next
        first, second = f_next, s_next
```

Three primitives, each ~5 lines. This decomposition is the senior signal — junior candidates write one tangled function.

### Q5. Walk me through Merge Two Sorted Lists.

Dummy node + tail pointer. At each step, attach the smaller head to the tail and advance.

```python
def merge_two_lists(a, b):
    dummy = ListNode()
    tail = dummy
    while a and b:
        if a.val <= b.val:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    tail.next = a or b  # attach remainder
    return dummy.next
```

The dummy is the painkiller — without it you'd special-case the very first comparison. O(N + M). For Merge K Sorted Lists, the same primitive is used K times naively (O(NK)) or with a heap of K head pointers (O(N log K)).

### Q6. Walk me through Copy List with Random Pointer.

Two passes with a hash map old→new.

```python
def copy_random_list(head):
    if not head: return None
    old_to_new = {}
    # Pass 1: clone nodes
    curr = head
    while curr:
        old_to_new[curr] = Node(curr.val)
        curr = curr.next
    # Pass 2: wire next + random
    curr = head
    while curr:
        old_to_new[curr].next = old_to_new.get(curr.next)
        old_to_new[curr].random = old_to_new.get(curr.random)
        curr = curr.next
    return old_to_new[head]
```

The O(1)-space variant interleaves clones into the original list, wires randoms via `curr.next` (which is the clone), then separates — slick but rarely worth the complexity in an interview. Hash-map version is cleaner.

### Q7. Senior interview angle: design LRU Cache.

Requirements: `get(key)` and `put(key, value)` in O(1). Eviction is LRU when capacity exceeded. Data structure: **doubly linked list** + **hash map**. The list orders nodes by recency (head = MRU, tail = LRU); the map gives O(1) lookup from key to node.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 292" role="img" aria-label="A hash map whose entries point at nodes of a doubly linked list ordered by recency" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">LRU cache: a map into a linked list</text>
  <text x="10" y="50" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">hash map</text>
  <rect x="100" y="34" width="46" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="123.0" y="51.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="123.0,60.0 123.0,87.0"/>
  <path d="M123.0,94.0L119.0,87.0L127.0,87.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="178" y="34" width="46" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="201.0" y="51.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="201.0,60.0 201.0,87.0"/>
  <path d="M201.0,94.0L197.0,87.0L205.0,87.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="256" y="34" width="46" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="279.0" y="51.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="279.0,60.0 279.0,87.0"/>
  <path d="M279.0,94.0L275.0,87.0L283.0,87.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="10" y="94" width="58" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="39.0" y="112.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">head</text>
  <rect x="332" y="94" width="58" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="361.0" y="112.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">tail</text>
  <rect x="100" y="94" width="46" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="123.0" y="112.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="178" y="94" width="46" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="201.0" y="112.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <rect x="256" y="94" width="46" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="279.0" y="112.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="75.0,108.0 93.0,108.0"/>
  <path d="M100.0,108.0L93.0,112.0L93.0,104.0Z" fill="currentColor" fill-opacity=".75"/>
  <path d="M68.0,108.0L75.0,104.0L75.0,112.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="153.0,108.0 171.0,108.0"/>
  <path d="M178.0,108.0L171.0,112.0L171.0,104.0Z" fill="currentColor" fill-opacity=".75"/>
  <path d="M146.0,108.0L153.0,104.0L153.0,112.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="231.0,108.0 249.0,108.0"/>
  <path d="M256.0,108.0L249.0,112.0L249.0,104.0Z" fill="currentColor" fill-opacity=".75"/>
  <path d="M224.0,108.0L231.0,104.0L231.0,112.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="309.0,108.0 325.0,108.0"/>
  <path d="M332.0,108.0L325.0,112.0L325.0,104.0Z" fill="currentColor" fill-opacity=".75"/>
  <path d="M302.0,108.0L309.0,104.0L309.0,112.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="123" y="140" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">most recent</text>
  <text x="279" y="140" text-anchor="middle" font-size="11.5" fill="var(--accent)">least recent</text>
  <text x="10" y="174" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">put(D) when the capacity is 3</text>
  <rect x="10" y="184" width="58" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="39.0" y="202.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">head</text>
  <rect x="332" y="184" width="58" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="361.0" y="202.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">tail</text>
  <rect x="100" y="184" width="46" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="123.0" y="202.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="178" y="184" width="46" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="201.0" y="202.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="256" y="184" width="46" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="279.0" y="202.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="75.0,198.0 93.0,198.0"/>
  <path d="M100.0,198.0L93.0,202.0L93.0,194.0Z" fill="currentColor" fill-opacity=".75"/>
  <path d="M68.0,198.0L75.0,194.0L75.0,202.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="153.0,198.0 171.0,198.0"/>
  <path d="M178.0,198.0L171.0,202.0L171.0,194.0Z" fill="currentColor" fill-opacity=".75"/>
  <path d="M146.0,198.0L153.0,194.0L153.0,202.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="231.0,198.0 249.0,198.0"/>
  <path d="M256.0,198.0L249.0,202.0L249.0,194.0Z" fill="currentColor" fill-opacity=".75"/>
  <path d="M224.0,198.0L231.0,194.0L231.0,202.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="309.0,198.0 325.0,198.0"/>
  <path d="M332.0,198.0L325.0,202.0L325.0,194.0Z" fill="currentColor" fill-opacity=".75"/>
  <path d="M302.0,198.0L309.0,194.0L309.0,202.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="123" y="230" text-anchor="middle" font-size="11.5" fill="var(--accent)">added at front</text>
  <text x="290" y="230" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">B was evicted</text>
  <text x="200" y="256" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The map finds a node in O(1). Its prev and next pointers</text>
  <text x="200" y="273" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">let it be unlinked in O(1). head and tail are dummies.</text>
</svg>
```

```python
class Node:
    __slots__ = ('key', 'val', 'prev', 'next')
    def __init__(self, key, val):
        self.key, self.val = key, val
        self.prev = self.next = None

class LRUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.cache = {}
        # Sentinels: head ↔ tail
        self.head = Node(0, 0)
        self.tail = Node(0, 0)
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_to_front(self, node):
        node.prev = self.head
        node.next = self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key):
        if key not in self.cache: return -1
        node = self.cache[key]
        self._remove(node)
        self._add_to_front(node)
        return node.val

    def put(self, key, value):
        if key in self.cache:
            self._remove(self.cache[key])
        node = Node(key, value)
        self.cache[key] = node
        self._add_to_front(node)
        if len(self.cache) > self.cap:
            lru = self.tail.prev
            self._remove(lru)
            del self.cache[lru.key]
```

Sentinels (head and tail dummies) eliminate every special case. Doubly linked is required because eviction needs O(1) removal of an arbitrary node (need `prev` pointer). The hash map stores **node references**, not just values, so removal is O(1).

### Worked LeetCode mappings

> **LeetCode 206, Reverse Linked List** — reverse a singly linked list and return the new head. Signals: `head: ListNode` (no random access), "return the new head" (the head moves), and the follow-up asking for both iterative and recursive. Therefore: the three-pointer in-place reversal template. Approach: `prev = None`, walk `curr`, save `nxt = curr.next` *before* writing `curr.next = prev`, then advance both; `prev` is the answer. `O(n)` time, `O(1)` space. The recursive version costs `O(n)` stack, which is the whole reason the interviewer asks for both.

> **LeetCode 21, Merge Two Sorted Lists** — splice two sorted lists into one sorted list. Signals: two `head` pointers, both inputs already sorted, output reuses the existing nodes. Therefore: dummy node plus a tail pointer. Approach: while both lists are non-empty, attach the smaller head to `tail`, advance that list and `tail`; then attach whichever remainder is left with `tail.next = a or b`. `O(n + m)` time, `O(1)` space. Without the dummy you would special-case the first comparison to initialise the result head — that branch is the bug.

> **LeetCode 141, Linked List Cycle** — return whether the list contains a cycle. Signals: "cycle", a `head` input, and a follow-up asking for `O(1)` memory. Therefore: Floyd's tortoise and hare. Approach: advance `slow` by one and `fast` by two, guarding with `while fast and fast.next`; if they ever coincide there is a cycle, and if `fast` falls off the end there isn't. `O(n)` time, `O(1)` space. The hash-set version is `O(n)` space and equally correct — the follow-up exists purely to force the pointer solution. Transfer this: **LeetCode 287, Find the Duplicate Number** hands you an array, not a list, but `i → nums[i]` is a linked list with a cycle, and the same two phases find its entry point.

> **LeetCode 146, LRU Cache** — design a fixed-capacity cache with `O(1)` `get` and `put`, evicting the least recently used key. Signals: "design", an explicit `O(1)` bound on both operations, and a recency *ordering* that must be updated on every access. Therefore: hash map (key → node) plus a doubly linked list ordered by recency. Approach: sentinel `head` and `tail` nodes so no insertion or removal is a special case; `get` unlinks the node and re-inserts it at the front; `put` inserts at the front and, when over capacity, unlinks `tail.prev` and deletes its key from the map. `O(1)` per operation, `O(capacity)` space. Two design points carry the interview: the list must be **doubly** linked because evicting an arbitrary node in `O(1)` requires its predecessor, and the map must store **node references**, not values, or removal degrades to a scan.

**Where the implementation lives** — the Algorithms primer's *Recursion & Divide and Conquer* topic has the commented reference implementation and complexity derivation.

---

## Trees

### Summary

**What this topic covers**

The pattern family for problems where the input is a `TreeNode` (binary tree or BST). Four traversal modes plus an entire vocabulary of recursive idioms: (1) **preorder** (root → L → R) for serialise/clone/decide-before-children; (2) **inorder** (L → root → R) for BST sorted iteration; (3) **postorder** (L → R → root) for aggregate-from-children problems (height, diameter, deletions); (4) **level-order BFS** for level-by-level problems (right side view, minimum depth). Plus the two foundational idioms: the **"two values up the recursion"** pattern (return one value for "this subtree's contribution", maintain a nonlocal for "best anywhere") used in diameter, max path sum, longest univalue path; and the **BST bounds validation** pattern that uses passed-down lo/hi rather than just comparing to immediate children. The 7 questions cover the templates, BST construction from traversals, LCA (BST version vs general binary tree), iterative inorder with an explicit stack, and the senior-level Maximum Path Sum problem.

**Mental model**

Tree problems test whether you can think recursively about a structure with no inherent order. The mental shift is **postorder thinking**: instead of imagining a top-down pass, picture each node asking its children "what's your answer?" and combining them. Height = `1 + max(left_height, right_height)`; size = `1 + left_size + right_size`; sum = `val + left_sum + right_sum`; "is BST" = "left is BST and right is BST and root.val is in (left_max, right_min)". The recursion writes itself once you frame the subproblem as "what does each subtree contribute". The "two values up" pattern is the senior-level extension: `depth(node)` returns the height to the parent, but inside `depth` you also update a `nonlocal best` with `left + right` (the diameter through this node). The return value is what flows up; the nonlocal is what accumulates across the whole tree. The other senior pattern is BST validation with bounds: comparing `root.val` to `root.left.val` and `root.right.val` is **wrong** (a single mis-ordered descendant can pass); the correct version passes `(lo, hi)` down the recursion and tightens the bounds at each step. Get those two patterns right and you've covered 80% of tree interview problems.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 270" role="img" aria-label="Each node returns its height to its parent; the longest path, 4 edges, sits inside the left subtree and never touches the root" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Diameter: two values, two jobs</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="217.4,50.1 142.6,85.9"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="242.4,50.6 307.6,85.4"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="119.9,101.7 90.1,130.3"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="140.1,101.7 169.9,130.3"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="72.6,151.9 57.4,176.1"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="187.4,151.9 202.6,176.1"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="230" cy="44" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="230" y="48.3" text-anchor="middle">4</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="130" cy="92" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="130" y="96.3" text-anchor="middle">3</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="320" cy="92" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="320" y="96.3" text-anchor="middle">1</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="80" cy="140" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="80" y="144.3" text-anchor="middle">2</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="180" cy="140" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="180" y="144.3" text-anchor="middle">2</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="50" cy="188" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="50" y="192.3" text-anchor="middle">1</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="210" cy="188" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="210" y="192.3" text-anchor="middle">1</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="130" y="146" text-anchor="middle">4 edges</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="262" y="142" text-anchor="start">in the node:</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="262" y="157" text-anchor="start">height, returned</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="262" y="172" text-anchor="start">to the parent</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="20" y="226" text-anchor="start">Return</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="104" y="226" text-anchor="start">1 + max(left, right)</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="20" y="244" text-anchor="start">Best so far</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="104" y="244" text-anchor="start">left + right, kept outside the recursion</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="263" text-anchor="middle">The best path need not pass through the root.</text>
</svg>
```

**Key terms**

- **Preorder** — visit root, recurse left, recurse right. For serialisation, cloning, decide-before-children.
- **Inorder** — recurse left, visit root, recurse right. For BST gives sorted order.
- **Postorder** — recurse left, recurse right, visit root. For aggregate-from-children (height, size, deletions).
- **Level-order BFS** — queue-based, level by level. For "right side view", "average per level", "minimum depth".
- **Postorder aggregation** — return a subtree's contribution, combine at each parent.
- **"Two values up"** — return one value (subtree's contribution), update a nonlocal (best anywhere).
- **BST bounds validation** — pass `(lo, hi)` down; at each node check `lo < val < hi` and tighten for recursion.
- **LCA in BST** — walk down; if both in left → recurse left, both in right → recurse right, else current is LCA.
- **LCA in general tree** — postorder; node is LCA when subtrees return finding p and q separately.
- **Iterative inorder** — explicit stack simulates the call stack; push left chain, pop visit, push right.
- **Construction from traversals** — pre + in or post + in (with distinct values) uniquely reconstructs.
- **Tree DP** — postorder with multiple return values (e.g. "rob this node + can't rob children" vs "don't rob this node").

**Why interviewers ask this**

Three signals. (1) **Recursive fluency** — trees are the cleanest test for "can you think recursively?". Junior candidates write iterative loops with explicit stacks; senior candidates write a postorder function in 6 lines and articulate the subproblem. (2) **BST vs general tree distinction** — junior candidates conflate BSTs and binary trees; senior candidates know that BST gives free sorted iteration (inorder) and `O(log N)` ops on balanced BSTs, vs general binary trees which are just "anything goes". The interviewer reaches for "validate BST" specifically to test this. (3) **The "two values up" pattern** — Maximum Path Sum and Diameter are the canonical tests. A candidate who returns the diameter and also returns the height, mixing them in one variable, fails; a candidate who separates "what flows up" from "what accumulates" succeeds. This is the senior tell.

**Common confusions**

- "BST validation just compares to immediate children" — wrong; you need bounds propagated down. `root = [10, 5, 15, null, null, 6, 20]` passes the immediate check but isn't a BST.
- "Inorder traversal works for any binary tree" — it works mechanically; only on BST does it produce sorted output.
- "Diameter is height(left) + height(right) at the root" — only if the longest path passes through the root; in general it can be entirely in a subtree. Use the "two values up" pattern.
- "Iterative tree traversal needs a visited set" — no, the recursive call stack (or explicit stack) handles that.
- "LCA in BST and general tree are the same algorithm" — different. BST uses the value-ordering property; general tree uses postorder with subtree-found checks.
- "Constructing from preorder alone is enough" — no; you need inorder (or postorder) too. With distinct values, pre+in or post+in is unique.

**What follows from this topic**

Trees are the gateway to Graph Traversals (the same DFS/BFS, generalised to arbitrary edges with a visited set). The postorder aggregation pattern is the foundation of Tree DP (House Robber III, Binary Tree Cameras). The "two values up" pattern recurs in Longest Univalue Path, Diameter, Maximum Path Sum — recognise it and the variants write themselves. Serialise/Deserialise is the bridge to system design (designing the wire format for distributed trees). And the BST-specific tricks (iterative inorder for "Kth smallest", bounds validation) prepare you for self-balancing tree topics in the Less-Common section (AVL, Red-Black, B-Tree).

### Recognition — signals that map to this pattern

- **Keyword phrases** — "given the `root` of a binary tree" is the whole signal on its own: a `TreeNode` input means recursion by default, because the subproblem is always "the same question, asked of a child". "Binary **search** tree" is a different phrase and a different problem — it licenses ordering arguments (inorder is sorted; you may discard an entire subtree). "Level", "depth", "each row", "right side view" point at level-order BFS, because they name a horizontal slice that plain recursion doesn't produce in order. "Path" means a connected chain, so the answer is assembled by combining a left contribution and a right contribution at some turning node. "Ancestor", "descendant", "subtree" are vertical relationships → DFS. "Serialise", "clone", "copy" → preorder, because a root must exist before children attach to it.
- **Input shape** — a `TreeNode` with `.left`/`.right` (or an n-ary `children` list); sometimes a level-order array with `null` holes you deserialise first. Occasionally *two* traversals (preorder + inorder, distinct values), which is a reconstruction problem. Arbitrary edges with possible cycles is not a tree — go to Graph Traversals; but `n` nodes, `n-1` edges and connectivity *is* a tree, merely adjacency-encoded.
- **Objective verbs** — "maximum depth", "invert", "validate", "diameter", "count paths summing to `k`", "kth smallest", "lowest common ancestor", "is balanced", "flatten", "serialise".
- **Constraint clues** — `n ≤ 10⁴`–`10⁵` with a single expected pass means `O(n)`, so per-node work must be `O(1)`: recomputing a height inside the recursion makes it `O(n²)` and times out. Height `h` can equal `n` on a skewed tree, so recursion costs `O(n)` stack — say so, and offer the explicit-stack alternative. An `O(log n)` target with a BST input means "descend one path, never traverse".
- **Disambiguators**
  - **DFS vs BFS** — ask "does the answer depend on distance from the root?" Yes (minimum depth, per-level lists, first node at a depth) → BFS, because it visits in non-decreasing depth order and can stop the instant it finds one. No — the answer is about a subtree's contents (height, sum, validity, LCA) → DFS, since BFS forces you to rebuild parent-child aggregation by hand.
  - **Top-down vs bottom-up** — ask "does a node need information from its ancestors or from its descendants?" Ancestors → pass state **down** as parameters (BST bounds `(lo, hi)`, the path so far, a running prefix sum). Descendants → return state **up** and combine in postorder (height, diameter, balance). Needing both is normal: parameters descend, return values ascend.
  - **BST vs general binary tree** — ask "is value ordering guaranteed?" If yes, prefer the ordering over the traversal: inorder yields sorted output (kth smallest in `O(h + k)`), and comparisons prune a whole side (`O(h)` LCA, search, insert). If no, every node is a candidate and you must visit all `n`.
  - **Recursion vs explicit stack** — ask "can `h` reach `n`?" A skewed tree at `n = 10⁵` overflows Python's default limit; switch to the iterative inorder template rather than raising the limit.
- **Anti-signals** — a "tree" that is really a grid, a cyclic graph, or a DAG with shared children: a node reachable by two parents needs a `visited` set, which is Graph Traversals, not this. "Kth smallest in a *stream*" is a heap, not a BST walk. Prefix-of-string problems that say "tree" are Tries.

### Q1. Walk me through the postorder aggregation template using Diameter as the example.

```python
def diameter(root):
    best = 0
    def depth(node):
        nonlocal best
        if not node: return 0
        left = depth(node.left)
        right = depth(node.right)
        best = max(best, left + right)  # diameter through this node
        return 1 + max(left, right)     # height returned to parent
    depth(root)
    return best
```

Two distinct values: `depth(node)` returns the height of the subtree (what flows up to the parent's recursion), and `best` (nonlocal) accumulates the best diameter seen anywhere in the tree. The diameter through any given node is `left_depth + right_depth`; the best across the whole tree is the max of these. The trick is separating "what each node contributes to its parent" from "what we're optimising overall". O(N).

### Q2. Walk me through BST validation with bounds.

```python
def is_bst(root, lo=float('-inf'), hi=float('inf')):
    if not root: return True
    if not (lo < root.val < hi): return False
    return (is_bst(root.left, lo, root.val) and
            is_bst(root.right, root.val, hi))
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="Root 10, left child 5, and 12 as the right child of 5, which breaks the bound inherited from the root" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Why a BST check needs bounds</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="198.7,62.2 147.0,99.7"/>
  <path d="M141.3,103.8L144.7,96.4L149.3,102.9Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="141.3,120.2 193.0,157.7"/>
  <path d="M198.7,161.8L190.7,160.9L195.3,154.4Z" fill="var(--accent)"/>
  <circle cx="210" cy="54" r="16" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="210" y="58.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <circle cx="130" cy="112" r="16" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="130" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="210" cy="170" r="16" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="210" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">12</text>
  <text x="236" y="58" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">allowed (−∞, ∞)</text>
  <text x="106" y="116" text-anchor="end" font-size="11" fill="currentColor" fill-opacity=".85">allowed (−∞, 10)</text>
  <text x="236" y="166" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">allowed (5, 10)</text>
  <text x="236" y="183" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">12 is outside</text>
  <text x="158" y="76" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">hi = 10</text>
  <text x="158" y="152" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">lo = 5</text>
  <text x="200" y="218" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A parent-only check passes 12, since 12 &gt; 5.</text>
  <text x="200" y="235" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The bound carried down from the root rejects it.</text>
</svg>
```

The bounds tighten at each step: when going left, `hi = root.val`; when going right, `lo = root.val`. Comparing only to immediate children is wrong because a deeper descendant can violate the BST property — e.g. root 10, left child 5, left child's right child 12 (passes local check, but 12 > 10 violates global BST). The bounds propagation catches this. O(N).

### Q3. Walk me through Level Order BFS.

```python
from collections import deque

def level_order(root):
    if not root: return []
    result = []
    q = deque([root])
    while q:
        level = []
        for _ in range(len(q)):  # snapshot the level size
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        result.append(level)
    return result
```

The `for _ in range(len(q))` snapshot is what gives you level-by-level grouping — without it, you'd process all nodes together. Variants: for "right side view" emit the last node of each level; for "minimum depth" return the depth when you hit the first leaf; for "average per level" sum the level and divide. O(N).

### Q4. Walk me through Lowest Common Ancestor for BST vs general binary tree.

**BST LCA**: walk down from root. If both p and q are less than current → go left. Both greater → go right. Else (split, or current equals one of them) → current is LCA.

```python
def lca_bst(root, p, q):
    while root:
        if p.val < root.val and q.val < root.val: root = root.left
        elif p.val > root.val and q.val > root.val: root = root.right
        else: return root
    return None
```

**General binary tree LCA**: postorder; node is LCA when both subtrees report finding one of (p, q).

```python
def lca(root, p, q):
    if not root or root == p or root == q: return root
    left = lca(root.left, p, q)
    right = lca(root.right, p, q)
    if left and right: return root  # split, current is LCA
    return left or right
```

BST is O(log N) balanced (height), O(N) skewed; general tree is O(N). The interviewer often asks both to confirm you can distinguish.

### Q5. Walk me through iterative inorder traversal.

Simulate the recursion with an explicit stack: push the left chain, pop and visit, then move to the right subtree.

```python
def inorder_iterative(root):
    result = []
    stack = []
    curr = root
    while curr or stack:
        while curr:
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()
        result.append(curr.val)
        curr = curr.right
    return result
```

The structure: outer loop runs while there's anywhere to go. Inner while pushes the entire left chain. Pop and visit, then pivot to the right subtree (which will be processed by the next outer iteration). O(N) time, O(H) stack space (H = height).

### Q6. Walk me through constructing a tree from preorder + inorder.

Preorder gives root-first; inorder gives the root split between left and right subtree. Take the first preorder element as root; find its index in inorder; left subtree is everything inorder-left-of-root, right is everything inorder-right-of-root. Recurse.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 284" role="img" aria-label="The first preorder value 3 is found in inorder, splitting it into a left part and a right part, and the resulting tree" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Preorder names the root, inorder splits</text>
  <text x="10" y="51" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">preorder</text>
  <rect x="110" y="34" width="46" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="133.0" y="51.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="156" y="34" width="46" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="179.0" y="51.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="202" y="34" width="46" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="225.0" y="51.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <rect x="248" y="34" width="46" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="271.0" y="51.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">15</text>
  <rect x="294" y="34" width="46" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="317.0" y="51.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <text x="10" y="107" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">inorder</text>
  <rect x="110" y="90" width="46" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="133.0" y="107.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="156" y="90" width="46" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="179.0" y="107.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="202" y="90" width="46" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="225.0" y="107.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">15</text>
  <rect x="248" y="90" width="46" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="271.0" y="107.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <rect x="294" y="90" width="46" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="317.0" y="107.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="133.0,60.0 173.1,86.2"/>
  <path d="M179.0,90.0L171.0,89.5L175.3,82.8Z" fill="var(--accent)"/>
  <text x="133" y="134" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">left</text>
  <text x="271.0" y="134" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">right subtree</text>
  <text x="179.0" y="134" text-anchor="middle" font-size="11.5" fill="var(--accent)">root</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="187.8,168.9 152.2,189.1"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="212.2,168.9 247.8,189.1"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="249.9,205.6 230.1,224.4"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="270.1,205.6 289.9,224.4"/>
  <circle cx="200" cy="162" r="14" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="200" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="140" cy="196" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="140" y="200.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <circle cx="260" cy="196" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="260" y="200.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <circle cx="220" cy="234" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="220" y="238.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">15</text>
  <circle cx="300" cy="234" r="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="300" y="238.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <text x="200" y="266" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Then each part is solved the same way:</text>
  <text x="200" y="280" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">on the right, 20 comes first in preorder, so it is the root.</text>
</svg>
```

```python
def build_tree(preorder, inorder):
    if not preorder or not inorder: return None
    root_val = preorder[0]
    root = TreeNode(root_val)
    idx = inorder.index(root_val)
    root.left = build_tree(preorder[1:1+idx], inorder[:idx])
    root.right = build_tree(preorder[1+idx:], inorder[idx+1:])
    return root
```

O(N²) naive; O(N) with a hash map from inorder value → index. Same shape for post + in (post gives root last instead of first).

### Q7. Senior interview angle: walk me through Maximum Path Sum.

A path can start and end at any node, must be connected, can go through any node at most once. Use "two values up" pattern: `max_gain(node)` returns the maximum path sum starting at `node` and going down through one child; `best` accumulates the best "path that turns at this node" (`node.val + max_gain(left) + max_gain(right)`).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 286" role="img" aria-label="A tree with the path 15, 20, 7 as the best turning path, and each node's upward gain" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Two values per node: turn here, or go up</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="114.7,107.5 179.2,70.0"/>
  <path d="M185.3,66.5L181.2,73.5L177.2,66.6Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="275.7,106.8 220.2,71.0"/>
  <path d="M214.3,67.2L222.3,67.6L218.0,74.4Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="69.4,161.9 86.7,136.0"/>
  <path d="M90.6,130.1L90.0,138.2L83.4,133.8Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="242.0,164.0 278.0,128.0"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="338.0,164.0 302.0,128.0"/>
  <circle cx="200" cy="58" r="16" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="200" y="62.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">−10</text>
  <circle cx="100" cy="116" r="16" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="100" y="120.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <circle cx="290" cy="116" r="16" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="290" y="120.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <circle cx="60" cy="176" r="16" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="60" y="180.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">−3</text>
  <circle cx="230" cy="176" r="16" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="230" y="180.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">15</text>
  <circle cx="350" cy="176" r="16" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="350" y="180.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <text x="118" y="80" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">up 9</text>
  <text x="272" y="80" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">up 35</text>
  <text x="314" y="113" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">turn: 42</text>
  <text x="60" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">gain −3, use 0</text>
  <text x="230" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">gain 15</text>
  <text x="350" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">gain 7</text>
  <text x="200" y="234" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">best = 20 + 15 + 7 = 42, the path that turns at 20</text>
  <text x="200" y="254" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">But 20 can pass up only one child: 20 + 15 = 35.</text>
  <text x="200" y="271" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Turning at the root is worse: −10 + 9 + 35 = 34.</text>
</svg>
```

```python
def max_path_sum(root):
    best = float('-inf')
    def max_gain(node):
        nonlocal best
        if not node: return 0
        left = max(max_gain(node.left), 0)   # ignore negative subtrees
        right = max(max_gain(node.right), 0)
        best = max(best, node.val + left + right)  # path turning here
        return node.val + max(left, right)         # path going up through one child
    max_gain(root)
    return best
```

The two senior tells: (1) clamp child contributions at 0 (negative subtrees are skipped, not included). (2) separate "path turning at this node" (the best globally) from "path going up through one child" (what flows to the parent). Mixing these in one variable is the canonical junior bug. O(N).

### Worked LeetCode mappings

> **LeetCode 104, Maximum Depth of Binary Tree** — return the number of nodes along the longest root-to-leaf path. Signals: `TreeNode` input, and the answer for a node is defined purely in terms of its two children. Therefore: bottom-up postorder. Approach: `depth(node) = 0` when `node` is null, else `1 + max(depth(left), depth(right))` — nothing is passed down, everything is returned up. `O(n)` time, `O(h)` stack, which is `O(n)` on a skewed tree. The BFS alternative (count levels) is equally valid and is the honest answer to "what if the tree is a million deep?".

> **LeetCode 102, Binary Tree Level Order Traversal** — return the node values grouped level by level. Signals: "level" plus a grouped output shape — the answer is indexed by distance from the root, which recursion does not give you in order. Therefore: BFS with a level-size snapshot. Approach: queue the root; on each outer iteration read `len(q)` *first*, pop exactly that many nodes into one list, enqueuing their children as you go. `O(n)` time, `O(w)` space where `w` is the widest level. Right side view, minimum depth, and per-level averages are the same loop with a different emit step.

> **LeetCode 98, Validate Binary Search Tree** — decide whether a binary tree satisfies the BST property. Signals: BST plus a *global* correctness claim, and the tempting local check is wrong. Therefore: top-down DFS carrying bounds. Approach: recurse with `(lo, hi)`, reject unless `lo < node.val < hi`, and tighten — `hi = node.val` going left, `lo = node.val` going right. `O(n)` time, `O(h)` space. Equivalent recognition: inorder on a valid BST is strictly increasing, so a single inorder pass tracking the previous value also works — same complexity, and it is the one to mention when the interviewer pushes on integer overflow at the sentinel bounds.

> **LeetCode 124, Binary Tree Maximum Path Sum** — the maximum sum over any connected path, which need not touch the root. Signals: "path" + "any node to any node" + negative values allowed. Therefore: the two-values-up idiom. Approach: `max_gain(node)` returns the best *downward* path through one child (clamped at `0` so negative subtrees are dropped), while a nonlocal `best` absorbs `node.val + left + right`, the path that turns at this node. `O(n)` time, `O(h)` space. Mixing the returned value and the tracked best into one variable is the classic failure here; Diameter of Binary Tree (543) is the same skeleton with edge counts instead of sums.

**Where the implementation lives** — the Algorithms primer's *Recursion & Divide and Conquer* topic has the commented reference implementation and complexity derivation.

---

## Graph Traversals (BFS / DFS)

### Summary

**What this topic covers**

The pattern family for graph and grid problems where the answer is "reach / count / shortest unweighted". Two foundational algorithms: (1) **BFS** for shortest path in unweighted graphs, level-by-level traversal, "minimum steps"; (2) **DFS** for connectivity, cycle detection, "all paths", topological-sort prep. Three structural extensions: (1) **grid-as-graph** with the standard `DIRS = [(-1,0),(1,0),(0,-1),(0,1)]` directions array; (2) **multi-source BFS** for "rotting oranges" / "walls and gates" — seed the queue with all sources at distance 0; (3) **bidirectional BFS** for "shortest transformation sequence" (Word Ladder) — search from both ends, meet in the middle, O(b^(d/2)) vs O(b^d). The 7 questions cover the canonical templates, multi-source BFS, the three-colour DFS for cycle detection in directed graphs, the visited-set discipline (in-place marking vs explicit set), and the senior-level "why BFS over DFS for shortest path" question.

**Mental model**

BFS and DFS share the same skeleton — start node, frontier, mark visited, expand — and differ only in the frontier data structure (queue vs stack). The strategic choice between them is **what you're searching for**: BFS guarantees the first time you reach a target is the shortest path (in unweighted graphs), because BFS explores by distance; DFS doesn't make that guarantee but is the right pick for "is there any path" (yes/no), connectivity components, cycle detection. The grid-as-graph trick is to treat each cell as a node with up-to-4 neighbours given by the directions array — this collapses 2D problems into 1D graph thinking. Multi-source BFS is the BFS generalisation when there are multiple starting points: seed the queue with all of them at distance 0, and BFS gives you the distance from the *nearest* source to every cell, which is exactly the right answer for "minimum time to rot every orange" or "distance from each room to the nearest gate". Bidirectional BFS is the asymptotic optimisation for problems with a known target: search from both source and target simultaneously, meeting in the middle. The branching factor `b` and depth `d` give O(b^d) for unidirectional vs O(b^(d/2)) for bidirectional — exponential improvement when the graph is large.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="Grid with walls where two sources start at distance 0 and every open cell gets the distance to its nearest source" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Multi-source BFS: one flood, two starts</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="30" y="40" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="50" y="64.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="70" y="40" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="90" y="64.3" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="110" y="40" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="130" y="64.3" text-anchor="middle">2</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="150" y="40" width="40" height="40" rx="2"/>
  <rect fill="currentColor" fill-opacity=".55" x="153" y="43" width="34" height="34" rx="2"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="190" y="40" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="210" y="64.3" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="30" y="80" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="50" y="104.3" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="70" y="80" width="40" height="40" rx="2"/>
  <rect fill="currentColor" fill-opacity=".55" x="73" y="83" width="34" height="34" rx="2"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="110" y="80" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="130" y="104.3" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="150" y="80" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="170" y="104.3" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="190" y="80" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="210" y="104.3" text-anchor="middle">2</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="30" y="120" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="50" y="144.3" text-anchor="middle">2</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="70" y="120" width="40" height="40" rx="2"/>
  <rect fill="currentColor" fill-opacity=".55" x="73" y="123" width="34" height="34" rx="2"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="110" y="120" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="130" y="144.3" text-anchor="middle">4</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="150" y="120" width="40" height="40" rx="2"/>
  <rect fill="currentColor" fill-opacity=".55" x="153" y="123" width="34" height="34" rx="2"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="190" y="120" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="210" y="144.3" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="30" y="160" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="50" y="184.3" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="70" y="160" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="90" y="184.3" text-anchor="middle">4</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="110" y="160" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="130" y="184.3" text-anchor="middle">5</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="150" y="160" width="40" height="40" rx="2"/>
  <rect fill="currentColor" fill-opacity=".55" x="153" y="163" width="34" height="34" rx="2"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="190" y="160" width="40" height="40" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="210" y="184.3" text-anchor="middle">0</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="250" y="70" text-anchor="start">0: a source</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="250" y="96" text-anchor="start">Both sources go in</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="250" y="111" text-anchor="start">the queue first.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="250" y="140" text-anchor="start">Number: steps to the</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="250" y="155" text-anchor="start">nearest source.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="250" y="184" text-anchor="start">Dark cell: wall</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="224" text-anchor="middle">Each cell is a node with up to 4 neighbours.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="239" text-anchor="middle">The first arrival is the shortest.</text>
</svg>
```

**Key terms**

- **BFS** — queue-based, level-by-level; guarantees shortest in unweighted graphs.
- **DFS** — stack-based (or recursion); used for connectivity, cycles, "all paths".
- **Visited set** — tracks nodes already explored to avoid infinite loops.
- **In-place visited marking** — for grids, mutate the cell to a "visited" sentinel to save memory.
- **Grid directions array** — `[(-1,0),(1,0),(0,-1),(0,1)]` for 4-connected; add diagonals for 8-connected.
- **Multi-source BFS** — seed the queue with all sources at distance 0; result is distance from nearest source.
- **Three-colour DFS** — white (unvisited), grey (in current path), black (fully processed); grey edge = cycle in directed graph.
- **Bidirectional BFS** — search from source and target simultaneously; intersection of the two frontiers signals a meeting.
- **Cycle detection on undirected** — DFS with parent tracking; back edge to non-parent = cycle. Or Union Find.
- **Cycle detection on directed** — three-colour DFS, or Kahn's topo sort (incomplete order = cycle).
- **0-1 BFS** — when edges are 0 or 1 weight; use deque (push 0-edges to front, 1-edges to back).
- **Connected components** — DFS / BFS from each unvisited node; count or aggregate.

**Why interviewers ask this**

Three signals. (1) **BFS vs DFS choice with justification** — junior candidates pick one arbitrarily; senior candidates name "BFS because we need shortest" or "DFS because we just need connectivity". (2) **Grid-as-graph fluency** — Number of Islands is a foundational test for whether you can see a 2D grid as a graph and reach for the canonical template (DFS from each unvisited '1' cell, mark visited in place). (3) **Multi-source BFS as a senior tell** — Rotting Oranges and Walls and Gates require seeding the queue with all sources; junior candidates write N separate BFSes; senior candidates recognise the multi-source pattern and write one. Bidirectional BFS for Word Ladder is the staff-level optimisation.

**Common confusions**

- "DFS can find shortest path" — only by exploring everything (O(V × E) in unweighted). BFS gives it in O(V + E).
- "BFS is always better" — no; for cycle detection, "all paths", or pure connectivity, DFS is cleaner.
- "I don't need a visited set" — you do, unless you're on a DAG. Without it, you'll infinite-loop or do exponential work.
- "Multi-source BFS is multiple BFSes" — it's one BFS, seeded with all sources at distance 0. The single pass gives nearest-source distance to every node.
- "DFS on undirected graph cycle detection needs a colour" — no, just check "neighbour visited and neighbour != parent".
- "I should use recursion for DFS" — fine for trees and small graphs; for deep DFS on graphs (Python recursion limit ~1000), switch to iterative with explicit stack.

**What follows from this topic**

Graph traversals are the base layer for **Weighted Graph Algorithms** (Dijkstra is BFS + priority queue), **Topological Sort** (DFS post-order or Kahn's BFS), **Union Find** (an alternative for connectivity, especially dynamic), **A*** (Dijkstra + heuristic for pathfinding). The grid-as-graph trick recurs in many BFS/DFS problems including Pacific Atlantic Water Flow, Surrounded Regions, Number of Distinct Islands. And the three-colour DFS cycle detection is the foundation for course-schedule and topological-sort cycle handling. If you can recognise "shortest unweighted" → BFS, "connectivity" → DFS or Union Find, "multi-source distance" → multi-source BFS, you've covered the recognition layer.

### Recognition — signals that map to this pattern

- **Keyword phrases** — "**minimum number of steps / moves / minutes**" is the loudest BFS tell: level-by-level expansion computes exactly that, so first arrival is provably optimal. "**Shortest path**" with no weights mentioned means BFS, not Dijkstra — a heap here is a wasted `log` factor. "**Number of / count the**" islands, provinces, or regions means DFS flood-fill: distance is irrelevant, only mutual reachability. "**All paths**" means DFS with backtracking, because you must un-mark on the way out so other paths can reuse a node. "**Simultaneously**" or "**at the same time**" (rot spreading, fire spreading) is the multi-source BFS tell — every source starts at distance 0 in one queue.
- **Input shape** — an adjacency or edge list; **an `m × n` grid of chars or ints**; a word list where neighbours differ by one letter; a set of states reachable by a fixed move set. The last two are *implicit* graphs: nothing is stored as a graph, you generate neighbours on demand.
- **Grid is a graph** — the recognition most candidates miss. A grid is a graph whose nodes are `(r, c)` cells and whose edges are the four (or eight) in-bounds neighbours from `DIRS`. The moment a 2D grid appears with "spread", "reach", "region", or "steps", stop thinking nested loops and write the traversal template with a bounds check. Same reframe for implicit state graphs — a lock combination, a word, a `(position, keys-held)` tuple: if you can enumerate a state's successors you can BFS it, and the graph never exists in memory.
- **Objective verbs** — *reach*, *count components*, *spread*, *flood*, *minimum steps*, *detect a cycle*, *clone*, *enumerate all paths*, *find the nearest X for every cell*.
- **Constraint clues** — `n ≤ 10⁵` nodes with `m ≤ 2 × 10⁵` edges, or a grid up to `1000 × 1000`, points at an `O(V + E)` single pass and rules out anything per-node-quadratic. Unweighted edges are the licence to use BFS over Dijkstra. A tiny grid (`≤ 20 × 20`) with "all paths" flips you to exponential DFS — the small bound signals that's acceptable.
- **Disambiguators**
  - **BFS vs DFS** — ask "does the answer depend on distance?" If yes, BFS: its frontier is ordered by distance, so first arrival is shortest. If the answer is only reach/count/cycle, DFS — cheaper to write, no queue.
  - **BFS vs Dijkstra** — ask "are all edge weights equal?" If yes, BFS; a heap buys nothing when every edge costs 1 and charges `O(log V)` per pop for the privilege. Differing weights need Dijkstra (or 0-1 BFS with a deque when weights are only 0 or 1).
  - **DFS vs Union Find** — ask "are edges given up front, or arriving one at a time?" Static edge list → one DFS pass. Streaming unions, or components-after-each-merge → Union Find, because DFS would re-run per query.
  - **Multi-source BFS vs BFS per source** — ask "do I need distance to the *nearest* source?" If yes, seed one queue with every source at 0; `k` separate BFSes compute the same answer `k` times slower.
  - **Graph DFS vs tree DFS** — ask "can I revisit a node?" A tree can't cycle, so no visited set; a general graph can, so omitting it is an infinite loop, not a slow program.
- **Anti-signals** — weighted edges dressed up as steps ("cost", "toll", "minutes *per edge*") → **Weighted Graph Algorithms**. "Ordering with prerequisites" → **Topological Sort**, not plain traversal. Shortest path in a *tree* needs no BFS machinery — the path is unique. Counting paths in a DAG with overlapping subproblems is **Dynamic Programming** over the topological order. And a grid where you optimise an accumulated sum per cell is grid DP: the tell is optimising a quantity rather than counting steps.

### Q1. Walk me through BFS shortest path on a grid.

```python
from collections import deque

DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]

def shortest_path(grid, start, end):
    rows, cols = len(grid), len(grid[0])
    q = deque([(start, 0)])
    visited = {start}
    while q:
        (r, c), d = q.popleft()
        if (r, c) == end:
            return d
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if (0 <= nr < rows and 0 <= nc < cols
                and (nr, nc) not in visited
                and grid[nr][nc] != '#'):
                visited.add((nr, nc))
                q.append(((nr, nc), d + 1))
    return -1
```

Key invariant: mark visited *when enqueueing*, not when dequeueing. Otherwise you'll enqueue the same node multiple times, blowing up the queue. O(rows × cols).

### Q2. Walk me through Number of Islands (DFS with in-place visited marking).

```python
def num_islands(grid):
    if not grid: return 0
    rows, cols = len(grid), len(grid[0])
    count = 0
    def dfs(r, c):
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] != '1':
            return
        grid[r][c] = '0'  # mark visited in place
        for dr, dc in DIRS:
            dfs(r + dr, c + dc)
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1':
                count += 1
                dfs(r, c)
    return count
```

The in-place marking saves O(rows × cols) space at the cost of mutating the input — interview convention varies, mention both options. For deep grids (millions of cells), iterative BFS/DFS avoids Python's recursion-depth limit. O(rows × cols).

### Q3. Walk me through Multi-Source BFS with Rotting Oranges.

Seed the queue with *all* initially rotten oranges at distance 0; BFS gives each cell its distance to the nearest rotten orange.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 236" role="img" aria-label="A grid with two rotten oranges and the minute at which each other cell rots" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Every rotten orange starts at minute 0</text>
  <text x="22" y="46" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">start</text>
  <text x="222" y="46" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">minute each cell rots</text>
  <rect x="22" y="56" width="38" height="38" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="41.0" y="79.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">R</text>
  <rect x="222" y="56" width="38" height="38" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="241.0" y="79.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="60" y="56" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="79.0" y="79.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <rect x="260" y="56" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="279.0" y="79.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="98" y="56" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="117.0" y="79.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <rect x="298" y="56" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="317.0" y="79.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="136" y="56" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="155.0" y="79.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <rect x="336" y="56" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="355.0" y="79.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="22" y="94" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="41.0" y="117.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <rect x="222" y="94" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="241.0" y="117.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="60" y="94" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="260" y="94" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="98" y="94" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="117.0" y="117.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <rect x="298" y="94" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="317.0" y="117.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="136" y="94" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="155.0" y="117.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <rect x="336" y="94" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="355.0" y="117.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="22" y="132" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="41.0" y="155.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <rect x="222" y="132" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="241.0" y="155.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="60" y="132" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="79.0" y="155.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <rect x="260" y="132" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="279.0" y="155.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="98" y="132" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="117.0" y="155.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <rect x="298" y="132" width="38" height="38" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="317.0" y="155.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="136" y="132" width="38" height="38" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="155.0" y="155.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">R</text>
  <rect x="336" y="132" width="38" height="38" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="355.0" y="155.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="180.0,113.0 209.0,113.0"/>
  <path d="M216.0,113.0L209.0,117.0L209.0,109.0Z" fill="var(--accent)"/>
  <text x="200" y="190" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">R rotten, f fresh, dashed empty</text>
  <text x="200" y="210" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">One BFS from both sources: the answer is 2 minutes.</text>
  <text x="200" y="227" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each cell gets its distance to the nearest rotten orange.</text>
</svg>
```

```python
from collections import deque

def oranges_rotting(grid):
    rows, cols = len(grid), len(grid[0])
    q = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                q.append((r, c, 0))  # (row, col, time)
            elif grid[r][c] == 1:
                fresh += 1
    max_time = 0
    while q:
        r, c, t = q.popleft()
        max_time = max(max_time, t)
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                grid[nr][nc] = 2
                fresh -= 1
                q.append((nr, nc, t + 1))
    return max_time if fresh == 0 else -1
```

Single BFS gives the answer in O(rows × cols). The alternative — BFS from each rotten orange separately — is O(rotten × rows × cols), strictly worse.

### Q4. Walk me through cycle detection in a directed graph (three-colour DFS).

White (unvisited), grey (in current DFS path), black (fully processed). A back-edge to a grey node is a cycle.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="A directed graph at the moment depth-first search finds an edge from D back to B, which is still on the path" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Three colours: grey means on the current path</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="62.6,95.8 121.8,141.9"/>
  <path d="M127.4,146.2L119.4,145.0L124.3,138.7Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="66.0,86.0 117.0,86.0"/>
  <path d="M124.0,86.0L117.0,90.0L117.0,82.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="156.0,86.0 207.0,86.0"/>
  <path d="M214.0,86.0L207.0,90.0L207.0,82.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="217.4,95.8 158.2,141.9"/>
  <path d="M152.6,146.2L155.7,138.7L160.6,145.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="246.0,86.0 297.0,86.0"/>
  <path d="M304.0,86.0L297.0,90.0L297.0,82.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="320.0,102.0 320.0,133.0"/>
  <path d="M320.0,140.0L316.0,133.0L324.0,133.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="320.0,70.0 320.0,46.0 140.0,46.0 140.0,63.0"/>
  <path d="M140.0,70.0L136.0,63.0L144.0,63.0Z" fill="var(--accent)"/>
  <text x="230" y="40" text-anchor="middle" font-size="11.5" fill="var(--accent)">D → B: B is grey, so a cycle</text>
  <circle cx="50" cy="86" r="16" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="50" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <circle cx="140" cy="86" r="16" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="140" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <circle cx="230" cy="86" r="16" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="230" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <circle cx="320" cy="86" r="16" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="320" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <circle cx="140" cy="156" r="16" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="140" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <circle cx="140" cy="156" r="12" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="320" cy="156" r="16" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="320" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">F</text>
  <text x="140" y="188" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">black: finished</text>
  <text x="320" y="188" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">white: not visited</text>
  <text x="200" y="212" text-anchor="middle" font-size="11.5" fill="var(--accent)">A, B, C, D are grey: the path the search is on now.</text>
  <text x="200" y="233" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">C → E also reaches a visited node, but E is black:</text>
  <text x="200" y="249" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">finished, not on the path, so that edge is no cycle.</text>
</svg>
```

```python
WHITE, GREY, BLACK = 0, 1, 2

def has_cycle_directed(graph):
    color = {u: WHITE for u in graph}
    def dfs(u):
        color[u] = GREY
        for v in graph[u]:
            if color[v] == GREY: return True   # back edge → cycle
            if color[v] == WHITE and dfs(v): return True
        color[u] = BLACK
        return False
    for u in graph:
        if color[u] == WHITE and dfs(u):
            return True
    return False
```

For undirected graphs, the simpler "DFS with parent tracking, back-edge to non-parent = cycle" works (no need for three colours). The colour trick is specifically for directed graphs where you need to distinguish "in current path" from "already visited".

### Q5. Walk me through Word Ladder (BFS) and the bidirectional optimisation.

Unidirectional BFS: queue of `(word, length)`; for each word, try changing each character to each of 26 letters, check if the result is in the word list, enqueue.

Bidirectional BFS: maintain two frontiers (from begin and end); always expand the smaller; when expanding, check if you hit a word in the other frontier (success).

```python
def ladder_length(begin, end, word_list):
    word_set = set(word_list)
    if end not in word_set: return 0
    front, back = {begin}, {end}
    length = 1
    while front and back:
        if len(front) > len(back):
            front, back = back, front
        next_front = set()
        for w in front:
            for i in range(len(w)):
                for c in 'abcdefghijklmnopqrstuvwxyz':
                    nw = w[:i] + c + w[i+1:]
                    if nw in back: return length + 1
                    if nw in word_set:
                        next_front.add(nw)
                        word_set.remove(nw)
        front = next_front
        length += 1
    return 0
```

The asymptotic win: unidirectional is O(b^d), bidirectional is O(b^(d/2)) where `b` is branching factor (26 × len(word)). For Word Ladder, this is a meaningful speedup on hard cases.

### Q6. What's the trap with in-place visited marking?

Two traps: (1) **callers may not expect mutation** — if the grid is passed by reference and the caller reuses it, you've corrupted their data. Document this or restore after. (2) **the sentinel value must be unambiguous** — if you mark visited as '0' on a grid where '0' was meaningful (water), you've conflated "originally water" with "visited land". For ambiguous cases, use an explicit `visited` set or a separate sentinel value (e.g. `'#'`).

### Q7. Senior interview angle: why BFS over DFS for shortest path?

BFS explores by **distance** — at any point during BFS, all nodes in the queue are at distance ≤ k+1, where k is the current popped distance. The first time you reach the target is therefore the shortest path. DFS explores by **path** — it might find any path quickly but doesn't guarantee shortest unless it exhausts all paths (O(V × paths) instead of O(V + E)). The deeper point: BFS is the foundation of Dijkstra (which generalises BFS to weighted graphs with a priority queue), and 0-1 BFS (which uses a deque to handle 0-or-1 weighted edges in O(V+E)). The senior tell is naming these connections — "BFS, Dijkstra, and A* are the same algorithm with different frontier data structures (queue, min-heap, min-heap-with-heuristic)".

### Worked LeetCode mappings

> **LeetCode 200, Number of Islands** — count connected groups of `'1'` cells in an `m × n` grid. Signals: a grid (so: a graph), "count", "adjacent", and no notion of distance anywhere in the statement. Therefore: DFS flood-fill, the connectivity half of the pattern, not BFS. Approach: scan every cell; on an unvisited `'1'`, increment the counter and flood-fill its whole component, marking cells visited in place. Each cell is entered once, so `O(m × n)` time and `O(m × n)` worst-case recursion depth (a grid that is entirely land).

> **LeetCode 133, Clone Graph** — deep-copy a connected undirected graph given one node. Signals: an explicit adjacency-list graph, "each node", and cycles are possible because the graph is undirected. Therefore: any traversal — DFS or BFS both work, since order is irrelevant — with a `original → clone` hash map doing double duty as the visited set. Approach: on first sight of a node, create its clone and record it; recurse into neighbours, appending their clones. The map is what stops the cycle from becoming infinite recursion. `O(V + E)` time, `O(V)` space.

> **LeetCode 994, Rotting Oranges** — every minute, rot spreads from each rotten orange to its 4-adjacent fresh ones; return the minutes until none are fresh, or `-1`. Signals: "minimum minutes" (distance), a grid, and *many* starting points spreading *simultaneously*. Therefore: multi-source BFS — the exact case where looping a separate BFS per rotten orange is `O(rotten × m × n)` for no benefit. Approach: seed the queue with every rotten cell at time 0 and count the fresh ones; BFS outward, decrementing the fresh count; the answer is the last time value, or `-1` if any fresh orange remains. `O(m × n)` time and space.

> **LeetCode 127, Word Ladder** — transform `beginWord` into `endWord` one letter at a time, each intermediate in the dictionary, returning the shortest sequence length. Signals: "shortest transformation sequence", every transformation costs the same, and there is *no graph in the input* — this is the implicit-graph tell, with words as nodes and one-letter edits as unit edges. Therefore: BFS, upgraded to bidirectional BFS since both endpoints are known. Approach: expand the smaller of the two frontiers, generating the `26 × L` single-letter mutations of each word and keeping those in the dictionary; when a generated word appears in the opposite frontier, the frontiers have met. Unidirectional is `O(bᵈ)`; bidirectional is `O(b^(d/2))`.

**Where the implementation lives** — the Algorithms primer's *Graph Traversal & Topological Sort* topic has the commented reference implementation and complexity derivation.

---

## Weighted Graph Algorithms

### Summary

**What this topic covers**

The pattern family for graph problems with edge weights: shortest path, minimum spanning tree, and detection of negative cycles. Four algorithms with distinct sweet spots: (1) **Dijkstra** — single-source shortest path, non-negative weights, O((V+E) log V) with a binary heap; the default; (2) **Bellman-Ford** — single-source, handles negative weights, detects negative cycles, O(V·E); (3) **Floyd-Warshall** — all-pairs shortest paths, V ≤ 400, O(V³); handles negative weights but not negative cycles; (4) **A*** — single-pair with an admissible heuristic; Dijkstra with a "distance to target" estimate added to the priority. Plus two MST algorithms: **Kruskal** (sort edges, add smallest if no cycle, uses Union Find) and **Prim** (grow from a vertex, heap-based, like Dijkstra). The 8 questions cover the templates, the "stale entry" trick in Python's heapq Dijkstra, the K-stops constraint variant, the MST algorithm comparison, and the senior-level recognition signals.

**Mental model**

Weighted graphs add one degree of freedom to BFS/DFS: edges have costs, so "shortest" means "minimum total weight" rather than "fewest hops". Dijkstra is the generalisation of BFS: instead of a FIFO queue, use a priority queue keyed by accumulated distance; pop the closest unvisited node, relax its edges. The correctness depends on **non-negative weights** — once you pop a node, its distance is finalised (no later path can be shorter because all later edges only add positive weight). Bellman-Ford drops the non-negative assumption at the cost of O(V·E) — it iterates V-1 times, relaxing every edge each pass, which is enough to find the shortest path to every node (longest possible shortest-path has V-1 edges). One extra pass detects negative cycles (if anything still updates, a negative cycle exists). Floyd-Warshall is the all-pairs version, using dynamic programming over intermediate vertices: `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])` for each intermediate k. The triple loop gives O(V³), only viable for V ≤ 400. For MST, the analogy is "grow a tree using cheapest edges without forming cycles" — Kruskal sorts edges globally and uses Union Find for cycle check; Prim grows incrementally from a starting vertex using a min-heap of cut-crossing edges. Both give the same MST; pick by graph density (Kruskal for sparse, Prim for dense).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 290" role="img" aria-label="Dijkstra: A is first pushed at 4, then at 3 through B; the old entry is popped later and skipped as stale" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Dijkstra: the old entry goes stale</text>
  <polyline stroke="currentColor" stroke-opacity=".65" stroke-width="1.6" stroke-dasharray="5 4" fill="none" points="54.4,85 108.4,58.5"/>
  <path fill="currentColor" fill-opacity=".8" d="M115.6,55L110.4,62.6L106.5,54.5Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="79" y="62" text-anchor="middle">4</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="54.1,99.5 108.8,128.7"/>
  <path fill="var(--accent)" d="M115.9,132.5L106.7,132.7L110.9,124.7Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="79" y="132" text-anchor="middle">1</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="130,124 130,72"/>
  <path fill="var(--accent)" d="M130,64L134.5,72L125.5,72Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="142" y="98" text-anchor="middle">2</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="144.6,54.4 208,82.3"/>
  <path fill="var(--accent)" d="M215.4,85.6L206.2,86.5L209.8,78.2Z"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="184" y="62" text-anchor="middle">5</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="40" cy="92" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="40" y="96.3" text-anchor="middle">S</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="130" cy="140" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="130" y="144.3" text-anchor="middle">B</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="130" cy="48" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="130" y="52.3" text-anchor="middle">A</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="230" cy="92" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="230" y="96.3" text-anchor="middle">C</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="130" y="176" text-anchor="middle">best distances: B 1, A 3, C 8</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="276" y="62" text-anchor="start">dist[A]</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="276" y="80" text-anchor="start">4, then 3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="276" y="97" text-anchor="start">through B</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="20" y="206" text-anchor="start">Popped, cheapest first:</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="20" y="216" width="64" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="52" y="234.1" text-anchor="middle">0, S</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="94" y="216" width="64" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="126" y="234.1" text-anchor="middle">1, B</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="168" y="216" width="64" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="234.1" text-anchor="middle">3, A</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="242" y="216" width="64" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="274" y="234.1" text-anchor="middle">4, A</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="316" y="216" width="64" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="348" y="234.1" text-anchor="middle">8, C</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="274" y="260" text-anchor="middle">skip: 4 &gt; 3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="281" text-anchor="middle">The heap cannot lower a key, so it holds both entries.</text>
</svg>
```

**Key terms**

- **Dijkstra** — single-source shortest path with non-negative weights; O((V+E) log V) with binary heap.
- **Bellman-Ford** — handles negative weights, detects negative cycles; O(V·E).
- **Floyd-Warshall** — all-pairs shortest paths via DP; O(V³).
- **A*** — Dijkstra + heuristic; faster for single-pair on grids with a good admissible heuristic (e.g. Manhattan distance).
- **0-1 BFS** — for graphs with only 0-or-1 edge weights; deque-based, O(V+E).
- **MST (Minimum Spanning Tree)** — subset of edges connecting all V vertices with minimum total weight (V-1 edges, no cycle).
- **Kruskal** — sort edges, add smallest if no cycle (Union Find); O(E log E).
- **Prim** — grow MST from a vertex using min-heap; O((V+E) log V).
- **Edge relaxation** — `if dist[u] + w < dist[v]: dist[v] = dist[u] + w`; the universal shortest-path update.
- **Stale heap entry** — Python's heapq has no decrease-key; push a new entry and lazy-discard old ones via `if d > dist[u]: continue`.
- **Negative cycle** — a cycle with negative total weight; makes "shortest path" undefined (can loop forever).
- **K-stops constraint** — modified Dijkstra on `(node, hops_used)` state, or Bellman-Ford with K iterations.

**Why interviewers ask this**

Three signals. (1) **Algorithm choice with justification** — junior candidates pick "Dijkstra" reflexively; senior candidates ask "are weights non-negative?", "do we need all-pairs or single-source?", "is there a K-stops constraint?", and pick the right algorithm. (2) **Python heapq idiom** — the "stale entry" trick is the specific gotcha for Python implementations of Dijkstra (no native decrease-key). Knowing to write `if d > dist[u]: continue` after the pop is the senior tell. (3) **K-stops as a generalisation test** — Cheapest Flights Within K Stops is the canonical hard problem because pure Dijkstra doesn't work (greedy commits to shortest distance, but with the K-edge constraint a longer path might be reachable in fewer hops). The fix — Bellman-Ford with K iterations, or Dijkstra on `(node, edges_used)` state — is the senior tell.

**Common confusions**

- "Dijkstra works with negative weights" — no, it requires non-negative. Negative weights break the "once popped, distance is final" invariant.
- "Bellman-Ford is always slower" — yes, O(V·E) vs O((V+E) log V), but it's the only option with negative weights or for negative-cycle detection.
- "Floyd-Warshall is for sparse graphs" — opposite; it's O(V³) regardless of edge count, so it's competitive only when V is small (≤ 400) and you need all-pairs.
- "Prim and Kruskal give different MSTs" — they give the same total weight; the specific tree may differ when there are ties.
- "A* is always faster than Dijkstra" — only with a good admissible heuristic; with a useless heuristic (always 0), A* degenerates to Dijkstra.
- "K-stops Dijkstra works without state augmentation" — no; you need `(node, hops_used)` as the state, otherwise greedy commits prevent finding the right answer.

**What follows from this topic**

Weighted graphs are the gateway to **A*** (grid pathfinding in games), **network flow** (max-flow / min-cut), and many optimisation problems that reduce to shortest path. The MST algorithms feed into network design (cheapest way to connect N points), the Kruskal version directly uses **Union Find**. Bellman-Ford is the foundation of **arbitrage detection** (cycle with negative log-weights = arbitrage opportunity). Floyd-Warshall, despite its O(V³) cost, is the right answer for small dense graphs and pairs naturally with **transitive closure** queries. If you can name Dijkstra vs Bellman-Ford vs Floyd-Warshall by signal in 10 seconds and write the heap-based Dijkstra with stale-entry handling, you've earned the pattern.

### Recognition — signals that map to this pattern

- **Keyword phrases** — "minimum **cost** to reach", "**cheapest** flight", "shortest **time** for all nodes to receive the signal", "connect all points with **minimum total cost**". The tell is a scalar attached to each connection — cost, price, time, distance, effort. Once traversing one edge is not interchangeable with traversing another, "fewest hops" stops being the answer and you need a cost-ordered search. "Negative", "refund", "arbitrage" rule Dijkstra out on sight; "between **every pair**" flips you to all-pairs.
- **Input shape** — an edge list of `[u, v, w]` triples, or an adjacency list of `(neighbour, weight)` pairs; an `n × n` matrix of pairwise distances; a grid where entering cell `(r, c)` costs `grid[r][c]` (the weight sits on the destination, not the edge); or points in the plane with an implied complete graph.
- **Objective verbs** — "minimise total cost", "minimise the **maximum** edge along the path" (bottleneck/minimax, not sum), "connect **all** nodes as cheaply as possible" (spanning tree, not path), "return the cost for every pair", "detect a profitable cycle", "reach the target **within K stops**".
- **Constraint clues** — `V ≤ 400` plus "answer every query" → Floyd-Warshall, `O(V³)` ≈ 6.4×10⁷, fine. `V, E ≤ 10⁵` with non-negative weights → Dijkstra, `O((V + E) log V)`. `V·E ≤ 10⁷` and weights may be negative → Bellman-Ford, `O(V·E)`. Weights restricted to `{0, 1}` → 0-1 BFS with a deque, `O(V + E)`, no heap. All weights equal → plain BFS; a heap there pays a needless `log V`.
- **Disambiguators**
  - **BFS vs Dijkstra** — *are all edge weights identical?* If yes, BFS is correct and strictly faster: with uniform weights the FIFO queue already dequeues in nondecreasing distance order, so the heap re-derives an ordering you get free.
  - **Dijkstra vs Bellman-Ford** — *can any edge weight be negative?* Dijkstra finalises a node the moment it pops it, sound only when every remaining edge adds cost. One negative edge can make a longer-looking route cheaper later, killing the invariant — so you need Bellman-Ford's `V−1` relaxation passes, plus the extra pass if you must *detect* a negative cycle (Floyd-Warshall can too, but at `O(V³)`).
  - **Single-source vs Floyd-Warshall** — *how many sources need answers?* One → Dijkstra/Bellman-Ford. All pairs on a small `V` → Floyd-Warshall: `V` separate Dijkstra runs cost `O(V·E log V)`, worse than `O(V³)` once the graph is dense.
  - **Shortest path vs MST** — *am I connecting two nodes or all of them?* "Cheapest way to reach `dst`" is a path; "cheapest way to keep everything connected" is a spanning tree. An MST does **not** contain shortest paths between its nodes — routing on one is a classic wrong answer.
  - **Dijkstra vs hop-limited relaxation** — *is there a cap on edges used?* A `≤ K stops` constraint breaks finalise-on-pop; run Bellman-Ford exactly `K+1` times, or Dijkstra over an augmented `(node, hops_used)` state.
- **Anti-signals** — a weighted **DAG** needs no heap: topologically order it and relax once, `O(V + E)`. "**Longest** path" in a general graph is NP-hard — negating weights and running Dijkstra is not a fix. "Minimum number of moves" on a uniform-cost grid is BFS. And for "smallest threshold `T` making the target reachable using only edges `≤ T`", binary search on `T` plus a BFS or Union-Find check usually beats a minimax Dijkstra.

### Q1. Walk me through Dijkstra with Python heapq.

```python
import heapq

def dijkstra(graph, source):
    """graph[u] = list of (v, weight). Returns dist dict."""
    dist = {u: float('inf') for u in graph}
    dist[source] = 0
    pq = [(0, source)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:  # stale entry, skip
            continue
        for v, w in graph[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                heapq.heappush(pq, (nd, v))
    return dist
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 292" role="img" aria-label="A small weighted graph and the order of heap pops, one of which is a stale entry for A" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Dijkstra: old heap entries are skipped</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="85.0,52.0 208.0,52.0"/>
  <path d="M215.0,52.0L208.0,56.0L208.0,48.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="82.6,60.2 131.6,92.0"/>
  <path d="M137.4,95.8L129.4,95.4L133.7,88.7Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="162.6,95.8 211.6,64.0"/>
  <path d="M217.4,60.2L213.7,67.3L209.4,60.6Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="245.0,52.0 308.0,52.0"/>
  <path d="M315.0,52.0L308.0,56.0L308.0,48.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="70" cy="52" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="70" y="56.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">S</text>
  <circle cx="150" cy="104" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="150" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <circle cx="230" cy="52" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="230" y="56.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <circle cx="330" cy="52" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="330" y="56.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="150" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="100" y="90" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="200" y="90" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="280" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="22" y="146" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">pop</text>
  <text x="96" y="146" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">action</text>
  <text x="262" y="146" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">heap after</text>
  <rect x="14" y="154" width="62" height="19" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="45.0" y="167.7" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">(0, S)</text>
  <text x="96" y="168" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">settle S at 0</text>
  <text x="262" y="168" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">(1, B), (4, A)</text>
  <rect x="14" y="176" width="62" height="19" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="45.0" y="189.7" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">(1, B)</text>
  <text x="96" y="190" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">settle B at 1</text>
  <text x="262" y="190" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">(3, A), (4, A)</text>
  <rect x="14" y="198" width="62" height="19" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="45.0" y="211.7" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">(3, A)</text>
  <text x="96" y="212" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">settle A at 3</text>
  <text x="262" y="212" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">(4, A), (8, C)</text>
  <rect x="14" y="220" width="62" height="19" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="45.0" y="233.7" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">(4, A)</text>
  <text x="96" y="234" text-anchor="start" font-size="11.5" fill="var(--accent)">4 &gt; dist[A] = 3: skip</text>
  <text x="262" y="234" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">(8, C)</text>
  <rect x="14" y="242" width="62" height="19" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="45.0" y="255.7" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">(8, C)</text>
  <text x="96" y="256" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">settle C at 8</text>
  <text x="262" y="256" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">empty</text>
  <text x="200" y="284" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A was pushed twice: at 4, then at 3 through B.</text>
</svg>
```

The `if d > dist[u]: continue` is critical — Python's heapq has no decrease-key, so we push a new entry every time the distance improves and lazy-discard stale ones on pop. O((V + E) log V).

### Q2. Walk me through Bellman-Ford and negative cycle detection.

```python
def bellman_ford(edges, n, source):
    dist = [float('inf')] * n
    dist[source] = 0
    for _ in range(n - 1):
        updated = False
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                updated = True
        if not updated: break  # early exit
    # One more pass — any update means negative cycle
    for u, v, w in edges:
        if dist[u] + w < dist[v]:
            return dist, True
    return dist, False
```

V-1 iterations of relaxing every edge are sufficient because the longest possible shortest path has V-1 edges. One extra pass detects negative cycles. O(V·E).

### Q3. Walk me through Floyd-Warshall.

```python
def floyd_warshall(n, edges):
    dist = [[float('inf')] * n for _ in range(n)]
    for i in range(n):
        dist[i][i] = 0
    for u, v, w in edges:
        dist[u][v] = w
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    return dist
```

The triple loop with k as the outer is the key — `dist[i][j]` at the end of iteration k is the shortest path using only intermediate vertices in {0, 1, ..., k}. O(V³) — only practical for V ≤ 400.

### Q4. Walk me through Cheapest Flights Within K Stops — why pure Dijkstra fails.

Pure Dijkstra greedily finalises a node's distance when popped — but with the K-stops constraint, a node that's reached via a long path early might be reachable via a shorter path with fewer stops later, which Dijkstra would have rejected. Fix 1: **Bellman-Ford with K+1 iterations** (each iteration relaxes one more edge of the path).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 290" role="img" aria-label="Flights S to A 1, A to B 1, S to B 5, B to T 1, and the cost table after each round" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Cheapest with one stop: one flight per round</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="73.7,66.1 129.9,91.1"/>
  <path d="M136.3,93.9L128.3,94.7L131.5,87.4Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="163.7,93.9 219.9,68.9"/>
  <path d="M226.3,66.1L221.5,72.6L218.3,65.3Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="75.0,60.0 218.0,60.0"/>
  <path d="M225.0,60.0L218.0,64.0L218.0,56.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="255.0,60.0 318.0,60.0"/>
  <path d="M325.0,60.0L318.0,64.0L318.0,56.0Z" fill="var(--accent)"/>
  <circle cx="60" cy="60" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="60" y="64.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">S</text>
  <circle cx="150" cy="100" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="150" y="104.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <circle cx="240" cy="60" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="240" y="64.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <circle cx="340" cy="60" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="340" y="64.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">T</text>
  <text x="150" y="52" text-anchor="middle" font-size="11.5" fill="var(--accent)">5</text>
  <text x="96" y="92" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="204" y="92" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="290" y="52" text-anchor="middle" font-size="11.5" fill="var(--accent)">1</text>
  <text x="10" y="146" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">cost</text>
  <text x="161" y="146" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">S</text>
  <text x="223" y="146" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <text x="285" y="146" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="347" y="146" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">T</text>
  <text x="10" y="170" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">start</text>
  <rect x="130" y="154" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="161.0" y="170.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="192" y="154" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="223.0" y="170.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">∞</text>
  <rect x="254" y="154" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="285.0" y="170.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">∞</text>
  <rect x="316" y="154" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="347.0" y="170.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">∞</text>
  <text x="10" y="198" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">1 flight at most</text>
  <rect x="130" y="182" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="161.0" y="198.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="192" y="182" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="223.0" y="198.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="254" y="182" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="285.0" y="198.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="316" y="182" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="347.0" y="198.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">∞</text>
  <text x="10" y="226" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">2 flights at most</text>
  <rect x="130" y="210" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="161.0" y="226.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="192" y="210" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="223.0" y="226.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="254" y="210" width="62" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="285.0" y="226.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="316" y="210" width="62" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="347.0" y="226.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="200" y="254" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">S → B → T costs 6. S → A → B → T costs 3 but has two stops.</text>
  <text x="200" y="270" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Dijkstra settles B at 2, by the route that has used up</text>
  <text x="200" y="285" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">its flights, and drops the 5 that was needed.</text>
</svg>
```

```python
def find_cheapest_price(n, flights, src, dst, k):
    cost = [float('inf')] * n
    cost[src] = 0
    for _ in range(k + 1):
        new_cost = cost[:]
        for u, v, w in flights:
            if cost[u] + w < new_cost[v]:
                new_cost[v] = cost[u] + w
        cost = new_cost
    return cost[dst] if cost[dst] != float('inf') else -1
```

The `new_cost = cost[:]` snapshot ensures each iteration represents "one more flight" rather than chained relaxations within a single pass. Fix 2: Dijkstra on `(cost, node, hops_used)` state, where hops_used ≤ K+1. Both are O(K × E) or O(K × E log V).

### Q5. Walk me through Kruskal for MST.

```python
def kruskal(n, edges):
    edges.sort(key=lambda e: e[2])  # sort by weight
    uf = UnionFind(n)
    mst_weight = 0
    for u, v, w in edges:
        if uf.union(u, v):
            mst_weight += w
    return mst_weight
```

Sort edges globally; for each edge in increasing weight, add it to the MST if it doesn't form a cycle (Union Find tells you this in nearly O(1) amortised). O(E log E) — dominated by the sort. Best for sparse graphs.

### Q6. Walk me through Prim for MST.

```python
import heapq

def prim(graph, n):
    visited = {0}
    pq = [(w, 0, v) for v, w in graph[0]]
    heapq.heapify(pq)
    mst_weight = 0
    while pq and len(visited) < n:
        w, u, v = heapq.heappop(pq)
        if v in visited: continue
        visited.add(v)
        mst_weight += w
        for nv, nw in graph[v]:
            if nv not in visited:
                heapq.heappush(pq, (nw, v, nv))
    return mst_weight
```

Grow the MST from vertex 0; always add the cheapest edge crossing the cut (from visited to unvisited). O((V+E) log V). Best for dense graphs because it doesn't sort all edges upfront.

### Q7. What's the trap with using Dijkstra on grids with weighted cells?

The cell weight (cost of *entering* a cell) is conceptually an edge weight, but it's tied to the destination, not the edge. The fix: when relaxing the edge from `u` to `v`, the cost added is `grid[v]`, not a per-edge weight. Otherwise the rest of Dijkstra is unchanged. For "swim in rising water" the answer is the **max** cell height along the path (not sum), so the comparison becomes `max(d, grid[v]) < dist[v]` — minimax shortest path, still solvable by Dijkstra with this twist.

### Q8. Senior interview angle: how do you detect arbitrage in a currency exchange graph?

Build a graph where vertices are currencies and edges are exchange rates. To detect arbitrage (a cycle whose product of rates > 1), take the **negative log** of each rate as the edge weight; a cycle of original-product > 1 becomes a cycle of log-sum < 0. Run Bellman-Ford to detect a negative cycle. O(V·E). This is a canonical staff-level interview problem because it requires (1) recognising the graph reduction, (2) the log transform, (3) knowing Bellman-Ford detects negative cycles, which Dijkstra cannot. State each step out loud.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 256" role="img" aria-label="Three currencies in a cycle, with rates on the left and negative log weights on the right" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Arbitrage is a negative cycle in disguise</text>
  <text x="100" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">exchange rates</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="109.5,86.9 142.4,131.5"/>
  <path d="M146.5,137.1L139.1,133.9L145.6,129.1Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="140.0,150.0 67.0,150.0"/>
  <path d="M60.0,150.0L67.0,146.0L67.0,154.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="53.5,137.1 86.4,92.5"/>
  <path d="M90.5,86.9L89.6,94.9L83.1,90.1Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="100" cy="74" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="100" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">X</text>
  <circle cx="156" cy="150" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="156" y="154.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Y</text>
  <circle cx="44" cy="150" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="44" y="154.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Z</text>
  <text x="136" y="108" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">0.9</text>
  <text x="100" y="168" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0.9</text>
  <text x="64" y="108" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">1.3</text>
  <text x="300" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">weight = −log(rate)</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="309.5,86.9 342.4,131.5"/>
  <path d="M346.5,137.1L339.1,133.9L345.6,129.1Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="340.0,150.0 267.0,150.0"/>
  <path d="M260.0,150.0L267.0,146.0L267.0,154.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="253.5,137.1 286.4,92.5"/>
  <path d="M290.5,86.9L289.6,94.9L283.1,90.1Z" fill="var(--accent)"/>
  <circle cx="300" cy="74" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="300" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">X</text>
  <circle cx="356" cy="150" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="356" y="154.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Y</text>
  <circle cx="244" cy="150" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="244" y="154.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Z</text>
  <text x="336" y="108" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">0.105</text>
  <text x="300" y="168" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0.105</text>
  <text x="264" y="108" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">−0.262</text>
  <text x="100" y="194" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">product = 1.053 &gt; 1</text>
  <text x="300" y="194" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">sum = −0.052 &lt; 0</text>
  <text x="200" y="220" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Logs turn a product into a sum, so Bellman-Ford</text>
  <text x="200" y="237" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">finds the profitable loop. Rates are illustrative.</text>
</svg>
```

### Worked LeetCode mappings

> **LeetCode 743, Network Delay Time** — a signal starts at node `k`; return the time for all `n` nodes to receive it, or `-1`. Signals: directed edges carrying a positive `time` weight, one fixed source, and "how long until **all** nodes are reached". Weights differ per edge, so BFS's hop count is meaningless; nothing is negative, so Dijkstra's finalise-on-pop invariant holds. Approach: heap-based Dijkstra from `k`, then answer `max(dist)` — if any entry is still `∞`, some node is unreachable, return `-1`. `O((V + E) log V)` time, `O(V + E)` space.

> **LeetCode 1584, Min Cost to Connect All Points** — given points in the plane, connect them all at minimum total Manhattan cost. Signals: "connect **all** points", "minimum cost", exactly one simple path required between any two points — that phrase is the definition of a tree, so this is MST, not shortest path. The graph is implicit and complete (`E = V²/2` edges you generate rather than read). Approach: Prim from any point, because on a dense implicit graph Prim's `O(V²)` scan beats sorting `V²` edges for Kruskal. `O(V²)` time, `O(V)` space.

> **LeetCode 787, Cheapest Flights Within K Stops** — cheapest price from `src` to `dst` using at most `k` stops. Signals: weighted directed edges plus a **cap on edge count** — the disambiguator that rules out plain Dijkstra, since a route Dijkstra finalises as cheapest may use too many hops while a pricier, shorter-hop route is the only legal one. Approach: Bellman-Ford run `k + 1` times, snapshotting `cost` at the start of each pass so one pass adds exactly one flight; or Dijkstra over `(cost, node, hops_used)` state. `O(K · E)` time, `O(V)` space.

> **LeetCode 778, Swim in Rising Water** — on an `n × n` elevation grid, return the earliest time you can reach the bottom-right, where at time `t` you may stand on any cell with elevation `≤ t`. Signals: a grid with a cost per cell and an objective that reads "minimise the **maximum**" rather than "minimise the sum" — the bottleneck / minimax variant. Approach: Dijkstra with the relaxation changed from `d + grid[v]` to `max(d, grid[v])`, which is still monotone non-decreasing along a path so the pop-order argument survives; equivalently, binary search the threshold `T` and BFS the cells `≤ T`, or Union-Find cells in increasing elevation until start and end connect. `O(n² log n)` time, `O(n²)` space.

**Where the implementation lives** — the Algorithms primer's *Shortest Path Algorithms* topic has the commented reference implementation and complexity derivation.

---

## Heap / Priority Queue

### Summary

**What this topic covers**

The pattern family for "Kth largest / smallest", "top K", "median of stream", "merge K sorted", and "scheduling N tasks" problems. Four sub-patterns: (1) **heap of size K for top K** — keep a min-heap (for top-K-largest) of K elements, pop when over; O(N log K) instead of O(N log N) full sort; (2) **two heaps for median of stream** — max-heap for lower half, min-heap for upper half, kept balanced; (3) **heap as multi-way merge** — push first element of each sorted list, pop smallest, push next from that list; classic for Merge K Sorted Lists; (4) **heap for greedy scheduling** — Task Scheduler, Meeting Rooms II, Reorganize String. The 6 questions cover the templates, the Python heapq-is-min-only gotcha, the heap-vs-quickselect-vs-bucket-sort tradeoff for top K, and the senior-level "when does quickselect win" follow-up.

**Mental model**

A heap (binary heap) is a partially ordered tree that gives you O(1) access to the min (or max) and O(log N) insert/remove. It's the universal "best so far" data structure when you need streaming or incremental access to extrema. The four sub-patterns all derive from this primitive: "top K largest" uses a min-heap of size K because you want to evict the smallest of your K candidates when a new larger one arrives; "two heaps for median" uses one of each because the median sits at the boundary; "merge K sorted" uses a heap of head pointers because the next-smallest across all lists is the next-smallest in the heap; "greedy scheduling" uses a heap because you always want to pick the highest-count / earliest-ending / best candidate to process next. The mental shift is **streaming vs static**: heap is the right answer when items arrive over time, when N is unbounded, or when you need only the top K and don't want to pay O(N log N) for a full sort. For static arrays where you only need the Kth element once, **quickselect** is the asymptotic winner at O(N) average; for bounded value ranges, **bucket sort** wins at O(N + range). Senior candidates name all three and pick by signal.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="A max-heap holds the lower half 1 2 5 and a min-heap holds the upper half 8 9; the median 5 is on top of the larger heap" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Median of a stream: two heaps</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="110" y="46" text-anchor="middle">Lower half</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="110" y="61" text-anchor="middle">max-heap</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="290" y="46" text-anchor="middle">Upper half</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="290" y="61" text-anchor="middle">min-heap</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="101.3,94.2 84.7,117.8"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="118.7,94.2 135.3,117.8"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="110" cy="82" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="110" y="86.3" text-anchor="middle">5</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="76" cy="130" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="76" y="134.3" text-anchor="middle">1</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="144" cy="130" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="144" y="134.3" text-anchor="middle">2</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="281.3,94.2 264.7,117.8"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="290" cy="82" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="290" y="86.3" text-anchor="middle">8</text>
  <circle fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" cx="256" cy="130" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="256" y="134.3" text-anchor="middle">9</text>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="200,38 200,156"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="60" y="87" text-anchor="middle">median</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="30,192 370,192"/>
  <circle fill="currentColor" fill-opacity=".8" cx="60" cy="192" r="5"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="60" y="180" text-anchor="middle">1</text>
  <circle fill="currentColor" fill-opacity=".8" cx="130" cy="192" r="5"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="130" y="180" text-anchor="middle">2</text>
  <circle fill="var(--accent)" cx="200" cy="192" r="5"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="200" y="180" text-anchor="middle">5</text>
  <circle fill="currentColor" fill-opacity=".8" cx="270" cy="192" r="5"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="270" y="180" text-anchor="middle">8</text>
  <circle fill="currentColor" fill-opacity=".8" cx="340" cy="192" r="5"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="340" y="180" text-anchor="middle">9</text>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="235,170 235,206"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="226" text-anchor="middle">Sizes differ by at most 1. The bigger heap holds</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="241" text-anchor="middle">the median; when equal, average the two tops.</text>
</svg>
```

**Key terms**

- **Min-heap / max-heap** — priority queue with O(1) access to the min / max.
- **Python heapq** — min-heap only; negate values or push tuples for max-heap behaviour.
- **Top K with min-heap** — counterintuitive but correct: keep a min-heap of size K so you can evict the smallest when a larger one arrives.
- **Top K with max-heap** — push all, pop K times; O(N + K log N), beats min-heap when K is close to N.
- **Two heaps for median** — max-heap (lower half) + min-heap (upper half), balanced sizes.
- **Heap multi-way merge** — for K sorted lists, push K heads, pop smallest, push that list's next.
- **Lazy deletion** — for heap with stale entries, push new values and skip stale ones on pop.
- **Quickselect** — partition-based, O(N) average, O(N²) worst case; beats heap for Kth element on static arrays.
- **Bucket sort** — O(N + range); beats both when values are bounded integers in [0, M].
- **Heapify** — `heapq.heapify(list)`; O(N) to convert a list to a heap in place.
- **Stable heap** — Python's heapq isn't stable; for tie-breaking, push tuples `(priority, counter, value)`.

**Why interviewers ask this**

Three signals. (1) **Top K pattern recognition** — the keyword "top K" or "Kth largest" should trigger heap-of-size-K reflex. Junior candidates sort the whole array (O(N log N)); senior candidates name O(N log K) and articulate why. (2) **Heap algorithm choice** — for "Kth largest", senior candidates name three options (heap, quickselect, bucket sort) and pick by N, K, and value range. (3) **Python heapq idioms** — knowing it's min-only, knowing to negate for max-heap, knowing `heapq.nlargest(k, iterable, key=...)` is the cleanest one-liner for top K. The two-heap median problem is the staff-level test because it requires careful balance management (size difference ≤ 1, the bigger heap holds the median).

**Common confusions**

- "Top K uses a max-heap" — counterintuitive but no; min-heap of size K is the right call so you can evict the smallest when a new larger value arrives.
- "Python has a max-heap" — no; `heapq` is min-only. Negate values or use `heapq._heapify_max` (private API).
- "Heapify is O(N log N)" — it's O(N) using the sift-down build trick.
- "Quickselect is always faster than heap" — average O(N) beats O(N log K), but worst case is O(N²). On adversarial inputs, heap wins.
- "Two heaps for median needs equal sizes" — sizes differ by at most 1; the bigger heap holds the median (or one of the two medians).
- "Heap supports decrease-key" — most language libraries (Python heapq, Java PriorityQueue) don't; use lazy deletion or `IndexHeap` from algorithms textbooks.

**What follows from this topic**

Heaps are the foundation of **Dijkstra** (min-heap of `(distance, node)`), **Prim's MST** (min-heap of edges), **A*** (min-heap of `(f-score, node)`), and **event-based simulation** (next event by time). The two-heap pattern recurs in Sliding Window Median (with lazy deletion for window eviction). And the heap-vs-quickselect-vs-bucket-sort comparison is a recurring senior interview pattern (Top K Frequent Words tests it too). If you can write the heap-of-size-K template from memory and name when quickselect wins, you've earned the pattern.

### Recognition — signals that map to this pattern

- **Keyword phrases** — "**kth largest / smallest / closest**": *kth* means one order statistic, not a total order, so a full sort is overkill. "**Top k**" / "**k most frequent**": you need a *set* of extremes, and a size-`k` heap is the smallest structure holding "the best `k` so far". "**Median of a stream**" / "**running median**": *running* means answers are demanded between insertions, which kills sort-once and points at two heaps. "**Merge k sorted …**": the global next element is always one of `k` heads — exactly what a heap of heads answers in `O(log k)`. "**Minimum number of rooms**" or any repeated "pick the best remaining": a greedy loop whose best-remaining changes after every pick *is* a priority queue.
- **Input shape** — an unsorted array or a **stream** of unknown length; `k` sorted lists; tasks/intervals/points each carrying one comparable key (frequency, end time, distance); a weighted graph where you repeatedly need the cheapest frontier edge (Dijkstra, Prim). Items arriving one at a time with answers required in between is almost always heap-shaped.
- **Objective verbs** — *find the kth*, *return the top k*, *maintain the median*, *merge*, *always take the most/least X next*, *minimise the rooms/machines*.
- **Constraint clues** — `n ≤ 10⁵–10⁶` with `k` small (often `k ≤ 100`) is the giveaway: the setter is separating `O(n log k)` from `O(n log n)`. "The stream may be arbitrarily long" or "you cannot store all elements" forbids sorting outright. If values are bounded small integers (counts in `[1, n]`), the intended answer may be `O(n)` bucket/counting — check the range first.
- **Disambiguators**
  - **Heap vs sorting** — ask: *do I need all `n` ordered, or only `k` of them?* Sorting orders everything at `O(n log n)`; a size-`k` heap does `n` pushes against a structure of height `log k`, so `O(n log k)`, and `O(k)` space instead of `O(n)` — decisive on a stream you cannot re-read.
  - **Heap vs quickselect** — ask: *static, mutable, in memory, answered once?* Then quickselect's `O(n)` average beats `O(n log k)`. If the data streams, must not be mutated, or an adversary picks it (quickselect degrades to `O(n²)`), the heap wins.
  - **Heap vs monotonic deque** — ask: *do elements leave in a predictable order?* A sliding window evicts by *index*, which a deque handles in `O(1)` amortised; a heap cannot delete an arbitrary element and needs lazy deletion. Predictable eviction → deque; arbitrary best-remaining → heap.
  - **Heap vs greedy-after-sorting** — ask: *does the key change as I proceed?* Interval scheduling sorts once by end time and never re-ranks. Task Scheduler's "most frequent remaining" changes after every pick, so it needs a heap.
  - **Two heaps vs one** — the tell is a **middle** element, not an extreme. One heap exposes only an end, so the median needs a max-heap below the boundary and a min-heap above it, sizes within 1.
- **Anti-signals** — "kth largest" on an **already sorted** array is indexing, `O(1)`. "Maximum in every window of size `k`" looks heap-ish but is a monotonic deque. "Merge **two** sorted lists" is a two-pointer merge, `O(n)`, no `log`. "Kth smallest in a BST" is an in-order walk with a counter. And a problem wanting a *dynamic ordered set* with predecessor/successor or arbitrary deletion wants a balanced BST, not a priority queue.

### Q1. Walk me through Top K Frequent Elements.

```python
import heapq
from collections import Counter

def top_k_frequent(nums, k):
    freq = Counter(nums)
    return heapq.nlargest(k, freq, key=freq.get)
```

`heapq.nlargest` does the right thing in O(N log K). The manual version maintains a min-heap of size K:

```python
def top_k_frequent_manual(nums, k):
    freq = Counter(nums)
    heap = []  # min-heap of (count, value)
    for val, count in freq.items():
        heapq.heappush(heap, (count, val))
        if len(heap) > k:
            heapq.heappop(heap)
    return [val for count, val in heap]
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 226" role="img" aria-label="A min-heap of count and value pairs drops its smallest count whenever it holds more than two" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Top 2 frequent with a heap of size 2</text>
  <text x="14" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">nums = 1 1 1 2 2 3 3 3 3</text>
  <text x="128" y="62" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">heap as value: count, smallest count first</text>
  <text x="14" y="90" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">push 1: count 3</text>
  <rect x="128" y="72" width="52" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="154.0" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1: 3</text>
  <text x="14" y="130" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">push 2: count 2</text>
  <rect x="128" y="112" width="52" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="154.0" y="130.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2: 2</text>
  <rect x="186" y="112" width="52" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="212.0" y="130.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1: 3</text>
  <text x="14" y="170" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">push 3: count 4</text>
  <rect x="128" y="152" width="52" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="154.0" y="170.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1: 3</text>
  <rect x="186" y="152" width="52" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="212.0" y="170.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3: 4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="244.0,166.0 261.0,166.0"/>
  <path d="M268.0,166.0L261.0,170.0L261.0,162.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="270" y="152" width="52" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="296.0" y="170.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2: 2</text>
  <text x="330" y="170" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">popped</text>
  <text x="200" y="204" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The top is always the weakest of the K kept so far,</text>
  <text x="200" y="220" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">so one pop is enough to stay at size K.</text>
</svg>
```

Result order is unspecified (heap is partially ordered). If you need sorted, sort the K elements at the end (O(K log K), negligible).

### Q2. Walk me through Two Heaps for Median of Stream.

```python
import heapq

class MedianFinder:
    def __init__(self):
        self.lo = []  # max-heap (negate values)
        self.hi = []  # min-heap

    def addNum(self, num):
        heapq.heappush(self.lo, -num)
        # Move largest of lo to hi
        heapq.heappush(self.hi, -heapq.heappop(self.lo))
        # Balance: hi at most as large as lo
        if len(self.hi) > len(self.lo):
            heapq.heappush(self.lo, -heapq.heappop(self.hi))

    def findMedian(self):
        if len(self.lo) > len(self.hi):
            return -self.lo[0]
        return (-self.lo[0] + self.hi[0]) / 2
```

The trick: always push to `lo`, then balance by moving the max of `lo` to `hi`, then rebalance if `hi` ended up bigger. The invariant is `len(lo) >= len(hi)` and `len(lo) - len(hi) <= 1`. The median is `-lo[0]` if odd total, else average of `-lo[0]` and `hi[0]`. Each addNum is O(log N), findMedian is O(1).

### Q3. Walk me through Merge K Sorted Lists.

```python
import heapq

def merge_k_lists(lists):
    heap = []
    for i, head in enumerate(lists):
        if head:
            heapq.heappush(heap, (head.val, i, head))  # i breaks ties
    dummy = ListNode()
    tail = dummy
    while heap:
        val, i, node = heapq.heappop(heap)
        tail.next = node
        tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" role="img" aria-label="Three sorted lists with one head each in a min-heap, and the merged output so far" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Merging 3 lists, after 3 pops</text>
  <text x="14" y="51" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">list 0</text>
  <rect x="62" y="34" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="80.0" y="51.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="116" y="34" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="134.0" y="51.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="98.0,47.0 109.0,47.0"/>
  <path d="M116.0,47.0L109.0,51.0L109.0,43.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="170" y="34" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="188.0" y="51.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="152.0,47.0 163.0,47.0"/>
  <path d="M170.0,47.0L163.0,51.0L163.0,43.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="14" y="89" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">list 1</text>
  <rect x="62" y="72" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="80.0" y="89.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="116" y="72" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="134.0" y="89.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="98.0,85.0 109.0,85.0"/>
  <path d="M116.0,85.0L109.0,89.0L109.0,81.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="170" y="72" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="188.0" y="89.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="152.0,85.0 163.0,85.0"/>
  <path d="M170.0,85.0L163.0,89.0L163.0,81.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="14" y="127" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">list 2</text>
  <rect x="62" y="110" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="80.0" y="127.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="116" y="110" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="134.0" y="127.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="98.0,123.0 109.0,123.0"/>
  <path d="M116.0,123.0L109.0,127.0L109.0,119.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="236" y="48" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Heap: the 3 heads</text>
  <rect x="236" y="58" width="42" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="257.0" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="257" y="102" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">list 1</text>
  <rect x="286" y="58" width="42" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="307.0" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="307" y="102" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">list 0</text>
  <rect x="336" y="58" width="42" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="357.0" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="357" y="102" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">list 2</text>
  <text x="236" y="126" text-anchor="start" font-size="11.5" fill="var(--accent)">next pop: 3</text>
  <text x="14" y="174" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">merged</text>
  <rect x="62" y="157" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="80.0" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="98" y="157" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="116.0" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="134" y="157" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="152.0" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="180" y="174" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">dashed nodes above, already moved</text>
  <text x="200" y="214" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Pop the smallest head, append it, push that list's next node.</text>
  <text x="200" y="231" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The heap never holds more than K nodes.</text>
</svg>
```

Heap of head pointers, pop smallest, advance that list, push next. The `i` (list index) is a tie-breaker because raw nodes aren't comparable. O(N log K) where N = total elements.

### Q4. Walk me through Task Scheduler.

Given task types and a cooldown `n`, schedule all tasks minimising total time. Greedy: always pick the most-frequent remaining task that's off cooldown.

```python
import heapq
from collections import Counter, deque

def least_interval(tasks, n):
    freq = Counter(tasks)
    heap = [-f for f in freq.values()]
    heapq.heapify(heap)
    time = 0
    cooldown = deque()  # (available_time, count)
    while heap or cooldown:
        time += 1
        if heap:
            count = heapq.heappop(heap) + 1  # one less of this task
            if count < 0:
                cooldown.append((time + n, count))
        if cooldown and cooldown[0][0] == time:
            heapq.heappush(heap, cooldown.popleft()[1])
    return time
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 190" role="img" aria-label="Eight time slots: A, B, idle, A, B, idle, A, B" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Task Scheduler: A A A B B B, n = 2</text>
  <rect x="14" y="74" width="43" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="35.5" y="94.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <text x="35.5" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="61" y="74" width="43" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="82.5" y="94.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="82.5" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="108" y="74" width="43" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="129.5" y="94.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">idle</text>
  <text x="129.5" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="155" y="74" width="43" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="176.5" y="94.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <text x="176.5" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <rect x="202" y="74" width="43" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="223.5" y="94.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="223.5" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <rect x="249" y="74" width="43" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="270.5" y="94.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">idle</text>
  <text x="270.5" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <rect x="296" y="74" width="43" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="317.5" y="94.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <text x="317.5" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="343" y="74" width="43" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="364.5" y="94.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="364.5" y="122" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">8</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="39.5,74.0 39.5,58.0 172.5,58.0 172.5,67.0"/>
  <path d="M172.5,74.0L168.5,67.0L176.5,67.0Z" fill="var(--accent)"/>
  <text x="106.0" y="50" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2 between</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="180.5,74.0 180.5,58.0 313.5,58.0 313.5,67.0"/>
  <path d="M313.5,74.0L309.5,67.0L317.5,67.0Z" fill="var(--accent)"/>
  <text x="247.0" y="50" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2 between</text>
  <text x="200" y="150" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Total time 8. An idle slot appears when every</text>
  <text x="200" y="167" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">remaining task is still cooling down.</text>
</svg>
```

The max-heap (negated) gives the most-frequent task; the cooldown deque holds tasks waiting to re-enter the heap. Greedy works because picking the most-frequent task first leaves the schedule maximally flexible.

### Q5. Walk me through Meeting Rooms II.

Minimum rooms = maximum concurrent meetings. Sort by start time; min-heap of end times of in-progress meetings. For each new meeting, if the earliest end is ≤ this start, free that room (pop); always push this meeting's end.

```python
import heapq

def min_meeting_rooms(intervals):
    intervals.sort(key=lambda x: x[0])
    heap = []  # min-heap of end times
    for start, end in intervals:
        if heap and heap[0] <= start:
            heapq.heappop(heap)
        heapq.heappush(heap, end)
    return len(heap)
```

The heap size at any moment = rooms opened so far (at most one pop per push, so it never shrinks); final size = maximum concurrent = rooms needed. O(N log N). Alternative: sweep line with separated start/end events (push (start, +1), (end, -1), sort, sweep, take max running sum).

### Q6. Senior interview angle: top K — heap vs quickselect vs bucket sort, when does each win?

**Heap of size K**: O(N log K). Wins when streaming, when K << N, when you can't mutate the input.

**Quickselect**: O(N) average, O(N²) worst. Wins for static arrays where you only need the Kth element once; modifies the input. Good in C++ with `nth_element`; in Python, often slower in practice due to interpreter overhead.

**Bucket sort**: O(N + M) where M is the value range. Wins when values are bounded integers and M = O(N) — e.g. "Top K Frequent Elements" where counts are bounded by N.

The senior answer: "for top K frequent elements where counts are in [1, N], bucket sort is O(N) and beats both. For Kth largest of unbounded integers, quickselect O(N) average beats heap O(N log K) for large N. For streaming data, heap is the only option because the others require all data upfront."

### Worked LeetCode mappings

> **LeetCode 703, Kth Largest Element in a Stream** — return the kth largest value after each `add`. Signals: "kth largest" + stream + repeated queries between insertions. Therefore: a **min-heap capped at size `k`**. Approach: push every arriving value and pop whenever the size exceeds `k`; the root is then the kth largest, because the heap holds exactly the `k` biggest values seen and its minimum is the smallest of those. Sorting is not even on the table — you cannot re-sort an unbounded stream per query. `O(log k)` per `add`, `O(k)` space.

> **LeetCode 215, Kth Largest Element in an Array** — one order statistic from a static array. Signals: "kth largest", static input, single query, `n ≤ 10⁵`. Therefore: heap **or** quickselect, and naming both is the answer the interviewer wants. Approach A: min-heap of size `k`, `O(n log k)` time and `O(k)` space — this beats sorting because you never order the `n − k` losers, only compare each against the current kth best. Approach B: quickselect, partition around a random pivot and recurse into only the side containing index `n − k`; `n + n/2 + n/4 + … = 2n`, so `O(n)` expected, `O(1)` space, but `O(n²)` worst case and it mutates the input. Pick the heap when `k ≪ n`, the input is immutable, or an adversary chooses the data.

> **LeetCode 973, K Closest Points to Origin** — return the `k` points nearest the origin. Signals: "k closest" (a *set* of extremes) plus a derived comparable key. Therefore: max-heap of size `k` keyed on **squared** distance — `√` is monotonic, so computing it only burns cycles. Approach: push `(-(x² + y²), point)` into a `k`-capped heap so the worst-so-far sits at the root and is evicted first. `O(n log k)` time, `O(k)` space; quickselect on distance is `O(n)` expected if you may reorder the array.

> **LeetCode 23, Merge k Sorted Lists** — merge `k` sorted linked lists. Signals: `k` sorted sources, and the global minimum is always at one of the `k` heads. Therefore: heap as a **multi-way merge**. Approach: push all `k` heads, then repeatedly pop the smallest, append it, and push that list's successor; carry a tie-breaking index because raw nodes are not comparable. Each of the `n` nodes enters a heap of size `≤ k`, so `O(n log k)` time and `O(k)` space — versus `O(n log n)` for concatenate-and-sort and `O(nk)` for rescanning all heads each step.

> **LeetCode 295, Find Median from Data Stream** — maintain the median as numbers arrive. Signals: "median" (a **middle** element, not an extreme) + stream + interleaved queries. Therefore: **two heaps** — a max-heap for the lower half, a min-heap for the upper half, sizes kept within 1. The median is the larger heap's root, or the mean of both roots when sizes are equal. One heap cannot serve this because it only exposes an end; needing a value at a boundary is precisely the two-heap signal. `O(log n)` per insert, `O(1)` per query.

**Where the implementation lives** — the Algorithms primer's *Randomized Algorithms & Selection* topic has the commented reference implementation and complexity derivation.

---

## Topological Sort

### Summary

**What this topic covers**

The pattern for "directed graph + dependencies / prerequisites / build order" problems. Two algorithms, both O(V + E): (1) **Kahn's algorithm (BFS)** — track in-degrees, start with zero-in-degree nodes, repeatedly remove; detects cycles naturally (if output has fewer than V nodes, a cycle exists); (2) **DFS with post-order** — DFS each node, append to result on completion, reverse at end. The 6 questions cover the templates, cycle detection (the canonical reason topological sort matters in interviews), Alien Dictionary as the "build the graph first" twist, Parallel Courses (layered Kahn for semester counting), and the senior-level Three Cycle Detection Approaches (Kahn's, three-colour DFS, Union Find for undirected).

**Mental model**

Topological sort is the answer to "given dependencies, in what order can I do these?". A topological ordering exists if and only if the graph is a DAG (directed acyclic graph). Kahn's algorithm makes this explicit: start with all nodes that have zero in-degree (no prerequisites), repeatedly "complete" one (decrement neighbours' in-degrees, enqueue any that hit zero). If you can complete all V nodes, you have a valid order; if you get stuck (some nodes still have in-degree > 0), a cycle exists. DFS post-order is the dual: DFS each node, the *last* node finished in DFS is the "root" of its dependency tree, so post-order reversal gives the topo sort. Both have the same complexity; Kahn's is preferable for cycle detection (the "incomplete order" check is natural) and for layered processing (you can group nodes by "completion round" to compute semester counts). DFS is preferable when you also need to compute "earliest finish" or detect cycles via three-colour marking. The deeper insight is that **most "build order" / "course schedule" / "dependency resolution" problems are topological sort in disguise** — recognising the directed-graph framing is the recognition step; the algorithm is mechanical.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 282" role="img" aria-label="Layered Kahn: nodes with no remaining prerequisites are taken in rounds, giving three semesters" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Kahn in layers: take all the zeros</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="24" y="56" width="92" height="168" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="70" y="48" text-anchor="middle">round 1</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="154" y="56" width="92" height="168" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="48" text-anchor="middle">round 2</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="284" y="56" width="92" height="168" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="330" y="48" text-anchor="middle">round 3</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="85.8,95.6 176.3,81.6"/>
  <path fill="currentColor" fill-opacity=".8" d="M184.2,80.4L177,86.1L175.6,77.2Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="85.5,102 176.8,125.9"/>
  <path fill="currentColor" fill-opacity=".8" d="M184.5,128L175.6,130.3L177.9,121.6Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="85.5,162 176.8,138.1"/>
  <path fill="currentColor" fill-opacity=".8" d="M184.5,136L177.9,142.4L175.6,133.7Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="85.8,168.4 176.3,182.4"/>
  <path fill="currentColor" fill-opacity=".8" d="M184.2,183.6L175.6,186.8L177,177.9Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="214.8,84.1 307.8,122.8"/>
  <path fill="currentColor" fill-opacity=".8" d="M315.2,125.9L306.1,126.9L309.6,118.6Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="216,132 306,132"/>
  <path fill="currentColor" fill-opacity=".8" d="M314,132L306,136.5L306,127.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="214.8,179.9 307.8,141.2"/>
  <path fill="currentColor" fill-opacity=".8" d="M315.2,138.1L309.6,145.4L306.1,137.1Z"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="70" cy="98" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="70" y="102.3" text-anchor="middle">A</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="70" y="126" text-anchor="middle">in 0</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="70" cy="166" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="70" y="170.3" text-anchor="middle">B</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="70" y="194" text-anchor="middle">in 0</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="200" cy="78" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="82.3" text-anchor="middle">C</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="106" text-anchor="middle">in 1</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="200" cy="132" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="136.3" text-anchor="middle">D</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="160" text-anchor="middle">in 2</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="200" cy="186" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="190.3" text-anchor="middle">E</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="214" text-anchor="middle">in 1</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="330" cy="132" r="15"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="330" y="136.3" text-anchor="middle">F</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="330" y="160" text-anchor="middle">in 3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="241" text-anchor="middle">"in": prerequisites at the start. Taking a round lowers</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="256" text-anchor="middle">the next counts; whatever hits 0 joins the next round.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="271" text-anchor="middle">Stuck with counts above 0? There is a cycle.</text>
</svg>
```

**Key terms**

- **Topological sort** — linear ordering of a DAG's vertices such that every edge `u → v` has `u` before `v`.
- **In-degree** — number of incoming edges to a node.
- **Kahn's algorithm** — BFS-based; start with zero-in-degree, repeatedly remove.
- **DFS post-order** — recursive DFS; append node on completion; reverse at end.
- **Cycle detection (directed)** — Kahn's "incomplete order = cycle", or three-colour DFS (grey edge = back edge = cycle).
- **DAG** — directed acyclic graph; the precondition for topological sort.
- **Layered Kahn** — process all zero-in-degree nodes in a "batch", then the next layer, etc.; used for Parallel Courses / Minimum Semesters.
- **Build graph from constraints** — for Alien Dictionary: derive ordering edges from adjacent word comparisons.
- **Lexicographically smallest topo order** — replace queue with min-heap in Kahn's.
- **Multiple valid orders** — most problems have many; just pick any.

**Why interviewers ask this**

Three signals. (1) **Pattern recognition on "prerequisites" / "build order"** — Course Schedule I/II is a foundational test. A senior candidate recognises topo sort from the keyword "prerequisites" in 10 seconds. (2) **Cycle detection awareness** — knowing that Kahn's detects cycles by "did we process all V nodes?" is the senior tell. Junior candidates write a separate cycle-detection pass. (3) **Graph-building from constraints** — Alien Dictionary requires deriving the graph from adjacent word comparisons, which tests whether you can build the dependency graph from indirect data. The Parallel Courses variant tests layered processing (semester counting). All these escalations distinguish "knows topo sort" from "can apply topo sort to a derived graph".

**Common confusions**

- "Topo sort needs a unique order" — no; most graphs have many valid orders. Either is correct; pick the lexicographically smallest if asked.
- "I need a separate cycle check after topo sort" — Kahn's gives it for free: if the output has fewer than V nodes, there's a cycle.
- "Topo sort works on undirected graphs" — no; it requires directed edges to define the "before / after" relationship.
- "DFS post-order is the same as the reverse of preorder" — different; post-order appends *after* recursing on children, which captures completion-order rather than discovery-order.
- "Parallel Courses needs separate algorithm" — it's layered Kahn: process zero-in-degree nodes in a batch (one semester), then the next batch.
- "Topo sort is O(V log V) like a sort" — it's O(V + E); Kahn's queue and DFS don't need sorting.

**What follows from this topic**

Topological sort is the foundation of **task scheduling** systems (Airflow, Dagster, build systems like Make and Bazel), of **module resolution** in package managers, and of **incremental compilation** strategies. It pairs naturally with **DP on DAGs** (longest path in a DAG = layered Kahn + running max), with **cycle detection** (three approaches: Kahn's, three-colour DFS, Union Find for undirected). The "build the graph from constraints" pattern recurs in Alien Dictionary, Sequence Reconstruction, and other "derive the dependency from data" problems. If you can recognise topo sort from the prompt and write Kahn's from memory with cycle detection inline, you've earned the pattern.

### Recognition — signals that map to this pattern

- **Keyword phrases** — the giveaway is any prompt phrased around **"before / after"**, **"prerequisite"**, **"dependency"**, or **"ordering with constraints"**. Quoted literally: *"you must take X before Y"* (a direct edge `X → Y`; the sentence *is* the graph), *"prerequisites"* (the word names the in-degree relation outright), *"build order"* / *"install order"* (dependency resolution is topological sort with a different noun), *"determine if it is possible to finish"* (the cycle-detection half — not the ordering half), *"return any valid order"* (admitting many answers exist is a DAG tell; a *unique* answer usually means plain sorting), and *"minimum number of semesters / rounds to complete everything"* (layered Kahn, where the answer is the longest chain).
- **Input shape** — a **directed** graph, almost always handed to you as an edge list of pairs rather than an adjacency structure: `[[a, b], ...]` plus an integer `n` of nodes. Sometimes the edges are implicit and you must derive them (adjacent word pairs in Alien Dictionary; grid cells pointing to strictly larger neighbours). If the edges are undirected, this is not topological sort — see anti-signals.
- **Objective verbs** — "order", "sequence", "schedule", "resolve", "can you finish", "is it possible", "detect a cycle", "count the minimum rounds", "find all nodes reachable only from safe states". Note that half of these never ask for an order at all; they ask a yes/no that Kahn's answers as a by-product.
- **Constraint clues** — `n ≤ 10⁵` nodes with `10⁵` edges and no weights is the classic `O(V + E)` topological-sort budget. The absence of edge weights matters: weights push you to Dijkstra or DP-on-DAG instead. Node counts small enough for an in-degree array (`n` given as an integer, nodes labelled `0…n-1`) tell you to use an array rather than a hash map. Recursion depth `≥ 10⁴` argues for Kahn's BFS over recursive DFS in Python.
- **Disambiguators**
  - *Topological sort vs plain BFS/DFS*: ask **"does the order in which I visit a node depend on other nodes being finished first?"** If yes, you need in-degrees; plain traversal will happily visit a node before its prerequisite because it only tracks *visited*, not *satisfied*.
  - *Topological sort vs Union Find*: ask **"do the edges have direction that changes the answer?"** Union Find merges symmetric relations and cannot express "a before b"; it detects undirected cycles only. Direction ⇒ Kahn's or three-colour DFS.
  - *Topological sort vs Dijkstra*: ask **"are there edge weights?"** No weights and a DAG ⇒ topo order, and any longest/shortest path becomes a single linear pass in that order. Weights on a general graph ⇒ Dijkstra's priority queue.
  - *Kahn's vs DFS post-order*: ask **"do I need layers or just an order?"** Layer counting ("minimum semesters") needs the queue-snapshot trick, which only Kahn's gives naturally; DFS gives you cycle *location* and finish times.
- **Anti-signals** — an **undirected** graph asking for "connected groups" is Union Find or flood-fill DFS, not topo sort. "Shortest path in an unweighted graph" is plain BFS — topological order does not minimise hops. "Order the array" with a comparison rule that is a total order is just sorting at `O(n log n)`; topo sort is for *partial* orders where most pairs are incomparable. And a problem that asks for the **longest path in a general graph** is NP-hard — the DAG restriction is what makes it linear, so if the graph can contain cycles, you are in the wrong topic.

### Q1. Walk me through Kahn's algorithm.

```python
from collections import deque, defaultdict

def topo_sort(num_nodes, edges):
    graph = defaultdict(list)
    indegree = [0] * num_nodes
    for u, v in edges:  # u → v
        graph[u].append(v)
        indegree[v] += 1
    q = deque(i for i in range(num_nodes) if indegree[i] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)
    return order if len(order) == num_nodes else []  # [] = cycle
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 252" role="img" aria-label="Node 0 is taken, but nodes 1, 2 and 3 form a cycle and never reach in-degree zero" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Kahn's on a graph with a cycle</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="65.0,82.0 128.0,82.0"/>
  <path d="M135.0,82.0L128.0,86.0L128.0,78.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="164.3,77.4 229.0,56.7"/>
  <path d="M235.7,54.6L230.3,60.5L227.8,52.9Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="250.0,65.0 250.0,92.0"/>
  <path d="M250.0,99.0L246.0,92.0L254.0,92.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="235.7,109.4 171.0,88.7"/>
  <path d="M164.3,86.6L172.2,84.9L169.7,92.5Z" fill="var(--accent)"/>
  <circle cx="50" cy="82" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="50" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <circle cx="150" cy="82" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="150" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="250" cy="50" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="250" y="54.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="250" cy="114" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="250" y="118.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="290" y="78" text-anchor="start" font-size="11.5" fill="var(--accent)">a cycle: each</text>
  <text x="290" y="94" text-anchor="start" font-size="11.5" fill="var(--accent)">waits on another</text>
  <text x="50" y="116" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">taken first</text>
  <text x="14" y="162" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">node</text>
  <text x="14" y="184" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">in-degree at start</text>
  <text x="14" y="206" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">in-degree at end</text>
  <text x="160" y="162" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="160" y="184" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="160" y="206" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="220" y="162" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="220" y="184" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="220" y="206" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">1</text>
  <text x="280" y="162" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="280" y="184" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="280" y="206" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">1</text>
  <text x="340" y="162" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="340" y="184" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="340" y="206" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">1</text>
  <text x="200" y="238" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">order = [0]: 1 node out of 4, so there is a cycle.</text>
</svg>
```

Build graph + in-degree array; seed queue with zero-in-degree nodes; pop, add to order, decrement neighbours' in-degrees, enqueue any that hit zero. The `len(order) == num_nodes` check at the end is the cycle detection — if some nodes never had their in-degree hit zero, a cycle exists. O(V + E).

### Q2. Walk me through DFS post-order topological sort.

```python
def topo_sort_dfs(num_nodes, edges):
    graph = defaultdict(list)
    for u, v in edges:
        graph[u].append(v)
    WHITE, GREY, BLACK = 0, 1, 2
    color = [WHITE] * num_nodes
    order = []
    has_cycle = [False]
    def dfs(u):
        color[u] = GREY
        for v in graph[u]:
            if color[v] == GREY:
                has_cycle[0] = True
                return
            if color[v] == WHITE:
                dfs(v)
        color[u] = BLACK
        order.append(u)
    for u in range(num_nodes):
        if color[u] == WHITE:
            dfs(u)
    return order[::-1] if not has_cycle[0] else []
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 236" role="img" aria-label="A diamond graph with DFS finish order 3, 1, 2, 0, reversed to 0, 2, 1, 3" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">DFS topological sort: finish, then reverse</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="80.4,63.5 54.1,95.1"/>
  <path d="M49.6,100.5L51.0,92.5L57.2,97.7Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="99.6,63.5 125.9,95.1"/>
  <path d="M130.4,100.5L122.8,97.7L129.0,92.5Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="49.6,123.5 75.9,155.1"/>
  <path d="M80.4,160.5L72.8,157.7L79.0,152.5Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="130.4,123.5 104.1,155.1"/>
  <path d="M99.6,160.5L101.0,152.5L107.2,157.7Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="90" cy="52" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="90" y="56.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <circle cx="40" cy="112" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="40" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="140" cy="112" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="140" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="90" cy="172" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="90" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="90" y="204" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1st to finish</text>
  <text x="112" y="48" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">4th to finish</text>
  <text x="214" y="84" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">appended on completion</text>
  <rect x="214" y="92" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="232.0" y="109.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="250" y="92" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="268.0" y="109.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="286" y="92" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="304.0" y="109.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="322" y="92" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="340.0" y="109.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="286.0,122.0 286.0,147.0"/>
  <path d="M286.0,154.0L282.0,147.0L290.0,147.0Z" fill="var(--accent)"/>
  <text x="296" y="142" text-anchor="start" font-size="11.5" fill="var(--accent)">reverse</text>
  <rect x="214" y="158" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="232.0" y="175.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="250" y="158" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="268.0" y="175.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="286" y="158" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="304.0" y="175.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="322" y="158" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="340.0" y="175.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="214" y="202" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">a valid order</text>
  <text x="200" y="226" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A node finishes only after everything it points to.</text>
</svg>
```

DFS each node; append to order *on completion* (after recursing on children). Reverse at the end. The three-colour marking detects cycles (grey-to-grey edge = back edge = cycle). O(V + E).

### Q3. Walk me through Course Schedule II.

This is just Kahn's with the order as the output:

```python
def find_order(num_courses, prerequisites):
    graph = defaultdict(list)
    indegree = [0] * num_courses
    for course, prereq in prerequisites:
        graph[prereq].append(course)
        indegree[course] += 1
    q = deque(i for i in range(num_courses) if indegree[i] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)
    return order if len(order) == num_courses else []
```

Note the edge direction: `[course, prereq]` means "to take `course`, you need `prereq`", so the edge is `prereq → course`. Get the direction right and the rest is mechanical.

### Q4. Walk me through Alien Dictionary.

You're given a sorted list of words in an alien alphabet; derive the alphabet's character ordering. Build edges from adjacent word pairs: the first differing character gives `c1 → c2`.

```python
def alien_order(words):
    graph = defaultdict(set)
    indegree = {c: 0 for w in words for c in w}
    for i in range(len(words) - 1):
        w1, w2 = words[i], words[i + 1]
        if len(w1) > len(w2) and w1.startswith(w2):
            return ""  # invalid: prefix can't come after
        for c1, c2 in zip(w1, w2):
            if c1 != c2:
                if c2 not in graph[c1]:
                    graph[c1].add(c2)
                    indegree[c2] += 1
                break
    q = deque(c for c in indegree if indegree[c] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)
    return ''.join(order) if len(order) == len(indegree) else ""
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 258" role="img" aria-label="Each adjacent pair of words gives one edge at the first differing letter, and the edges give the order w e r t f" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Alien Dictionary: one edge per word pair</text>
  <text x="24" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">adjacent words</text>
  <text x="164" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">first difference</text>
  <text x="304" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">edge</text>
  <text x="24" y="62" text-anchor="start" font-size="11.5" font-family="ui-monospace,Menlo,monospace" fill="currentColor" fill-opacity=".85">wrt, wrf</text>
  <text x="164" y="62" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">letter 3: t and f</text>
  <text x="304" y="62" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">t → f</text>
  <text x="24" y="88" text-anchor="start" font-size="11.5" font-family="ui-monospace,Menlo,monospace" fill="currentColor" fill-opacity=".85">wrf, er</text>
  <text x="164" y="88" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">letter 1: w and e</text>
  <text x="304" y="88" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">w → e</text>
  <text x="24" y="114" text-anchor="start" font-size="11.5" font-family="ui-monospace,Menlo,monospace" fill="currentColor" fill-opacity=".85">er, ett</text>
  <text x="164" y="114" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">letter 2: r and t</text>
  <text x="304" y="114" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">r → t</text>
  <text x="24" y="140" text-anchor="start" font-size="11.5" font-family="ui-monospace,Menlo,monospace" fill="currentColor" fill-opacity=".85">ett, rftt</text>
  <text x="164" y="140" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">letter 1: e and r</text>
  <text x="304" y="140" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">e → r</text>
  <text x="24" y="172" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Kahn's on those edges</text>
  <rect x="40" y="184" width="40" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="60.0" y="202.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">w</text>
  <rect x="110" y="184" width="40" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="130.0" y="202.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="80.0,198.0 103.0,198.0"/>
  <path d="M110.0,198.0L103.0,202.0L103.0,194.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="180" y="184" width="40" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200.0" y="202.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">r</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="150.0,198.0 173.0,198.0"/>
  <path d="M180.0,198.0L173.0,202.0L173.0,194.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="250" y="184" width="40" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="270.0" y="202.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">t</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="220.0,198.0 243.0,198.0"/>
  <path d="M250.0,198.0L243.0,202.0L243.0,194.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="320" y="184" width="40" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="340.0" y="202.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">f</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="290.0,198.0 313.0,198.0"/>
  <path d="M320.0,198.0L313.0,202.0L313.0,194.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="200" y="240" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Letters after the first difference say nothing.</text>
</svg>
```

Two traps: (1) only the *first* differing character gives an edge (the rest don't); (2) the prefix-conflict edge case (`abc` before `ab` is invalid). The rest is Kahn's. O(C + total characters).

### Q5. Walk me through Parallel Courses (layered Kahn).

Find the minimum number of semesters to take all courses, where you can take any number of courses per semester as long as their prerequisites are done.

```python
def min_semesters(n, relations):
    graph = defaultdict(list)
    indegree = [0] * (n + 1)
    for u, v in relations:
        graph[u].append(v)
        indegree[v] += 1
    q = deque(i for i in range(1, n + 1) if indegree[i] == 0)
    semesters = 0
    taken = 0
    while q:
        semesters += 1
        for _ in range(len(q)):  # process one layer
            u = q.popleft()
            taken += 1
            for v in graph[u]:
                indegree[v] -= 1
                if indegree[v] == 0:
                    q.append(v)
    return semesters if taken == n else -1
```

The `for _ in range(len(q))` is the layer snapshot — same trick as level-order BFS on a tree. Number of semesters = longest chain length = depth of the layered structure. O(V + E).

### Q6. Senior interview angle: three approaches to detect cycles in directed graphs — when do you pick each?

**Kahn's (incomplete order)**: O(V + E). The natural by-product of topo sort; if you already need topo sort, this is free. Pick this when you also need the ordering.

**DFS three-colour**: O(V + E). Explicit cycle detection without needing the topo order. Pick when you only need yes/no on cycles or need to find the cycle itself.

**Union Find (undirected only)**: O(V · α(V)). For undirected graphs, adding an edge between two nodes already in the same component = cycle. Pick when you're processing edges incrementally (dynamic connectivity).

The senior tell: "Union Find doesn't work on directed graphs because direction matters for cycles — `a → b, b → c, a → c` has no directed cycle, but Union Find ignores direction and reports one. Kahn's and three-colour DFS are the directed-graph options."

### Worked LeetCode mappings

**LeetCode 207, Course Schedule** — given `numCourses` and pairs `[a, b]` meaning you must take `b` before `a`, return whether you can finish all courses. Signals: the literal word *"prerequisite"* plus a yes/no *"can you finish"* — no order is requested, so this is the cycle-detection half of the pattern. Therefore: Kahn's algorithm, and the answer is simply `len(order) == numCourses`. Approach: build adjacency `b → a` and an in-degree array, seed the queue with in-degree `0`, count how many nodes you pop. `O(V + E)` time, `O(V + E)` space. The trap is edge direction — `[a, b]` reads right-to-left.

**LeetCode 210, Course Schedule II** — same input, but return an actual valid course order (or `[]` if impossible). Signals: *"return the ordering"* combined with *"if there are many valid answers, return any of them"* — the explicit admission of multiple answers is the DAG tell. Therefore: identical Kahn's run, but you keep the popped sequence instead of just counting it. Approach: append each popped node to `order`; return `order` if it holds all `V` nodes, else `[]`. `O(V + E)` time, `O(V + E)` space. If the follow-up asks for the *lexicographically smallest* order, swap the `deque` for a min-heap and pay `O(V log V + E)`.

**LeetCode 269, Alien Dictionary** — given a list of words sorted by an unknown alphabet, recover a valid character ordering. Signals: *"sorted according to the rules of this new language"* — the constraints are latent, so the recognition step is *"I must build the graph before I can sort it"*. Therefore: derive edges from adjacent word pairs, then run Kahn's over the character set. Approach: for each adjacent pair, the **first** differing character gives one edge `c1 → c2` and you stop; if `w1` is longer than `w2` and starts with it, the input is invalid. `O(C)` time in total input characters, `O(1)` space for a fixed alphabet.

**LeetCode 329, Longest Increasing Path in a Matrix** — find the longest strictly increasing path in a grid, moving in four directions. Signals: *"longest path"* — normally NP-hard, but "strictly increasing" makes every edge point from smaller to larger, so the implicit graph is **acyclic**. That acyclicity is the whole recognition. Therefore: DP over a DAG, implemented either as memoised DFS or as layered Kahn peeling off cells whose larger neighbours are all resolved. Approach: treat each cell as a node with edges to strictly greater neighbours; the answer is `1 + max(children)`. `O(m · n)` time, `O(m · n)` space.

**Where the implementation lives** — the Algorithms primer's *Graph Traversal & Topological Sort* topic has the commented reference implementation and complexity derivation.

---

## Union Find

### Summary

**What this topic covers**

The pattern for "connected components / groups / dynamic connectivity" problems. The data structure (Disjoint Set Union, DSU) supports two operations in nearly O(1) amortised: **find** (which component does this node belong to?) and **union** (merge two components). With both **path compression** (find flattens the tree) and **union by rank** (attach shorter tree under taller), the amortised complexity is O(α(N)) where α is the inverse Ackermann function — essentially constant for any realistic N. The 6 questions cover the canonical template with both optimisations, the choice between Union Find and DFS/BFS for connectivity, the dynamic-connectivity sweet spot, MST via Kruskal as a Union Find application, and the senior-level proof gesture for path compression's amortised analysis.

**Mental model**

Union Find shines when you have **incremental connectivity** — edges are added one at a time, and you need to answer "are A and B connected?" or "how many components?" after each addition. The naive DFS/BFS rerun is O(V + E) per query; Union Find is O(α(V)) per query, which for V = 10⁹ is < 5. The data structure is a forest of trees where each node points at its parent; the root is the component representative. `find(x)` walks up to the root; `union(x, y)` makes one root the parent of the other. Path compression flattens the tree during find (every node on the path now points directly at the root); union by rank keeps the tree shallow (attach the shorter tree under the taller). The strategic question is "when is Union Find better than DFS/BFS?" — three cases: (1) **dynamic edges** — edges arrive incrementally, you can't afford to re-run DFS after each; (2) **MST (Kruskal)** — sort edges, add if they don't form a cycle, where "cycle" = "endpoints already in same component"; (3) **offline batched queries** — process all unions first, then answer all connectivity queries. The mental shift from DFS/BFS is that Union Find is **incremental and amortised** rather than batch and worst-case.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 256" role="img" aria-label="Before find of D the chain is D to C to B to A; afterwards B, C and D all point straight at the root A" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Path compression during find(D)</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="90" y="46" text-anchor="middle">Before</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="290" y="46" text-anchor="middle">After</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="90" cy="68" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="90" y="72.3" text-anchor="middle">A</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="90" cy="115" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="90" y="119.3" text-anchor="middle">B</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="90" cy="162" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="90" y="166.3" text-anchor="middle">C</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="90" cy="209" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="90" y="213.3" text-anchor="middle">D</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="90,99 90,92"/>
  <path fill="currentColor" fill-opacity=".8" d="M90,84L94.5,92L85.5,92Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="90,146 90,139"/>
  <path fill="currentColor" fill-opacity=".8" d="M90,131L94.5,139L85.5,139Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="90,193 90,186"/>
  <path fill="currentColor" fill-opacity=".8" d="M90,178L94.5,186L85.5,186Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="112" y="72" text-anchor="start">root</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="112" y="213" text-anchor="start">3 steps up</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="160,120 204,120"/>
  <path fill="var(--accent)" d="M212,120L204,124.5L204,115.5Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="186" y="112" text-anchor="middle">find(D)</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="242,137.5 274.9,96.7"/>
  <path fill="var(--accent)" d="M280,90.5L278.4,99.5L271.4,93.9Z"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="232" cy="150" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="232" y="154.3" text-anchor="middle">B</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="290,134 290,102"/>
  <path fill="var(--accent)" d="M290,94L294.5,102L285.5,102Z"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="290" cy="150" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="290" y="154.3" text-anchor="middle">C</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="338,137.5 305.1,96.7"/>
  <path fill="var(--accent)" d="M300,90.5L308.6,93.9L301.6,99.5Z"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="348" cy="150" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="348" y="154.3" text-anchor="middle">D</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="290" cy="78" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="290" y="82.3" text-anchor="middle">A</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="290" y="184" text-anchor="middle">1 step up</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="245" text-anchor="middle">An arrow points to the parent. Same root = connected.</text>
</svg>
```

**Key terms**

- **DSU (Disjoint Set Union)** — alternative name for Union Find.
- **find(x)** — returns the component representative (root) for x.
- **union(x, y)** — merges the components containing x and y.
- **Path compression** — during find, redirect every node on the path to point directly at the root.
- **Union by rank** — attach the shorter tree's root under the taller's; keeps trees shallow.
- **Union by size** — attach the smaller tree under the larger; equivalent in practice to union by rank.
- **Component count** — track in the DSU itself; decrement on each successful union.
- **Amortised O(α(N))** — inverse Ackermann function; effectively constant for all realistic N.
- **Dynamic connectivity** — edges added (or queried) one at a time; the sweet spot for Union Find.
- **Kruskal's MST** — sort edges by weight, add if not forming a cycle (Union Find check).
- **Offline algorithms** — process all updates first, then queries; Union Find is the typical engine.
- **Weighted Union Find** — variant where each edge has a value; used for Satisfiability of Equality Equations with ratios.

**Why interviewers ask this**

Three signals. (1) **Recognition of "dynamic" / "incremental" connectivity** — junior candidates reach for DFS even when edges are arriving over time; senior candidates recognise the Union Find signal. (2) **Path compression + union by rank as a two-step optimisation** — junior candidates implement naive Union Find (O(N) per op); senior candidates know both optimisations and implement them by reflex. (3) **Pattern composition with Kruskal** — Min Cost to Connect All Points is the canonical "MST via Kruskal via Union Find" problem; a candidate who reaches for the right composition signals senior. The amortised α(N) bound is a recognition-level fact, not something you need to prove from scratch — but knowing it (and citing "inverse Ackermann, effectively constant") is the staff-level signal.

**Common confusions**

- "Union Find is O(log N)" — without optimisations, yes (tree of depth log N). With path compression + union by rank, it's amortised O(α(N)).
- "I can use Union Find for cycle detection in directed graphs" — no, only undirected. Directed cycles need three-colour DFS or Kahn's.
- "Path compression alone is enough" — gives O(log N) amortised; combined with union by rank gives O(α(N)). Both are needed for the tight bound.
- "DFS is always simpler than Union Find" — for static connectivity, yes. For dynamic, Union Find is dramatically simpler and faster.
- "Union by rank tracks tree depth" — it tracks rank, which is an upper bound on depth (the rank only increases on union of equal ranks).
- "I need to recompute components after deletion" — Union Find doesn't support deletion efficiently. For deletion, reverse time (process events backwards as unions) is the offline trick.

**What follows from this topic**

Union Find is the foundation of **Kruskal's MST** (next-section pattern), of **offline LCA on trees** (Tarjan's algorithm), of **dynamic graph connectivity** (with link-cut trees as the more powerful generalisation), and of **percolation simulation**. The "earliest moment everyone is connected" problem is the canonical incremental-connectivity test. The Satisfiability of Equality Equations problem extends to weighted Union Find (tracking ratios between connected variables) — a senior-level variant. If you can write the path-compression + union-by-rank template from memory and articulate the α(N) bound, you've earned the pattern.

### Recognition — signals that map to this pattern

- **Keyword phrases** — "are `a` and `b` connected?" is definitional: a *query*, asked repeatedly, about membership rather than a route. "Merge", "group", "cluster", "province", "friend circle", "equivalent to" all describe an equivalence relation, and Union Find *is* the equivalence-relation structure. "One at a time", "after each query", "the earliest moment when…" mean the graph mutates between answers — exactly where re-running a traversal collapses. "Redundant edge", "already connected" is undirected cycle detection: an edge whose endpoints already share a root. "Minimum cost to connect everything" is Kruskal, whose cycle test is a `find`.
- **Input shape** — a list of undirected pairs (`[[a,b], …]`), often with no adjacency list built at all; an `n × n` `isConnected` matrix; strings that must be identified with each other; a grid whose cells switch on one at a time; a stream of merges interleaved with queries. Pairs in, no path out — that is the tell.
- **Objective verbs** — count components, merge, group, "is same set", find the redundant edge, connect all at minimum cost, find the earliest timestamp at which everything is connected, detect an undirected cycle, check equalities for contradiction.
- **Constraint clues** — `n ≤ 10⁵`–`10⁶` with a comparable number of union/query operations, and a target near `O((n + q) α(n))`, i.e. effectively linear. If `q` queries × `O(n + e)` per traversal would be `10¹⁰`, the bound wants each query near-constant. Small `n` (`≤ 500`) with a matrix input usually means Union Find and DFS both pass — pick on clarity.
- **Disambiguators**
  - **Union Find vs DFS/BFS** — ask: *do all the edges exist before I answer anything?* If yes and you need one count, DFS is fewer lines and one `O(v + e)` pass. If edges arrive incrementally, or you must answer "same component?" many times, Union Find wins: DFS re-derives the whole partition each time, Union Find maintains it.
  - **Union Find vs a hash map of group ids** — ask: *do groups ever merge?* A map from item → group id copes while groups only absorb single items, but merging two groups forces an `O(n)` relabel of every member. Union Find merges with one parent-pointer write.
  - **Union Find vs topological sort** — ask: *is the graph directed?* Union Find has no notion of direction, so `a→b` and `b→a` look like one undirected merge. Directed cycles and ordering need Kahn's or three-colour DFS.
  - **Kruskal (Union Find) vs Prim (heap)** — ask: *is the graph dense?* Kruskal sorts all `e` edges at `O(e log e)`; Prim is `O(e log v)` with a heap and `Θ(v²)` with an array scan, which wins when `e ≈ v²`. Sparse edge list → Kruskal, whose cycle test is one `find`.
  - **Union Find vs Dijkstra/BFS shortest path** — ask: *distance, or just yes/no?* Union Find knows only *whether* two nodes share a set, never how far apart. "Shortest", "fewest steps", or "return the path" rules it out.
- **Anti-signals** — a static grid asked for one component count (LeetCode 200) is a DFS/BFS flood fill; Union Find works but buys nothing. Anything wanting the path or distance between two nodes is a traversal problem. Edge **deletion** is the sharpest anti-signal: there is no efficient un-union — reverse the timeline and replay deletions backwards as unions, or you are in link-cut-tree territory. Directed dependency graphs go to topological sort; "group by a key" with no merging is just a hash map.

### Q1. Walk me through Union Find with both optimisations.

```python
class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n
        self.count = n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # path compression
        return self.parent[x]

    def union(self, x, y):
        rx, ry = self.find(x), self.find(y)
        if rx == ry:
            return False
        if self.rank[rx] < self.rank[ry]:
            rx, ry = ry, rx
        self.parent[ry] = rx
        if self.rank[rx] == self.rank[ry]:
            self.rank[rx] += 1
        self.count -= 1
        return True
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="A tree of rank 1 is attached under the root of a tree of rank 2, and the height stays 2" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Union by rank: shorter goes under taller</text>
  <text x="14" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Before: two components</text>
  <text x="226" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">After union(4, 0)</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="40.7,110.9 53.7,89.1"/>
  <path d="M57.3,83.1L57.1,91.2L50.3,87.1Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="87.3,110.9 74.3,89.1"/>
  <path d="M70.7,83.1L77.7,87.1L70.9,91.2Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="94.0,159.0 94.0,142.0"/>
  <path d="M94.0,135.0L98.0,142.0L90.0,142.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="160.0,109.0 160.0,92.0"/>
  <path d="M160.0,85.0L164.0,92.0L156.0,92.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="64" cy="72" r="13" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="64" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <circle cx="34" cy="122" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="34" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="94" cy="122" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="94" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="94" cy="172" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="94" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="160" cy="72" r="13" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="160" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="160" cy="122" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="160" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="64" y="204" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">rank 2</text>
  <text x="160" y="204" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">rank 1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="250.0,113.7 284.6,84.8"/>
  <path d="M290.0,80.3L287.2,87.9L282.1,81.7Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="300.0,109.0 300.0,92.0"/>
  <path d="M300.0,85.0L304.0,92.0L296.0,92.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="300.0,159.0 300.0,142.0"/>
  <path d="M300.0,135.0L304.0,142.0L296.0,142.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="350.0,113.7 315.4,84.8"/>
  <path d="M310.0,80.3L317.9,81.7L312.8,87.9Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="360.0,159.0 360.0,142.0"/>
  <path d="M360.0,135.0L364.0,142.0L356.0,142.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="300" cy="72" r="13" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="300" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <circle cx="240" cy="122" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="240" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="300" cy="122" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="300" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="300" cy="172" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="300" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="360" cy="122" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="360" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <circle cx="360" cy="172" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="360" y="176.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="300" y="204" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">still rank 2</text>
  <text x="200" y="226" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The other way round, the tree would be one level taller.</text>
  <text x="200" y="242" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Rank grows only when the two ranks are equal.</text>
</svg>
```

Path compression: during find, every node on the path redirects to point at the root. Union by rank: attach shorter under taller, increment rank only when ranks are equal. With both, amortised O(α(N)) per operation. The `count` field tracks the number of components for problems like Number of Connected Components.

### Q2. When do you pick Union Find over DFS/BFS?

Three cases. (1) **Dynamic edges**: edges arrive one at a time (Number of Islands II, Earliest Moment Everyone Connected). DFS/BFS would re-run O(V + E) per addition; Union Find is amortised O(α(N)). (2) **Kruskal's MST**: sorting edges and adding the smallest non-cycle edge requires fast cycle detection, which Union Find provides in O(α). (3) **Static connectivity with many queries**: build the DSU once with O(E α(V)) total, then answer connectivity queries in O(α) each. DFS would require a BFS/DFS pass per query.

### Q3. Walk me through Number of Connected Components (static).

```python
def count_components(n, edges):
    uf = UnionFind(n)
    for u, v in edges:
        uf.union(u, v)
    return uf.count
```

Initial count = N; each successful union decrements by 1. Final count = number of components. O(E α(V)) total. The DFS version is also valid and similarly efficient for static graphs — pick by code clarity.

### Q4. Walk me through Min Cost to Connect All Points (Kruskal).

Compute all pairwise distances; sort by distance; add edges in order if they don't form a cycle.

```python
def min_cost_connect_points(points):
    n = len(points)
    edges = []
    for i in range(n):
        for j in range(i + 1, n):
            d = abs(points[i][0] - points[j][0]) + abs(points[i][1] - points[j][1])
            edges.append((d, i, j))
    edges.sort()
    uf = UnionFind(n)
    total = 0
    for d, i, j in edges:
        if uf.union(i, j):
            total += d
    return total
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="Five points joined by four edges costing 3, 4, 4 and 9, a total of 20" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Kruskal: cheapest edge that joins two parts</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="40.0,218.0 210.0,218.0"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="92.0,184.0 158.0,184.0"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="39.0,214.7 81.0,187.3"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="169.0,187.3 211.0,214.7"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="87.1,178.1 110.9,53.9"/>
  <circle cx="34" cy="218" r="6" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="86" cy="184" r="6" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="112" cy="48" r="6" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="164" cy="184" r="6" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <circle cx="216" cy="218" r="6" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="40" y="238" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">(0, 0)</text>
  <text x="216" y="238" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">(7, 0)</text>
  <text x="112" y="36" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">(3, 10)</text>
  <text x="125" y="176" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="50" y="194" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="202" y="198" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="86" y="116" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <text x="125" y="234" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <text x="248" y="48" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">edges by cost</text>
  <text x="248" y="72" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="268" y="72" text-anchor="start" font-size="11.5" fill="var(--accent)">add</text>
  <text x="248" y="96" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="268" y="96" text-anchor="start" font-size="11.5" fill="var(--accent)">add (x2)</text>
  <text x="248" y="120" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <text x="268" y="120" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">skip: a cycle (x3)</text>
  <text x="248" y="144" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <text x="268" y="144" text-anchor="start" font-size="11.5" fill="var(--accent)">add</text>
  <text x="248" y="178" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">total 20</text>
  <text x="200" y="256" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Dashed: both ends are already connected.</text>
</svg>
```

O(N² log N) — dominated by sorting N² edges. For sparse graphs Prim with a heap would be better; for dense ones (like this one with all pairwise distances), Kruskal is competitive.

### Q5. Walk me through Accounts Merge.

Each account has an owner and a list of emails; merge accounts that share any email. Union Find over account indices: union accounts that share an email, then group emails by root, then attach the owner name.

```python
def accounts_merge(accounts):
    email_to_idx = {}
    uf = UnionFind(len(accounts))
    for i, account in enumerate(accounts):
        for email in account[1:]:
            if email in email_to_idx:
                uf.union(i, email_to_idx[email])
            email_to_idx[email] = i
    from collections import defaultdict
    groups = defaultdict(set)
    for email, i in email_to_idx.items():
        groups[uf.find(i)].add(email)
    return [[accounts[i][0]] + sorted(emails) for i, emails in groups.items()]
```

The key insight: union account *indices* (not emails) when they share an email; then in the second pass, group emails by the root account index. O(N α(N) + E log E) where E is total emails (the sort dominates).

### Q6. Senior interview angle: why is path compression amortised O(α(N))?

The proof is genuinely hard (Tarjan, 1975) and not expected in interview — but knowing the bound and naming "inverse Ackermann, effectively constant for any realistic N" is the senior signal. The intuition: each find operation either traverses a short path (cheap) or compresses a long path (expensive *but pays for many future cheap finds*). The amortised analysis amortises the expensive operations over the cheap ones using a potential function argument. The bound is the inverse Ackermann α(N), which grows so slowly that α(N) < 5 for any N ≤ 2^65536. In practice, treat Union Find ops as O(1). If pressed, say: "the proof is from Tarjan; the key idea is that path compression amortises the work across all future find operations, and the inverse Ackermann arises from the recursion structure of the analysis."

### Worked LeetCode mappings

**LeetCode 547, Number of Provinces** — given an `n × n` matrix where `isConnected[i][j] == 1` means cities `i` and `j` are directly linked, count the groups of mutually reachable cities. Signals: "provinces" is a rename of "connected components", the relation is symmetric, and the answer is a count with no path involved. Therefore: Union Find over `n` cities. Approach: initialise `count = n`, `union(i, j)` for every `i < j` with `isConnected[i][j] == 1`, return `uf.count`. `O(n² α(n))` time, `O(n)` space. Worth saying aloud that DFS over the matrix is equally good here — the graph is static and you answer once — and that you would only insist on Union Find if links started arriving one at a time.

**LeetCode 684, Redundant Connection** — a tree of `n` nodes has had one extra undirected edge added; return the edge that can be removed, choosing the last one in the input if there are several. Signals: "redundant" + undirected + "which edge closes the loop" is textbook undirected cycle detection, and "return the *last* such edge" means process the input in order and stop at the first failure. Therefore: Union Find. Approach: walk the edges in order calling `union(u, v)`; the first call that returns `False` (endpoints already share a root) is your answer. `O(n α(n))` time, `O(n)` space. This one is the cleanest demonstration that `union` should return a boolean rather than nothing.

**LeetCode 721, Accounts Merge** — each account is a name plus a list of emails; merge accounts that share at least one email, and return each merged account with its emails sorted. Signals: "merge" plus a shared-key equivalence that is *transitive* (`a` shares with `b`, `b` shares with `c` ⇒ all one person). Transitive closure over a growing set of merges is the exact thing a hash map cannot do cheaply. Therefore: Union Find over account indices. Approach: map each email to the first account index that owned it, union the current index with it on a repeat, then bucket emails by `find(index)` and prepend the name. `O(e log e)` dominated by the per-group sort, `O(e)` space.

**LeetCode 1584, Min Cost to Connect All Points** — connect all points with the minimum total Manhattan distance. Signals: "connect all" + "minimum cost" + undirected weighted edges is a minimum spanning tree, and the MST greedy needs "would this edge close a cycle?" answered fast. Therefore: Kruskal driven by Union Find. Approach: generate all `n(n−1)/2` candidate edges, sort by distance, accept an edge when `union` succeeds, stop after `n−1` acceptances. `O(n² log n)` time, `O(n²)` space — and note that because the graph is complete, dense-graph Prim at `Θ(n²)` is asymptotically better if pushed.

**Where the implementation lives** — the Algorithms primer's *Minimum Spanning Trees* topic has the commented reference implementation and complexity derivation.

---

## Dynamic Programming

### Summary

**What this topic covers**

The largest and most heavily-tested pattern family in coding interviews — the catch-all for "number of ways", "maximum / minimum / longest / shortest" with overlapping subproblems. The five-question senior framing: **state** (what does `dp[i]` represent? be precise), **transition** (`dp[i]` in terms of smaller states), **base case** (what's `dp[0]` / `dp[empty]`?), **order** (bottom-up direction, or top-down with memo), **answer** (which cell holds the final answer?). Plus the dozen DP families to recognise: 1D linear (House Robber, Climbing Stairs), Kadane's (max subarray), 0/1 knapsack (subset sum, partition equal), unbounded knapsack (coin change, combination sum IV), LIS (patience sort in O(N log N)), LCS / Edit Distance (2D over two strings), palindrome DP, interval DP (Burst Balloons, Matrix Chain), grid DP (Unique Paths, Min Path Sum), bitmask DP (TSP, assign N to N for N ≤ 20), tree DP (House Robber III), digit DP (count in [L, R] with property), and state-machine DP (Buy/Sell Stock with K transactions). The 8 questions cover the framing, the family recognition signals, Kadane's, LIS in O(N log N), 0/1 vs unbounded knapsack distinction, state-machine DP for the stock problems, and the senior-level "state definition is the entire game" claim.

**Mental model**

DP is the **memoised recursion** answer to problems with overlapping subproblems. The mental shift from brute-force recursion is that you cache subproblem results to avoid recomputing them — the state space is bounded (otherwise it's not DP), so the total work is bounded by the size of the state space times the cost per state. The five-question framing forces clarity: if you can't state in *one sentence* what `dp[i][j][k]` *means*, you can't write the transition. Most failed DP attempts come from sloppy state definitions ("dp[i] is the answer for the first i elements" is vague; "dp[i] is the maximum sum of a non-adjacent subsequence ending at or before index i" is precise). The transition then writes itself from the recurrence: "what choices does the current state allow, and what do they cost?". Bottom-up vs top-down is mostly style — top-down (memoised recursion) is easier to derive from the recurrence; bottom-up (iterative table fill) is easier to space-optimise. The dozen families are recognition shortcuts: "two strings, transforming or matching" → 2D LCS-style DP; "knapsack with unbounded picks" → unbounded knapsack with items in outer loop; "Buy/Sell Stock with K transactions" → state-machine DP with `dp[i][k][holding]`. Senior candidates name the family in 30 seconds and write the template; junior candidates derive from scratch for 20 minutes.

**Key terms**

- **State** — the variables that uniquely identify a subproblem; the dimensions of `dp[...]`.
- **Transition** — the recurrence relating `dp[state]` to smaller states.
- **Base case** — `dp[0]` or `dp[empty]`; the boundary conditions.
- **Order** — bottom-up iteration direction; or top-down with memoisation.
- **Answer cell** — which entry of `dp[...]` holds the final answer; sometimes `dp[N]`, sometimes `max(dp[i] for i in range(N))`.
- **Overlapping subproblems** — the same subproblem appears in multiple recursion branches; DP caches it.
- **Optimal substructure** — the optimal answer to the problem decomposes into optimal answers to subproblems.
- **Kadane's algorithm** — 1D DP for maximum subarray sum; `dp[i] = max(nums[i], dp[i-1] + nums[i])`.
- **0/1 knapsack** — each item picked 0 or 1 times; capacity inner loop iterated backwards.
- **Unbounded knapsack** — items can repeat; capacity inner loop iterated forwards.
- **LIS (Longest Increasing Subsequence)** — O(N²) DP or O(N log N) via patience sort with binary search.
- **State-machine DP** — `dp[i][state]` where state encodes a discrete mode (holding stock, in cooldown, etc.).
- **Tree DP** — DP on a tree, postorder; often two states per node ("include this node" vs "exclude").
- **Bitmask DP** — state includes a bitmask of "which items used"; only viable for N ≤ ~20.
- **Space optimisation** — if `dp[i]` only depends on `dp[i-1]`, drop to two rows or two scalars.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 272" role="img" aria-label="One row of knapsack values for a single item of weight 2 and value 3: looping backwards uses it once, forwards reuses it" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Same row, opposite loop direction</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="36" text-anchor="middle">One item, weight 2, value 3: filling capacity 6</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="20" y="66" text-anchor="start">0/1: capacity loops backwards</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="70" y="96" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="92" y="114.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="114" y="96" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="136" y="114.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="158" y="96" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="180" y="114.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="202" y="96" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="224" y="114.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="246" y="96" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="268" y="114.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="290" y="96" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="312" y="114.3" text-anchor="middle">0</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="334" y="96" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="356" y="114.3" text-anchor="middle">3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="62" y="114" text-anchor="end">value</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="268,93 268,80 356,80 356,86"/>
  <path fill="var(--accent)" d="M356,94L351.5,86L360.5,86Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="312" y="93" text-anchor="middle">+3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="141" text-anchor="middle">cell 4 is not updated yet, so the item is used once</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="20" y="166" text-anchor="start">Unbounded: capacity loops forwards</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="70" y="196" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="92" y="214.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="114" y="196" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="136" y="214.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="158" y="196" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="180" y="214.3" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="202" y="196" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="224" y="214.3" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="246" y="196" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="268" y="214.3" text-anchor="middle">6</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="290" y="196" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="312" y="214.3" text-anchor="middle">6</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="334" y="196" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="356" y="214.3" text-anchor="middle">9</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="62" y="214" text-anchor="end">value</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="268,193 268,180 356,180 356,186"/>
  <path fill="var(--accent)" d="M356,194L351.5,186L360.5,186Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="312" y="193" text-anchor="middle">+3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="241" text-anchor="middle">cell 4 already holds the item, so it is used again</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="92" y="262" text-anchor="middle">0</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="136" y="262" text-anchor="middle">1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="180" y="262" text-anchor="middle">2</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="224" y="262" text-anchor="middle">3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="268" y="262" text-anchor="middle">4</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="312" y="262" text-anchor="middle">5</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="356" y="262" text-anchor="middle">6</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="62" y="262" text-anchor="end">capacity</text>
</svg>
```

**Why interviewers ask this**

Three signals. (1) **State definition discipline** — the senior tell is being able to articulate the state in one precise sentence before writing any code. Junior candidates write code first and discover bugs because their state was vague. (2) **Family recognition** — the dozen DP families cover 95% of LeetCode DP problems; senior candidates name the family in 30 seconds. (3) **Space optimisation** — for `dp[i]` depending only on `dp[i-1]`, dropping to O(K) space (K rows of recurrence) is the senior optimisation. Knowing when to apply it and how — and when *not* to (when you need the full table for reconstruction) — distinguishes from "memorised the basic template" to "understands the underlying recurrence".

**Common confusions**

- "DP is just memoisation" — memoisation is one *implementation*; the underlying idea is overlapping subproblems + optimal substructure.
- "Top-down and bottom-up are different algorithms" — same recurrence, different order. Bottom-up avoids recursion overhead; top-down is easier to derive.
- "DP always needs a 2D table" — depends on the state; 1D works for many problems (House Robber, Climbing Stairs).
- "Greedy and DP are equivalent for these problems" — greedy must be proven correct; DP doesn't need a proof but is asymptotically slower. Coin Change with [1, 3, 4] breaks greedy, needs DP.
- "I should always memoise" — only if the recurrence has overlapping subproblems. Pure recursion (no overlapping) is just brute force.
- "Bitmask DP scales beyond N = 20" — at N = 20, 2^N = ~10⁶. At N = 25, 2^N = 33M. At N = 30, 2^N = 10⁹. Past N = 20, you need a different approach.

**What follows from this topic**

DP underlies many of the hardest interview problems: Edit Distance, Regular Expression Matching, Wildcard Matching, Maximum Path Sum, Burst Balloons, Russian Doll Envelopes, Word Break II, Travelling Salesman. The state-machine DP family is the foundation of the entire Buy/Sell Stock series (six variants). Tree DP is the foundation of House Robber III, Binary Tree Cameras, and any "DP on tree" problem. Bitmask DP is the foundation of N-Queens-style assignment problems. Senior candidates internalise the families as a vocabulary; junior candidates rederive each one from scratch. If you can write Kadane's from memory, LIS in O(N log N), the 0/1 vs unbounded knapsack distinction, and articulate the five-question framing on a fresh problem, you've earned the pattern.

### Recognition — signals that map to this pattern

- **Keyword phrases** — *"count the number of ways"*: branches of the decision tree re-converge, so a prefix's count is reusable and you sum over transitions instead of enumerating leaves. *"minimum cost"* / *"maximum profit"* / *"longest"* over a **sequence of choices**: optimal substructure — the best answer for a prefix composes from best answers to shorter prefixes. *"can you reach / partition / is it possible"*: boolean reachability over a bounded set of achievable sums. *"at most K …"* / *"exactly K transactions"*: `K` is literally an extra state dimension. *"subsequence"* rather than *"subarray"*: skipping is allowed, so no contiguous window exists — you need a take/skip decision per index, which is the DP shape.
- **Input shape** — one array or string with a decision at each index (linear); two strings compared position by position (string-pair); a grid with movement restricted to one direction set (grid); an array plus a separate capacity or target integer (knapsack); a range split at a pivot (interval); a tree needing children's answers first (tree); `n ≤ 20` items plus a "which subset is used" state (bitmask).
- **Objective verbs** — "count the ways", "minimum number of coins / edits / jumps", "maximum value / profit", "longest common / increasing / palindromic", "can partition / reach / break".
- **Constraint clues** — `n ≤ 1000` on something that smells 2D → an `O(n²)` table is intended. Two strings at `n, m ≤ 1000` → `O(n·m)`. A target given as its own bound (`amount ≤ 10⁴`) → pseudo-polynomial `O(n × target)`, and that separate bound *is* the second state dimension. `n ≤ 20` → `O(2ⁿ · n)` bitmask. General rule: DP needs a **bounded** state space, so an unexplained tight bound on some non-`n` quantity is the giveaway.
- **Disambiguators** — **DP vs greedy**: is a locally optimal choice *provably* never regretted? Coin Change with `[1, 3, 4]`, amount `6` — greedy takes `4+1+1` (3 coins), optimum is `3+3` (2). No exchange or stay-ahead argument → DP. If you can state that proof, greedy is `O(n log n)` instead of `O(n × target)`. **DP vs backtracking**: must you *list every solution*, or report one aggregate (best value, a count, a yes/no)? Enumerating subsets to output them is backtracking — the answers are the output, nothing to reuse. Aggregating them is DP — many branches hit the same subproblem and the memo collapses them. **DP vs sliding window**: is the constraint monotonic in window size? If widening never re-permits and shrinking never re-forbids, two pointers give `O(n)`. If an element may be *skipped*, or the cost is non-monotonic, no valid window exists → DP. **DP vs memoised divide and conquer**: do branches overlap? Merge sort never revisits a range, so caching buys nothing; DP requires overlap.
- **Sub-family buckets** — name the bucket before writing code: **linear** (`dp[i]`), **knapsack** (`dp[capacity]`, 0/1 iterates capacity backwards, unbounded forwards), **grid** (`dp[r][c]`), **interval** (`dp[i][j]` over a split point `k`), **string-pair** (`dp[i][j]` over two strings), **tree** (postorder, ≥ 2 states per node), **bitmask** (`dp[mask][i]`, `n ≤ 20`).
- **Anti-signals** — "longest **contiguous** window under a monotone constraint" is sliding window. "Count subarrays summing to `k`" is prefix sum plus a hashmap. "Shortest path, unweighted" is BFS; non-negative weights, Dijkstra. If the state graph has **cycles** the recurrence has no topological order and won't terminate — that is shortest path in disguise.

### Q1. Walk me through the five-question DP framing.

(1) **State**: what does `dp[i]` represent? Be precise — "the maximum value achievable using the first i items" is precise; "the answer for i" is not. (2) **Transition**: `dp[i] = f(dp[smaller_states])`. Derive from "what choices does state i allow, and what's the cost?". (3) **Base case**: `dp[0]` or `dp[empty]`; the boundary. Often `dp[0] = 0` or `dp[empty] = 1`. (4) **Order**: bottom-up requires that `dp[i]` be filled after all its dependencies; top-down memoised recursion handles this automatically. (5) **Answer**: `dp[N]`? `max(dp[i])`? `dp[N][K]`? State this explicitly. The five-question discipline is what separates "writes correct DP" from "writes buggy DP".

### Q2. Walk me through Kadane's algorithm for Maximum Subarray.

State: `dp[i]` = the maximum subarray sum ending exactly at index i. Transition: `dp[i] = max(nums[i], dp[i-1] + nums[i])` — either start a new subarray here or extend the one ending at i-1. Answer: `max(dp)`.

```python
def max_subarray(nums):
    best = curr = nums[0]
    for x in nums[1:]:
        curr = max(x, curr + x)
        best = max(best, curr)
    return best
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 206" role="img" aria-label="Rows for the numbers, the best sum ending at each index and the best sum so far; the answer is 6" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Kadane: extend the run or start again</text>
  <text x="12" y="52" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">nums</text>
  <rect x="56" y="34" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="74.5" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">-2</text>
  <rect x="93" y="34" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="111.5" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="130" y="34" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="148.5" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">-3</text>
  <rect x="167" y="34" width="37" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="185.5" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="204" y="34" width="37" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="222.5" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">-1</text>
  <rect x="241" y="34" width="37" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="259.5" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="278" y="34" width="37" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="296.5" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="315" y="34" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="333.5" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">-5</text>
  <rect x="352" y="34" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="370.5" y="52.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="12" y="92" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">curr</text>
  <rect x="56" y="74" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="74.5" y="92.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">-2</text>
  <rect x="93" y="74" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="111.5" y="92.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="130" y="74" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="148.5" y="92.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">-2</text>
  <rect x="167" y="74" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="185.5" y="92.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="204" y="74" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="222.5" y="92.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="241" y="74" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="259.5" y="92.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="278" y="74" width="37" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="296.5" y="92.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <rect x="315" y="74" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="333.5" y="92.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="352" y="74" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="370.5" y="92.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="12" y="132" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">best</text>
  <rect x="56" y="114" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="74.5" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">-2</text>
  <rect x="93" y="114" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="111.5" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="130" y="114" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="148.5" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="167" y="114" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="185.5" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="204" y="114" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="222.5" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="241" y="114" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="259.5" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="278" y="114" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="296.5" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <rect x="315" y="114" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="333.5" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <rect x="352" y="114" width="37" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="370.5" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="200" y="166" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">At the first 4, the run so far is -2, so start again.</text>
  <text x="200" y="183" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The best run is 4, -1, 2, 1, with sum 6. The later 4</text>
  <text x="200" y="199" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">only brings curr back to 5.</text>
</svg>
```

Space optimisation: since `dp[i]` only depends on `dp[i-1]`, just keep one scalar `curr`. O(N) time, O(1) space.

### Q3. Walk me through LIS in O(N log N).

The O(N²) version is straightforward: `dp[i] = 1 + max(dp[j] for j < i if nums[j] < nums[i])`. The O(N log N) version uses **patience sort**: maintain `tails[k]` = smallest tail of any increasing subsequence of length k+1. For each new element, binary search to find where it fits (replace or append).

```python
from bisect import bisect_left

def lis_length(nums):
    tails = []
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 306" role="img" aria-label="Each number either replaces a tail or is appended; the final length of tails is 4" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">LIS: the tails array, one number at a time</text>
  <text x="14" y="38" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">number</text>
  <text x="84" y="38" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">tails after it</text>
  <text x="24" y="62" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">10</text>
  <rect x="84" y="46" width="38" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="103.0" y="61.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">10</text>
  <text x="250" y="62" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">append</text>
  <text x="24" y="89" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">9</text>
  <rect x="84" y="73" width="38" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="103.0" y="88.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <text x="250" y="89" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">replace 10</text>
  <text x="24" y="116" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="84" y="100" width="38" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="103.0" y="115.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="250" y="116" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">replace 9</text>
  <text x="24" y="143" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <rect x="84" y="127" width="38" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="103.0" y="142.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="122" y="127" width="38" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="141.0" y="142.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="250" y="143" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">append</text>
  <text x="24" y="170" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="84" y="154" width="38" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="103.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="122" y="154" width="38" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="141.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="250" y="170" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">replace 5</text>
  <text x="24" y="197" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <rect x="84" y="181" width="38" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="103.0" y="196.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="122" y="181" width="38" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="141.0" y="196.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="160" y="181" width="38" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="179.0" y="196.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <text x="250" y="197" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">append</text>
  <text x="24" y="224" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">101</text>
  <rect x="84" y="208" width="38" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="103.0" y="223.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="122" y="208" width="38" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="141.0" y="223.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="160" y="208" width="38" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="179.0" y="223.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <rect x="198" y="208" width="38" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="217.0" y="223.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">101</text>
  <text x="250" y="224" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">append</text>
  <text x="24" y="251" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">18</text>
  <rect x="84" y="235" width="38" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="103.0" y="250.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="122" y="235" width="38" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="141.0" y="250.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="160" y="235" width="38" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="179.0" y="250.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">7</text>
  <rect x="198" y="235" width="38" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="217.0" y="250.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">18</text>
  <text x="250" y="251" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">replace 101</text>
  <text x="200" y="281" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Length 4 is the answer. Slot k is the smallest tail of</text>
  <text x="200" y="297" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">any increasing subsequence of length k + 1.</text>
</svg>
```

The final length of `tails` is the LIS length. Note: `tails` is *not* the actual LIS — it's the array of smallest tails per length, which preserves length but not order. For the actual sequence, you need to backtrack with extra bookkeeping. O(N log N).

### Q4. Walk me through 0/1 Knapsack vs Unbounded Knapsack.

**0/1 knapsack**: each item used 0 or 1 times. State `dp[w]` = best value using items 0..i with capacity w. Transition: for each item, iterate capacity *backwards* to ensure each item is used at most once.

```python
def knapsack_01(weights, values, capacity):
    dp = [0] * (capacity + 1)
    for i in range(len(weights)):
        for w in range(capacity, weights[i] - 1, -1):  # backwards
            dp[w] = max(dp[w], dp[w - weights[i]] + values[i])
    return dp[capacity]
```

**Unbounded knapsack**: each item can be used unlimited times. Same state, but iterate capacity *forwards* (so the same item can be picked multiple times in one outer iteration).

```python
def coin_change_combinations(coins, amount):
    dp = [0] * (amount + 1)
    dp[0] = 1
    for coin in coins:
        for w in range(coin, amount + 1):  # forwards
            dp[w] += dp[w - coin]
    return dp[amount]
```

The direction of the inner loop is the entire difference. Get it wrong and a 0/1 item gets reused (or an unbounded one is used at most once). Combinations vs permutations is a separate choice: which loop is the outer one.

### Q5. Walk me through Edit Distance.

State: `dp[i][j]` = minimum edits to transform `word1[:i]` into `word2[:j]`. Transition: if `word1[i-1] == word2[j-1]`, no edit needed: `dp[i][j] = dp[i-1][j-1]`. Else min of insert (`dp[i][j-1] + 1`), delete (`dp[i-1][j] + 1`), replace (`dp[i-1][j-1] + 1`). Base: `dp[0][j] = j`, `dp[i][0] = i`.

```python
def edit_distance(w1, w2):
    m, n = len(w1), len(w2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][0] = i
    for j in range(n + 1): dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if w1[i-1] == w2[j-1]:
                dp[i][j] = dp[i-1][j-1]
            else:
                dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
    return dp[m][n]
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="The table of edit distances with one cheapest path to the answer, 3, in the bottom right cell" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Edit distance: horse to ros</text>
  <text x="56.0" y="43" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">empty</text>
  <text x="92.0" y="43" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">r</text>
  <text x="128.0" y="43" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">o</text>
  <text x="164.0" y="43" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">s</text>
  <rect x="38" y="50" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="56.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="74" y="50" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="92.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="110" y="50" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="128.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="146" y="50" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="164.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="20" y="93" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">h</text>
  <rect x="38" y="76" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="56.0" y="93.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="74" y="76" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="92.0" y="93.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="110" y="76" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="128.0" y="93.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="146" y="76" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="164.0" y="93.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="20" y="119" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">o</text>
  <rect x="38" y="102" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="56.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="74" y="102" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="92.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="110" y="102" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="128.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="146" y="102" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="164.0" y="119.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="20" y="145" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">r</text>
  <rect x="38" y="128" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="56.0" y="145.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="74" y="128" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="92.0" y="145.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="110" y="128" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="128.0" y="145.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="146" y="128" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="164.0" y="145.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="20" y="171" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">s</text>
  <rect x="38" y="154" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="56.0" y="171.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="74" y="154" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="92.0" y="171.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="110" y="154" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="128.0" y="171.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="146" y="154" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="164.0" y="171.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="20" y="197" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">e</text>
  <rect x="38" y="180" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="56.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="74" y="180" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="92.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="110" y="180" width="36" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="128.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="146" y="180" width="36" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="164.0" y="197.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="204" y="50" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">One cheapest path</text>
  <text x="204" y="74" text-anchor="start" font-size="11.5" fill="var(--accent)">replace h with r</text>
  <text x="204" y="94" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">keep o</text>
  <text x="204" y="114" text-anchor="start" font-size="11.5" fill="var(--accent)">delete r</text>
  <text x="204" y="134" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">keep s</text>
  <text x="204" y="154" text-anchor="start" font-size="11.5" fill="var(--accent)">delete e</text>
  <text x="204" y="182" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">3 edits</text>
  <text x="200" y="226" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Diagonal: keep or replace. Down: delete. Right: insert.</text>
  <text x="200" y="242" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each cell needs only the cells above, left and diagonal.</text>
</svg>
```

Canonical 2D string DP. O(M × N) time and space; can be reduced to O(min(M, N)) space using two rows.

### Q6. Walk me through Buy/Sell Stock with Cooldown (state-machine DP).

States per day: holding stock, just sold (in cooldown), or doing nothing. Transitions: from "holding" you can sell → "just sold"; from "just sold" you can only do nothing → "doing nothing"; from "doing nothing" you can buy → "holding" or stay → "doing nothing".

```python
def max_profit_cooldown(prices):
    if not prices: return 0
    hold = -prices[0]
    sold = 0
    rest = 0
    for p in prices[1:]:
        prev_sold = sold
        sold = hold + p           # sell today
        hold = max(hold, rest - p)  # buy today (from rest) or keep holding
        rest = max(rest, prev_sold)  # rest today or finish cooldown from prev sold
    return max(sold, rest)
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 226" role="img" aria-label="Rest to hold by buying, hold to sold by selling, sold back to rest after the cooldown day" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Stock with cooldown: three states</text>
  <rect x="30" y="62" width="110" height="34" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="85.0" y="83.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">rest</text>
  <rect x="260" y="62" width="110" height="34" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="315.0" y="83.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">hold</text>
  <rect x="145" y="148" width="110" height="34" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">sold</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="140.0,79.0 253.0,79.0"/>
  <path d="M260.0,79.0L253.0,83.0L253.0,75.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="200" y="70" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">buy: -p</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="315.0,96.0 315.0,165.0 262.0,165.0"/>
  <path d="M255.0,165.0L262.0,161.0L262.0,169.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="322" y="134" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">sell: +p</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="145.0,165.0 85.0,165.0 85.0,103.0"/>
  <path d="M85.0,96.0L89.0,103.0L81.0,103.0Z" fill="var(--accent)"/>
  <text x="78" y="134" text-anchor="end" font-size="11.5" fill="var(--accent)">cooldown</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="65.0,62.0 65.0,44.0 105.0,44.0 105.0,55.0"/>
  <path d="M105.0,62.0L101.0,55.0L109.0,55.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="85" y="37" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">do nothing</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="295.0,62.0 295.0,44.0 335.0,44.0 335.0,55.0"/>
  <path d="M335.0,62.0L331.0,55.0L339.0,55.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="315" y="37" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">keep holding</text>
  <text x="200" y="206" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">No arrow from sold to hold: a day of rest comes first.</text>
</svg>
```

The state machine has three states; each transition updates one variable from the others. Space-optimised to O(1). The senior insight: state-machine DP works for any problem where the "current mode" has finite options and transitions are well-defined — Buy/Sell with K transactions extends this to `dp[i][k][holding]`.

### Q7. Walk me through House Robber III (tree DP).

For each node, two states: `rob_this` (rob this node, can't rob children) and `skip_this` (don't rob this node, take max of rob-or-skip each child).

```python
def rob_tree(root):
    def helper(node):
        if not node: return (0, 0)  # (rob_this, skip_this)
        left_rob, left_skip = helper(node.left)
        right_rob, right_skip = helper(node.right)
        rob_this = node.val + left_skip + right_skip
        skip_this = max(left_rob, left_skip) + max(right_rob, right_skip)
        return (rob_this, skip_this)
    return max(helper(root))
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" role="img" aria-label="A tree where each node returns the pair rob and skip, and the root returns 7 and 6" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">House Robber III: two answers per node</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="187.9,62.8 132.1,103.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="212.1,62.8 267.9,103.2"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="129.8,123.4 160.2,158.6"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="289.8,123.4 320.2,158.6"/>
  <circle cx="200" cy="54" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="200" y="58.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="222" y="58" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">rob 7, skip 6</text>
  <circle cx="120" cy="112" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="120" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="98" y="116" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">rob 2, skip 3</text>
  <circle cx="280" cy="112" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="280" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="302" y="116" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">rob 3, skip 1</text>
  <circle cx="170" cy="170" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="170" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="148" y="174" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">rob 3, skip 0</text>
  <circle cx="330" cy="170" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="330" y="174.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="330" y="200" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">rob 1, skip 0</text>
  <text x="200" y="224" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Rob the root: 3 + 3 + 1 = 7, using each child's skip value.</text>
  <text x="200" y="240" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Answer: max(7, 6) = 7. Robbed houses are highlighted.</text>
</svg>
```

Postorder traversal; each node returns two values (the two states). O(N) — each node visited once.

### Q8. Senior interview angle: "state definition is the entire game" — give me an example where a vague state causes a wrong DP.

Take "longest substring with at most K distinct characters". A naive state would be `dp[i] = length of longest substring ending at or before i`. But "ending at or before" is too loose — you can't extend such a state by one character because you don't know what the "ending position" is. The correct state for sliding window (not DP) is "longest substring ending exactly at i". For a true DP example: Word Break, state `dp[i] = "can break s[:i]"` (boolean), transition `dp[i] = any(dp[j] for j in range(i) if s[j:i] in dictionary)`. A vague version like "dp[i] = the broken parts" gives you a string-of-strings state that's neither bounded nor useful. The senior discipline: write the state definition on the whiteboard *first*, in one sentence, before any code. If the sentence is vague, the DP will be buggy.

### Worked LeetCode mappings

> **LeetCode 70, Climbing Stairs** — count the distinct ways to climb `n` stairs taking 1 or 2 steps at a time. Signals: "in how many ways" (counting), a single index to decide at, and branches that re-converge — reaching step `i` from `i-1` and from `i-2` shares every subproblem below. Therefore: **linear DP**. State: `dp[i]` = number of ways to reach step `i`. Transition: `dp[i] = dp[i-1] + dp[i-2]`, base `dp[0] = dp[1] = 1`. Only the last two cells matter, so keep two scalars. `O(n)` time, `O(1)` space.

> **LeetCode 322, Coin Change** — fewest coins summing to `amount`, coins reusable. Signals: "minimum number" over repeated choices, plus a target given as its own small bound. That separate bound is the second state dimension, and reusable coins mean each denomination can be picked any number of times. Therefore: **unbounded knapsack**. State: `dp[a]` = fewest coins making `a`. Transition: `dp[a] = 1 + min(dp[a - c])` over coins `c ≤ a`, base `dp[0] = 0`, unreachable amounts stay `∞`. Note the disambiguator in action — greedy fails on `[1, 3, 4]`, amount `6`. `O(n × amount)` time, `O(amount)` space.

> **LeetCode 416, Partition Equal Subset Sum** — can the array be split into two subsets of equal sum? Signals: "can you partition" (boolean feasibility), each element used **at most once**, and a bounded target (`total / 2`). Therefore: **0/1 knapsack, subset-sum flavour**. State: `dp[s]` = is sum `s` achievable? Transition: for each number, iterate `s` **downwards** so the item is counted once. Answer: `dp[total // 2]`, after the odd-total early exit. `O(n × sum)` time, `O(sum)` space.

> **LeetCode 1143, Longest Common Subsequence** — longest subsequence common to two strings. Signals: two strings compared position by position, and the word *subsequence* — characters may be skipped, so no window applies and each pair of prefixes needs its own answer. Therefore: **string-pair DP**. State: `dp[i][j]` = LCS length of `a[:i]` and `b[:j]`. Transition: on a character match `dp[i-1][j-1] + 1`, otherwise `max(dp[i-1][j], dp[i][j-1])`. Same skeleton as Edit Distance above. `O(n·m)` time, reducible to `O(min(n, m))` space with two rolling rows.

**Where the implementation lives** — the Algorithms primer's *Dynamic Programming Fundamentals* topic has the commented reference implementation and complexity derivation, with the family-by-family templates in *Classic DP Problems & Patterns*.

---

## Backtracking

### Summary

**What this topic covers**

The pattern for "generate all" / "find all paths" / "permutations / combinations / subsets" problems with small N (typically ≤ 12). The universal skeleton: **choose, explore, unchoose** — at each step, try each available option, recurse, then undo the choice. Five canonical templates: (1) **subsets** — include/exclude binary recursion; (2) **permutations** — track used elements via set or in-place swap; (3) **combinations** — index-based, never revisit smaller indices; (4) **combination sum** — index + remaining target; (5) **grid search** — N-Queens, Sudoku, Word Search with direction array and visited backtracking. The 7 questions cover the templates, the duplicate-handling trick (sort + skip `if i > start and nums[i] == nums[i-1]`), pruning as the entire game (brute backtracking is O(branches^depth)), and the senior-level N-Queens complexity question.

**Mental model**

Backtracking is **exhaustive search with undo**. It systematically enumerates all candidate solutions by building them incrementally; when a candidate can't be extended to a valid solution, the algorithm undoes the last choice and tries the next option. The mental shift from naive recursion is that you're modifying a shared mutable state (a list, a board, a set of used elements) instead of passing copies — the undo step is what makes this safe. The pattern works when (1) the state space is small enough to enumerate (typically N ≤ 12 for permutations, N ≤ 20 for subsets), and (2) you can prune aggressively — a brute search of all O(2^N) or O(N!) candidates is hopeless without pruning. Pruning is what makes N-Queens solvable for N = 12 (~14 million theoretical states, but pruning cuts to thousands). The skeleton — choose, explore, unchoose — generalises across permutations, combinations, partitions, and grid search; the differences are in the "valid choices" filter and the "is solution" check. The duplicate-skipping trick (sort + skip equals at the same recursion level) is the universal painkiller for "find all *unique* permutations / combinations". Senior candidates name the pattern in 10 seconds from the "all" keyword and write the template from memory; junior candidates rederive each time.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 270" role="img" aria-label="Subsets of 1 2 3 as an include or exclude tree; after reaching 1 2 3 the walk goes back up one edge, removes 3 and reaches 1 2" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Subsets of {1, 2, 3}: include or exclude</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="192.1,48.3 111.9,91.7"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="97.9,102.6 62.1,141.4"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="52.5,156.3 37.5,191.1"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="59.5,156.3 74.5,191.1"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="110.1,102.6 145.9,141.4"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="148.5,156.3 133.5,191.1"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="155.5,156.3 170.5,191.1"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="207.9,48.3 288.1,91.7"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="289.9,102.6 254.1,141.4"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="244.5,156.3 229.5,191.1"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="251.5,156.3 266.5,191.1"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="302.1,102.6 337.9,141.4"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="340.5,156.3 325.5,191.1"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="347.5,156.3 362.5,191.1"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="200" cy="44" r="7"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="104" cy="96" r="7"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="56" cy="148" r="7"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="11" y="191" width="42" height="26" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="32" y="208.1" text-anchor="middle">123</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="59" y="191" width="42" height="26" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="80" y="208.1" text-anchor="middle">12</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="152" cy="148" r="7"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="107" y="191" width="42" height="26" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="128" y="208.1" text-anchor="middle">13</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="155" y="191" width="42" height="26" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="176" y="208.1" text-anchor="middle">1</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="296" cy="96" r="7"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="248" cy="148" r="7"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="203" y="191" width="42" height="26" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="224" y="208.1" text-anchor="middle">23</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="251" y="191" width="42" height="26" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="272" y="208.1" text-anchor="middle">2</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="344" cy="148" r="7"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="299" y="191" width="42" height="26" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="320" y="208.1" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="347" y="191" width="42" height="26" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="368" y="208.1" text-anchor="middle">none</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="4" y="56" text-anchor="start">1?</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="4" y="108" text-anchor="start">2?</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="4" y="158" text-anchor="start">3?</text>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="37,220 37,234 74,234 74,227"/>
  <path fill="var(--accent)" d="M74,219L78.5,227L69.5,227Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="86" y="238" text-anchor="start">back up: remove 3, try without it</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="261" text-anchor="middle">One shared list. Choose, explore, unchoose.</text>
</svg>
```

**Key terms**

- **Choose, explore, unchoose** — the universal backtracking skeleton.
- **State** — the partial solution being built (a list, a board, a path).
- **Choices** — the available options at the current step.
- **Is solution** — the predicate that checks if the current state is a complete valid solution.
- **Pruning** — cutting off branches that can't lead to a valid solution.
- **Duplicate-skip trick** — sort input, skip `if i > start and nums[i] == nums[i-1]`; prevents duplicate branches in permutations/combinations with duplicates.
- **In-place mutation** — modifying a shared list/board and undoing; saves memory vs passing copies.
- **Index-based combinations** — `backtrack(i, current)`; only consider elements from index i onwards.
- **Visited set** — for permutations or grid search; track which elements/cells are used.
- **N-Queens** — place N queens on N×N board with no attacks; classic backtracking with column/diagonal sets.
- **Sudoku** — fill grid with constraints; backtracking with row/col/box sets.
- **Word Search** — DFS on grid with backtracking visited marking.

**Why interviewers ask this**

Three signals. (1) **Recognition of "all" / "generate" keywords** — senior candidates reach for backtracking reflexively. (2) **Skeleton fluency** — the choose/explore/unchoose pattern should be written from memory; the variants (subsets via include/exclude, permutations via used-set, combinations via index) should be distinguishable. (3) **Pruning as the entire game** — brute backtracking is exponential; pruning (and stating it out loud) is the senior tell. For N-Queens, the column/diagonal-set check is the pruning; for Sudoku, the row/col/box constraint check. A candidate who writes backtracking without articulating the pruning is junior; a candidate who names "this prune cuts an exponential subtree at each level" is senior.

**Common confusions**

- "I should pass copies of the state" — slow and unnecessary. Mutate + undo is the standard.
- "Backtracking and DFS are the same" — backtracking is DFS *with* undo for state restoration. DFS on a graph just marks visited; backtracking on a search tree restores state.
- "Subsets needs combinations logic" — subsets are simpler: at each index, include or exclude. O(2^N) per element gives 2^N subsets, each O(N) to build → O(N · 2^N).
- "Permutations needs in-place swap" — swap is one valid implementation; the cleaner version uses a `used` set or a remaining list.
- "I need to dedupe at the end" — better to skip duplicates during recursion (sort + skip equals). End-of-recursion dedup is slower and harder to reason about.
- "Pruning is an optimisation, not required" — for N ≥ 8, unpruned backtracking is too slow. Pruning is essential.

**What follows from this topic**

Backtracking is the foundation of constraint satisfaction (N-Queens, Sudoku, graph colouring), of generating all parse trees (Word Break II, Restore IP Addresses), of brute search with pruning (Travelling Salesman with branch-and-bound). It pairs with **bitmask DP** when the state space has structure that allows memoisation (e.g. TSP with `dp[mask][last]`). The grid-DFS variant (Word Search) is the bridge to graph DFS with explicit visited tracking. If you can write the five templates from memory and articulate the pruning argument, you've earned the pattern.

### Recognition — signals that map to this pattern

- **Keyword phrases** — "**return all** the possible …" / "**find all** combinations" / "**generate all** valid …" / "**list every** way to …". The word *all* is the trigger: the answer is a collection of solutions, not one number, so no greedy choice and no single DP cell can produce it — you must physically construct each candidate. "In **any order**" reinforces it (the judge accepts any permutation of the output set, which only makes sense when the output is an enumeration). "All **distinct**" or "must not contain **duplicate** subsets" adds the sort-and-skip layer. "**Place** N queens / **fill** the board / **partition** the string such that every part is a palindrome" are constraint-satisfaction phrasings of the same thing. "Return the **number of** ways" is the near-miss — see anti-signals.
- **Input shape** — a small array of candidates (`nums`, `candidates`, `digits`), a short string to split or arrange, or a small grid to fill/walk. The defining feature is that the input is *not* the thing you scan; it is the **menu of choices** at each level of a decision tree whose depth is the size of the answer.
- **Objective verbs** — *enumerate*, *generate*, *construct*, *place*, *partition*, *assign*, *colour*, *arrange*. All of them mean "build a candidate incrementally and emit it when complete".
- **Constraint clues** — this is the strongest clue in the entire primer. **Small `n` plus "return all" means exponential enumeration is expected and accepted.** `n ≤ 20` (or `nums.length ≤ 20`) with subsets-style output → `O(2ⁿ · n)` is the intended answer; `n ≤ 8..10` with permutation-style output → `O(n · n!)`; a board of `n ≤ 9..16` → pruned search. The bound is the interviewer telling you the answer is exponential: `2²⁰ ≈ 10⁶` and `10! ≈ 3.6 × 10⁶` both fit comfortably, while `2³⁰` does not. Conversely, if `n ≤ 20` but the output is a single count or a boolean, suspect bitmask DP (`2ⁿ` states, not `2ⁿ` outputs) rather than raw backtracking.
- **Disambiguators** —
  - **Backtracking vs DP**: does the problem want the *solutions themselves* or a *count/optimum*? If you must print them, the output is already exponential and memoisation buys nothing (you cannot share a subtree whose answer is a list of full candidates). If it wants a count, overlapping subproblems collapse — go DP.
  - **Backtracking vs BFS/DFS on a graph**: is state something you must **undo**? Graph DFS marks `visited` permanently because reaching a node once is enough. Backtracking un-marks on the way out because the *same* cell may legitimately belong to a different path. "All paths" ⇒ backtracking; "reachable?" ⇒ plain DFS.
  - **Backtracking vs iterative subset construction**: if you only need subsets/masks with no pruning, a bitmask loop `for mask in range(1 << n)` is shorter and faster. Reach for recursion when a **prune** exists (`remaining < 0`, an invalid placement) that cuts whole subtrees.
  - **Backtracking vs greedy**: greedy commits to a choice and never revisits. If a locally best choice can be invalidated later by a constraint, the "never revisits" assumption fails and you need the undo.
- **Anti-signals** — "how **many** ways" with `n` in the thousands (DP or combinatorics, not enumeration); "the **shortest**/**minimum** sequence of moves" (BFS — backtracking finds *a* path, BFS finds the shortest); "the **k-th** permutation" (build it digit-by-digit with factorial arithmetic in `O(n²)`; enumerating to the k-th is a trap); and "all subarrays/substrings", which are contiguous and therefore `O(n²)` by two nested loops, not `2ⁿ` by recursion.

### Q1. Walk me through Subsets (include/exclude).

```python
def subsets(nums):
    result = []
    def backtrack(i, current):
        if i == len(nums):
            result.append(current[:])
            return
        # Exclude
        backtrack(i + 1, current)
        # Include
        current.append(nums[i])
        backtrack(i + 1, current)
        current.pop()
    backtrack(0, [])
    return result
```

At each index, two branches: exclude (don't add `nums[i]`) or include (add then recurse, then pop to undo). 2^N total leaves; O(N · 2^N) total work (each leaf builds a list of length ≤ N).

### Q2. Walk me through Permutations.

```python
def permute(nums):
    result = []
    def backtrack(current, remaining):
        if not remaining:
            result.append(current[:])
            return
        for i in range(len(remaining)):
            current.append(remaining[i])
            backtrack(current, remaining[:i] + remaining[i+1:])
            current.pop()
    backtrack([], nums)
    return result
```

At each level, try each remaining element. N! permutations; O(N · N!) total. The `remaining[:i] + remaining[i+1:]` is the "remove without mutating" idiom; alternatively, use a `used` set or in-place swap for less allocation.

### Q3. Walk me through Combination Sum.

```python
def combination_sum(candidates, target):
    result = []
    def backtrack(i, current, remaining):
        if remaining == 0:
            result.append(current[:])
            return
        if remaining < 0 or i == len(candidates):
            return
        # Include candidates[i] (and stay at i since unlimited use)
        current.append(candidates[i])
        backtrack(i, current, remaining - candidates[i])
        current.pop()
        # Skip candidates[i]
        backtrack(i + 1, current, remaining)
    backtrack(0, [], target)
    return result
```

Two branches: include this candidate (and stay at i for unlimited use) or skip to next. Pruning: `remaining < 0` terminates. The "stay at i" is what makes it unbounded; for Combination Sum II (each candidate used once), recurse to `i + 1` after include.

### Q4. Walk me through duplicate handling — Permutations II.

Sort first; at each level, skip elements equal to the previous *at the same level*. The "at the same level" is enforced by `if i > 0 and nums[i] == nums[i-1] and not used[i-1]: continue`. (Combination problems with a `start` index use `i > start` instead: not the first choice at this level.)

```python
def permute_unique(nums):
    nums.sort()
    result = []
    used = [False] * len(nums)
    def backtrack(current):
        if len(current) == len(nums):
            result.append(current[:])
            return
        for i in range(len(nums)):
            if used[i]: continue
            if i > 0 and nums[i] == nums[i-1] and not used[i-1]:
                continue  # skip duplicate at this level
            used[i] = True
            current.append(nums[i])
            backtrack(current)
            current.pop()
            used[i] = False
    backtrack([])
    return result
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 272" role="img" aria-label="The choice tree for 1, 1, 2 where the second 1 is skipped whenever the first 1 is unused" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Permutations II: the skipped branches</text>
  <rect x="170" y="30" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="47.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">start</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="187.4,58.0 101.7,85.8"/>
  <path d="M95.0,88.0L100.4,82.0L102.9,89.6Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="73" y="88" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="95.0" y="105.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1a</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="200.0,58.0 200.0,81.0"/>
  <path d="M200.0,88.0L196.0,81.0L204.0,81.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="178" y="88" width="44" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="200.0" y="105.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1b</text>
  <text x="200" y="130" text-anchor="middle" font-size="11.5" fill="var(--accent)">skipped</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="213.2,58.0 303.3,85.9"/>
  <path d="M310.0,88.0L302.1,89.7L304.5,82.1Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="288" y="88" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="310.0" y="105.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="95.0,114.0 60.6,139.8"/>
  <path d="M55.0,144.0L58.2,136.6L63.0,143.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="33" y="144" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="55.0" y="161.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1b</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="55.0,170.0 55.0,187.0"/>
  <path d="M55.0,194.0L51.0,187.0L59.0,187.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="55" y="210" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1 1 2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="95.0,114.0 129.4,139.8"/>
  <path d="M135.0,144.0L127.0,143.0L131.8,136.6Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="113" y="144" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="135.0" y="161.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="135.0,170.0 135.0,187.0"/>
  <path d="M135.0,194.0L131.0,187.0L139.0,187.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="135" y="210" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1 2 1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="310.0,114.0 270.8,140.1"/>
  <path d="M265.0,144.0L268.6,136.8L273.0,143.4Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="243" y="144" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="265.0" y="161.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1a</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="265.0,170.0 265.0,187.0"/>
  <path d="M265.0,194.0L261.0,187.0L269.0,187.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="265" y="210" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2 1 1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="310.0,114.0 349.2,140.1"/>
  <path d="M355.0,144.0L347.0,143.4L351.4,136.8Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="333" y="144" width="44" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="355.0" y="161.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1b</text>
  <text x="355" y="186" text-anchor="middle" font-size="11.5" fill="var(--accent)">skipped</text>
  <text x="200" y="240" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1a and 1b are the two equal 1s, after sorting.</text>
  <text x="200" y="257" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1b is allowed only once 1a is already used on this path.</text>
</svg>
```

The `not used[i-1]` condition is the trick: if the previous duplicate is *not* used, we'd be choosing it second in this level, which is a duplicate branch. If it *is* used, we're past it in the recursion and this duplicate is legitimately the next choice.

### Q5. Walk me through N-Queens.

Place N queens on N×N board such that no two attack. Track columns, positive diagonals (`row + col`), and negative diagonals (`row - col`) as sets for O(1) attack check.

```python
def n_queens(n):
    cols = set()
    pos_diag = set()
    neg_diag = set()
    result = []
    board = [['.'] * n for _ in range(n)]
    def backtrack(row):
        if row == n:
            result.append([''.join(r) for r in board])
            return
        for col in range(n):
            if col in cols or (row + col) in pos_diag or (row - col) in neg_diag:
                continue
            cols.add(col); pos_diag.add(row + col); neg_diag.add(row - col)
            board[row][col] = 'Q'
            backtrack(row + 1)
            cols.remove(col); pos_diag.remove(row + col); neg_diag.remove(row - col)
            board[row][col] = '.'
    backtrack(0)
    return result
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 252" role="img" aria-label="A 4 by 4 board with two queens placed; in row 2 only column 0 is free" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">N-Queens: three sets answer the attack check</text>
  <text x="60" y="42" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">col 0</text>
  <text x="106" y="42" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">col 1</text>
  <text x="152" y="42" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">col 2</text>
  <text x="198" y="42" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">col 3</text>
  <text x="6" y="72" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="37" y="48" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="83" y="48" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="106.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Q</text>
  <rect x="129" y="48" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="175" y="48" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="6" y="114" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="37" y="90" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="83" y="90" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="129" y="90" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="175" y="90" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="198.0" y="115.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Q</text>
  <text x="6" y="156" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="37" y="132" width="46" height="42" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="60.0" y="157.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">free</text>
  <rect x="83" y="132" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="106.0" y="157.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">col</text>
  <rect x="129" y="132" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="152.0" y="157.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">r + c</text>
  <rect x="175" y="132" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="198.0" y="157.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">col</text>
  <text x="6" y="198" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="37" y="174" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="83" y="174" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="129" y="174" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="175" y="174" width="46" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="238" y="60" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">After two queens</text>
  <text x="238" y="84" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">columns: 1, 3</text>
  <text x="238" y="104" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">row + col: 1, 4</text>
  <text x="238" y="124" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">row - col: -2, -1</text>
  <text x="238" y="152" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">In row 2, a square is</text>
  <text x="238" y="168" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">refused if any of its</text>
  <text x="238" y="184" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">values is in a set.</text>
  <text x="200" y="240" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each blocked square shows the first set that refuses it.</text>
</svg>
```

Pruning via the three sets is what makes this tractable for N up to ~15. Without it, you'd enumerate all N^N row assignments (N! with the column check alone). O is hard to express tightly because of pruning; bounded by N! but vastly less in practice.

### Q6. Walk me through Word Search (grid backtracking).

```python
DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]

def exist(board, word):
    rows, cols = len(board), len(board[0])
    def backtrack(r, c, i):
        if i == len(word): return True
        if not (0 <= r < rows and 0 <= c < cols): return False
        if board[r][c] != word[i]: return False
        board[r][c] = '#'  # mark visited
        for dr, dc in DIRS:
            if backtrack(r + dr, c + dc, i + 1):
                board[r][c] = word[i]  # restore (optional if returning True)
                return True
        board[r][c] = word[i]  # restore on failure
        return False
    for r in range(rows):
        for c in range(cols):
            if backtrack(r, c, 0):
                return True
    return False
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 232" role="img" aria-label="A path through the grid A, B, C, then down to C and E, then left to D" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Word Search: ABCCED on the grid</text>
  <rect x="24" y="38" width="38" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="43.0" y="58.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="82" y="38" width="38" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="101.0" y="58.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="140" y="38" width="38" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="159.0" y="58.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <rect x="198" y="38" width="38" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="217.0" y="58.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <rect x="24" y="88" width="38" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="43.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">S</text>
  <rect x="82" y="88" width="38" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="101.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">F</text>
  <rect x="140" y="88" width="38" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="159.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <rect x="198" y="88" width="38" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="217.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">S</text>
  <rect x="24" y="138" width="38" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="43.0" y="158.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="82" y="138" width="38" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="101.0" y="158.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">D</text>
  <rect x="140" y="138" width="38" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="159.0" y="158.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <rect x="198" y="138" width="38" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="217.0" y="158.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">E</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="62.0,54.0 75.0,54.0"/>
  <path d="M82.0,54.0L75.0,58.0L75.0,50.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="120.0,54.0 133.0,54.0"/>
  <path d="M140.0,54.0L133.0,58.0L133.0,50.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="159.0,70.0 159.0,81.0"/>
  <path d="M159.0,88.0L155.0,81.0L163.0,81.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="159.0,120.0 159.0,131.0"/>
  <path d="M159.0,138.0L155.0,131.0L163.0,131.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="140.0,154.0 127.0,154.0"/>
  <path d="M120.0,154.0L127.0,150.0L127.0,158.0Z" fill="var(--accent)"/>
  <text x="262" y="56" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">On the path</text>
  <text x="262" y="74" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">each cell is set to #</text>
  <text x="262" y="90" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">so it is not reused.</text>
  <text x="262" y="120" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">On the way back</text>
  <text x="262" y="138" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">the letter is restored</text>
  <text x="262" y="154" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">for other paths.</text>
  <text x="200" y="206" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A cell that does not match the next letter ends that branch,</text>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">so most of the four directions stop at once.</text>
</svg>
```

In-place visited marking (with restore on backtrack) saves memory. Pruning: as soon as `board[r][c] != word[i]`, terminate. O(rows · cols · 4^L) where L is word length (4 directions per step).

### Q7. Senior interview angle: what's the time complexity of N-Queens, and why is the answer "complicated"?

The state space (without pruning) is N^N row assignments (one queen per row, choose column); the column check alone cuts it to N!. With pruning by columns and diagonals, the effective work is much less, but there's no clean closed form — it depends on the geometry of which placements survive the pruning at each level. The empirical bound for N = 14 is about 30 seconds in Python; for N = 16 it's hours. The senior-correct answer: "bounded by O(N!) in the worst case (one queen per row, each in a different column), but pruning by columns and diagonals cuts this dramatically. The exact complexity doesn't have a clean closed form — be honest that it's hard to express tighter than O(N!) with the practical note that it's vastly faster." Don't try to bluff a tighter bound; interviewers respect the honest hedge.

### Worked LeetCode mappings

> **LeetCode 78, Subsets** — return all possible subsets (the power set) of a distinct-integer array. Signals: "return **all** possible subsets", output is a list of lists, and the constraint is `1 ≤ nums.length ≤ 10`. That bound is the whole tell — a ten-element input with an "all" objective means `2¹⁰ = 1024` outputs are expected, so exponential is the *target*, not a failure. Therefore: include/exclude backtracking. Approach: at index `i`, recurse excluding `nums[i]`, then append it, recurse, and pop to undo; emit a copy of `current` at `i == n`. `O(n · 2ⁿ)` time (2ⁿ leaves, each copied in `O(n)`), `O(n)` extra space for the recursion stack and path.

> **LeetCode 46, Permutations** — return all permutations of a distinct-integer array, in any order. Signals: "all", "in any order", and `1 ≤ nums.length ≤ 6`. A bound of 6 with an enumeration objective screams factorial — `6! = 720` — and rules out anything cleverer. Therefore: permutation backtracking with a `used` marker. Approach: at each level scan every index, skip the used ones, choose, recurse one level deeper, then unchoose; emit when the path length reaches `n`. `O(n · n!)` time, `O(n)` space beyond the output. Note the contrast with 78: subsets branch on *include/exclude* per index, permutations branch on *which unused element comes next*.

> **LeetCode 39, Combination Sum** — return all unique combinations of candidates summing to a target, where each candidate may be reused unlimited times. Signals: "all unique combinations", tiny candidate list (`≤ 30`), and a bounded target (`≤ 40`) — small enough that the search tree is finite once you prune. Therefore: index-based backtracking with a remaining-target parameter. Approach: at index `i` either take `candidates[i]` and recurse **staying at `i`** (unlimited reuse), or move to `i + 1`; prune the moment `remaining < 0`. Never recursing to an index below `i` is what makes each combination emerge exactly once, so no dedup pass is needed. Roughly `O(n^(target/min))` time — the honest answer is "exponential, bounded by the tree depth `target / min(candidates)`".

> **LeetCode 212, Word Search II** — return all words from a dictionary that can be spelled by an adjacent-cell path in a grid. Signals: "return **all** words", grid DFS, and a word list far too large to run 79-style search per word. Therefore: backtracking over the grid *driven by a trie* of the dictionary. Approach: walk the grid, descend the trie in lockstep, mark the cell visited and restore it on the way out; prune the instant the current prefix leaves the trie, and delete matched leaves to avoid duplicate hits. `O(rows · cols · 4^L)` worst case with the trie prune cutting almost all of it in practice.

**Where the implementation lives** — the Algorithms primer's *Backtracking & Constraint Search* topic has the commented reference implementation and complexity derivation.

---

## Greedy

### Summary

**What this topic covers**

The pattern for problems where the locally optimal choice at each step leads to the global optimum — but with the crucial caveat that **greedy must be proven correct** (exchange argument, optimal substructure) before you commit. Five canonical sub-patterns: (1) **sort then sweep** — Activity Selection, Non-overlapping Intervals, Minimum Arrows; (2) **greedy with heap** — Task Scheduler, Reorganize String; (3) **jump greedy** — Jump Game (track furthest reachable), Jump Game II (BFS-like layers); (4) **interval greedy** — sort by end time, pick earliest-ending non-conflicting; (5) **greedy with regret** — IPO (heap by capital, then heap by profit when affordable). The 6 questions cover the templates, the proof obligation, the Coin Change counter-example (greedy fails with [1, 3, 4] for target 6), Jump Game, and the senior-level "when does greedy work and how do you prove it" question.

**Mental model**

Greedy is the **optimisation pattern where you commit irrevocably to the best-looking choice at each step**. The mental shift from DP is that you don't enumerate all options — you just pick one. This works when the problem has the **greedy choice property** (the locally optimal choice is part of some globally optimal solution) and **optimal substructure** (after making the greedy choice, the remaining subproblem is the same type). Together these give you a polynomial algorithm where DP would also work but slower. The proof is what separates correct greedy from wishful greedy. Most "intuitive greedy" attempts fail — Coin Change with denominations [1, 3, 4] and target 6 greedily picks 4, then 1, 1 (three coins), but the optimal is 3, 3 (two coins). The greedy is wrong here because the choice property doesn't hold (picking the largest coin doesn't always lead to the optimum). The five sub-patterns are all instances where the choice property *does* hold and is provable: in interval scheduling, picking the earliest-ending interval is provably part of some optimal schedule (exchange argument: if any optimal schedule doesn't include the earliest-ending interval, you can swap and still have an optimum). The proof discipline is what makes greedy a senior-level pattern.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="Exchange argument: replacing the first interval of any optimal schedule with the earliest ending one still fits and keeps the count" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Exchange argument: swap, lose nothing</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="20" y="44" text-anchor="start">Some optimal schedule</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="70" y="52" width="110" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="125" y="70.1" text-anchor="middle">first</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="196" y="52" width="70" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="231" y="70.1" text-anchor="middle">second</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="282" y="52" width="88" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="326" y="70.1" text-anchor="middle">third</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="20,86 380,86"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="20" y="112" text-anchor="start">The interval that ends earliest</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="24" y="120" width="66" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="57" y="138.1" text-anchor="middle">greedy</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="20,154 380,154"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="20" y="180" text-anchor="start">Swap it in</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="24" y="188" width="66" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="57" y="206.1" text-anchor="middle">greedy</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="196" y="188" width="70" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="231" y="206.1" text-anchor="middle">second</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="282" y="188" width="88" height="28" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="326" y="206.1" text-anchor="middle">third</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="20,222 380,222"/>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="90,53 90,98"/>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="90,116 90,222"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="240" text-anchor="middle">It ends no later than "first", so nothing after it</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="255" text-anchor="middle">clashes. Still three intervals, still optimal.</text>
</svg>
```

**Key terms**

- **Greedy choice property** — the locally optimal choice is part of some globally optimal solution.
- **Optimal substructure** — after making the greedy choice, the remaining subproblem is the same type.
- **Exchange argument** — common proof technique: show that any optimal solution can be transformed into one that includes the greedy choice without loss.
- **Sort + sweep** — sort by some key (start time, end time, value/weight ratio), then sweep linearly.
- **Activity selection** — sort by end time; pick earliest-ending non-conflicting; provably optimal.
- **Jump game** — track furthest reachable index; greedy works because being able to reach `i` means you can reach any j ≤ i.
- **Greedy with heap** — for "pick the best at each step" with dynamic candidates; Task Scheduler, Reorganise String.
- **Greedy with regret** — pick now if affordable, swap if a better option appears later. IPO.
- **Counter-example: Coin Change** — greedy fails for denominations that don't form a "canonical" system.
- **Greedy proof obligation** — in an interview, briefly justify why greedy works; don't just claim it.

**Why interviewers ask this**

Three signals. (1) **Proof discipline** — junior candidates apply greedy reflexively; senior candidates explicitly justify with an exchange argument or "this works because picking X first never prevents reaching the optimum". (2) **Greedy vs DP distinction** — Coin Change is the canonical test: with arbitrary denominations, greedy fails and DP is required. A candidate who reaches for greedy on this is downgraded; a candidate who pauses and reasons "would greedy work with [1, 3, 4] for 6? no — 4+1+1=3 coins but 3+3=2 coins" is senior. (3) **Pattern recognition on the five sub-patterns** — sort+sweep for intervals, heap for "pick best dynamically", regret for "swap later". Each has a recognition signal; naming them is the senior tell.

**Common confusions**

- "Greedy always works for optimisation" — only when the greedy choice property holds. Coin Change is the canonical counter-example.
- "Greedy and DP are equivalent" — when greedy works it's strictly better (O(N log N) vs O(N · capacity) for knapsack-style problems).
- "The greedy choice is always 'pick the biggest'" — sometimes it's "pick the smallest" (earliest deadline, smallest weight) or "pick by ratio" (value-per-weight for fractional knapsack).
- "I don't need to prove greedy in an interview" — you do; the proof gesture is what signals senior. A 30-second exchange-argument sketch is enough.
- "Sorting is preprocessing, not greedy" — sorting is part of the greedy algorithm; the order in which you process candidates is what makes the choice locally optimal.
- "Greedy with heap is heap, not greedy" — the data structure is a heap; the *strategy* (always pick the best remaining) is greedy.

**What follows from this topic**

Greedy is the foundation of many interval problems (next topic), of Huffman coding, of fractional knapsack, of activity selection in scheduling. The proof discipline you build here pays off in **algorithm design interviews** where you propose a heuristic and need to justify it. The Jump Game variant connects to BFS (Jump Game II is BFS-like layered search). The greedy-with-regret pattern (IPO, Maximum Performance of a Team) is the senior extension. If you can recognise the five sub-patterns and articulate when greedy fails (Coin Change), you've earned the pattern.

### Recognition — signals that map to this pattern

Start from the prior that **greedy is usually the wrong guess** — it is the easiest pattern to code, so candidates reach for it far more often than it is correct. Recognition here is a *gate*, not a checklist: **can I justify this choice with an exchange argument, or find a counter-example, in 60 seconds?** If the argument lands, commit and say it out loud. If a counter-example lands, you just saved a wrong answer. If **neither** lands, write DP — an unprovable greedy is a guess, and DP is the safe superset.

- **Keyword phrases** — "maximum number of non-overlapping …", "minimum number of X to remove", "earliest deadline", "as many as possible", "can you reach the end", "minimum number of jumps/arrows/platforms". Each implies you are *counting* selections rather than *valuing* them: when every accepted item is worth the same, there is nothing for DP to trade off and a sort order usually decides the answer. Also "you may take fractions of an item" — divisibility kills the dependency that forces knapsack DP.
- **Input shape** — intervals `(start, end)`, tasks with counts or deadlines, one array you sweep left to right, or a multiset you repeatedly pop the best from. If the carried state is *one number* (furthest reach, running tank, last end time), greedy is plausible. If it is a table indexed by capacity or remainder, it is not.
- **Objective verbs** — "maximise the count of", "minimise the number of removals", "can you complete", "earliest/latest", "minimum steps to cover". Contrast with "how many ways" or "maximum value subject to a budget" — those are DP verbs.
- **Constraint clues** — `n ≤ 10⁵`–`10⁶` with no second dimension in the state points at `O(n log n)` sort-and-sweep or an `O(n)` single pass. The moment a second bounded dimension appears (`amount ≤ 10⁴`, `capacity ≤ 1000`), the intended answer is almost always `O(n · W)` DP — that bound exists precisely to make the table fit.
- **Disambiguators** —
  - *Greedy vs DP*: ask "can an early forced choice block a strictly better later combination?" Coin Change with `[1, 3, 4]` and target `6` says yes (`3+3` beats `4+1+1`), so DP. Interval selection says no, so greedy.
  - *Sort by end vs sort by start*: end-time sort maximises how many you keep; start-time sort is for merging or overlap detection. Ending earliest leaves the largest feasible suffix, which is exactly what the exchange argument needs.
  - *Plain greedy vs heap-greedy*: if the candidate set is fixed up front, sort once. If candidates *become* available as you progress (capital unlocks projects, cooldowns expire), the best remaining changes over time and you need a heap.
  - *Greedy vs binary search on the answer*: if the ask is "minimum X such that a feasibility check passes", greedy is the inner check and binary search the outer loop — don't force one pass to do both.
- **Anti-signals** — the big one: a plausible local rule with no proof. Also any objective with weights attached to choices (0/1 knapsack, weighted job scheduling, Coin Change with arbitrary denominations) — weights break the exchange argument, so go to DP. "Count the ways" is never greedy. And if the right choice now depends on knowing what comes later, it is DP or backtracking.

### Q1. Walk me through Jump Game.

State: `reach` = the furthest index reachable so far. Iterate; if `i > reach`, return False; else `reach = max(reach, i + nums[i])`.

```python
def can_jump(nums):
    reach = 0
    for i, x in enumerate(nums):
        if i > reach:
            return False
        reach = max(reach, i + x)
    return True
```

Greedy works because being able to reach index `i` means you can reach any `j ≤ i` — there's no advantage to "skipping" earlier indices. O(N).

### Q2. Walk me through Non-overlapping Intervals (sort by end).

Remove the minimum intervals so the rest don't overlap; equivalent to "select the maximum non-overlapping intervals" (classic Activity Selection). Sort by end time; pick the first; for each subsequent, pick if it starts after the last picked end.

```python
def erase_overlap(intervals):
    intervals.sort(key=lambda x: x[1])  # sort by end
    count = 0
    last_end = float('-inf')
    for start, end in intervals:
        if start >= last_end:
            last_end = end
        else:
            count += 1  # remove this overlapping one
    return count
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 252" role="img" aria-label="Five intervals sorted by end time; three are kept and two that start too early are removed" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Non-overlapping Intervals: sorted by end</text>
  <rect x="90" y="36" width="30" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="105.0" y="51.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">2-3</text>
  <text x="318" y="51" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">keep</text>
  <rect x="60" y="66" width="90" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="105.0" y="81.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">1-4</text>
  <text x="318" y="81" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">remove</text>
  <rect x="120" y="96" width="90" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="165.0" y="111.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3-6</text>
  <text x="318" y="111" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">keep</text>
  <rect x="180" y="126" width="60" height="22" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="210.0" y="141.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">5-7</text>
  <text x="318" y="141" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">remove</text>
  <rect x="240" y="156" width="60" height="22" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="270.0" y="171.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">7-9</text>
  <text x="318" y="171" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">keep</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="30.0,192.0 308.0,192.0"/>
  <text x="30" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="60" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="90" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="120" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="150" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="180" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="210" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="240" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <text x="270" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">8</text>
  <text x="300" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">9</text>
  <text x="200" y="230" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Keep an interval if it starts at or after the last kept end.</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2 removed. Ending earliest leaves the most room.</text>
</svg>
```

Proof (exchange argument): the earliest-ending interval is part of *some* optimal solution. Swap any optimal solution's first interval for the earliest-ending — the rest of the optimal still works (since earliest-ending leaves the most room). O(N log N) for the sort.

### Q3. Walk me through Task Scheduler (greedy with heap).

Given task counts and cooldown `n`, schedule all tasks. Greedy: always pick the highest-count task that's off cooldown.

```python
import heapq
from collections import Counter, deque

def least_interval(tasks, n):
    freq = Counter(tasks)
    heap = [-f for f in freq.values()]
    heapq.heapify(heap)
    time = 0
    cooldown = deque()
    while heap or cooldown:
        time += 1
        if heap:
            count = heapq.heappop(heap) + 1
            if count < 0:
                cooldown.append((time + n, count))
        if cooldown and cooldown[0][0] == time:
            heapq.heappush(heap, cooldown.popleft()[1])
    return time
```

Max-heap (negated for Python) of remaining counts; cooldown deque holds tasks waiting to re-enter. Greedy works because picking the most-frequent task first maximises future scheduling flexibility (exchange argument: deferring it would just push the same problem later).

### Q4. Walk me through Gas Station.

Find the starting gas station from which you can complete the circle (or return -1). Greedy: if total gas < total cost, impossible. Else, find the first station from which a forward sweep never dips below zero.

```python
def can_complete_circuit(gas, cost):
    if sum(gas) < sum(cost):
        return -1
    start = 0
    tank = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:
            start = i + 1
            tank = 0
    return start
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="Tank after each station: 2, 0, minus 1, then a reset, then 4 and 3; the start is station 3" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Gas Station: a negative tank moves the start</text>
  <text x="10" y="44" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">station</text>
  <text x="10" y="64" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">gas - cost</text>
  <text x="10" y="226" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">tank</text>
  <text x="108" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="108" y="64" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">+2</text>
  <rect x="92" y="136" width="32" height="40" fill="currentColor" fill-opacity="0.3"/>
  <text x="108" y="226" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="168" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="168" y="64" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">-2</text>
  <text x="168" y="226" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="228" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="228" y="64" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">-1</text>
  <rect x="212" y="176" width="32" height="20" fill="currentColor" fill-opacity="0.3"/>
  <text x="228" y="226" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">-1</text>
  <text x="288" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">3</text>
  <text x="288" y="64" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">+4</text>
  <rect x="272" y="96" width="32" height="80" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="288" y="226" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="348" y="44" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="348" y="64" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">-1</text>
  <rect x="332" y="116" width="32" height="60" fill="var(--accent)" fill-opacity="0.6"/>
  <text x="348" y="226" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="80.0,176.0 376.0,176.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="258.0,74.0 258.0,212.0"/>
  <text x="250" y="92" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">reset to 0</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Stations 0 to 2 are all ruled out at once, so start at 3.</text>
</svg>
```

Greedy insight: if you run out of gas between A and B (inclusive), then any station between A and B also can't be the start (because they have even less accumulated gas). So skip directly past B and reset. O(N).

### Q5. Walk me through IPO (greedy with regret).

You have `k` projects to invest in; each requires a capital and yields a profit. Maximise total capital after `k` projects.

```python
import heapq

def find_maximised_capital(k, w, profits, capital):
    projects = sorted(zip(capital, profits))
    available = []  # max-heap of profits (negated)
    i = 0
    for _ in range(k):
        while i < len(projects) and projects[i][0] <= w:
            heapq.heappush(available, -projects[i][1])
            i += 1
        if not available:
            break
        w -= heapq.heappop(available)
    return w
```

Two heaps in effect: one sorted by capital (so we can identify affordable projects), one of profits among affordable (so we always pick the best affordable). After each project, more become affordable. Greedy works because picking the best affordable now never prevents picking a better one later (the better one becomes affordable later if it wasn't now). O(N log N).

### Q6. Senior interview angle: why does greedy work for Activity Selection but fail for Coin Change with [1, 3, 4]?

**Activity Selection (works)**: pick the earliest-ending interval. Proof (exchange argument): take any optimal schedule. Its first interval ends at some time `t1`. The earliest-ending interval ends at `t0 ≤ t1`. Swap them — the rest of the optimal schedule still works because the new interval ends earlier (more room). The earliest-ending interval is therefore part of *some* optimal solution; the rest follows by induction.

**Coin Change with [1, 3, 4] for target 6 (fails)**: greedy picks 4 first (largest), then 1, 1 → 3 coins. Optimal is 3, 3 → 2 coins. Greedy fails because the greedy choice property doesn't hold — picking 4 prevents using two 3s. The issue is that the coin system isn't *canonical* (a coin system is canonical if greedy gives the optimum for any target; US coins {1, 5, 10, 25} are canonical, but [1, 3, 4] isn't). For non-canonical coin systems, you need DP (`dp[amount] = 1 + min(dp[amount - coin] for coin in coins)`).

The senior framing: "greedy needs the greedy choice property, which must be proven. The proof is usually an exchange argument. When the proof fails, fall back to DP."

### Worked LeetCode mappings

> **LeetCode 53, Maximum Subarray** — find the contiguous subarray with the largest sum. Signals: "maximum" + "contiguous" + a single array with no second dimension in the state. The 60-second exchange argument: a running prefix that has gone negative can never help any later subarray, so discarding it never removes an optimal answer — that is the whole proof. Approach: Kadane — sweep once keeping `cur = max(x, cur + x)` and `best = max(best, cur)`. `O(n)` time, `O(1)` space. Note the DP framing (`dp[i]` = best sum ending at `i`) is the same recurrence; greedy here is just DP with the table collapsed to one scalar.

> **LeetCode 55, Jump Game** — given jump lengths, decide whether you can reach the last index. Signals: a yes/no reachability question over one array, and the state you carry is a single scalar. Exchange argument: if index `i` is reachable then so is every `j ≤ i`, so there is never a reason to prefer a shorter jump — tracking only the furthest reachable index loses nothing. Approach: sweep, fail if `i > reach`, else `reach = max(reach, i + nums[i])`. `O(n)` time, `O(1)` space. Contrast with Jump Game II (minimum jumps), which is the same greedy re-read as BFS layers.

> **LeetCode 435, Non-overlapping Intervals** — remove the fewest intervals so the rest do not overlap. Signals: "minimum number to remove" + interval input + every removal counts the same (no weights). Unweighted counting is the tell — the moment intervals carried values this would become weighted interval scheduling and therefore DP. Exchange argument: swapping any optimal schedule's first interval for the earliest-ending one leaves at least as much room, so earliest-ending is in *some* optimum. Approach: sort by end, keep an interval when `start ≥ last_end`, count the rest as removals. `O(n log n)` time, `O(1)` extra space.

> **LeetCode 621, Task Scheduler** — schedule tasks with a cooldown `n` between identical tasks; return the minimum total time. Signals: "minimum time" + candidates that *become available again* as the clock advances. That re-availability is what rules out a single sort and pulls in a heap. Exchange argument: deferring the most-frequent task only pushes the same congestion later, so scheduling it first is never worse. Approach: max-heap of remaining counts plus a cooldown queue keyed by ready-time; pop the best available each tick. `O(t log k)` time for `t` ticks and `k` distinct tasks, `O(k)` space.

**Where the implementation lives** — the Algorithms primer's *Greedy Algorithms* topic has the commented reference implementation and complexity derivation.

---

## Intervals

### Summary

**What this topic covers**

The pattern family for problems with intervals (meetings, ranges, periods, events) and the universal first move: **sort by start time** (sometimes by end time for greedy variants). Five sub-patterns: (1) **merge intervals** — sort by start, extend the last merged or append; (2) **insert interval** — find where it fits, merge with overlapping; (3) **count rooms / max concurrent** — sort by start + heap of end times, or sweep with separated start/end events; (4) **non-overlapping count** — sort by end time, greedy pick (Activity Selection); (5) **sweep line** — for advanced problems, treat starts as +1 and ends as -1, sort all events, sweep with a running count. The 6 questions cover the merge template, Meeting Rooms II with the heap, sweep line for "Number of Airplanes in the Sky", Interval List Intersections, and the senior-level Calendar III problem.

**Mental model**

Interval problems are all variations on "what happens when these ranges overlap?". The universal first move is sorting — usually by start time, sometimes by end time. After sorting, the structure of overlaps becomes mechanical: two intervals `[s1, e1]` and `[s2, e2]` (with `s1 ≤ s2`) overlap iff `s2 ≤ e1`. Merge is then a one-pass scan: for each next interval, either extend the last merged (`result[-1][1] = max(result[-1][1], end)`) or append. For "max concurrent" problems, sort by start and use a min-heap of end times — when the next interval starts, pop expired ones; the heap size is the current concurrency. Alternatively, **sweep line** decomposes each interval into two events (+1 at start, -1 at end), sorts all events globally, then sweeps with a running count — the max running count is the answer. Sweep line is the more general tool; heap is the more direct algorithm. The mental shift from raw "check all pairs" (O(N²)) is that sorting reveals the structure in O(N log N) and lets you process intervals in a single linear scan after. Senior candidates recognise interval problems from the keywords "meetings", "rooms", "intervals", "overlapping", "merge" and reach for the sort + sweep template.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 272" role="img" aria-label="Four meetings on a timeline with a running count beneath that rises at each start and falls at each end, peaking at 3" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Sweep line: +1 at a start, -1 at an end</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="58" y="36" width="112" height="16" rx="3"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="86" y="58" width="140" height="16" rx="3"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="142" y="80" width="140" height="16" rx="3"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="254" y="102" width="84" height="16" rx="3"/>
  <polygon fill="var(--accent)" fill-opacity=".18" points="30,214 58,214 58,190 86,190 86,166 142,166 142,142 170,142 170,166 226,166 226,190 254,190 254,166 282,166 282,190 338,190 338,214 366,214"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="30,214 58,214 58,190 86,190 86,166 142,166 142,142 170,142 170,166 226,166 226,190 254,190 254,166 282,166 282,190 338,190 338,214 366,214"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="30,214 366,214"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="22" y="194" text-anchor="middle">1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="22" y="170" text-anchor="middle">2</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="22" y="146" text-anchor="middle">3</text>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="142,34 142,214"/>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="170,34 170,214"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="180" y="146" text-anchor="start">peak 3: three rooms</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="58" y="229" text-anchor="middle">+1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="86" y="229" text-anchor="middle">+1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="142" y="229" text-anchor="middle">+1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="170" y="229" text-anchor="middle">-1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="226" y="229" text-anchor="middle">-1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="254" y="229" text-anchor="middle">+1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="282" y="229" text-anchor="middle">-1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="338" y="229" text-anchor="middle">-1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="250" text-anchor="middle">Sort the events, then sweep once with a running count.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="265" text-anchor="middle">The highest count is the most meetings at one time.</text>
</svg>
```

**Key terms**

- **Interval** — `[start, end]`; typically inclusive-exclusive or inclusive-inclusive (clarify).
- **Overlap** — `[s1, e1]` and `[s2, e2]` overlap iff `max(s1, s2) ≤ min(e1, e2)`.
- **Sort by start** — universal first move; required for merge and "max concurrent" patterns.
- **Sort by end** — for Activity Selection / Non-overlapping Intervals greedy.
- **Merge intervals** — combine overlapping intervals into the union.
- **Max concurrent / room count** — maximum number of intervals overlapping at any point.
- **Sweep line** — decompose intervals into +1/-1 events; sort and sweep with running count.
- **Heap of end times** — for "rooms needed": when a new meeting starts, pop ended meetings; heap size = current rooms.
- **Inclusive vs exclusive ends** — `[1, 5)` (5 not included) vs `[1, 5]` (5 included); affects overlap check.
- **Interval intersection** — `[max(s1, s2), min(e1, e2)]` if valid (i.e. max ≤ min).
- **Interval List Intersections** — two sorted lists, two pointers, advance the one with smaller end.
- **Calendar I/II/III** — incremental room booking; III asks for max concurrent overlaps at any point.

**Why interviewers ask this**

Three signals. (1) **Pattern recognition on "intervals" / "meetings" / "ranges"** — the keyword should trigger "sort by start, then sweep" reflex. (2) **Sweep line as a generalisation** — junior candidates write merge intervals; senior candidates know sweep line as the more general tool for problems like "Number of Airplanes in the Sky" or "Maximum CPU load". (3) **Heap vs sweep line choice** — for Meeting Rooms II, both work; senior candidates name both and pick by problem shape. The Calendar series (especially Calendar III with max concurrent overlaps) is the senior-level test because it requires recognising the sweep-line pattern in an incremental-update setting.

**Common confusions**

- "I need to sort by both start and end" — no; one or the other depending on the problem. Don't double-sort.
- "Overlap check is `e1 > s2`" — depends on inclusive vs exclusive ends; clarify with the interviewer.
- "Heap of end times tracks all meetings" — only currently-in-progress meetings (after expired ones popped).
- "Sweep line needs two arrays (starts and ends separately)" — one combined array of `(time, +1 or -1)` events is cleaner; sort by time, then by event type for ties.
- "Meeting Rooms II needs to track which room is which" — no, only the count matters.
- "Interval List Intersections needs to merge first" — no; two-pointer scan over the sorted lists is O(M + N).

**What follows from this topic**

Intervals connect to **greedy** (Activity Selection, Non-overlapping Intervals), to **sweep line** (the more general tool), to **scheduling and resource allocation** in system design. The sweep-line technique recurs in Skyline Problem (priority queue + sweep), Car Pooling, Range Module. If you can write merge intervals from memory, recognise Meeting Rooms II as heap + sort, and articulate when sweep line is the right escalation, you've earned the pattern.

### Recognition — signals that map to this pattern

- **Keyword phrases** — "**intervals**", "`[start, end]` pairs", "**meetings**", "**rooms**", "**bookings**", "**ranges**", "**time slots**", "**overlapping**", "**merge**", "**non-overlapping**", "**busy/free schedule**". Each is the same object in a different costume: a pair of comparable endpoints on one axis. The moment a problem hands you pairs whose *second* component is guaranteed `≥` the first, your first move is a sort, not a nested scan. "Overlapping" is the sharpest tell — overlap between unsorted pairs is an `O(n²)` all-pairs question, but between *start-sorted* pairs it collapses to one local test against the previous interval, which is what buys `O(n log n)`.
- **Input shape** — an array of 2-element pairs, sometimes pre-sorted (a hint: the sort is already paid for, so the intended solution is the `O(n)` scan); two *separate* sorted interval lists (the two-pointer intersection variant, not merge); or a stream of `book(start, end)` calls, where the offline sort is unavailable and you need an incremental structure — a sorted map of `+1/−1` deltas, or a segment tree.
- **Objective verbs** — "merge them", "insert and merge", "*minimum number of rooms*", "*maximum concurrent*", "*minimum removals* to make non-overlapping", "*maximum number* you can attend", "find all intersections", "does anyone conflict".
- **Constraint clues** — `n ≤ 10⁵` with coordinates up to `10⁹` says `O(n log n)` sort-and-sweep and *rules out* bucketing time into an array. Coordinates `≤ 10⁶` open the difference-array alternative (`+1` at start, `−1` at end, then prefix-sum) — `O(n + maxCoord)`, no sort. Streaming bookings with `q ≤ 400` calls tolerate the `O(q)`-per-call sorted-map sweep; `q ≤ 10⁵` forces the segment tree.
- **Disambiguators**
  - **Sort by start vs sort by end** — the decisive sub-signal. Sort by **start** when you must *produce* structure: merging, inserting, counting concurrency. Start order guarantees that by the time you reach interval `i`, every interval that could overlap it has already been seen, so one comparison against the running interval (or the heap's minimum end) is a complete test. Sort by **end** when you must *maximise a count of non-overlapping picks*: earliest-finish-first provably wins because finishing earliest leaves the most timeline for everything after, and an exchange argument swaps any optimal solution's first pick for the earliest-finishing one without loss. Start order fails there — one long early interval blocks several short ones. Restructure the set → sort by start; count a maximum disjoint subset → sort by end.
  - **Heap vs sweep line** — ask "do I need *which* intervals are active, or only *how many*?" Only how many → sweep line with `±1` events, no heap. Which ones (skyline heights, the next expiry, per-room assignment) → min-heap keyed on end time.
  - **Intervals vs two pointers** — ask "one list or two?" One → sort and sweep. Two already-sorted lists → two pointers, advancing whichever ends first, `O(m + n)` with no sort at all.
  - **Greedy vs DP** — ask "am I maximising a *count* or a *weighted* sum?" Count → earliest-finish greedy. Weighted intervals → greedy breaks; use weighted interval scheduling DP with a binary search for the last compatible interval.
- **Anti-signals** — "subarray"/"substring" means contiguous *indices*, not intervals; that's sliding window or prefix sum. Pairs that are `(u, v)` edges rather than `(start, end)` ranges are a graph — the giveaway is endpoints that are node labels with no ordering meaning. "Range sum query" over a fixed array is prefix sum or a segment tree, not an overlap problem. One interval plus a target value ("where does `f` cross `x`") is binary search.

### Q1. Walk me through Merge Intervals.

```python
def merge(intervals):
    intervals.sort(key=lambda x: x[0])
    result = [intervals[0]]
    for start, end in intervals[1:]:
        if start <= result[-1][1]:
            result[-1][1] = max(result[-1][1], end)
        else:
            result.append([start, end])
    return result
```

Sort by start; for each next interval, either extend (overlap) or append (gap). O(N log N) — dominated by sort.

### Q2. Walk me through Meeting Rooms II with a heap.

```python
import heapq

def min_meeting_rooms(intervals):
    intervals.sort(key=lambda x: x[0])
    heap = []  # min-heap of end times
    for start, end in intervals:
        if heap and heap[0] <= start:
            heapq.heappop(heap)
        heapq.heappush(heap, end)
    return len(heap)
```

Sort by start; min-heap of end times of in-progress meetings. For each new meeting, free any room whose meeting has ended (`heap[0] <= start`), then add this meeting's end. The heap size at any moment = rooms opened so far (it never shrinks, since each meeting frees at most one room and takes one); final size = max needed. O(N log N).

### Q3. Walk me through Meeting Rooms II with sweep line.

Decompose intervals into events; sort by time; sweep with a running count.

```python
def min_meeting_rooms_sweep(intervals):
    events = []
    for start, end in intervals:
        events.append((start, 1))
        events.append((end, -1))
    events.sort(key=lambda x: (x[0], x[1]))  # tie: -1 before +1 (end before start at same time)
    rooms = 0
    max_rooms = 0
    for _, delta in events:
        rooms += delta
        max_rooms = max(max_rooms, rooms)
    return max_rooms
```

The tie-break `(time, delta)` — with -1 coming before +1 — handles the case where a meeting ends at the same time another starts: count them as non-overlapping (the room is freed first). If the convention is "overlapping at exact equal", flip the tie-break. O(N log N).

### Q4. Walk me through Insert Interval.

```python
def insert(intervals, new_interval):
    result = []
    i = 0
    n = len(intervals)
    # Add all intervals strictly before new_interval
    while i < n and intervals[i][1] < new_interval[0]:
        result.append(intervals[i])
        i += 1
    # Merge all overlapping
    while i < n and intervals[i][0] <= new_interval[1]:
        new_interval[0] = min(new_interval[0], intervals[i][0])
        new_interval[1] = max(new_interval[1], intervals[i][1])
        i += 1
    result.append(new_interval)
    # Add the rest
    while i < n:
        result.append(intervals[i])
        i += 1
    return result
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 232" role="img" aria-label="Intervals before 4 to 8 are copied, three overlapping ones merge into 3 to 10, and the rest are copied" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Insert Interval: three phases</text>
  <text x="14" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">sorted input</text>
  <rect x="37" y="48" width="23" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="48.5" y="86" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1-2</text>
  <rect x="83" y="48" width="46" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="106.0" y="64.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">3-5</text>
  <rect x="152" y="48" width="23" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="163.5" y="86" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6-7</text>
  <rect x="198" y="48" width="46" height="24" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="221.0" y="64.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">8-10</text>
  <rect x="290" y="48" width="92" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="336.0" y="64.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">12-16</text>
  <text x="14" y="112" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">new</text>
  <rect x="106" y="96" width="92" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="152.0" y="112.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4-8</text>
  <text x="14" y="146" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">result</text>
  <rect x="37" y="154" width="23" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="48.5" y="192" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1-2</text>
  <rect x="83" y="154" width="161" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="163.5" y="170.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3-10</text>
  <rect x="290" y="154" width="92" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="336.0" y="170.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">12-16</text>
  <text x="163.5" y="192" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2. merge</text>
  <text x="336.0" y="192" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3. copy the rest</text>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1. Copy 1-2, which ends before 4 starts. One pass, O(N).</text>
</svg>
```

Three phases: pre-insert, merge with overlapping, post-insert. The input is already sorted, so this is O(N) — no need to re-sort.

### Q5. Walk me through Interval List Intersections.

Two sorted lists; find all pairwise intersections.

```python
def interval_intersection(a, b):
    result = []
    i = j = 0
    while i < len(a) and j < len(b):
        lo = max(a[i][0], b[j][0])
        hi = min(a[i][1], b[j][1])
        if lo <= hi:
            result.append([lo, hi])
        # Advance the one that ends first
        if a[i][1] < b[j][1]:
            i += 1
        else:
            j += 1
    return result
```

Two pointers; the intersection is `[max(starts), min(ends)]` if valid. Advance the interval that ends first, since it can't intersect anything further. O(M + N).

### Q6. Senior interview angle: walk me through Calendar III (max concurrent meetings).

Each `book(start, end)` adds an interval; return the current maximum concurrent meetings. Sweep-line approach with a sorted map (TreeMap in Java, `SortedDict` in Python via `sortedcontainers`):

```python
from sortedcontainers import SortedDict

class MyCalendarThree:
    def __init__(self):
        self.delta = SortedDict()
    def book(self, start, end):
        self.delta[start] = self.delta.get(start, 0) + 1
        self.delta[end] = self.delta.get(end, 0) - 1
        active = 0
        max_active = 0
        for v in self.delta.values():
            active += v
            max_active = max(max_active, active)
        return max_active
```

The senior point: each booking is O(N) (sweep over all events). For better performance, use a segment tree with lazy propagation, O(log N) per booking. The interviewer is testing whether you recognise that sweep-line with a sorted map is the natural approach, and whether you know the segment-tree escalation if pressed on performance.

### Worked LeetCode mappings

> **LeetCode 56, Merge Intervals** — given a list of `[start, end]` pairs, return the union with all overlaps merged. Signals: literally "intervals" + "merge" + "overlapping", and the output is a *restructured set* rather than a count. Therefore: sort by start, one-pass extend-or-append. Sort by start is forced here — it is the only order in which "does this interval touch the previous one?" is a complete overlap test, because every earlier-starting interval has already been folded into the running result. Approach: sort, seed `result` with the first interval, then for each next one either set `result[-1][1] = max(result[-1][1], end)` when `start ≤ result[-1][1]`, or append. `O(n log n)` time dominated by the sort, `O(n)` output.

> **LeetCode 57, Insert Interval** — the input is *already sorted and non-overlapping*; splice one new interval in. Signals: "sorted", "non-overlapping", "insert". The pre-sorted guarantee is the whole hint — it says the sort is already paid for, so the intended cost is `O(n)`, and re-sorting would be leaving the point of the question on the table. Therefore: three-phase linear scan — copy everything ending strictly before the new start, absorb everything starting at or before the new end (widening the new interval by `min`/`max`), append it, copy the rest. `O(n)` time, `O(n)` output.

> **LeetCode 435, Non-overlapping Intervals** — return the minimum number of intervals to remove so the rest don't overlap. Signals: "minimum removals" is the complement of "maximum kept non-overlapping", which is Activity Selection wearing a disguise. Therefore: sort by **end**, not start. Greedily keep an interval whenever its start is `≥` the last kept interval's end; the answer is `n − kept`. Earliest-finish-first is provably optimal by an exchange argument — swapping any optimal solution's first pick for the earliest-finishing interval never creates a conflict, since it frees the timeline at least as early. Sorting by start would keep one long early interval and block several short ones. `O(n log n)` time, `O(1)` extra space.

> **LeetCode 253, Meeting Rooms II** — the minimum number of rooms so no two meetings share one. Signals: "minimum rooms" = maximum concurrency at any instant, a *count over time* rather than a subset. Therefore: sort by start with a min-heap of end times — pop every meeting that has already ended before pushing the new one, and the final heap size is the peak. Equivalently, sweep line: emit `(start, +1)` and `(end, −1)`, sort with `−1` ahead of `+1` on ties so a room freed at time `t` is reusable at `t`, and track the running maximum. Both are `O(n log n)` time, `O(n)` space; pick the heap when you also need to know *which* meeting expires next, the sweep when only the count matters.

**Where the implementation lives** — the Algorithms primer's *Greedy Algorithms* topic has the commented reference implementation and complexity derivation.

---

## Tries

### Summary

**What this topic covers**

The pattern for "prefix" / "autocomplete" / "word search" / "starts with" problems, and for the bit-trie variant used in "maximum XOR pair" problems. A trie (prefix tree) is a tree where each node represents a character, and a path from root to a marked node spells a complete word. Core operations: insert (O(L)), search exact (O(L)), starts-with (O(L)). Four sub-patterns: (1) **basic word trie** — for autocomplete, spell-check, dictionary problems; (2) **wildcard search** — when `.` matches any char, recurse over all children at that level; (3) **trie + DFS on grid** — Word Search II (build trie of words, DFS grid pruning by trie path); (4) **bit trie** — for "maximum XOR pair" type problems, treat each integer as a 32-bit string. The 5 questions cover the canonical template, the Word Search II escalation, the bit-trie XOR trick, and the senior-level memory analysis.

**Mental model**

A trie is the **right data structure for prefix-based queries on a corpus of strings**. The brute-force "for word in dictionary: if word.startswith(prefix)" is O(N × L); the trie collapses this to O(L) by structuring the dictionary as a tree where each path encodes a word. The mental shift is from "iterate the dictionary" to "walk the tree by character" — at each character, you either follow an existing child or terminate (for "starts with" / "search") or create a new child (for "insert"). The memory cost is the trie's defining tradeoff: each node holds a children map (up to 26 pointers for lowercase ASCII, more for full Unicode), so a corpus of N words with average length L uses O(N × L) memory in the worst case (no shared prefixes) but much less when prefixes are shared. The bit-trie generalisation treats each integer as a 32-bit string and stores them in a trie of depth 32; this gives O(N log U) where U is the value range, and enables "maximum XOR pair" in O(N log U) instead of O(N²) — for each number, walk the trie greedily choosing the opposite bit at each level (since XOR maximises when bits differ). The Word Search II escalation combines tries with grid DFS: build a trie of target words, DFS the grid, pruning whenever the current path doesn't match any trie branch. This turns an O(M × N × W × L) brute force into O(M × N × 4^L) with trie pruning.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 270" role="img" aria-label="Trie for car, card, care, cat and dog; typing the prefix car walks three edges to a node with every match below it" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Prefix "car": three steps, any dictionary</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="188.1,51.5 141.9,80.5"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="130,102 130,118"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="120.6,142.4 99.4,165.6"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="140.9,140.7 174.1,167.3"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="81.3,187 63.7,209"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="98.7,187 116.3,209"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="212.6,50.1 277.4,81.9"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="290,102 290,118"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="290,146 290,162"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="200" cy="44" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="48.3" text-anchor="middle"></text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="130" cy="88" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="130" y="92.3" text-anchor="middle">c</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="130" cy="132" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="130" y="136.3" text-anchor="middle">a</text>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="90" cy="176" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="90" y="180.3" text-anchor="middle">r</text>
  <circle stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" cx="90" cy="176" r="17.5"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="185" cy="176" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="185" y="180.3" text-anchor="middle">t</text>
  <circle stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" cx="185" cy="176" r="17.5"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="55" cy="220" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="55" y="224.3" text-anchor="middle">d</text>
  <circle stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" cx="55" cy="220" r="17.5"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="125" cy="220" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="125" y="224.3" text-anchor="middle">e</text>
  <circle stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" cx="125" cy="220" r="17.5"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="290" cy="88" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="290" y="92.3" text-anchor="middle">d</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="290" cy="132" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="290" y="136.3" text-anchor="middle">o</text>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="290" cy="176" r="14"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="290" y="180.3" text-anchor="middle">g</text>
  <circle stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" cx="290" cy="176" r="17.5"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="222" y="48" text-anchor="start">root</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="20" y="181" text-anchor="start">"car"</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="222" y="212" text-anchor="start">double ring:</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="222" y="227" text-anchor="start">a word ends here</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="261" text-anchor="middle">Shared prefixes are stored once. Cost depends on L, not N.</text>
</svg>
```

**Key terms**

- **Trie (prefix tree)** — tree where each path from root encodes a string; marked nodes are complete words.
- **TrieNode** — node with `children` (map / array of pointers) and `is_word` flag.
- **Insert** — walk down, creating missing nodes; mark final node as `is_word`.
- **Search exact** — walk down; if any step misses, return False; final node must have `is_word`.
- **Starts with** — walk down; if any step misses, return False; no `is_word` check.
- **Wildcard search** — `.` matches any char; recurse over all children at that step.
- **Trie + DFS on grid** — for Word Search II; trie prunes the DFS by trie membership.
- **Bit trie** — trie of depth 32 (or 64); each node has at most 2 children (bit 0 or 1).
- **Max XOR pair** — for each number, walk the bit trie greedily picking the opposite bit; gives max XOR with any stored number.
- **Memory cost** — O(N × L × alphabet_size) worst case; much less with prefix sharing.
- **Suffix trie / suffix automaton** — advanced; rarely interview material.
- **Compressed trie (radix tree)** — collapses single-child chains; saves memory.

**Why interviewers ask this**

Three signals. (1) **Pattern recognition on "prefix" / "autocomplete"** — the keyword should trigger trie reflex. Junior candidates use a sorted list with binary search (O(N log N) per query); senior candidates use a trie (O(L)). (2) **Word Search II as the canonical hard problem** — combining trie with grid DFS is a senior-level test; brute force (DFS for each word) is O(W × M × N × 4^L), trie-pruned is O(M × N × 4^L). The factor-of-W reduction is meaningful. (3) **Bit trie as the "max XOR" specialist** — Maximum XOR of Two Numbers in an Array is the canonical test. Junior candidates can't see how to beat O(N²); senior candidates name "bit trie, O(N log U)".

**Common confusions**

- "Trie uses 26 children per node" — for lowercase ASCII; for full Unicode use a hash map.
- "I should store the entire word at each node" — no, just `is_word` boolean; the path encodes the word.
- "Trie operations are O(N)" — they're O(L) (length of word), not O(N) (number of words in trie).
- "Trie and hash map are equivalent" — hash map gives O(L) for exact lookup but can't do prefix queries efficiently; trie does both.
- "Word Search II needs to DFS the grid for each word" — no, build a trie of words first, then one DFS pass uses the trie to prune.
- "Bit trie is too obscure for interviews" — Maximum XOR of Two Numbers is a LeetCode medium specifically testing it.

**What follows from this topic**

Tries connect to **search engines** (autocomplete, spell-check), to **IP routing** (longest-prefix match via binary trie on IP bits), to **DNA sequence analysis** (suffix tries for substring queries). The bit-trie generalisation extends to "find pair with max AND / OR" variants. The compressed trie (radix tree) is the data structure behind many production systems (e.g. Redis's radix-tree index). If you can write the basic trie template from memory, articulate the memory cost, and recognise Word Search II as trie + DFS, you've earned the pattern.

### Recognition — signals that map to this pattern

- **Keyword phrases** — "**prefix**", "**starts with**", "**autocomplete**", "**type-ahead**", "**search suggestions**", "**dictionary of words**", "**spell-check**", "**wildcard `.` matches any character**", "**maximum XOR pair**", "**longest-prefix match**". Each is a query keyed on a *shared beginning* rather than a whole value, and a shared beginning is what a trie's edges encode: walking `c₁c₂…c_k` from the root lands on the one node owning every word with that prefix, so the answer set is already gathered. "Wildcard `.`" implies a trie because a hash map has nowhere to branch — the trie hands you the live children to fan out over. "Maximum XOR" implies the bit-trie: a max over pairs decided high bit first is a greedy descent.
- **Input shape** — a **corpus of strings** (a `words` / `dictionary` array) queried **many times**, or an **array of integers** read as fixed-width bit strings. The tell is *two* inputs: a set to preprocess and a stream of queries against it. One string with one query is not a trie problem. A grid plus a word list is, because the word list is the corpus.
- **Objective verbs** — "**design**/**implement**" a structure with `insert`/`search`/`startsWith`; "**return all words with prefix p**"; "**find all words present in the board**"; "**maximise `a XOR b`**". Note how many are *design* verbs — a trie question is often phrased as an API, not a puzzle.
- **Constraint clues** — `words.length` up to `10⁴–10⁵` with `word.length ≤ 20`, plus `10⁵` queries: `queries × words` is `10¹⁰` (too slow), `queries × L` is `10⁶` — that gap is the trie. A lowercase-English-only constraint hints at the 26-slot array node. `nums[i] < 2³¹` with `n ≤ 2×10⁵` makes `O(n²)` pair scanning `4×10¹⁰` and `O(32n)` only `6×10⁶` — bit-trie.
- **Disambiguators**
  - **Trie vs hash set** — ask: *is any query keyed on a prefix rather than a whole word?* A hash set answers "is this exact word present?" in `O(L)` and nothing else; a trie answers prefix questions and **shares work across queries**, since one descent serves every word beneath it. Exact membership only → hash set, always (less memory, simpler).
  - **Trie vs sorting + binary search** — ask: *is the corpus static and queried few times?* Sorting once and binary-searching the prefix range costs `O(N log N + Q·L·log N)` with near-zero overhead. Few queries → sort; many queries or interleaved inserts → trie, because a sorted array cannot absorb inserts cheaply.
  - **Trie vs plain grid DFS (backtracking)** — ask: *one target or a whole word list?* One word → plain DFS with an index into it. Many words → trie first, so a single DFS pass tests all `W` words at once and dies at the first character no word can continue. The trie is the *pruning oracle*, not the search.
  - **Bit-trie vs bitmask DP** — ask: *is the objective a max/min over pairs, decided bit by bit from the top?* That is a root-to-leaf descent — bit-trie. Objectives over *subsets* rather than pairs are bitmask DP.
- **Anti-signals** — "**longest common prefix** of an array" looks like a trie but is a vertical character scan in `O(total chars)`; the trie is pure overhead. "**Substring** / any-position matching" is not a trie of words — that's KMP, Z-algorithm, rolling hash, or a suffix structure; a prefix tree keys on *starts*, not *contains*. "Count distinct words" is a hash set. "Group anagrams" is a sorted-key hash map — the shared structure is a multiset, not a prefix.

### Q1. Walk me through the basic trie template.

```python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_word = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for c in word:
            if c not in node.children:
                node.children[c] = TrieNode()
            node = node.children[c]
        node.is_word = True

    def search(self, word):
        node = self._walk(word)
        return node is not None and node.is_word

    def starts_with(self, prefix):
        return self._walk(prefix) is not None

    def _walk(self, s):
        node = self.root
        for c in s:
            if c not in node.children:
                return None
            node = node.children[c]
        return node
```

Insert/search/starts_with all O(L). The `_walk` helper factors out the common walk-down logic.

### Q2. Walk me through Add and Search Word (with wildcard).

```python
class WordDictionary:
    def __init__(self):
        self.root = TrieNode()
    def addWord(self, word):
        node = self.root
        for c in word:
            if c not in node.children:
                node.children[c] = TrieNode()
            node = node.children[c]
        node.is_word = True
    def search(self, word):
        def dfs(node, i):
            if i == len(word):
                return node.is_word
            c = word[i]
            if c == '.':
                return any(dfs(child, i + 1) for child in node.children.values())
            if c not in node.children:
                return False
            return dfs(node.children[c], i + 1)
        return dfs(self.root, 0)
```

The wildcard `.` recurses over all children at that position. Worst case (all wildcards) is O(26^L) — but average case is much faster because most positions are concrete characters.

### Q3. Walk me through Word Search II (trie + grid DFS).

Build a trie of target words; DFS the grid, walking the trie in lockstep. When you reach a trie node with `is_word == True`, you've found a word.

```python
DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]

def find_words(board, words):
    root = TrieNode()
    for w in words:
        node = root
        for c in w:
            node = node.children.setdefault(c, TrieNode())
        node.word = w  # store word at terminal node
    rows, cols = len(board), len(board[0])
    result = []
    def dfs(r, c, node):
        ch = board[r][c]
        if ch not in node.children:
            return
        next_node = node.children[ch]
        if hasattr(next_node, 'word'):
            result.append(next_node.word)
            del next_node.word  # dedup
        board[r][c] = '#'
        for dr, dc in DIRS:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] != '#':
                dfs(nr, nc, next_node)
        board[r][c] = ch
    for r in range(rows):
        for c in range(cols):
            dfs(r, c, root)
    return result
```

Two optimisations: (1) store the word itself at the terminal node (no need to reconstruct from path); (2) delete after found to avoid duplicate detection. O(M × N × 4^L) where L is max word length — vastly better than O(W × M × N × 4^L) brute force.

### Q4. Walk me through Maximum XOR of Two Numbers (bit trie).

Build a trie of 32-bit binary representations of all numbers. For each number, walk the trie greedily choosing the opposite bit at each level (since XOR maximises when bits differ).

```python
def find_maximum_xor(nums):
    class BitTrie:
        def __init__(self):
            self.children = {}
    root = BitTrie()
    # Insert all numbers
    for num in nums:
        node = root
        for i in range(31, -1, -1):
            b = (num >> i) & 1
            if b not in node.children:
                node.children[b] = BitTrie()
            node = node.children[b]
    # For each number, find max XOR
    best = 0
    for num in nums:
        node = root
        cur_xor = 0
        for i in range(31, -1, -1):
            b = (num >> i) & 1
            opp = 1 - b
            if opp in node.children:
                cur_xor |= (1 << i)
                node = node.children[opp]
            else:
                node = node.children[b]
        best = max(best, cur_xor)
    return best
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 256" role="img" aria-label="At each bit the walk takes the opposite of 5's bit when that branch exists, reaching 25 and XOR 28" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Maximum XOR: walking the trie for 5</text>
  <text x="14" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">nums = 3 10 5 25 2 8, shown in 5 bits</text>
  <text x="14" y="68" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">bit value</text>
  <text x="114" y="68" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">16</text>
  <text x="162" y="68" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">8</text>
  <text x="210" y="68" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="258" y="68" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="306" y="68" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="14" y="101" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">bits of 5</text>
  <rect x="94" y="83" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="114.0" y="100.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="142" y="83" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="162.0" y="100.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="190" y="83" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="210.0" y="100.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="238" y="83" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="258.0" y="100.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="286" y="83" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="306.0" y="100.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="14" y="134" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">wanted</text>
  <rect x="94" y="116" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="114.0" y="133.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="142" y="116" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="162.0" y="133.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="190" y="116" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="210.0" y="133.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="238" y="116" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="258.0" y="133.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="286" y="116" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="306.0" y="133.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="14" y="167" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">taken</text>
  <rect x="94" y="149" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="114.0" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="142" y="149" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="162.0" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="190" y="149" width="40" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="210.0" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="238" y="149" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="258.0" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="286" y="149" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="306.0" y="166.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="342" y="167" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">= 25</text>
  <text x="14" y="200" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">XOR</text>
  <rect x="94" y="182" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="114.0" y="199.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="142" y="182" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="162.0" y="199.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="190" y="182" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="210.0" y="199.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="238" y="182" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="258.0" y="199.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="286" y="182" width="40" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="306.0" y="199.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <text x="342" y="200" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">= 28</text>
  <text x="200" y="230" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Highlighted: the opposite bit existed. Where it did not,</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">the walk takes the same bit and that XOR bit is 0.</text>
</svg>
```

O(N × 32) = O(N) — strictly better than the O(N²) brute force. The greedy choice (always prefer the opposite bit) gives the max XOR because the higher bits dominate.

### Q5. Senior interview angle: what's the memory cost of a trie, and when is it not the right choice?

**Memory cost**: O(N × L × alphabet_size) in the worst case (no shared prefixes, full hash-map per node). For lowercase ASCII (26 letters), each node has up to 26 pointers; with a hash map, the overhead is ~30-50 bytes per node. For 10⁶ words of average length 10, that's ~10⁷ nodes × 50 bytes = ~500MB. **Not the right choice** when: (1) memory-constrained and the corpus has low prefix sharing; (2) you don't need prefix queries (a hash map gives O(L) exact lookup with much less overhead); (3) the corpus is huge and you need disk-resident storage (use a B-tree or sorted run on disk). For very large dictionaries, the **compressed trie (radix tree)** collapses single-child chains and saves dramatic memory. The interviewer signal: name the memory cost, name when it's the wrong tool, name the alternatives (hash map for no-prefix, radix tree for memory pressure, suffix automaton for substring queries).

### Worked LeetCode mappings

> **LeetCode 208, Implement Trie (Prefix Tree)** — build a structure supporting `insert`, `search`, and `startsWith`. Signals: the problem *names* the structure, and `startsWith` is the giveaway that a hash set cannot serve it. Therefore: the canonical trie. Approach: a node holding `children` (dict or 26-slot array) plus an `is_word` flag; all three operations are one walk down from the root, differing only in what happens on a miss (`insert` creates, the others return false) and whether `is_word` is checked at the end. `O(L)` per operation, `O(total characters)` space.

> **LeetCode 211, Design Add and Search Words Data Structure** — like 208, but `search` accepts `.` as a single-character wildcard. Signals: "design" + a dictionary + a pattern character that must match *any* child. Therefore: trie with a DFS search. Approach: `addWord` is the plain insert; `search` recurses — on a concrete character follow that one child, on `.` fan out over `node.children.values()`. `O(L)` add; search is `O(L)` when the pattern is concrete and `O(26^d · L)` in the worst case with `d` wildcards, which is why a leading `.` is the expensive case.

> **LeetCode 212, Word Search II** — given a board and a word list, return every listed word findable along an adjacent path. Signals: a **word list** (not one word) queried against a search space, and a brute force of `W` independent DFS runs. Therefore: trie as a pruning oracle over one DFS. Approach: insert all words into a trie storing the word at its terminal node; DFS every cell walking board and trie in lockstep, returning the instant the current letter is not a child; mark visited in place, and null out a word after collecting it to dedupe. `O(M·N·4^L)` versus the brute force's `O(W·M·N·4^L)`.

> **LeetCode 421, Maximum XOR of Two Numbers in an Array** — return the largest `nums[i] XOR nums[j]`. Signals: "maximum" over **pairs** with `n` too large for `O(n²)`, and an objective decided one bit at a time from the top. Therefore: bit-trie. Approach: insert every number as a 32-bit path, most significant bit first; for each number descend again, preferring the **opposite** bit at every level and falling back to the same bit when that child is absent, accumulating the XOR. Greedy is optimal because a higher bit outweighs all lower bits combined. `O(32n)` = `O(n)` time, `O(32n)` space.

**Where the implementation lives** — the Algorithms primer's *String Algorithms* topic has the commented reference implementation and complexity derivation.

---

## Bit Manipulation

### Summary

**What this topic covers**

The pattern for "single number" / "XOR" / "powers of 2" / "count bits" / "subset enumeration with N ≤ 20" / "without using +" / "in-place numeric trick" problems. The core idioms: bit set/clear/toggle/check with shifts and masks; `n & -n` for lowest set bit; `n & (n - 1)` for clearing the lowest set bit (Brian Kernighan's bit counting); `n & (n - 1) == 0` for power-of-2 check; XOR properties (`a ^ a = 0`, `a ^ 0 = a`, commutative + associative) for "find unique" problems; subset iteration via `sub = (sub - 1) & mask`. Plus **bitmask DP** when N ≤ 20 and the state is "which of N items used". The 5 questions cover the idiom table, Single Number variants (I, II, III), Power of Two, bitmask subset iteration, and the senior-level "sum of two integers without +".

**Mental model**

Bit manipulation is the **direct-to-hardware path** for problems where the structure is binary: presence/absence, parity, power-of-2, XOR cancellation. The mental shift from arithmetic thinking is that bits compose differently than digits — XOR is "addition without carry", AND is intersection, OR is union, NOT is complement. The key idiom is **XOR's self-inverse property**: `a ^ a = 0` for any `a`, so XORing a sequence cancels out any value that appears an even number of times. This is the basis of "find the unique number where every other appears twice" (Single Number I — XOR everything, the result is the unique). For "every other appears three times" (Single Number II), the trick is more involved: track each bit independently with modulo-3 counting. For two unique numbers in a sea of pairs (Single Number III), XOR the whole array to get `a ^ b`, find any set bit (which differs between a and b), partition by that bit, XOR each half. The other family of idioms is **bit-as-set-membership**: a 32-bit integer can represent a subset of {0, 1, ..., 31}, with bit `i` set meaning "element i is in the set". This enables **bitmask DP** for problems with N ≤ 20 elements — `dp[mask]` represents "the best result using exactly the elements in mask". Senior candidates have these idioms memorised and recognise the signals ("single number", "XOR", "power of 2", "subsets of N ≤ 20") in 10 seconds.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 256" role="img" aria-label="XOR of 4 2 1 1 2 written in binary columns: pairs cancel in every column and 100, which is 4, survives" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">XOR cancels every pair</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="116" y="52" text-anchor="end">4</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="130" y="34" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="150" y="51.3" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="170" y="34" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="190" y="51.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="210" y="34" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="230" y="51.3" text-anchor="middle">0</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="116" y="82" text-anchor="end">2</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="130" y="64" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="150" y="81.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="170" y="64" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="190" y="81.3" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="210" y="64" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="230" y="81.3" text-anchor="middle">0</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="116" y="112" text-anchor="end">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="130" y="94" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="150" y="111.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="170" y="94" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="190" y="111.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="210" y="94" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="230" y="111.3" text-anchor="middle">1</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="116" y="142" text-anchor="end">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="130" y="124" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="150" y="141.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="170" y="124" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="190" y="141.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="210" y="124" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="230" y="141.3" text-anchor="middle">1</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="116" y="172" text-anchor="end">2</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="130" y="154" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="150" y="171.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="170" y="154" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="190" y="171.3" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="210" y="154" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="230" y="171.3" text-anchor="middle">0</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="130,188 250,188"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="116" y="213" text-anchor="end">XOR</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="130" y="194" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="150" y="211.3" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="170" y="194" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="190" y="211.3" text-anchor="middle">0</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="210" y="194" width="40" height="26" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="230" y="211.3" text-anchor="middle">0</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="262" y="212" text-anchor="start">= 4, the single one</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="256,107 264,107 264,137 256,137"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="256,77 276,77 276,167 256,167"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="286" y="119" text-anchor="start">1 ^ 1 = 0</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="286" y="134" text-anchor="start">2 ^ 2 = 0</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="245" text-anchor="middle">Order never matters. An even count of 1s in a column gives 0.</text>
</svg>
```

**Key terms**

- **Bit set / clear / toggle / check** — `n | (1 << i)` / `n & ~(1 << i)` / `n ^ (1 << i)` / `n & (1 << i)`.
- **Lowest set bit** — `n & -n`; uses two's complement.
- **Clear lowest set bit** — `n & (n - 1)`; foundation of Brian Kernighan's bit count.
- **Power of 2 check** — `n > 0 and (n & (n - 1)) == 0`.
- **XOR properties** — `a ^ a = 0`, `a ^ 0 = a`, commutative, associative.
- **Brian Kernighan's bit count** — `while n: n &= n - 1; count += 1`; O(set_bits) instead of O(32).
- **Bitmask** — integer where each bit represents membership of an element in a set.
- **Subset iteration** — `sub = mask; while sub: ...; sub = (sub - 1) & mask`; enumerates all subsets of `mask` in O(2^popcount).
- **Bitmask DP** — for problems with N ≤ 20 elements; state is `dp[mask]` or `dp[mask][i]`.
- **Two's complement** — how negative numbers are represented in binary; `-n = ~n + 1`.
- **XOR for swapping** — `a ^= b; b ^= a; a ^= b` swaps without a temp; rarely useful in practice.
- **Hamming weight (popcount)** — number of set bits; Python: `bin(n).count('1')` or `n.bit_count()` (3.10+).

**Why interviewers ask this**

Three signals. (1) **Idiom fluency** — the bit-tricks table should be reflex. Senior candidates write `n & (n - 1) == 0` for power-of-2 without hesitating; junior candidates write `while n % 2 == 0: n //= 2`. (2) **XOR reasoning** — Single Number I requires recognising "XOR cancels duplicates" in 10 seconds. Single Number III escalates to "XOR the whole thing, find any set bit, partition by it, XOR each half" — a multi-step reasoning chain that tests deeper understanding. (3) **Bitmask DP recognition** — for N ≤ 20 problems, recognising bitmask DP from "assign N tasks to N people" or "shortest superstring" is the senior tell. The "sum of two integers without +" problem tests whether you can think in terms of XOR (sum without carry) and AND-then-shift (carry).

**Common confusions**

- "XOR is the same as addition" — XOR is addition *without carry*; full addition needs `(a ^ b) + (carry << 1)`, recursively.
- "Power of 2 check is `log2(n) is integer`" — works but slow and floating-point-imprecise; `n & (n - 1) == 0` is the canonical bit trick.
- "Brian Kernighan's is just `while n: n >>= 1; if n & 1: count += 1`" — that's O(log n); Kernighan's is O(set_bits), which is faster when most bits are zero.
- "Bitmask DP scales beyond N = 20" — at N = 25, 2^N = 33M (borderline); at N = 30, 2^N = 10⁹ (no). N = 20 is the practical limit.
- "I should use Python's `int.bit_length()` for count" — `bit_length()` gives the position of the highest set bit (log2 + 1), not the count.
- "Negative numbers in Python don't work with bit ops" — they do, but Python's ints are arbitrary precision, so masking with `& 0xFFFFFFFF` is needed for 32-bit semantics.

**What follows from this topic**

Bit manipulation is the foundation of **bitmask DP** (TSP, Shortest Superstring, Smallest Sufficient Team), of **bit tries** (Maximum XOR Pair), of **bloom filters** (probabilistic membership with bit arrays), of **bitboard representations** in chess engines. The XOR trick recurs in many "find the duplicate / missing" problems (Missing Number, Find the Duplicate). And the subset-iteration idiom is the foundation of subset-sum-style DP. If you can write the idiom table from memory and articulate XOR's self-inverse property, you've earned the pattern.

### Recognition — signals that map to this pattern

- **Keyword phrases** — "every element appears twice except for one" is the loudest single signal here: it *names* XOR's self-inverse property (`a ^ a = 0`), so the answer is one fold over the array and nothing else. "Without using the operators `+` and `-`" forces you to rebuild addition from `^` (sum without carry) and `&` then `<<` (the carry) — those are the only pieces of an adder left to you. "Number of 1 bits" / "Hamming weight" / "set bits" is popcount, so Brian Kernighan's `n &= n - 1`. "Is it a power of two" means `n > 0 and (n & (n - 1)) == 0`, because exactly one set bit *is* the definition. "All subsets", "assign `n` tasks to `n` workers", "visit every city exactly once" with a tiny bound means the state is a subset, and a subset is an integer. And "toggle", "flip", "mask", "parity", "XOR" are literal instructions — take them literally.
- **Input shape** — a flat integer array carrying a stated multiplicity rule (each value appears twice, or three times, or exactly once), or a single integer to decompose, or a collection of `n ≤ 20` items where every grouping must be considered. Values are almost always bounded to 32-bit signed. Note there is no ordering requirement: XOR is commutative and associative, so shuffled input costs nothing — itself a hint the intended solution ignores order.
- **Objective verbs** — "find the one that appears once", "count the bits", "reverse the bits", "check whether", "add / multiply / divide without the operator", "enumerate all subsets", "maximum XOR of any pair", "minimum cost to cover every item".
- **Constraint clues** — `n ≤ 20` (occasionally `≤ 22`) paired with an exponential-smelling objective is the bitmask-DP fingerprint: `2ⁿ ≈ 10⁶` states at `n = 20`, each cheap, so `O(2ⁿ · n)` fits. `O(1)` extra space demanded on an integer array kills the hash-set answer and leaves XOR as the only survivor. A 32-bit value bound means an `O(32)` per-element loop is `O(1)` in disguise — say that out loud.
- **Disambiguators** —
  - *XOR vs hash set* — both find the unique element in `O(n)`; ask "is `O(1)` extra space required?" A set costs `O(n)` space, so the constraint line decides it. If repeats occur an odd number of times other than one, XOR cancellation breaks and you count bits modulo `k` instead.
  - *XOR vs cyclic sort* — both crack Missing Number. Ask "are the values a permutation of `0..n`?" If they are index-like, cyclic sort generalises to *all* missing and duplicated values; XOR recovers only a single missing value, because two unknowns leave you holding `a ^ b` with no way to split it.
  - *Bitmask DP vs ordinary DP* — ask "must the state remember *which* items were used, or only how many?" A count fits an integer index; a specific used-set needs `2ⁿ` states, affordable only when `n ≤ 20`.
  - *Bit tricks vs arithmetic* — ask "is the structure genuinely binary — presence, parity, powers of two?" For base-10 digit work, `%` and `//` are clearer and no slower.
- **Anti-signals** — "count set bits for `0..n`" looks like `n` independent popcounts but is a one-line DP (`dp[i] = dp[i >> 1] + (i & 1)`). "Find the duplicate number" with values in `1..n` and no modification allowed is Floyd's cycle detection, not XOR. "Maximum XOR of two numbers" is a bit *trie*, not a fold. Any subset problem with `n > 22` is not bitmask-anything: it is greedy, DP over a different axis, or meet-in-the-middle.

### Q1. Walk me through the bit-tricks table — most important idioms.

```
Check bit i is set:        n & (1 << i)
Set bit i:                 n | (1 << i)
Clear bit i:               n & ~(1 << i)
Toggle bit i:              n ^ (1 << i)
Lowest set bit:            n & -n
Clear lowest set bit:      n & (n - 1)
Power of 2 check:          n > 0 and (n & (n - 1)) == 0
Brian Kernighan's count:   while n: n &= (n - 1); count += 1
XOR find unique:           reduce(xor, nums)
Subset iteration:          sub = mask; while sub: ...; sub = (sub - 1) & mask
```

The signature ones to memorise: `n & (n - 1)` (clears lowest set bit; building block for everything), `n & -n` (isolates lowest set bit; two's complement magic), `n & (n - 1) == 0` (power of 2 check), and the subset iteration loop (gives all subsets of a mask in O(2^popcount)).

### Q2. Walk me through Single Number I, II, and III.

**Single Number I** (every other appears exactly twice, find the unique):

```python
def single_number(nums):
    result = 0
    for n in nums:
        result ^= n
    return result
```

XOR cancels duplicates; the unique number remains. O(N), O(1).

**Single Number II** (every other appears exactly three times):

```python
def single_number_ii(nums):
    ones = twos = 0
    for n in nums:
        ones = (ones ^ n) & ~twos
        twos = (twos ^ n) & ~ones
    return ones
```

Track each bit modulo 3 via two state variables. Tricky to derive; memorise the template.

**Single Number III** (exactly two unique numbers; rest appear twice):

```python
def single_number_iii(nums):
    xor_all = 0
    for n in nums:
        xor_all ^= n
    # xor_all = a ^ b; find any set bit (where a, b differ)
    diff_bit = xor_all & -xor_all
    a = b = 0
    for n in nums:
        if n & diff_bit:
            a ^= n
        else:
            b ^= n
    return [a, b]
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="XOR of all numbers is 6, whose lowest set bit splits them into two groups holding 3 and 5" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Single Number III: split on a differing bit</text>
  <rect x="90" y="32" width="220" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="50.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1  2  1  3  2  5</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,60.0 200.0,75.0"/>
  <path d="M200.0,82.0L196.0,75.0L204.0,75.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="50" y="82" width="300" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="101.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">XOR all = 6 (110), lowest set bit = 2 (010)</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="130.0,112.0 104.9,137.1"/>
  <path d="M100.0,142.0L102.1,134.2L107.8,139.9Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="270.0,112.0 295.1,137.1"/>
  <path d="M300.0,142.0L292.2,139.9L297.9,134.2Z" fill="currentColor" fill-opacity=".75"/>
  <text x="100" y="132" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">bit set</text>
  <text x="300" y="132" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">bit clear</text>
  <rect x="30" y="142" width="140" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="100.0" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2  3  2</text>
  <rect x="230" y="142" width="140" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="300.0" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1  1  5</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="100.0,170.0 100.0,187.0"/>
  <path d="M100.0,194.0L96.0,187.0L104.0,187.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="76" y="194" width="48" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="100.0" y="211.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="108" y="186" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">XOR</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="300.0,170.0 300.0,187.0"/>
  <path d="M300.0,194.0L296.0,187.0L304.0,187.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="276" y="194" width="48" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="300.0" y="211.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <text x="308" y="186" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">XOR</text>
  <text x="200" y="240" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Pairs always land in the same group, so they cancel.</text>
</svg>
```

Three steps: XOR everything (get `a ^ b`); find any differing bit (`n & -n`); partition by that bit and XOR each half (each half has one unique + pairs).

### Q3. Walk me through Counting Bits (Hamming weight for 0..N).

```python
def count_bits(n):
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        dp[i] = dp[i >> 1] + (i & 1)
    return dp
```

DP recurrence: `count(i) = count(i / 2) + (i mod 2)` — shifting right by 1 drops the lowest bit; add it back if set. O(N). Alternative: `dp[i] = dp[i & (i - 1)] + 1` (Brian Kernighan recurrence).

### Q4. Walk me through subset iteration with bitmask.

```python
mask = 0b1011  # example: subset {0, 1, 3}
sub = mask
while sub > 0:
    print(bin(sub))  # process subset
    sub = (sub - 1) & mask
print(bin(0))  # also include the empty subset
```

Output: 1011, 1010, 1001, 1000, 0011, 0010, 0001, 0000. The `(sub - 1) & mask` trick gives the next subset in reverse order; it ends when sub = 0, at which point you've processed all subsets of `mask`. O(2^popcount(mask)) per outer iteration. Used in problems like "partition into K subsets" or "minimum cost to cover all items with packs".

### Q5. Senior interview angle: walk me through sum of two integers without using `+`.

XOR gives the sum without carry; AND-then-shift gives the carry; repeat until carry is zero.

```python
def add(a, b):
    MASK = 0xFFFFFFFF
    while b != 0:
        sum_no_carry = (a ^ b) & MASK
        carry = ((a & b) << 1) & MASK
        a, b = sum_no_carry, carry
    # Handle Python's arbitrary-precision ints — convert back to signed 32-bit
    if a > 0x7FFFFFFF:
        a = ~(a ^ MASK)
    return a
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 254" role="img" aria-label="Each round XOR gives the sum without carry and AND then shift gives the carry, until the carry is zero" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Adding 5 + 3 without +</text>
  <text x="172" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a: sum, no carry</text>
  <text x="312" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b: carry</text>
  <text x="14" y="70" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">start</text>
  <rect x="122" y="52" width="100" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="172.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0101  (5)</text>
  <rect x="262" y="52" width="100" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="312.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0011  (3)</text>
  <text x="14" y="104" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">round 1</text>
  <rect x="122" y="86" width="100" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="172.0" y="103.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0110  (6)</text>
  <rect x="262" y="86" width="100" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="312.0" y="103.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0010  (2)</text>
  <text x="14" y="138" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">round 2</text>
  <rect x="122" y="120" width="100" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="172.0" y="137.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0100  (4)</text>
  <rect x="262" y="120" width="100" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="312.0" y="137.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0100  (4)</text>
  <text x="14" y="172" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">round 3</text>
  <rect x="122" y="154" width="100" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="172.0" y="171.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0000  (0)</text>
  <rect x="262" y="154" width="100" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="312.0" y="171.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1000  (8)</text>
  <text x="14" y="206" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">round 4</text>
  <rect x="122" y="188" width="100" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="172.0" y="205.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1000  (8)</text>
  <rect x="262" y="188" width="100" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="312.0" y="205.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0000  (0)</text>
  <text x="200" y="232" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Next a = a ^ b. Next b = (a &amp; b) &lt;&lt; 1.</text>
  <text x="200" y="248" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">When the carry is 0, a holds the answer.</text>
</svg>
```

The Python quirk: `&` and `|` don't auto-truncate to 32 bits, so masking with `0xFFFFFFFF` simulates 32-bit semantics. The two's-complement conversion at the end handles negative results. The senior tell is naming "XOR is sum-without-carry, AND-then-shift is the carry, recurse" — that's the algorithmic insight; the masking is implementation detail.

### Worked LeetCode mappings

> **LeetCode 136, Single Number** — every element appears twice except one; return that one. Signals: the multiplicity rule is stated outright, and the follow-up demands `O(1)` extra space, which rules out a hash set or a sort. Therefore: XOR fold. Approach: `result = 0`, XOR every element in; pairs cancel via `a ^ a = 0` regardless of order, leaving the singleton. `O(n)` time, `O(1)` space.

> **LeetCode 338, Counting Bits** — for every `i` in `0..n`, return its popcount. Signals: "for every `i`" turns a per-number trick into a *sequence*, and `n` can be `10⁵`, so 32 shifts per number is wasteful. Therefore: DP over previously computed answers, not the idiom table. Approach: `dp[i] = dp[i >> 1] + (i & 1)` — dropping the lowest bit gives an already-solved smaller index, then add that bit back. (Equivalently `dp[i] = dp[i & (i - 1)] + 1`.) `O(n)` time, `O(n)` space for the output.

> **LeetCode 371, Sum of Two Integers** — add `a` and `b` without using `+` or `-`. Signals: the banned operator is the whole problem; you are being asked to reconstruct a hardware adder. Therefore: XOR for the sum-without-carry, AND-then-shift for the carry, loop until the carry is zero. Approach: `a, b = (a ^ b), (a & b) << 1` until `b == 0`. In Python, mask each step with `0xFFFFFFFF` and reinterpret the result as signed at the end, because Python ints are arbitrary precision and never overflow into the sign bit on their own. `O(1)` time (at most 32 iterations), `O(1)` space.

> **LeetCode 260, Single Number III** — exactly two elements appear once, every other appears twice; return both, in `O(n)` time and `O(1)` space. Signals: same multiplicity phrasing as 136, but *two* unknowns, so a plain fold gives `a ^ b` and stalls. Therefore: XOR, then partition. Approach: fold to get `x = a ^ b`; because `a ≠ b`, `x` has at least one set bit, and `x & -x` isolates the lowest — a bit position where `a` and `b` differ. Sweep again, XOR-ing into two buckets by that bit: each bucket holds one singleton plus complete pairs, so each collapses to its singleton. `O(n)` time, `O(1)` space.

**Where the implementation lives** — the Algorithms primer's *Bit Manipulation* topic has the commented reference implementation and complexity derivation.

---

## Cyclic Sort & Index-as-Hash

### Summary

**What this topic covers**

The pattern for problems where the array contains integers in range `[1, N]` or `[0, N-1]` and the problem requires "find missing / duplicate" with O(1) extra space. Two related techniques: (1) **cyclic sort** — swap each number to its "correct" position (number `k` should be at index `k-1`); after one pass, any mismatch reveals duplicates and missing; (2) **index-as-hash** — mark visited indices by negating the value at that index (since values are in [1, N], negation is reversible). Both run in O(N) time, O(1) extra space, and *mutate* the input. The 5 questions cover the cyclic-sort template, the index-as-hash variant, First Missing Positive as the canonical hard problem, the Floyd's-cycle-detection alternative for Find the Duplicate Number, and the senior-level discussion of when to use each.

**Mental model**

These two techniques exploit a specific structural property: **when the values are constrained to indices of the array itself**, the array can encode information about its own contents through position (cyclic sort) or sign (index-as-hash). The brute-force "use a hash set to track seen values" works in O(N) time and O(N) space; these techniques achieve O(1) extra space by repurposing the array's existing storage. The mental shift is "the array is its own data structure — values point at positions, positions hold values, and the relationship between them encodes presence/absence". Cyclic sort proceeds by swapping each value `nums[i]` into position `nums[i] - 1` (the "correct" position for that value); when `nums[i] == nums[nums[i] - 1]`, you've hit a fixed point (either it's already correct or it's a duplicate of what's at the target position). After the sweep, any index where `nums[i] != i + 1` reveals a missing number (i+1) and a duplicate (nums[i]). Index-as-hash marks visited by negating: for each value `x`, negate `nums[abs(x) - 1]`; after the sweep, any index that's still positive corresponds to a missing number. Both work because the input domain matches the array's index domain. First Missing Positive is the canonical hard test because it requires combining cyclic sort with the realisation that "we don't care about values outside [1, N]" — those can be ignored or marked as "wrong".

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 270" role="img" aria-label="Array 3 1 3 5 2 after each value is swapped to its home index: slot 4 holds a second 3, so 4 is missing and 3 is the duplicate" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Send each value home: k to index k - 1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="122" y="48" text-anchor="end">home of</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="155" y="48" text-anchor="middle">1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="201" y="48" text-anchor="middle">2</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="247" y="48" text-anchor="middle">3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="293" y="48" text-anchor="middle">4</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="339" y="48" text-anchor="middle">5</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="122" y="74.5" text-anchor="end">input</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="132" y="56" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="155" y="74.3" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="178" y="56" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="201" y="74.3" text-anchor="middle">1</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="224" y="56" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="247" y="74.3" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="270" y="56" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="293" y="74.3" text-anchor="middle">5</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="316" y="56" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="339" y="74.3" text-anchor="middle">2</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="122" y="116.5" text-anchor="end">swap 1</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="132" y="98" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="155" y="116.3" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="178" y="98" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="201" y="116.3" text-anchor="middle">3</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="224" y="98" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="247" y="116.3" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="270" y="98" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="293" y="116.3" text-anchor="middle">5</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="316" y="98" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="339" y="116.3" text-anchor="middle">2</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="155,96 155,91 201,91 201,96"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="122" y="158.5" text-anchor="end">swap 2</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="132" y="140" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="155" y="158.3" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="178" y="140" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="201" y="158.3" text-anchor="middle">3</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="224" y="140" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="247" y="158.3" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="270" y="140" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="293" y="158.3" text-anchor="middle">2</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="316" y="140" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="339" y="158.3" text-anchor="middle">5</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="293,138 293,133 339,133 339,138"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="122" y="200.5" text-anchor="end">swap 3</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="132" y="182" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="155" y="200.3" text-anchor="middle">1</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="178" y="182" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="201" y="200.3" text-anchor="middle">2</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="224" y="182" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="247" y="200.3" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="270" y="182" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="293" y="200.3" text-anchor="middle">3</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="316" y="182" width="46" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="339" y="200.3" text-anchor="middle">5</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="201,180 201,175 293,175 293,180"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="293,226 293,221"/>
  <path fill="var(--accent)" d="M293,213L297.5,221L288.5,221Z"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="287" y="240" text-anchor="middle">home of 4 holds 3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="261" text-anchor="middle">So 4 is missing and 3 is the duplicate. O(1) extra space.</text>
</svg>
```

**Key terms**

- **Cyclic sort** — swap each value to its "correct" position (number `k` at index `k-1`).
- **Index-as-hash** — mark visited indices by negating the value at that index.
- **Correct position** — for value `k` in 1-indexed range [1, N], the correct position is index `k - 1`.
- **Self-loop detection** — `nums[i] == nums[nums[i] - 1]` means we've hit a fixed point; advance i.
- **First Missing Positive** — the canonical hard cyclic-sort problem; values can be out of range or negative.
- **Find the Duplicate Number** — Floyd's cycle detection works because nums forms a linked list with a cycle.
- **Mutation tradeoff** — these techniques mutate the input; document this or restore.
- **Values in [1, N] vs [0, N-1]** — adjust the "correct position" formula (`k - 1` vs `k`).
- **Out-of-range values** — for First Missing Positive, treat values outside [1, N] as "ignore".
- **Set Mismatch** — find both the duplicate and the missing in one pass.

**Why interviewers ask this**

Three signals. (1) **Recognition of "values in [1, N]" + "O(1) space"** — the keyword combination should trigger cyclic sort or index-as-hash reflex. Junior candidates use a hash set; senior candidates recognise the structural constraint and reach for the in-place technique. (2) **First Missing Positive as the canonical hard test** — this problem (LeetCode 41, hard) specifically tests whether you can apply cyclic sort under added constraints (values can be negative, zero, or > N). A candidate who writes the O(N) / O(1) version is senior-tier. (3) **Floyd's cycle on Find the Duplicate** — the connection between linked-list cycle detection and "find the duplicate in [1, N]" is non-obvious; recognising it (treat `nums[i]` as a "next pointer") is the senior tell. Three different approaches are valid (sort O(N log N), set O(N) space, Floyd's O(1) space) — naming all three and picking by constraints is the staff signal.

**Common confusions**

- "Cyclic sort needs a hash set" — opposite; cyclic sort *avoids* the hash set by using the array's structure.
- "I need to track visited via an extra array" — index-as-hash uses negation in the same array; no extra space.
- "First Missing Positive needs O(N) extra space" — it doesn't; cyclic sort gives O(1).
- "Negation marking breaks when values are zero" — true; handle the zero edge case explicitly (replace zeros with N+1, then negate).
- "Cyclic sort is O(N²) because of nested loops" — it's amortised O(N); each value is swapped at most once into its correct position.
- "Floyd's cycle detection only works on linked lists" — it works on any function with finite range; treating array as a function gives Find the Duplicate.

**What follows from this topic**

Cyclic sort and index-as-hash are niche but distinctive — they show up specifically in "find missing/duplicate with O(1) space" problems and don't generalise much beyond. The mutation discipline (or restoring afterwards) is the senior practice. Floyd's cycle detection generalises beyond linked lists to any "deterministic function on a finite domain" — Happy Number uses it for cycle-in-number-transformation, Find the Duplicate uses it for cycle-in-array-as-function. If you can recognise the "values in [1, N] + O(1) space" signal and write cyclic sort from memory, you've earned the pattern.

### Recognition — signals that map to this pattern

- **Keyword phrases** — the one that decides it: *"an array of `n` integers where each integer is in the range `[1, n]`"* (or `[0, n-1]`) said together with *"using only constant extra space"* / *"`O(1)` extra space"* / *"without using extra space"*. That pairing essentially only ever means cyclic sort or index-as-hash. The range clause tells you every value is a legal index of the array itself; the space clause forbids the hash set that would otherwise be the obvious answer. Once both appear, stop looking — the array *is* your hash table. Supporting phrases: *"each integer appears once or twice"*, *"exactly one number is missing"*, *"exactly one number is repeated"*, *"the answer is guaranteed to be unique"* (uniqueness is what lets a single positional sweep settle it), and *"you must not modify the array"* — that last one keeps the pattern but flips you to the Floyd's variant.
- **Input shape** — one flat, **unsorted** array of integers of length `n` whose value domain is a permutation-sized window of its own index domain: `[1, n]`, `[0, n-1]`, or `[1, n+1]`. Think "a permutation with one or two defects". No linked list, no grid, no tree, no sorted precondition. If values are unbounded, arbitrarily negative, or the array is much longer than its value range, the structural coupling is gone and so is the pattern.
- **Objective verbs** — "find the missing number", "find all numbers disappeared", "find the duplicate", "find all duplicates", "find the smallest missing positive", "find the corrupt pair (duplicate *and* missing)", "sort this array in `O(n)`". Every one is a *presence/absence* question, not an aggregation or an ordering question — that is the family fingerprint.
- **Constraint clues** — `n ≤ 10⁵` alongside a restated `1 ≤ nums[i] ≤ n` in the constraints block is the tell; the bound is restated precisely so you notice the coupling. A follow-up line like *"Could you do it in `O(n)` runtime and `O(1)` extra space?"* is the author naming the intended solution. Target is always `O(n)` time, `O(1)` extra space; if your plan costs more, you have missed the point rather than found a variant.
- **Disambiguators**
  - **Cyclic sort vs. sorting the array** — ask: *are the values a permutation of the indices?* If yes you need no comparisons at all: every value already knows its destination, so one swap places it, versus `O(n log n)` spent discovering where it goes.
  - **Cyclic sort vs. index-as-hash** — ask: *do I need both the missing and the duplicate, or positional order restored?* Cyclic sort rearranges and answers both. Negation only records "seen", so reach for it when one boolean per index suffices and you want magnitudes still recoverable through `abs()`.
  - **Index-as-hash vs. a hash set or frequency array** — ask: *may I mutate, and is the value range exactly the index range?* Both must be yes. A `Counter` is `O(n)` extra space and always correct; negation matches it on time and beats it only on space, which is its entire reason to exist.
  - **Cyclic sort vs. Floyd's cycle detection** — ask: *does the prompt say the array is read-only?* Floyd's chases `i → nums[i]` as a pointer and finds the repeated value writing nothing, but it finds only *one* duplicate and depends on the `[1, n]` guarantee to keep every hop in bounds.
  - **Cyclic sort vs. XOR or the sum formula** — ask: *is exactly one number missing with nothing duplicated?* Then `n(n+1)/2 − Σnums`, or a running XOR when overflow worries you, is one line. Cyclic sort earns its keep only when several values are missing or duplicated at once.
- **Anti-signals** — values in `[1, n]` but the array is already **sorted** → scan for the first gap, or binary search on `nums[i] ≠ i + 1`. Range coupling present but the array is **immutable** → Floyd's, or binary search on the *value* (count elements `≤ mid`) for `O(n log n)` time and `O(1)` space. "Find duplicates" with an unbounded value range → hash set, or sort-then-scan. "Missing number in a huge range under tight memory" → bitset or bucket counting, not this. A cycle-flavoured prompt about a **linked list** rather than an array → fast & slow pointers on the list, not index-as-hash.

### Q1. Walk me through cyclic sort to find all missing numbers.

```python
def find_missing(nums):
    """nums contains integers in [1, N], find all missing."""
    i = 0
    while i < len(nums):
        correct = nums[i] - 1  # position where nums[i] should be
        if nums[i] != nums[correct]:
            nums[i], nums[correct] = nums[correct], nums[i]
        else:
            i += 1
    return [j + 1 for j, x in enumerate(nums) if x != j + 1]
```

Outer loop: at each index, swap `nums[i]` to its correct position. If it's already there (or a duplicate of what's there), advance `i`. After the sweep, scan for mismatches. O(N) amortised (each value swapped at most once into its correct position).

### Q2. Walk me through index-as-hash to find all duplicates.

```python
def find_duplicates(nums):
    result = []
    for x in nums:
        i = abs(x) - 1
        if nums[i] < 0:
            result.append(abs(x))  # already negated → duplicate
        else:
            nums[i] = -nums[i]
    return result
```

For each value, negate `nums[abs(value) - 1]`. If it's already negative, you've seen this value before → duplicate. Single pass, O(N). The use of `abs()` is what makes this work even after the array has been partially negated.

### Q3. Walk me through First Missing Positive.

The first missing positive must be in `[1, N+1]` (worst case: array is `[1, 2, ..., N]`, answer is N+1). Use cyclic sort, ignoring values out of range.

```python
def first_missing_positive(nums):
    n = len(nums)
    i = 0
    while i < n:
        correct = nums[i] - 1
        if 1 <= nums[i] <= n and nums[i] != nums[correct]:
            nums[i], nums[correct] = nums[correct], nums[i]
        else:
            i += 1
    for j in range(n):
        if nums[j] != j + 1:
            return j + 1
    return n + 1
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 244" role="img" aria-label="Three swaps turn 3, 4, minus 1, 1 into 1, minus 1, 3, 4, and slot 2 is wrong" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">First Missing Positive: send values home</text>
  <text x="14" y="42" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">slot should hold</text>
  <text x="164" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="208" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="252" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="296" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="14" y="70" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">input</text>
  <rect x="142" y="52" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="164.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="186" y="52" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="208.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="230" y="52" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="252.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">-1</text>
  <rect x="274" y="52" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="296.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="14" y="106" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">swap 3 home</text>
  <rect x="142" y="88" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="164.0" y="105.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">-1</text>
  <rect x="186" y="88" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="208.0" y="105.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="230" y="88" width="44" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="252.0" y="105.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="274" y="88" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="296.0" y="105.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="14" y="142" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">swap 4 home</text>
  <rect x="142" y="124" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="164.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">-1</text>
  <rect x="186" y="124" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="208.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="230" y="124" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="252.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="274" y="124" width="44" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="296.0" y="141.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="14" y="178" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">swap 1 home</text>
  <rect x="142" y="160" width="44" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="164.0" y="177.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="186" y="160" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="208.0" y="177.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">-1</text>
  <rect x="230" y="160" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="252.0" y="177.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="274" y="160" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="296.0" y="177.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="208.0,206.0 208.0,194.0"/>
  <path d="M208.0,187.0L212.0,194.0L204.0,194.0Z" fill="var(--accent)"/>
  <text x="208" y="220" text-anchor="middle" font-size="11.5" fill="var(--accent)">-1 is here, so 2 is missing</text>
  <text x="200" y="238" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">-1 is out of range, so it is never sent anywhere.</text>
</svg>
```

The guard `1 <= nums[i] <= n` is what handles out-of-range values (zeros, negatives, > N). Those get ignored — they can't be the answer to "first missing positive" (which is in [1, N+1]). O(N) / O(1).

### Q4. Walk me through Find the Duplicate Number with Floyd's cycle detection.

Treat the array as a function `f(i) = nums[i]`. Since values are in `[1, N]` and indices are `[0, N]`, this function has a finite range, and if there's a duplicate, the function has a cycle (multiple indices map to the same value, forming a back-edge).

```python
def find_duplicate(nums):
    # Phase 1: find meeting point in cycle
    slow = fast = nums[0]
    while True:
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast:
            break
    # Phase 2: find cycle start (the duplicate)
    slow = nums[0]
    while slow != fast:
        slow = nums[slow]
        fast = nums[fast]
    return slow
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="Following each index to its value gives a tail 0, 2, 5 leading into a cycle 1, 3, 4; the cycle starts at the duplicate 1" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Find the Duplicate: the array as a path</text>
  <text x="14" y="52" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">index</text>
  <text x="14" y="76" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">nums</text>
  <text x="82" y="52" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="126" y="52" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="170" y="52" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="214" y="52" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="258" y="52" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="302" y="52" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <rect x="60" y="60" width="44" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="82.0" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <rect x="104" y="60" width="44" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="126.0" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="148" y="60" width="44" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="170.0" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <rect x="192" y="60" width="44" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="214.0" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <rect x="236" y="60" width="44" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="258.0" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="280" y="60" width="44" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="302.0" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="55.0,150.0 83.0,150.0"/>
  <path d="M90.0,150.0L83.0,154.0L83.0,146.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="120.0,150.0 148.0,150.0"/>
  <path d="M155.0,150.0L148.0,154.0L148.0,146.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="185.0,150.0 213.0,150.0"/>
  <path d="M220.0,150.0L213.0,154.0L213.0,146.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="248.7,143.8 290.0,125.1"/>
  <path d="M296.3,122.2L291.6,128.7L288.3,121.4Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="310.0,131.0 310.0,162.0"/>
  <path d="M310.0,169.0L306.0,162.0L314.0,162.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="296.3,177.8 255.0,159.1"/>
  <path d="M248.7,156.2L256.7,155.4L253.4,162.7Z" fill="var(--accent)"/>
  <circle cx="40" cy="150" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="40" y="154.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <circle cx="105" cy="150" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="105" y="154.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="170" cy="150" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="170" y="154.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">5</text>
  <circle cx="235" cy="150" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="235" y="154.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="310" cy="116" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="310" y="120.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="310" cy="184" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="310" y="188.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="332" y="112" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">slow, fast</text>
  <text x="332" y="128" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">meet here</text>
  <text x="105" y="188" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">tail</text>
  <text x="224" y="188" text-anchor="middle" font-size="11.5" fill="var(--accent)">cycle start</text>
  <text x="200" y="232" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Indices 4 and 5 both hold 1, so two arrows enter 1.</text>
  <text x="200" y="249" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Phase 2 walks from the start and from the meeting point.</text>
</svg>
```

Phase 1 detects the cycle (slow and fast meet inside it); phase 2 finds the cycle start (reset slow to start, advance both by 1, they meet at the duplicate). The duplicate is the cycle start because it's where two indices point at the same value. O(N) time, O(1) space. The alternative O(N log N) is binary search on the value (count how many values ≤ mid; if > mid, the duplicate is ≤ mid).

### Q5. Senior interview angle: when do you pick cyclic sort vs index-as-hash vs Floyd's vs hash set?

**Cyclic sort**: when you need to find missing *and* duplicates and don't mind mutating. Conceptually clean for "every value should be at its correct position".

**Index-as-hash**: when you only need duplicates (or missing) and want to preserve "magnitude" (just the sign changes). Slightly less invasive than cyclic sort because you can recover the original by taking abs().

**Floyd's cycle detection**: when you need to find a single duplicate in `[1, N]` with O(1) space and *don't* want to mutate. Pure pointer arithmetic.

**Hash set**: when O(N) space is acceptable, the constraint isn't "values in [1, N]", or you can't mutate. Simplest, most general.

The senior tell: name all four, pick by constraints (mutation allowed? need duplicates *and* missing? value range?). The interview signal is "I'd reach for cyclic sort because we need both missing and duplicate without extra space; if we couldn't mutate, I'd use Floyd's for single-duplicate or a hash set for general".

### Worked LeetCode mappings

**LeetCode 268, Missing Number** — an array of `n` distinct numbers drawn from `[0, n]`; return the one that is absent. Signals: value range pinned to the index range, exactly one defect, and the follow-up explicitly asking for `O(1)` extra space. Therefore: cyclic sort with the `[0, n-1]` convention — value `k` belongs at index `k`, not `k - 1`. Approach: swap `nums[i]` to index `nums[i]` while it is in range and out of place, then return the first `i` with `nums[i] ≠ i`, or `n` if the sweep is clean. `O(n)` time, `O(1)` space. Worth naming the two one-liners the constraints also permit — `n(n+1)/2 − Σnums`, or XOR of all indices and values — because "exactly one missing, none duplicated" is the narrow case where they beat a sweep.

**LeetCode 448, Find All Numbers Disappeared in an Array** — `n` integers in `[1, n]`, some appearing twice and some not at all; return every value that never appears. Signals: the `[1, n]` range clause, *multiple* defects rather than one, and a follow-up demanding `O(n)` time with no extra space. Therefore: index-as-hash. Approach: for each `x`, negate `nums[abs(x) - 1]`; then every index still holding a positive value marks a missing `i + 1`. `O(n)` time, `O(1)` extra space beyond the output. The sum trick dies here — several numbers are missing, so one equation cannot recover them.

**LeetCode 287, Find the Duplicate Number** — `n + 1` integers in `[1, n]` with exactly one value repeated; find it. Signals: the range clause plus two extra constraints — *you must not modify the array* and *you must use only constant extra space*. That combination rules out both cyclic sort and negation. Therefore: Floyd's cycle detection over `i → nums[i]`. Approach: pigeonhole guarantees a repeat, the repeat makes two indices point at one value, so the functional graph contains a cycle whose entrance is the duplicate; phase 1 finds a meeting point, phase 2 restarts one pointer at `nums[0]` and walks both one step at a time to the entrance. `O(n)` time, `O(1)` space. Binary search on the *value* — count how many elements are `≤ mid` — is the `O(n log n)` fallback if the cycle argument deserts you.

**LeetCode 41, First Missing Positive** — an unsorted array of arbitrary integers; return the smallest missing positive, in `O(n)` time and `O(1)` space. Signals: no range guarantee at all, yet the answer is provably in `[1, n+1]`, which manufactures the coupling the pattern needs. Therefore: cyclic sort with an in-range guard. Approach: swap only when `1 ≤ nums[i] ≤ n`, letting zeros, negatives, and values `> n` sit wherever they land, then return the first `j` with `nums[j] ≠ j + 1`, else `n + 1`. `O(n)` time, `O(1)` space.

**Where the implementation lives** — the Algorithms primer's *Linear-Time & Advanced Sorting* topic has the commented reference implementation and complexity derivation.

---

## Math, Geometry & Stream Patterns

### Summary

**What this topic covers**

The numeric tricks that show up sporadically in interviews but are decisive when they do. Six core techniques: (1) **GCD via Euclid** — `gcd(a, b) = gcd(b, a % b)`; (2) **Sieve of Eratosthenes** — primes up to N in O(N log log N); (3) **modular exponentiation** — `pow(a, b, mod)` in O(log b); (4) **reservoir sampling** — pick K random items from a stream of unknown length, each with equal probability; (5) **Boyer-Moore majority vote** — find element appearing > N/2 times in O(N) / O(1); (6) **fast power and matrix exponentiation** — Fibonacci in O(log N) via the matrix [[1,1],[1,0]]. Plus geometric helpers: line-line intersection, point-in-polygon, convex hull (Graham scan / Andrew's monotone chain). The 5 questions cover Boyer-Moore, reservoir sampling, modular exponentiation, the Pow(x, n) iterative trick, and the senior-level reservoir-sampling proof.

**Mental model**

This is the "miscellaneous mathematical tricks" topic — patterns that don't fit into the broader algorithmic taxonomy but are individually high-leverage. The unifying theme is that each technique exploits a specific mathematical property to achieve a complexity that brute force can't reach. Euclid's GCD works because `gcd(a, b) = gcd(b, a % b)` — the recurrence converges in O(log min(a, b)) because the remainder shrinks geometrically. The Sieve of Eratosthenes works because once you've marked all multiples of every prime up to √N, the remaining unmarked numbers are prime. Modular exponentiation works because `a^b mod m = (a^(b/2))^2 mod m`, halving the exponent at each step. Reservoir sampling works because of a beautiful induction: the i-th item is kept with probability `K/i`, replacing a uniformly random one of the K currently kept; you can prove by induction that every item seen has probability exactly `K/i` of being in the reservoir at any time. Boyer-Moore works because if a majority element exists, it survives the "cancel one of each different pair" process. Matrix exponentiation generalises modular exponentiation to recurrences (Fibonacci satisfies `[F(n+1), F(n)] = M × [F(n), F(n-1)]` where M = [[1,1],[1,0]]; raise M to the N-th power in O(log N) via the same halving trick). The mental shift is that math, used carefully, replaces algorithmic brute force.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="Boyer-Moore vote over A A B C A B A: the count rises on a match, falls on a mismatch, and A survives" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Majority vote: mismatches cancel</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="52" y="59" text-anchor="end">vote</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="60" y="40" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="82" y="58.3" text-anchor="middle">A</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="104" y="40" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="126" y="58.3" text-anchor="middle">A</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="148" y="40" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="170" y="58.3" text-anchor="middle">B</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="192" y="40" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="214" y="58.3" text-anchor="middle">C</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="236" y="40" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="258" y="58.3" text-anchor="middle">A</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="280" y="40" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="302" y="58.3" text-anchor="middle">B</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="324" y="40" width="44" height="28" rx="3"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="346" y="58.3" text-anchor="middle">A</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="66" y="118" width="32" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="82" y="163" text-anchor="middle">1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="82" y="193" text-anchor="middle">A</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="110" y="90" width="32" height="56" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="126" y="163" text-anchor="middle">2</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="126" y="193" text-anchor="middle">A</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="154" y="118" width="32" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="170" y="163" text-anchor="middle">1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="170" y="193" text-anchor="middle">A</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="214" y="163" text-anchor="middle">0</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="214" y="193" text-anchor="middle">A</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="242" y="118" width="32" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="258" y="163" text-anchor="middle">1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="258" y="193" text-anchor="middle">A</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="302" y="163" text-anchor="middle">0</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="302" y="193" text-anchor="middle">A</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="330" y="118" width="32" height="28" rx="2"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="346" y="163" text-anchor="middle">1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="346" y="193" text-anchor="middle">A</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="60,146 368,146"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="52" y="163" text-anchor="end">count</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="52" y="193" text-anchor="end">holds</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="217" text-anchor="middle">A has 4 of 7 votes, so it cannot be fully cancelled.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="235" text-anchor="middle">Count 0: the next item becomes the candidate.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="250" text-anchor="middle">No majority guaranteed? Verify with a second pass.</text>
</svg>
```

**Key terms**

- **GCD (Greatest Common Divisor)** — `gcd(a, b) = gcd(b, a % b)`; O(log min(a, b)).
- **LCM (Least Common Multiple)** — `lcm(a, b) = a * b // gcd(a, b)`.
- **Sieve of Eratosthenes** — mark all multiples of primes up to N; remaining are prime. O(N log log N).
- **Modular exponentiation** — `pow(a, b, m)` in Python; O(log b).
- **Reservoir sampling** — pick K from a stream of unknown length; for the i-th item, keep it with probability K/i, replacing a random one of the K.
- **Boyer-Moore majority vote** — track a candidate and a count; cancel mismatches; the survivor is the candidate.
- **Matrix exponentiation** — raise a transformation matrix to N to compute the N-th term of a linear recurrence in O(log N).
- **Fast power** — `a^b = (a^(b/2))^2 * (a if b odd else 1)`; O(log b).
- **Happy Number** — cycle detection in the "sum of squares of digits" iteration.
- **Pow(x, n)** — iterative version; double the base and halve the exponent.
- **Excel column conversion** — base-26 with no zero; tricky off-by-one.
- **Random Pick with Weight** — prefix sum + binary search.

**Why interviewers ask this**

Three signals. (1) **Mathematical fluency** — these tricks aren't algorithmic in the standard sense; they require seeing the math behind the problem. Junior candidates apply brute force; senior candidates recognise the math shortcut. (2) **Reservoir sampling as a streaming-systems test** — this problem is the canonical "design a uniform sampler over a stream of unknown length" and shows up in real system design (e.g. sampling for telemetry, log sampling). (3) **Boyer-Moore as a tricky-but-clean test** — Majority Element is a LeetCode easy that hides a beautiful algorithm; recognising "track a candidate, cancel mismatches" in 30 seconds is the senior signal. The matrix exponentiation trick for Fibonacci is the staff-level extension — knowing it exists, even if you don't write it from scratch, signals breadth.

**Common confusions**

- "GCD requires a loop" — recursive is one line; iterative is also fine. Both O(log min(a, b)).
- "Sieve of Eratosthenes is O(N log N)" — it's O(N log log N); the difference matters for N = 10⁸.
- "`pow(a, b, m)` is Python-only" — Java has `BigInteger.modPow`; C++ needs manual implementation.
- "Reservoir sampling for K=1 is just 'flip a coin'" — it's "replace the current with probability 1/i"; the proof requires induction.
- "Boyer-Moore guarantees a majority" — only if one exists; if not, the survivor is meaningless. Always verify with a second pass.
- "Matrix exponentiation is exotic" — it's the canonical way to compute the N-th term of any linear recurrence in O(log N).

**What follows from this topic**

These tricks are the foundation of many specialised areas: GCD/LCM underpins number theory and cryptography; the Sieve generalises to segmented sieves for primes up to 10¹⁸; modular exponentiation underpins RSA and other crypto; reservoir sampling generalises to weighted reservoir sampling (A-Res, A-ExpJ algorithms); Boyer-Moore generalises to "find all elements appearing > N/3 times" (track two candidates); matrix exponentiation generalises to any linear recurrence (Tribonacci, Lucas, etc.). If you can recognise the math signal and reach for the right trick, you've earned the pattern.

### Recognition — signals that map to this pattern

Three families wearing one hat. Triage the prompt into maths, geometry, or streaming *first* — they share nothing except that none is a data-structure problem.

- **Keyword phrases — maths & number theory** — "divisible by", "greatest common divisor", "count the primes below `n`", "answer modulo `10⁹ + 7`", "`x` to the power `n`", "the `n`-th term of the recurrence", "trailing zeroes", "base-26". Each says the answer is an identity, not a scan: "modulo `10⁹ + 7`" means the true value overflows, so fold the mod through every multiply; "power `n`" with `n` up to `2³¹` means binary exponentiation; "`n`-th term of a linear recurrence" with huge `n` means matrix exponentiation.
- **Keyword phrases — geometry** — "points in the plane", "`(x, y)` coordinates", "collinear", "distance from the origin", "rectangles overlap", "inside the polygon", "convex hull", "rotate the matrix in place". These say the input is *positions*, so the tools are slope as a normalised fraction, cross product for orientation, and squared distance — never `√`, which costs precision and buys nothing when you only compare.
- **Keyword phrases — streaming & online** — "a stream of unknown length", "you cannot store all the elements", "`O(1)` extra space", "design a class supporting `add` and `query`", "at any point in time", "pick one uniformly at random", "appears more than `n/2` times". The data arrives once and leaves; you keep a fixed-size summary, not the input.
- **Input shape** — maths: one or two integers, or an array treated as *numbers* rather than as a sequence. Geometry: `[x, y]` pairs, or a matrix treated as a plane. Streaming: an iterator, a one-pass linked list, or a class API fed by repeated `add` calls.
- **Objective verbs** — "compute", "count", "reduce modulo", "determine whether it terminates"; "how many are collinear", "is it inside", "closest `k`"; "sample uniformly", "find the element appearing more than `n/2` times", "maintain the running median".
- **Constraint clues** — `n ≤ 10⁹` with a single answer expected ⇒ no loop over `n`; you need `O(log n)` or `O(√n)`. `n ≤ 10⁷` and "count primes" ⇒ sieve, `O(n log log n)`. Points `≤ 300` and "collinear" ⇒ pairwise `O(n²)` is intended. "Unknown length" or "`O(1)` space" ⇒ one pass, constant state.
- **Disambiguators** — *Number theory vs brute force*: ask "is `n` a **value** or a **length**?" A value up to `10⁹` cannot be iterated, so the answer must be an identity. *Boyer-Moore vs a hash-map count*: ask "am I promised strictly more than `n/2`?" Only that promise makes cancellation safe; `> n/3` needs two candidates, and "most frequent, no guarantee" needs a map or heap. *Reservoir vs shuffle-and-take*: ask "do I know the length up front?" If yes, index randomly in `O(1)`; reservoir only earns its keep when the length is unknown. *Geometry vs graph*: ask "are points joined by given edges or by distance?" Given edges ⇒ traversal; implicit distance ⇒ geometry, and any pair may matter. *Streaming median vs sorting*: ask "must I answer between insertions?" Interleaved queries ⇒ two heaps; one query at the end ⇒ just sort.
- **Anti-signals** — "find the missing number in `1..n`" looks like number theory but is index-as-hash or XOR. "Closest pair of points" at scale is divide and conquer. "Sum of the last `k` elements of a stream" is a sliding window, not reservoir sampling — reservoir is about *uniform choice*, not recency. And "top `k` of a stream" is a heap problem: the streaming *setting* does not by itself make it a streaming *trick*.

### Q1. Walk me through Boyer-Moore majority vote.

```python
def majority_element(nums):
    candidate, count = None, 0
    for x in nums:
        if count == 0:
            candidate = x
        count += 1 if x == candidate else -1
    return candidate
```

The algorithm: track a candidate and a count. For each element, increment count if matches, else decrement. When count hits zero, replace candidate with the current element. The survivor is the majority element (if one exists). O(N), O(1). Verify with a second pass if "majority exists" isn't guaranteed.

The intuition: pair each non-candidate with one candidate; both cancel out. If a true majority exists (> N/2 occurrences), it can't be fully cancelled — some must remain. The remaining candidate at the end is the majority.

### Q2. Walk me through reservoir sampling for K=1.

```python
import random

def reservoir_sample_one(stream):
    chosen = None
    for i, x in enumerate(stream, 1):  # 1-indexed
        if random.randint(1, i) == 1:  # keep with probability 1/i
            chosen = x
    return chosen
```

For each i-th item, replace the current chosen with probability `1/i`. After N items, each one has been chosen with probability exactly `1/N`. Proof: the i-th item is initially chosen with probability `1/i`; subsequently, it survives if none of the items (i+1)..N replace it. The probability it's *not* replaced by item j is `(j-1)/j`. So the survival probability is `(1/i) × (i/(i+1)) × ((i+1)/(i+2)) × ... × ((N-1)/N) = 1/N`. Each item has probability 1/N of being the final choice — uniform.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 232" role="img" aria-label="For four items, the chance of being chosen times the chance of surviving each later item is always one quarter" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Reservoir sampling: why it is uniform</text>
  <text x="100" y="42" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">item 1</text>
  <text x="158" y="42" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">item 2</text>
  <text x="216" y="42" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">item 3</text>
  <text x="274" y="42" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">item 4</text>
  <text x="316" y="42" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">at the end</text>
  <text x="14" y="68" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">item 1</text>
  <rect x="78" y="50" width="44" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="100.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="136" y="50" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="158.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1/2</text>
  <text x="129" y="67" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">x</text>
  <rect x="194" y="50" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="216.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2/3</text>
  <text x="187" y="67" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">x</text>
  <rect x="252" y="50" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="274.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3/4</text>
  <text x="245" y="67" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">x</text>
  <text x="316" y="68" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">= 1/4</text>
  <text x="14" y="102" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">item 2</text>
  <rect x="136" y="84" width="44" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="158.0" y="101.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1/2</text>
  <rect x="194" y="84" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="216.0" y="101.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2/3</text>
  <text x="187" y="101" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">x</text>
  <rect x="252" y="84" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="274.0" y="101.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3/4</text>
  <text x="245" y="101" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">x</text>
  <text x="316" y="102" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">= 1/4</text>
  <text x="14" y="136" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">item 3</text>
  <rect x="194" y="118" width="44" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="216.0" y="135.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1/3</text>
  <rect x="252" y="118" width="44" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="274.0" y="135.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3/4</text>
  <text x="245" y="135" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">x</text>
  <text x="316" y="136" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">= 1/4</text>
  <text x="14" y="170" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">item 4</text>
  <rect x="252" y="152" width="44" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="274.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1/4</text>
  <text x="316" y="170" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">= 1/4</text>
  <text x="200" y="206" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Highlighted: chosen on arrival, with chance 1/i.</text>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Then: not replaced by item j, with chance (j - 1)/j.</text>
</svg>
```

For K > 1, fill the reservoir with the first K items, then for the i-th item (i > K), replace a random one of the K with probability `K/i`.

### Q3. Walk me through Pow(x, n) — iterative fast power.

```python
def my_pow(x, n):
    if n < 0:
        x, n = 1 / x, -n
    result = 1.0
    while n > 0:
        if n & 1:  # n is odd
            result *= x
        x *= x  # square the base
        n >>= 1  # halve the exponent
    return result
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 236" role="img" aria-label="Halving 13 gives 13, 6, 3, 1; the result is multiplied only when n is odd" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Fast power: 3 to the 13th in 4 steps</text>
  <text x="40" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">n</text>
  <text x="110" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">odd?</text>
  <text x="200" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">base</text>
  <text x="310" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">result</text>
  <rect x="16" y="50" width="48" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="40.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">13</text>
  <text x="110" y="67" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">yes</text>
  <rect x="160" y="50" width="80" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="256" y="50" width="108" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="310.0" y="67.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="240.0,63.0 249.0,63.0"/>
  <path d="M256.0,63.0L249.0,67.0L249.0,59.0Z" fill="var(--accent)"/>
  <rect x="16" y="84" width="48" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="40.0" y="101.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <text x="110" y="101" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">no</text>
  <rect x="160" y="84" width="80" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="101.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">9</text>
  <rect x="256" y="84" width="108" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="310.0" y="101.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <rect x="16" y="118" width="48" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="40.0" y="135.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <text x="110" y="135" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">yes</text>
  <rect x="160" y="118" width="80" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="135.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">81</text>
  <rect x="256" y="118" width="108" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="310.0" y="135.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">243</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="240.0,131.0 249.0,131.0"/>
  <path d="M256.0,131.0L249.0,135.0L249.0,127.0Z" fill="var(--accent)"/>
  <rect x="16" y="152" width="48" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="40.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="110" y="169" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">yes</text>
  <rect x="160" y="152" width="80" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6,561</text>
  <rect x="256" y="152" width="108" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="310.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1,594,323</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="240.0,165.0 249.0,165.0"/>
  <path d="M256.0,165.0L249.0,169.0L249.0,161.0Z" fill="var(--accent)"/>
  <text x="200" y="206" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">13 is 1101 in binary: the 1 bits pick 3, 81 and 6,561.</text>
  <text x="200" y="223" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each step squares the base and halves n.</text>
</svg>
```

The trick: at each step, if the current exponent bit is 1, multiply into result; then square the base and halve the exponent. This computes `x^n` in O(log n) instead of O(n). Same idea underlies `pow(a, b, mod)` for modular exponentiation — just mod the result at each step.

### Q4. Walk me through Happy Number.

A number is "happy" if iterating "replace with sum of squares of digits" eventually reaches 1; else it enters a cycle. Use cycle detection (Floyd's or hash set).

```python
def is_happy(n):
    def next_num(x):
        return sum(int(d) ** 2 for d in str(x))
    slow, fast = n, next_num(n)
    while fast != 1 and slow != fast:
        slow = next_num(slow)
        fast = next_num(next_num(fast))
    return fast == 1
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 258" role="img" aria-label="19 reaches 1 in four steps, while 2 enters a cycle of eight numbers" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Happy Number: reach 1 or go round</text>
  <text x="14" y="40" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">19 is happy</text>
  <rect x="14" y="48" width="48" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="38.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">19</text>
  <rect x="88" y="48" width="48" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="112.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">82</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="62.0,62.0 81.0,62.0"/>
  <path d="M88.0,62.0L81.0,66.0L81.0,58.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="162" y="48" width="48" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="186.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">68</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="136.0,62.0 155.0,62.0"/>
  <path d="M162.0,62.0L155.0,66.0L155.0,58.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="236" y="48" width="48" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="260.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">100</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="210.0,62.0 229.0,62.0"/>
  <path d="M236.0,62.0L229.0,66.0L229.0,58.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="310" y="48" width="48" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="334.0" y="66.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="284.0,62.0 303.0,62.0"/>
  <path d="M310.0,62.0L303.0,66.0L303.0,58.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="14" y="104" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">2 is not</text>
  <rect x="14" y="114" width="48" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="38.0" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="62.0,128.0 81.0,128.0"/>
  <path d="M88.0,128.0L81.0,132.0L81.0,124.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="88" y="114" width="48" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="112.0" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="136.0,128.0 155.0,128.0"/>
  <path d="M162.0,128.0L155.0,132.0L155.0,124.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="162" y="114" width="48" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="186.0" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">16</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="210.0,128.0 229.0,128.0"/>
  <path d="M236.0,128.0L229.0,132.0L229.0,124.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="236" y="114" width="48" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="260.0" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">37</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="284.0,128.0 303.0,128.0"/>
  <path d="M310.0,128.0L303.0,132.0L303.0,124.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="310" y="114" width="48" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="334.0" y="132.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">58</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="334.0,142.0 334.0,171.0"/>
  <path d="M334.0,178.0L330.0,171.0L338.0,171.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="310" y="178" width="48" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="334.0" y="196.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">89</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="310.0,192.0 291.0,192.0"/>
  <path d="M284.0,192.0L291.0,188.0L291.0,196.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="236" y="178" width="48" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="260.0" y="196.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">145</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="236.0,192.0 217.0,192.0"/>
  <path d="M210.0,192.0L217.0,188.0L217.0,196.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="162" y="178" width="48" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="186.0" y="196.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">42</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="162.0,192.0 143.0,192.0"/>
  <path d="M136.0,192.0L143.0,188.0L143.0,196.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="88" y="178" width="48" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="112.0" y="196.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">20</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="112.0,178.0 112.0,149.0"/>
  <path d="M112.0,142.0L116.0,149.0L108.0,149.0Z" fill="var(--accent)"/>
  <text x="118" y="164" text-anchor="start" font-size="11.5" fill="var(--accent)">back to 4</text>
  <text x="200" y="230" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each arrow: replace a number by the sum of its squared digits.</text>
  <text x="200" y="247" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Slow and fast pointers meet on the lower path.</text>
</svg>
```

Floyd's cycle detection: if fast reaches 1, n is happy; if slow == fast (cycle), n is unhappy. O(log n) per `next_num` call, O(log n) iterations total (the cycle length for non-happy numbers is bounded).

### Q5. Senior interview angle: prove that reservoir sampling for K=1 gives uniform probability.

Claim: after processing N items, each item has been the final chosen with probability exactly 1/N.

Proof by induction on N. **Base case** N=1: the only item is chosen with probability 1 = 1/1. **Inductive step**: assume true for N. At step N+1, we keep the new item with probability 1/(N+1) and the previously chosen with probability N/(N+1). By induction, each of the first N items was the chosen at step N with probability 1/N. After step N+1, each is the chosen with probability `(1/N) × (N/(N+1)) = 1/(N+1)`. The new item is the chosen with probability `1/(N+1)`. So all N+1 items have probability 1/(N+1). QED.

The senior signal is writing the induction cleanly and recognising that the algorithm's elegance comes from this exact recurrence. For K > 1, the same induction shows each item is in the reservoir with probability K/N.
### Worked LeetCode mappings

**LeetCode 169, Majority Element** — return the element that appears more than `⌊n/2⌋` times; you may assume it always exists. Signals: the guarantee is *strictly* more than half, and the follow-up asks for `O(1)` space. Therefore: Boyer-Moore majority vote — the "> `n/2`" promise is exactly the precondition that makes pair-cancellation safe. Approach: hold a `candidate` and a `count`; on a match increment, on a mismatch decrement, and when `count` hits `0` adopt the current element. The survivor is the answer. `O(n)` time, `O(1)` space. Drop the guarantee and you must add a verification pass.

**LeetCode 50, Pow(x, n)** — compute `x` raised to `n`, with `n` as large as `2³¹ − 1` and possibly negative. Signals: `n` is a **value**, not a length, so the `O(n)` multiply loop is `≈ 2 × 10⁹` operations. Therefore: binary (fast) exponentiation off the identity `x^n = (x^(n/2))² × (x if n is odd)`. Approach: normalise a negative `n` to `x → 1/x, n → −n`, then walk the bits of `n` — multiply the running result by the base when the low bit is set, square the base, shift right. `O(log n)` time, `O(1)` space. The same skeleton with a `% m` after every multiply is modular exponentiation.

**LeetCode 382, Linked List Random Node** — return a uniformly random node value, given that the list may be very long and its length is not known in advance. Signals: "unknown length" plus "each value equally likely" plus a follow-up forbidding you to store the list. Therefore: reservoir sampling with `k = 1`. Approach: walk the list once; at the `i`-th node (1-indexed) replace the currently held value with probability `1/i`. The telescoping product `(1/i) × (i/(i+1)) × … × ((n−1)/n) = 1/n` gives uniformity. `O(n)` per call, `O(1)` space. Knowing the length instead makes this a one-line `randint` on an index — the reservoir is what you pay for *not* knowing.

**LeetCode 149, Max Points on a Line** — given up to 300 points in the plane, find the largest number lying on a single straight line. Signals: `(x, y)` coordinates and "collinear", with `n` small enough that `O(n²)` is welcome. Therefore: geometry — anchor on each point and group the others by the slope of the connecting segment. Approach: for each anchor, hash every other point by its slope reduced to a normalised integer pair `(dy/g, dx/g)` where `g = gcd(dy, dx)`, sign-normalised so `(1, 2)` and `(−1, −2)` collide; the biggest bucket plus the anchor is the answer for that anchor. `O(n²)` time, `O(n)` space. Use exact fractions, never a floating-point slope — `dy/dx` loses collinear pairs to rounding, and the vertical case divides by zero.

**Where the implementation lives** — the Algorithms primer's *Number Theory & Mathematical Algorithms*, *Computational Geometry Basics*, and *Randomized Algorithms & Selection* topics hold the commented reference implementations and complexity derivations.

---

## Advanced / Less Common

### Summary

**What this topic covers**

The patterns that show up at staff level or in HFT/quant-shop interviews — too niche to expect from every senior candidate but high-leverage when the signal appears. Recognition-first: know the name and the signal, but don't expect to implement from scratch unprepared. Twelve techniques: (1) **Segment Tree** — range queries with point updates (or range updates with lazy propagation); (2) **Fenwick Tree / BIT** — simpler than segment tree, prefix-sum range queries with point updates; (3) **Sparse Table** — O(1) range-min query on immutable arrays; (4) **Suffix Array / Suffix Automaton** — substring problems at scale; (5) **KMP / Z-algorithm / Rabin-Karp** — pattern matching in strings; (6) **Tarjan's / Kosaraju's** — strongly connected components; (7) **Tarjan's bridges and articulation points** — graph connectivity; (8) **Heavy-Light Decomposition** — path queries on trees; (9) **Mo's algorithm** — offline range queries; (10) **Convex hull** — computational geometry; (11) **Line sweep with BST** — overlapping rectangles, skyline; (12) **Manacher's algorithm** — all palindromic substrings in O(N). The 5 questions cover Segment Tree vs Fenwick Tree, KMP, Tarjan's SCC, Skyline as a line-sweep test, and the senior-level "when do you reach for advanced data structures".

**Mental model**

These are the **specialised tools** for problems that don't fit the standard 23-pattern taxonomy. Each one is the right answer for a small but well-defined class of problems: segment tree for "many range queries + point updates on mutable arrays"; Fenwick tree for "prefix-sum-style range queries + point updates" (simpler when the operation supports inverse, e.g. addition); sparse table for "many range queries on immutable arrays" (O(1) per query after O(N log N) preprocessing); KMP for "find pattern in text with O(N + M) instead of O(N × M)"; Tarjan's SCC for "find strongly connected components in directed graphs" (used in 2-SAT, condensation graphs); convex hull for computational geometry. The mental shift is **recognition over implementation**: senior candidates know the name of the right tool, the signal that calls for it, and the complexity, even if they couldn't write it from scratch in 20 minutes. Naming the tool out loud — "this is a segment tree problem because we have range-sum queries and point updates" — is the staff-level signal. Implementing it is the bonus. For interviews, the canonical advice is: if you've seen the problem family before, write the template from memory; if you haven't, articulate the choice of tool and ask the interviewer if a black-box implementation is acceptable.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 256" role="img" aria-label="Segment tree over eight items: a sum of indices 1 to 6 is answered by four nodes" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Segment tree: a range from few nodes</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="19" y="36" width="362" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="54.5" text-anchor="middle">24</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="19" y="80" width="178" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="108" y="98.5" text-anchor="middle">10</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="19" y="124" width="86" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="62" y="142.5" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="19" y="168" width="40" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="39" y="186.5" text-anchor="middle">2</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="65" y="168" width="40" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="85" y="186.5" text-anchor="middle">1</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="39,152 39,168"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="85,152 85,168"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="111" y="124" width="86" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="154" y="142.5" text-anchor="middle">7</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="111" y="168" width="40" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="131" y="186.5" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="157" y="168" width="40" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="177" y="186.5" text-anchor="middle">4</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="131,152 131,168"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="177,152 177,168"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="62,108 62,124"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="154,108 154,124"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="203" y="80" width="178" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="292" y="98.5" text-anchor="middle">14</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="203" y="124" width="86" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="246" y="142.5" text-anchor="middle">6</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="203" y="168" width="40" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="223" y="186.5" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="249" y="168" width="40" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="269" y="186.5" text-anchor="middle">5</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="223,152 223,168"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="269,152 269,168"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="295" y="124" width="86" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="338" y="142.5" text-anchor="middle">8</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="295" y="168" width="40" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="315" y="186.5" text-anchor="middle">2</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="341" y="168" width="40" height="28" rx="4"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="361" y="186.5" text-anchor="middle">6</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="315,152 315,168"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="361,152 361,168"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="246,108 246,124"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="338,108 338,124"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="108,64 108,80"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="292,64 292,80"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="39" y="211" text-anchor="middle">0</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="85" y="211" text-anchor="middle">1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="131" y="211" text-anchor="middle">2</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="177" y="211" text-anchor="middle">3</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="223" y="211" text-anchor="middle">4</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="269" y="211" text-anchor="middle">5</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="315" y="211" text-anchor="middle">6</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="361" y="211" text-anchor="middle">7</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="65,216 65,221 335,221 335,216"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="200" y="236" text-anchor="middle">sum of 1 to 6 = 1 + 7 + 6 + 2 = 16</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="252" text-anchor="middle">A point update touches one node per level: O(log N).</text>
</svg>
```

**Key terms**

- **Segment tree** — binary tree over array intervals; supports range queries + point updates in O(log N). With lazy propagation, also range updates.
- **Fenwick tree (BIT, Binary Indexed Tree)** — simpler than segment tree, supports prefix-style range queries + point updates. O(log N) per op.
- **Sparse table** — O(1) range query (min, max, GCD) on immutable arrays after O(N log N) preprocessing.
- **KMP (Knuth-Morris-Pratt)** — pattern matching in O(N + M); uses a failure function (longest proper prefix that's also suffix).
- **Z-algorithm** — alternative pattern matching; O(N + M); computes longest prefix-match-length array.
- **Rabin-Karp** — rolling hash for pattern matching; O(N + M) expected; useful for "find all occurrences of multiple patterns".
- **Tarjan's SCC** — strongly connected components in directed graphs; O(V + E).
- **Kosaraju's SCC** — two DFS passes (forward + reverse graph); also O(V + E).
- **Bridges and articulation points** — Tarjan's variant for finding "critical" edges and vertices.
- **Heavy-Light Decomposition** — decompose a tree into chains; supports path queries in O(log² N).
- **Mo's algorithm** — offline range queries; sort by block then by right; O((N + Q) × √N).
- **Convex hull** — smallest convex polygon containing all points; Graham scan or Andrew's monotone chain in O(N log N).
- **Manacher's algorithm** — all palindromic substrings in O(N); avoids the O(N²) of expand-from-center.

**Why interviewers ask this**

Three signals. (1) **Recognition vocabulary** — at staff level, interviewers test whether you can name the right tool for the problem even if you can't implement it in 20 minutes. Saying "this is a segment tree problem with lazy propagation" earns credit; struggling to derive segment tree from scratch loses time. (2) **Range Sum Query - Mutable** is the canonical Fenwick tree problem; recognising it should be reflex. (3) **String matching at scale** — for "find all occurrences" problems, junior candidates write O(N × M) brute force; senior candidates name KMP / Z-algorithm / Rabin-Karp and discuss the tradeoff (KMP for single pattern, Rabin-Karp for multiple patterns or substring hashing). The Skyline Problem is the canonical line-sweep + heap test; recognising the decomposition (events + heap of active heights) is staff-level.

**Common confusions**

- "Segment tree and Fenwick tree are interchangeable" — Fenwick is simpler but only supports prefix-style range queries; segment tree handles arbitrary range operations.
- "KMP is too complex to bother with" — for "find all occurrences" interview problems, KMP or Z-algorithm is expected at senior+; brute force is a downgrade.
- "Sparse table replaces segment tree" — only for immutable arrays; mutable needs segment tree.
- "Convex hull is computational geometry, not algorithms" — interview problems do show up (Erect the Fence, Outermost Points).
- "Mo's algorithm is too obscure" — for offline range-query problems with no fast update, it's the only O((N+Q)√N) option; rare but distinctive.
- "I should implement everything from scratch" — at staff level, naming the tool and gesturing at the complexity is enough for many; full implementation only if the interviewer pushes.

**What follows from this topic**

These tools connect to many specialised problem families: segment trees underpin **count of smaller numbers after self**, **range sum query - mutable**, **range increment + range sum** (with lazy propagation); Fenwick trees underpin **count inversions** via merge sort or BIT; KMP underpins **find substring without built-ins**; Tarjan's SCC underpins **2-SAT** and **condensation graph** problems; line sweep underpins **skyline**, **rectangle area union**, **overlapping rectangles**. The Less Common section is recognition-only — don't drill these to mastery, drill them to recognition. If you can name the tool from the signal and articulate the complexity, you've earned the pattern.

### Recognition — signals that map to this pattern

- **Keyword phrases** — "update the value at index `i`" appearing *alongside* "sum / min over the range `[l, r]`" is the loudest signal here: interleaved point updates and range queries kill prefix sums (`O(n)` to rebuild per update) and kill recomputation (`O(n)` per query), leaving a segment tree or Fenwick tree. "Find **all** occurrences of the pattern" says string-matching automaton (KMP / Z / Rabin-Karp) — it implies you must not restart the scan at every offset. "Every node can reach every other node" is the definition of a strongly connected component → Tarjan's or Kosaraju's. "Critical connection" / "removing this edge disconnects the network" is bridges, the lowlink variant. "The array does not change" plus `q` queries is sparse table. "All queries are given up front" is the word *offline*, which is Mo's algorithm.
- **Input shape** — a mutable array plus a *stream of operations* rather than one array and one answer (usually a class API with `update` and `query` methods); a long text and a long pattern; a **directed** graph where the question treats cycles as single units; segments given as `[left, right, height]` triples that overlap arbitrarily; a tree with queries on node-to-node paths (heavy-light); a raw point cloud in the plane (convex hull).
- **Objective verbs** — "support", "design a structure that", "handle `q` operations", "count pairs `(i, j)` with `i < j` and `nums[i] > nums[j]`", "find all occurrences", "return the outline / silhouette", "group the mutually reachable nodes", "count distinct values in every range".
- **Constraint clues** — `n, q ≤ 10⁵` with *both* updates and queries → target `O((n + q) log n)` → segment tree or BIT. Immutable array, `q ≤ 10⁶` → you need `O(1)` per query → sparse table. `|text|, |pattern| ≤ 10⁶` → `O(n + m)`, so KMP rather than `O(n × m)`. Offline queries, no updates, `n ≤ 10⁵` → `O((n + q)√n)` Mo's is the intended budget. The meta-signal: if the obvious nested-loop solution is ~10¹⁰ operations at the stated bounds and no greedy, prefix or two-pointer trick collapses it, that gap *is* the hint that a specialised structure is intended.
- **Disambiguators** — **Fenwick vs segment tree**: does the combine operation have an inverse? Sum does (`+` / `-`), so the BIT's prefix trick works and you write ~15 lines; min and max don't, so you need the full segment tree. **Sparse table vs segment tree**: does the array ever change? The sparse table answers in `O(1)` by overlapping two power-of-two blocks, which is only valid for idempotent operations on frozen data — a single update invalidates `O(n log n)` precomputed cells. **Prefix sum vs Fenwick**: are there any updates at all? No updates → plain prefix array, `O(1)` query, zero cleverness. **Tarjan's SCC vs Union Find**: is the graph directed? Union Find merges undirected connectivity only; mutual reachability under direction needs DFS lowlink. **Line sweep + heap vs monotonic stack**: do the intervals overlap arbitrarily (sweep events, heap of active heights) or sit on consecutive columns (monotonic stack)?
- **Anti-signals** — range sums on an array that never changes look like a BIT problem but are just prefix sums; reaching for the tree is a downgrade, not a flex. A substring search with `n ≤ 10³` wants the built-in or the naive loop — naming KMP is fine, implementing it burns the window. Undirected "are these connected" is Union Find, not SCC. "Kth largest from a stream" is a heap, not an order-statistic tree. Counting palindromic substrings at `n ≤ 10³` is expand-from-centre `O(n²)`; Manacher only earns its complexity at `n ≥ 10⁵`. And a 2D grid that merely *looks* geometric is usually BFS/DFS, not convex hull.

### Q1. When do you reach for Segment Tree vs Fenwick Tree vs Sparse Table?

**Segment tree**: mutable array + general range operations (range sum, range min, range max, range GCD; with lazy propagation, also range updates). O(log N) per query and update. Most flexible, most code.

**Fenwick tree (BIT)**: mutable array + prefix-sum-style range queries (range sum where the operation has an inverse). Simpler code than segment tree, similar performance. Doesn't generalise to range min/max because those don't have inverses.

**Sparse table**: *immutable* array + range queries on operations that satisfy `f(a, b) = f(f(a, b'), f(b'', b))` for any decomposition (idempotent operations: min, max, GCD). O(N log N) preprocessing, O(1) per query. Best for many queries on static data.

The decision: mutable → segment tree or BIT (BIT if sum-only); immutable + many queries → sparse table; immutable + few queries → prefix sum is enough.

### Q2. Walk me through KMP at a high level.

Goal: find pattern P in text T in O(|T| + |P|) instead of brute-force O(|T| × |P|). The key idea: when a mismatch occurs at position i in T and position j in P, instead of restarting at i+1, use the **failure function** of P to skip — `fail[j-1]` = length of longest proper prefix of `P[:j]` that's also a suffix. So you can resume matching from `fail[j-1]` in P without backtracking in T.

```python
def kmp_search(text, pattern):
    # Build failure function
    m = len(pattern)
    fail = [0] * m
    k = 0
    for i in range(1, m):
        while k > 0 and pattern[k] != pattern[i]:
            k = fail[k - 1]
        if pattern[k] == pattern[i]:
            k += 1
        fail[i] = k
    # Search
    n = len(text)
    j = 0
    result = []
    for i in range(n):
        while j > 0 and pattern[j] != text[i]:
            j = fail[j - 1]
        if pattern[j] == text[i]:
            j += 1
        if j == m:
            result.append(i - m + 1)
            j = fail[j - 1]
    return result
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 244" role="img" aria-label="After a mismatch at text index 4 the pattern moves right by two and its first two letters are already matched" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">KMP: shift the pattern, keep the text index</text>
  <text x="97.0" y="40" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <text x="139.0" y="40" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="181.0" y="40" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="223.0" y="40" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="265.0" y="40" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">4</text>
  <text x="307.0" y="40" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">5</text>
  <text x="349.0" y="40" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <text x="12" y="65" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">text</text>
  <rect x="76" y="48" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="97.0" y="65.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="118" y="48" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="139.0" y="65.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="160" y="48" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="181.0" y="65.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="202" y="48" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="223.0" y="65.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="244" y="48" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="265.0" y="65.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="286" y="48" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="307.0" y="65.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="328" y="48" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="349.0" y="65.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="12" y="103" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">pattern</text>
  <rect x="76" y="86" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="97.0" y="103.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="118" y="86" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="139.0" y="103.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="160" y="86" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="181.0" y="103.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="202" y="86" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="223.0" y="103.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="244" y="86" width="42" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="265.0" y="103.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="294" y="103" text-anchor="start" font-size="11.5" fill="var(--accent)">mismatch</text>
  <text x="12" y="163" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">shifted</text>
  <rect x="160" y="146" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="181.0" y="163.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="202" y="146" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="223.0" y="163.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="244" y="146" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="265.0" y="163.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="286" y="146" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="307.0" y="163.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="328" y="146" width="42" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="349.0" y="163.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">C</text>
  <text x="202.0" y="188" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">known match</text>
  <text x="248" y="188" text-anchor="start" font-size="11.5" fill="var(--accent)">resume here</text>
  <text x="200" y="136" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The matched ABAB ends in AB and starts with AB: length 2.</text>
  <text x="200" y="216" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The text index stays at 4. Only the pattern index drops,</text>
  <text x="200" y="232" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">from 4 to 2, so no text is read again from earlier.</text>
</svg>
```

O(|T| + |P|). At staff level, knowing the algorithm exists and the complexity is enough; implementing from scratch in 20 minutes is bonus.

### Q3. Walk me through Skyline Problem (line sweep + heap).

Each building is `[left, right, height]`. The skyline is the set of (x, y) key points where the height changes. Approach: decompose each building into two events (left edge: building starts; right edge: building ends); sort events; sweep left-to-right; maintain a max-heap of active heights; whenever the max height changes, record the key point.

```python
import heapq

def get_skyline(buildings):
    events = []
    for L, R, H in buildings:
        events.append((L, -H, R))  # start: negative H so taller comes first at same x
        events.append((R, 0, 0))    # end marker
    events.sort()
    result = []
    heap = [(0, float('inf'))]  # (negated height, end)
    for x, neg_h, R in events:
        if neg_h != 0:  # start event
            heapq.heappush(heap, (neg_h, R))
        # Pop expired
        while heap[0][1] <= x:
            heapq.heappop(heap)
        cur_height = -heap[0][0]
        if not result or result[-1][1] != cur_height:
            result.append([x, cur_height])
    return result
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 252" role="img" aria-label="Five overlapping buildings with the outline of their tallest heights and seven key points" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Skyline: record where the max height changes</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="52.0,194.0 52.0,104.0 150.0,104.0 150.0,194.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="66.0,194.0 66.0,59.0 122.0,59.0 122.0,194.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="94.0,194.0 94.0,86.0 192.0,86.0 192.0,194.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="234.0,194.0 234.0,104.0 304.0,104.0 304.0,194.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="290.0,194.0 290.0,122.0 360.0,122.0 360.0,194.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="24.0,194.0 374.0,194.0"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="52.0,194.0 52.0,104.0 66.0,104.0 66.0,59.0 122.0,59.0 122.0,86.0 192.0,86.0 192.0,194.0 234.0,194.0 234.0,104.0 304.0,104.0 304.0,122.0 360.0,122.0 360.0,194.0"/>
  <circle cx="52" cy="104" r="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="52" y="210" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <circle cx="66" cy="59" r="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="66" y="210" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <circle cx="122" cy="86" r="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="122" y="210" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">7</text>
  <circle cx="192" cy="194" r="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="192" y="210" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">12</text>
  <circle cx="234" cy="104" r="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="234" y="210" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">15</text>
  <circle cx="304" cy="122" r="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="304" y="210" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">20</text>
  <circle cx="360" cy="194" r="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="360" y="210" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">24</text>
  <text x="94" y="51" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">15</text>
  <text x="157.0" y="78" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">12</text>
  <text x="269.0" y="96" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">10</text>
  <text x="332" y="114" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">8</text>
  <text x="37" y="108" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">10</text>
  <text x="200" y="230" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Dashed: buildings. Solid: the largest height in the heap.</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Dots: the key points, with x below and height above.</text>
</svg>
```

The heap tracks currently-active buildings (each with its end coordinate for lazy expiration). At each event, lazily expire any building whose end has passed; the new max height is the heap's top. O(N log N) for N buildings.

### Q4. Walk me through Tarjan's SCC at a high level.

Find strongly connected components in a directed graph (a set of nodes where every pair is mutually reachable). Tarjan's uses a single DFS with two indices per node: `index` (discovery time) and `lowlink` (lowest index reachable from this subtree, considering back-edges to nodes on the current stack). When `lowlink == index` for a node, it's the root of an SCC; pop the stack until reaching it.

```python
def tarjan_scc(graph):
    index_counter = [0]
    stack = []
    lowlinks = {}
    index = {}
    on_stack = {}
    result = []
    def strongconnect(v):
        index[v] = lowlinks[v] = index_counter[0]
        index_counter[0] += 1
        stack.append(v)
        on_stack[v] = True
        for w in graph.get(v, []):
            if w not in index:
                strongconnect(w)
                lowlinks[v] = min(lowlinks[v], lowlinks[w])
            elif on_stack.get(w):
                lowlinks[v] = min(lowlinks[v], index[w])
        if lowlinks[v] == index[v]:
            scc = []
            while True:
                w = stack.pop()
                on_stack[w] = False
                scc.append(w)
                if w == v: break
            result.append(scc)
    for v in graph:
        if v not in index:
            strongconnect(v)
    return result
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="Nodes 0, 1 and 2 share lowlink 0 and nodes 3 and 4 share lowlink 3, giving two components" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Tarjan: index and lowlink find the roots</text>
  <rect x="14" y="34" width="190" height="164" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <rect x="222" y="34" width="164" height="164" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="69.0,74.0 128.0,74.0"/>
  <path d="M135.0,74.0L128.0,78.0L128.0,70.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="142.0,86.7 113.7,131.4"/>
  <path d="M110.0,137.3L110.4,129.3L117.1,133.5Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="94.0,137.3 65.7,92.6"/>
  <path d="M62.0,86.7L69.1,90.5L62.4,94.7Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="165.0,74.0 242.0,74.0"/>
  <path d="M249.0,74.0L242.0,78.0L242.0,70.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="278.0,68.0 323.0,68.0"/>
  <path d="M330.0,68.0L323.0,72.0L323.0,64.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="330.0,81.0 285.0,81.0"/>
  <path d="M278.0,81.0L285.0,77.0L285.0,85.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="54" cy="74" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="54" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <circle cx="150" cy="74" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="150" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="102" cy="150" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="102" y="154.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="264" cy="74" r="15" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="264" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <circle cx="344" cy="74" r="15" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="344" y="78.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">4</text>
  <text x="54" y="106" text-anchor="middle" font-size="11.5" fill="var(--accent)">0 / 0</text>
  <text x="166" y="106" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1 / 0</text>
  <text x="102" y="182" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2 / 0</text>
  <text x="264" y="106" text-anchor="middle" font-size="11.5" fill="var(--accent)">3 / 3</text>
  <text x="344" y="106" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4 / 3</text>
  <text x="304" y="150" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">index / lowlink</text>
  <text x="304" y="166" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">under each node</text>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Highlighted: lowlink equals index, so the node is a root.</text>
  <text x="200" y="239" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Popping the stack down to it gives one component.</text>
</svg>
```

O(V + E). Used for 2-SAT and condensation graphs. Knowing the name and signal is enough for most senior interviews.

### Q5. Senior interview angle: when do you reach for an advanced data structure vs telling the interviewer you'd "use a segment tree" without implementing it?

The honest senior answer: at staff level, recognising the right tool and articulating the complexity is often more valuable than implementing from scratch. If the interviewer's goal is "design a system that handles range-sum queries on a mutable array with billions of updates", they want the right data structure and the right complexity bounds, not a 50-line implementation. If the goal is "implement Range Sum Query Mutable in this code window", they want the implementation.

The signal: if the problem is in the "implementation" category (a single function, 20-30 lines), implement. If it's in the "design" category (a system, many components), articulate the choice and the complexity. The phrase "I'd reach for a segment tree here because we need range updates and point queries, both O(log N); the implementation is about 50 lines so I'll sketch the structure and we can fill in details if needed" is the right register.

### Worked LeetCode mappings

**LeetCode 28, Find the Index of the First Occurrence in a String** — return the index of the first occurrence of `needle` in `haystack`, or `-1`. Signals: a text plus a pattern, and the verb "occurrence". At the stated bounds the naive `O(n × m)` scan passes, so the recognition drill here is the *upgrade*, not the answer: say "naive is `O(n × m)`; KMP builds a failure function so the text pointer never backtracks, giving `O(n + m)` time and `O(m)` space", then implement whichever the interviewer wants. This is the cheapest problem on which to rehearse the KMP template from Q2.

**LeetCode 307, Range Sum Query - Mutable** — support `update(index, val)` and `sumRange(left, right)` on the same array. Signals: it is a *class*, not a function, and the two methods are interleaved point update + range aggregate. That kills both naive options — a prefix array is `O(1)` to query but `O(n)` to update; a raw loop is `O(1)` to update but `O(n)` to query. Sum has an inverse, so the disambiguator says Fenwick tree: `O(log n)` for both operations, ~15 lines. A segment tree is equally correct and is what you would reach for if the query were range-min instead.

**LeetCode 315, Count of Smaller Numbers After Self** — for each `i`, count the `j > i` with `nums[j] < nums[i]`. Signals: "count pairs" constrained on *two* orderings at once (index order and value order), with `n ≤ 10⁵` making the `O(n²)` double loop ~10¹⁰ operations. Two simultaneous orderings is the BIT signature: sweep right-to-left, query the tree for how many already-inserted values are smaller than `nums[i]`, then insert `nums[i]` (coordinate-compressed). `O(n log n)` time, `O(n)` space. Merge sort with inversion counting is the equivalent divide-and-conquer answer and is worth naming as the alternative.

**LeetCode 218, The Skyline Problem** — return the key points of the silhouette formed by overlapping buildings. Signals: intervals carrying a height, overlapping arbitrarily, and an answer that only changes where the maximum over the *currently active* set changes. Therefore: line sweep over start/end events plus a max-heap of active heights with lazy expiry, exactly the decomposition in Q3. `O(n log n)` time, `O(n)` space. Run the anti-signal check out loud: this is *not* LeetCode 84's monotonic stack, because the buildings overlap freely instead of sitting on consecutive columns.

**Where the implementation lives** — the Algorithms primer's *String Algorithms* topic has the commented reference implementation and complexity derivation for KMP and Z-algorithm, *Prefix Sums, Difference Arrays & Range Techniques* covers Fenwick and segment trees, and *Advanced Graph Algorithms* covers Tarjan's SCC and bridges.

---

## Complexity & Edge Cases

### Summary

**What this topic covers**

The discipline of **complexity analysis** and the universal interviewer favourite — **edge cases**. The complexity cheat sheet maps N to the acceptable complexity class: N ≤ 12 → O(N!); N ≤ 20 → O(2^N · N); N ≤ 100 → O(N⁴); N ≤ 500 → O(N³); N ≤ 5,000 → O(N²); N ≤ 10⁵ → O(N log N); N ≤ 10⁶ → O(N); N ≤ 10⁸ → O(log N) or O(1). Plus the data-structure-operation table (array, linked list, hash, BST, heap, trie). And the comprehensive edge-case checklist: empty input, single element, all same elements, already sorted, negative numbers, zeros, integer overflow, linked-list edge cases, tree edge cases, graph edge cases, string edge cases, off-by-one, mutating while iterating, recursion depth. The 6 questions cover the cheat sheet, the data-structure table, integer overflow handling, the "first edge cases to check" discipline, recursion depth in Python, and the senior-level "narrate edge cases out loud as you code" practice.

**Mental model**

Complexity analysis and edge cases are the two **non-algorithmic** disciplines that separate working code from correct code. Complexity analysis is the constraint scan: read N, derive the acceptable complexity, pick a pattern that hits it. The N-to-complexity mapping is reflex for senior candidates — N = 10⁵ → O(N log N) target; N = 10⁶ → O(N); N = 20 → bitmask DP is fine. Without this calibration, you write the wrong-complexity solution and run out of time. Edge cases are the other side of the discipline: every algorithm has degenerate inputs that expose bugs (empty input, single element, all-same elements, already sorted, negative numbers, zeros), and senior candidates **enumerate them at the start of the problem**, not at the end when the tests fail. The mental shift is "edge cases aren't an afterthought — they're part of the requirements". Stating "I'll handle empty input as returning 0; single element as returning that element; the rest is the main algorithm" before writing code is the senior tell. The other recurring concerns are **integer overflow** (Java/C++ specific, Python is safe; the canonical fix is `mid = left + (right - left) // 2` for binary search), **recursion depth** (Python defaults to 1000; for deep trees or DFS on large graphs, switch to iterative), and **mutation during iteration** (Python's `list` and `dict` raise errors; iterate a copy or use indices).

**Key terms**

- **Complexity cheat sheet** — N-to-complexity mapping: N ≤ 12 (N!), N ≤ 20 (2^N), N ≤ 100 (N⁴), N ≤ 500 (N³), N ≤ 5,000 (N²), N ≤ 10⁵ (N log N), N ≤ 10⁶ (N), N ≤ 10⁸ (log N / 1).
- **Data structure ops** — array O(1) access / O(N) search; linked list O(N) access / O(1) insert at head; hash O(1) avg; BST O(log N) balanced; heap O(log N) push/pop, O(1) peek; trie O(L) per op.
- **Comparison sort lower bound** — Ω(N log N); counting / radix sort O(N) when values bounded.
- **First edge cases** — empty input (`[]`, `""`, `None`); single element; all same; already sorted / reverse sorted; negative numbers; zeros.
- **Linked list edge cases** — empty, single node, two nodes, even/odd length, cycle starts at head.
- **Tree edge cases** — empty, single node, skewed (linked-list shape), perfect.
- **Graph edge cases** — disconnected, self-loops, multi-edges, single node, cycle.
- **String edge cases** — Unicode, case sensitivity, whitespace, empty.
- **Off-by-one** — `range(n)` vs `range(n+1)`, `<` vs `<=`, inclusive vs exclusive bounds.
- **Integer overflow** — `mid = (left + right) // 2` overflows in Java/C++; use `left + (right - left) // 2`. Python is safe.
- **Recursion depth** — Python default 1000; use `sys.setrecursionlimit(10**6)` or iterative for deep DFS.
- **Mutating while iterating** — Python `list` iteration breaks; iterate a copy or use indices.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="The same seven nodes as a perfect tree of depth 3 and as a skewed chain of depth 7" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Same 7 nodes, very different depth</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="110" y="48" text-anchor="middle">Perfect</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="300" y="48" text-anchor="middle">Skewed</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="103,81.1 72,112.9"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="117,81.1 148,112.9"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="60.2,128.8 44.8,157.2"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="69.8,128.8 85.2,157.2"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="150.2,128.8 134.8,157.2"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="159.8,128.8 175.2,157.2"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="110" cy="74" r="10"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="65" cy="120" r="10"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="155" cy="120" r="10"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="40" cy="166" r="10"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="90" cy="166" r="10"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="130" cy="166" r="10"/>
  <circle fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" cx="180" cy="166" r="10"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="246.4,76.4 252.6,82.6"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="265.4,95.4 271.6,101.6"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="284.4,114.4 290.6,120.6"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="303.4,133.4 309.6,139.6"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="322.4,152.4 328.6,158.6"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="341.4,171.4 347.6,177.6"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="240" cy="70" r="9"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="259" cy="89" r="9"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="278" cy="108" r="9"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="297" cy="127" r="9"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="316" cy="146" r="9"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="335" cy="165" r="9"/>
  <circle fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" cx="354" cy="184" r="9"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="110" y="206" text-anchor="middle">depth log N</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="300" y="206" text-anchor="middle">depth N</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="210,40 210,212"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="230" text-anchor="middle">Python stops at about 1000 nested calls, so a long</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="245" text-anchor="middle">chain breaks recursion that a full tree survives.</text>
</svg>
```

**Why interviewers ask this**

Three signals. (1) **Complexity discipline as a pre-coding check** — senior candidates state the target complexity *before* writing code, derived from N. Junior candidates write code first and discover it's too slow. The "scan constraints, derive target, pick pattern" sequence is the senior tell. (2) **Edge case enumeration upfront** — narrating "I'll handle empty, single element, duplicates first, then the main algorithm" earns credit even before you write a line. Junior candidates skip this and discover edge cases via failing tests. (3) **Integer overflow awareness in Java/C++** — for Java/C++/Rust interviews, the binary-search `(left + right) // 2` overflow is a classic trap. Knowing the `left + (right - left) // 2` fix is the language-specific senior signal. For Python, no overflow, but knowing the trick exists shows breadth.

**Common confusions**

- "Complexity is hard to derive — I'll just submit and see" — interviewers want you to state it before coding; submitting blind is a downgrade.
- "Edge cases are the testing team's job" — they're yours, in interviews. Enumerate them at the start.
- "Python doesn't have overflow, so I don't need to worry" — true for Python, but if you say "I'd use `left + (right - left) // 2` in Java/C++ to avoid overflow", you signal breadth.
- "Recursion depth is fine for typical problems" — for trees of depth 10,000+ or graphs with deep DFS, Python's default of 1000 stack frames bites. Use iterative or `sys.setrecursionlimit`.
- "Mutating while iterating is fine in Python" — it raises `RuntimeError: dictionary changed size during iteration` for dicts and gives subtle bugs for lists. Iterate a copy: `for x in list(items):`.
- "Empty input edge case is trivial" — until your O(N) loop tries to access `nums[0]` and crashes.

**What follows from this topic**

Complexity and edge cases are the meta-disciplines that apply to every pattern in this primer. They're what the interviewer is *implicitly* grading on every problem — not just "does the code work" but "does the candidate scan constraints, derive target complexity, enumerate edge cases, narrate the analysis". If you internalise the cheat sheet and the edge-case checklist, every problem becomes easier because you've front-loaded the analysis. And the senior interview signal — narrate constraints, complexity, edge cases all out loud — is what separates "writes working code" from "thinks like a staff engineer".

### Complexity by pattern — the reference table

Every pattern in this primer with the complexity you should be able to state without thinking, and — the part that actually matters — the one sentence that *justifies* it. Interviewers rarely ask "what's the complexity"; they ask "why", and the third column is the answer.

| Pattern | Time | Space | What drives it |
|---|---|---|---|
| Arrays & hashing | `O(n)` | `O(n)` | One pass, each lookup and insert `O(1)` average |
| Two pointers | `O(n)` | `O(1)` | The two pointers only ever move toward each other, so at most `n` total moves |
| Two pointers after sorting | `O(n log n)` | `O(1)` or `O(n)` | The sort dominates; the scan itself is linear |
| Sliding window | `O(n)` amortised | `O(k)` | Each element enters the window once and leaves once — `2n` operations, not `n²` |
| Prefix sum (build then query) | `O(n)` build, `O(1)` query | `O(n)` | One cumulative pass; each query is a single subtraction |
| Difference array | `O(1)` per update, `O(n)` finalise | `O(n)` | Updates touch two cells; one sweep materialises them all |
| Monotonic stack | `O(n)` amortised | `O(n)` | Each index is pushed exactly once and popped at most once |
| Monotonic deque | `O(n)` amortised | `O(k)` | Same push-once/pop-once argument, plus one eviction per element from the front |
| Binary search | `O(log n)` | `O(1)` | Each comparison halves the candidate interval |
| Binary search on the answer | `O(n log R)` | `O(1)` | `log R` iterations over the value range, each running an `O(n)` feasibility check |
| Linked-list pointer work | `O(n)` | `O(1)` | One traversal, pointers rewired in place |
| Floyd's cycle detection | `O(n)` | `O(1)` | Fast pointer closes the gap by one node per step inside the loop |
| Tree DFS / BFS | `O(n)` | `O(h)` / `O(w)` | Every node visited once; space is the recursion depth `h` or the widest level `w` |
| Balanced BST operations | `O(log n)` | `O(1)` | Height is `log n`; degenerate trees are `O(n)` |
| Graph BFS / DFS | `O(V + E)` | `O(V)` | One visit per node plus one look at each edge |
| Topological sort (Kahn) | `O(V + E)` | `O(V)` | Each node enqueued once when its in-degree hits zero |
| Dijkstra (binary heap) | `O((V + E) log V)` | `O(V)` | Each edge can push once; each pop costs `log V` |
| Bellman-Ford | `O(V·E)` | `O(V)` | `V − 1` rounds, each relaxing every edge |
| Floyd-Warshall | `O(V³)` | `O(V²)` | Triple loop over intermediate, source, destination |
| MST (Kruskal) | `O(E log E)` | `O(V)` | Sorting the edges dominates; the union-find work is near-linear |
| MST (Prim with heap) | `O(E log V)` | `O(V)` | Each edge may be pushed once |
| Heap push/pop | `O(log n)` | `O(n)` | Sift up or down the height of a complete binary tree |
| Top-K with a size-`k` heap | `O(n log k)` | `O(k)` | `n` elements, each costing at most one `log k` push and pop |
| Heapify a whole array | `O(n)` | `O(1)` | Most nodes are near the leaves — the sum of sift distances telescopes to `2n` |
| Union-find (compressed + ranked) | `O(α(n))` amortised | `O(n)` | `α(n)` is the inverse Ackermann function — at most 4 for any real input |
| DP (1-D) | `O(n)` states × transition | `O(n)` or `O(1)` rolled | Each state computed once; a rolling array drops the space |
| DP (2-D) | `O(n·m)` | `O(n·m)` or `O(min(n,m))` | One cell per state pair; keep one row if you don't need reconstruction |
| Knapsack | `O(n·W)` | `O(W)` rolled | Pseudo-polynomial: `W` is a *value*, not the input size |
| Backtracking (subsets) | `O(2ⁿ·n)` | `O(n)` | `2ⁿ` subsets, each up to `O(n)` to copy out |
| Backtracking (permutations) | `O(n!·n)` | `O(n)` | `n!` orderings, each `O(n)` to emit |
| Greedy after sorting | `O(n log n)` | `O(1)` | The sort dominates a single linear sweep |
| Intervals (sort then sweep) | `O(n log n)` | `O(n)` | Same shape; the sweep is linear |
| Trie insert / search | `O(L)` | `O(total characters)` | Cost is the word length `L`, independent of dictionary size |
| Bit manipulation | `O(1)` or `O(word size)` | `O(1)` | Fixed-width operations, or one pass over 32/64 bits |
| Bitmask DP | `O(2ⁿ·n)` | `O(2ⁿ)` | One state per subset, each with up to `n` transitions |
| Cyclic sort | `O(n)` | `O(1)` | Each swap places at least one element permanently |
| Dynamic array append | `O(1)` amortised | `O(n)` | Doubling makes the total copy cost across `n` appends `2n` |

**The three complexity claims candidates most often get wrong:**

1. **Sliding window is not `O(n²)`.** A `for` loop with a `while` inside *looks* quadratic. It isn't, because the inner pointer never moves backwards — say "each element is added once and removed at most once" out loud and the point is made.
2. **Union-find is not `O(log n)`.** With both path compression and union by rank it's `O(α(n))` amortised, which is effectively constant. Quoting `O(log n)` says you've implemented only one of the two optimisations.
3. **Knapsack's `O(n·W)` is not polynomial.** `W` is a number in the input, not a count of items, so its size is `log W` bits — the runtime is exponential in the input *length*. This is what "pseudo-polynomial" means, and it's the follow-up that separates candidates.

Two more worth pre-empting: **heapify is `O(n)`, not `O(n log n)`** (the leaf-heavy shape makes the sift distances telescope), and **quickselect is `O(n)` expected but `O(n²)` worst case** — say "expected", because the unqualified claim is wrong.

### Q1. Walk me through the complexity cheat sheet.

| N | Acceptable complexity |
|---|---|
| ≤ 12 | O(N!) — permutations |
| ≤ 20 | O(2^N · N) — bitmask DP |
| ≤ 100 | O(N⁴) — quadruple loop |
| ≤ 500 | O(N³) — Floyd-Warshall, interval DP |
| ≤ 5,000 | O(N²) — basic DP, brute pairs |
| ≤ 10⁵ | O(N log N) — sort, heap, segment tree |
| ≤ 10⁶ | O(N) — sliding window, hash, two pointers |
| ≤ 10⁸ | O(log N) or O(1) — math, bit tricks |

The interviewer expects you to derive these on the fly: 10⁸ to 10⁹ simple ops/sec is the rough budget for a compiled language; about 10⁷ for Python; O(N²) at N = 10⁵ is 10¹⁰ — too slow. Reading N and naming the target complexity before coding is the senior tell.

### Q2. Walk me through the data-structure-operation table.

| Operation | Array | Linked List | Hash | BST (balanced) | Heap | Trie |
|---|---|---|---|---|---|---|
| Access by index | O(1) | O(N) | — | O(log N) | — | — |
| Search | O(N) | O(N) | O(1) avg | O(log N) | O(N) | O(L) |
| Insert at end | O(1) amort | O(1) | O(1) | O(log N) | O(log N) | O(L) |
| Insert at front | O(N) | O(1) | — | O(log N) | — | — |
| Delete | O(N) | O(1) given node | O(1) | O(log N) | O(log N) | O(L) |
| Min / Max | O(N) | O(N) | O(N) | O(log N) | O(1) | — |

Internalise this — the "best data structure" choice in interviews is almost always derivable from the operation mix. For example, "frequent insert + frequent min" → heap; "frequent insert + sorted iteration" → BST or sorted list; "frequent membership check" → hash set; "prefix queries" → trie.

### Q3. What's the integer overflow trap in binary search?

In Java/C++/Rust with 32-bit integers, `(left + right) // 2` overflows when both are near INT_MAX. The fix: `left + (right - left) // 2` — same value, no overflow. Python uses arbitrary-precision integers, so this is a non-issue, but the habit is portable. The other common overflow site: matrix product accumulation; use `long` (Java) or `int64_t` (C++) or check for overflow explicitly. For sum of many large numbers, sum into a long.

### Q4. Walk me through the "first edge cases to check" list.

The interview discipline: at the start of every problem, enumerate these out loud and decide how to handle each.

1. **Empty input** — `[]`, `""`, `None`. Often "return 0", "return empty", "return -1".
2. **Single element** — degenerate cases for many algorithms.
3. **All same elements** — exposes off-by-one in deduplication.
4. **Already sorted / reverse sorted** — exposes O(N²) quicksort, O(N) edge of binary search.
5. **Negative numbers** — breaks sliding window (sum non-monotonic), Dijkstra.
6. **Zeros** — break product-style problems, divisions.
7. **Maximum / minimum constraint values** — INT_MAX / INT_MIN, overflow potential.
8. **Duplicate values** — breaks "first occurrence" assumptions; need explicit tie-breaking.

Naming these *before* coding is the senior signal. "I'll handle empty input by returning early; single element returns the element; everything else hits the main algorithm" earns credit even before you write the first line.

### Q5. What's the trap with recursion depth in Python?

Python's default recursion limit is 1000. For deep trees, DFS on large graphs (V > 1000), or recursive DP with depth N, you'll hit `RecursionError`. Two fixes:

1. `sys.setrecursionlimit(10**6)` — increases the limit; may still crash due to actual stack overflow at the OS level (Python is a stack-grown-on-thread-stack language). Safe for small increments.
2. **Convert to iterative** — use an explicit stack or queue. More work but guaranteed safe. Iterative DFS:

```python
def dfs_iterative(start, graph):
    visited = set()
    stack = [start]
    while stack:
        u = stack.pop()
        if u in visited: continue
        visited.add(u)
        for v in graph[u]:
            if v not in visited:
                stack.append(v)
```

The senior tell: name the trap, name both fixes, pick by problem size. For LeetCode-style problems with N ≤ 10⁵, `sys.setrecursionlimit(10**6)` is usually safe.

### Q6. Senior interview angle: walk me through your edge-case narration practice.

Out loud, at the start of every problem:

(1) **State the constraints** — "N is up to 10⁵, values are in [-10⁹, 10⁹]". (2) **Derive target complexity** — "10⁵ → O(N log N) target". (3) **Enumerate edge cases** — "empty array → return 0; single element → return the element; all negatives → ..."; "duplicates → I'll handle by ..."; "if values can overflow ints in Java, I'll use long". (4) **Name the pattern** — "this is a [sliding window / DP / binary search on answer] problem because [signal]". (5) **Sketch the algorithm at a high level** before any code.

The narration earns credit for *process*, not just outcome. Even if you don't finish coding, the interviewer has heard your full analysis and can grade your reasoning. Junior candidates skip the narration and dive into code; senior candidates frontload the analysis. The interviewer's notes will reflect this difference.


### Edge-case drill — the checklist by input type

A generic "check for empty input" list is worthless in an interview because it doesn't tell you *which* case actually breaks *this* solution. What follows is the case, and the specific pattern where a naive implementation fails on it. Narrate the two or three that are live for your problem before you write code — that's the signal, not reciting all of them.

**Empty input** — `[]`, `""`, a null root, a graph with no nodes.
- Breaks: two pointers (`left = 0`, `right = len(a) - 1` gives `right = -1`), prefix sums (`prefix[0]` sentinel saves you), any `max()`/`min()` over an empty sequence, and dividing by `len(a)`.
- Fix: the half-open `[lo, hi)` convention and a `prefix[0] = 0` sentinel remove most of these by construction rather than by a guard clause.

**Single element** — one node, one character, one interval.
- Breaks: fast/slow pointers (the "middle" and "cycle" logic both degenerate), merge intervals (there's nothing to merge), tree diameter (a single node has depth 1 and diameter 0 — an easy off-by-one).

**All elements identical** — `[5,5,5,5,5]`, `"aaaa"`.
- Breaks: quicksort with a naive pivot (`O(n²)`, which is why three-way partitioning exists), binary search for a *boundary* (plain binary search finds *an* index, not the first or last — you need `lower_bound`), and duplicate-skipping in backtracking (this is the input that produces duplicate output sets).

**Already sorted / reverse sorted.**
- Breaks: quicksort taking first-or-last as pivot (worst case, and the reason for randomised or median-of-three pivots), and a BST built by naive insertion (degenerates to a linked list, so `O(log n)` silently becomes `O(n)`).

**Negative numbers and zero.**
- Breaks: sliding window on sums (the running sum stops being monotonic, so shrinking from the left is no longer valid — switch to prefix sum plus hash map), Dijkstra (a settled distance can be improved later, so use Bellman-Ford), and maximum-product subarray (a negative times a negative flips the sign, so you must track the running *minimum* too). Zero specifically breaks product-based tricks like "product of array except self" done by dividing.

**Integer overflow.**
- Breaks: `mid = (lo + hi) / 2` in any fixed-width language, summing a large array into a 32-bit accumulator, and `abs(INT_MIN)`. Write `mid = lo + (hi - lo) // 2` reflexively. Python's arbitrary-precision integers hide this, so say it out loud to show you know it's a real bug elsewhere.

**Duplicates.**
- Breaks: "find the index" binary search when the question actually wants the first or last occurrence, backtracking on combinations (sort first, then skip `i > start and a[i] == a[i-1]`), and any set-based dedup where multiplicity is part of the answer.

**Single-node or skewed tree.**
- Breaks: recursive DFS on a 10⁵-node skewed tree — Python's default recursion limit is 1000, so this is a `RecursionError`, not a slow answer. Convert to an explicit stack or raise the limit and say why.

**Disconnected or cyclic graph.**
- Breaks: any traversal started from a single source (you must loop over all nodes to catch every component), topological sort (a cycle means no valid ordering exists — Kahn's queue empties with nodes left over, and that check *is* the cycle detection), and DFS without a visited set (infinite loop on the first cycle).

**Self-loops and parallel edges.**
- Breaks: undirected cycle detection by parent tracking (a self-loop is a cycle the parent check misses; parallel edges look like a cycle to a naive check but may not be one, depending on the definition you agree with the interviewer).

**Empty string versus a single character.**
- Breaks: palindrome expansion (odd and even centres need separate handling), and the KMP failure function (`lps[0]` is always 0 by definition, not by computation).

**`k` larger than `n`.**
- Breaks: "kth largest" (there is no answer — clarify whether to return `None`, throw, or assume the guarantee), size-`k` heaps, and fixed-size sliding windows (`k > n` means no valid window exists at all).

**The two-minute pre-submit routine.** Before you say "I'm done", dry-run exactly three inputs out loud:

1. **The smallest input** — empty or one element. Catches sentinel and initialisation bugs.
2. **The boundary input** — the first and last index, the target at position 0 and at `n-1`, `k = 1` and `k = n`. Catches off-by-one, which is the single most common failure in a working-looking solution.
3. **One adversarial input** — the case from the list above that your specific pattern is vulnerable to: all-identical for a quicksort pivot, negatives for a sliding window, a skewed tree for recursion depth.

Narrating this is worth more than finding a bug, because it demonstrates you'd catch it in production too.

**Where the implementation lives** — the Algorithms primer's *Algorithmic Analysis & Recurrences* topic derives these complexities from first principles (amortised analysis, recurrences, the Master Theorem), and its *Algorithm Design & Interview Playbook* topic carries the full problem-attack checklist this routine belongs to.

---

## Closing — Bring Receipts

### Summary

**What this topic covers**

The final consolidation — a quick-reference cheat list of every pattern recognition signal from the primer, plus the drill discipline for turning recognition into reflex. The signals: N-to-complexity mapping; sorted array → two pointers or binary search; contiguous subarray with constraint → sliding window; "sum / count / property equals K" on subarrays → prefix sum + hash map; "next greater / previous smaller / sliding max" → monotonic stack/deque; "Kth / top K" → heap (or quickselect); "median of stream" → two heaps; intervals → sort by start + sweep; "prerequisites / dependencies" → topological sort; "connected components / dynamic union" → Union Find; unweighted shortest → BFS; non-negative weighted shortest → Dijkstra; negative weights → Bellman-Ford; all-pairs with V ≤ 400 → Floyd-Warshall; "permutations / combinations / subsets / all possible" → backtracking; "number of ways / longest subseq / minimum ops / can reach" → DP; "prefix / autocomplete" → trie; "single number / power of 2 / XOR" → bit manipulation; "array of integers in [1, N], O(1) space" → cyclic sort or index-as-hash. Plus the language-specific reminders: Python heapq is min-only (negate for max); Floyd's cycle detection for "find cycle start"; Dijkstra with `if d > dist[u]: continue` for lazy stale-entry skip; "state, transition, base, order, answer" — the DP five.

**Mental model**

The senior coding interview isn't about knowing more algorithms — it's about **recognising the algorithm faster**. The 23 patterns in this primer cover 95% of LeetCode; the recognition tree and signal tables in topics 1 and 2 compress the recognition step from "five minutes of staring" to "thirty seconds of pattern naming". The Closing section is the consolidated quick-reference — the signals you should be able to recite from memory in the morning before an interview. The drill discipline is daily: read five random LeetCode prompts, name the pattern in thirty seconds each, then check your guess. Over weeks, the recognition becomes reflex; over months, you can name the pattern from the *first sentence* of the prompt, before reading the constraints. That's the goal state — the difference between candidates who lose interviews to "I spent 20 minutes recognising what pattern it was" and candidates who name it in 30 seconds and spend the remaining 40 minutes coding cleanly with full edge-case discipline. The closing advice from the vault note: "drill until reflex. Most senior candidates lose interviews not because they can't write the code but because they spend 20 minutes recognising what pattern it is. Get that down to 30 seconds and the rest is mechanical."

**Key terms**

- **Recognition reflex** — naming the pattern from the prompt in under 30 seconds.
- **Signal table** — the keyword-to-pattern lookup (sorted array → two pointers, etc.).
- **Brute-force baseline** — always state O(N²) or O(2^N) brute force before optimising; shows the interviewer you understand the comparison.
- **Edge-case narration** — enumerate empty, single, duplicates, negatives, sorted before coding.
- **Complexity scan** — derive target complexity from N before picking a pattern.
- **State definition discipline** — for DP, define `dp[i][j]` in one precise sentence before writing the transition.
- **Amortised analysis** — sliding window, monotonic stack/deque, Union Find — name "amortised O(N)" out loud.
- **Senior tell** — naming the tradeoff (heap vs quickselect vs bucket sort), the alternative algorithm (Dijkstra vs Bellman-Ford), the proof (greedy correctness via exchange argument).
- **Drill schedule** — five prompts a day, name the pattern in 30 seconds, then verify.
- **Companion to NeetCode 150** — this primer is the recognition layer; NeetCode is the worked examples.

**Why interviewers ask this**

Three signals come together in every coding round. (1) **Recognition speed** — the interviewer is watching the clock. Forty-five minutes total; ten for problem reading and clarifying; thirty for coding; five for testing. Spend twenty on recognition and you'll be coding under time pressure. (2) **Process visibility** — narrating constraints, complexity, pattern, edge cases earns credit even if you don't finish. The interviewer's notes capture *what you said*, not just *what you wrote*. (3) **Senior signals at every step** — the cumulative effect of "stated brute force, stated target complexity, named the pattern in 30 seconds, enumerated edge cases, narrated the algorithm before coding, named the amortised analysis, named the alternative algorithm with tradeoffs". Each one is a small upgrade signal; together they're decisive.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 286" role="img" aria-label="Time to name a pattern falls over four weeks of daily drills" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Four weeks of drills: time to name it</text>
  <text x="42" y="214.0" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">0</text>
  <path d="M50,210.0H384" fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1"/>
  <text x="42" y="160.66666666666666" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">1 min</text>
  <path d="M50,156.7H384" fill="none" stroke="currentColor" stroke-opacity="0.18" stroke-width="1"/>
  <text x="42" y="107.33333333333333" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">2 min</text>
  <path d="M50,103.3H384" fill="none" stroke="currentColor" stroke-opacity="0.18" stroke-width="1"/>
  <text x="42" y="54.0" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">3 min</text>
  <path d="M50,50.0H384" fill="none" stroke="currentColor" stroke-opacity="0.18" stroke-width="1"/>
  <rect x="62" y="50.0" width="64" height="53.33333333333333" rx="4" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="94" y="80.66666666666666" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2 to 3 min</text>
  <text x="94" y="228" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Week 1</text>
  <text x="94" y="244" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">often wrong</text>
  <rect x="144" y="103.33333333333333" width="64" height="53.33333333333333" rx="4" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="176" y="134.0" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1 to 2 min</text>
  <text x="176" y="228" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Week 2</text>
  <text x="176" y="244" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">~70% right</text>
  <rect x="226" y="156.66666666666666" width="64" height="26.666666666666686" rx="4" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="258" y="149.66666666666666" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">30 to 60 s</text>
  <text x="258" y="228" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Week 3</text>
  <text x="258" y="244" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">~90% right</text>
  <rect x="308" y="183.33333333333334" width="64" height="26.666666666666657" rx="4" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="340" y="176.33333333333334" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">reflex</text>
  <text x="340" y="228" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Week 4</text>
  <text x="340" y="244" text-anchor="middle" font-size="11.5" fill="var(--accent)">~95% right</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" points="50.0,183.3 306.0,183.3"/>
  <text x="56" y="177.33333333333334" text-anchor="start" font-size="11.5" fill="var(--accent)">30 second target</text>
  <text x="200" y="272" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Read five prompts a day. Name the pattern, then check.</text>
</svg>
```

**Common confusions**

- "I just need to memorise more problems" — no; memorise more *patterns*. 30 patterns cover everything.
- "Speed comes from typing fast" — no; speed comes from skipping the 20-minute recognition phase.
- "If I can solve the problem, the rest is gravy" — no; the narration is the senior signal. Solving without narrating earns less credit than partially solving with narration.
- "Edge cases are an afterthought" — they're the pre-thought. Enumerate them before coding.
- "Optimal complexity is the only thing that matters" — wrong; getting to a working brute force then optimising is often the safer path than reaching for the optimal first.
- "Pattern recognition gets you only so far" — wrong; pattern recognition compounded with template fluency *is* coding interview success.

**What follows from this topic**

This is the closing topic — what follows is your daily practice. The drill: pick five random NeetCode-150 problems each morning; read each prompt; close your eyes; name the pattern in 30 seconds (out loud); name the brute force; name the optimal; name two edge cases; then verify by reading the solution. Over weeks, you'll find the recognition becomes faster, the templates become reflexive, and the edge-case enumeration becomes automatic. The goal state isn't "I've seen this exact problem before" — it's "I see the pattern from the first sentence and the rest is mechanical". Drill until that's reflex. The interview is won in the first 30 seconds.

### Pattern to implementation cross-reference

Use the two primers as one system. **This primer is for recognition** — read a cold prompt, spot the signals, name the pattern and the target complexity inside 30 seconds. **The Algorithms primer is for the code and the justification** — every algorithm there carries a commented reference implementation, a worked micro-example with real numbers, and the complexity derived rather than asserted. When a drill here ends in "therefore: Dijkstra", the row below tells you exactly where to go and write it.

| Pattern (this primer) | Where the implementation lives (Algorithms primer) | What you'll find there |
|---|---|---|
| Recognition & Decision Tree | Algorithm Design & Interview Playbook | Constraint-to-complexity table, the problem-attack checklist, worked brute-force-to-optimal transcripts |
| Pattern Signal Tables | Algorithm Design & Interview Playbook | The same constraint table plus the transformation table (nested loop → hash map, recompute → prefix sums, and so on) |
| Arrays & Hashing | Prefix Sums, Difference Arrays & Range Techniques | Prefix-sum plus hash-map counting, the `{0: 1}` seed, prefix XOR |
| Two Pointers | Binary Search & Searching · Comparison Sorting | The half-open interval discipline, and the sort step that makes converging pointers valid |
| Sliding Window | Prefix Sums, Difference Arrays & Range Techniques · Algorithmic Analysis & Recurrences | Range techniques for the non-monotonic fallback, and the amortised argument for why the window is `O(n)` |
| Prefix Sum | Prefix Sums, Difference Arrays & Range Techniques | 1-D and 2-D prefix sums, difference arrays, Fenwick tree, segment tree, sqrt decomposition |
| Monotonic Stack | Algorithmic Analysis & Recurrences | The push-once/pop-once amortised analysis that justifies the linear bound |
| Monotonic Deque | Algorithmic Analysis & Recurrences | Same amortised argument with the added front-eviction step |
| Binary Search | Binary Search & Searching | Overflow-safe midpoint, `lower_bound`/`upper_bound`, binary search on the answer, rotated arrays, exponential search |
| Linked List Patterns | Comparison Sorting · Randomized Algorithms & Selection | Merge sort on lists, and Floyd's cycle detection alongside the other constant-space pointer tricks |
| Trees | Recursion & Divide and Conquer | Base case and recursive step, correctness by induction, converting recursion to iteration, stack-depth limits |
| Graph Traversals (BFS / DFS) | Graph Traversal & Topological Sort | Adjacency-list construction, iterative and recursive DFS, BFS with distance and parent pointers, three-colour cycle detection |
| Weighted Graph Algorithms | Shortest Path Algorithms · Minimum Spanning Trees | Relaxation as the shared primitive, Dijkstra with `heapq`, Bellman-Ford, Floyd-Warshall, 0-1 BFS, A\*, Kruskal, Prim |
| Heap / Priority Queue | Comparison Sorting · Randomized Algorithms & Selection | Heap sort and the `O(n)` heapify, plus quickselect as the alternative to a size-`k` heap |
| Topological Sort | Graph Traversal & Topological Sort | Kahn's in-degree algorithm with the cycle check, and the DFS post-order variant |
| Union Find | Minimum Spanning Trees | Union-find with path compression and union by rank, the `α(n)` bound, and Kruskal built on top of it |
| Dynamic Programming | Dynamic Programming Fundamentals · Classic DP Problems & Patterns | Recursion → memo → tabulation → rolling array on one problem, the state/recurrence recipe, then knapsack, LCS, edit distance, LIS, Kadane |
| Backtracking | Backtracking & Constraint Search | The choose/explore/un-choose template, subsets three ways, permutations, duplicate skipping, N-Queens, word search, Sudoku |
| Greedy | Greedy Algorithms | Exchange-argument correctness, activity selection, fractional knapsack, Huffman, and the coin-change counter-example |
| Intervals | Greedy Algorithms | Activity selection — the sort-by-end greedy that underlies every non-overlapping-interval problem |
| Tries | String Algorithms | Trie insert and search, plus KMP, Rabin-Karp and the rest of the string toolkit |
| Bit Manipulation | Bit Manipulation | `n & (n-1)`, `n & -n` with the two's-complement reasoning, XOR tricks, counting-bits DP, submask enumeration |
| Cyclic Sort & Index-as-Hash | Linear-Time & Advanced Sorting | Counting sort and index-as-address sorting — the same "value is its own position" idea |
| Math, Geometry & Stream Patterns | Number Theory & Mathematical Algorithms · Computational Geometry Basics · Randomized Algorithms & Selection | Sieve, GCD, modular inverse, fast exponentiation · cross product, convex hull, shoelace · reservoir sampling |
| Advanced / Less Common | Advanced Graph Algorithms · Prefix Sums, Difference Arrays & Range Techniques · Intractability: P, NP & Approximation | SCC, bridges, max-flow · Fenwick and segment trees · when to stop optimising and approximate |
| Complexity & Edge Cases | Algorithmic Analysis & Recurrences | Big-O/Θ/Ω, amortised analysis, recurrences and the Master Theorem, inferring complexity from constraints |
| Closing — Bring Receipts | Algorithm Design & Interview Playbook | The capstone: how to attack a problem you've never seen, and what to say while you do it |

The direction of travel matters. Going *recognition first, code second* is how interviews actually work, and it's the order that makes the code stick — you remember Dijkstra's heap because you remember the moment you decided the weights ruled out BFS.

### Q1. Recite the complexity-by-N cheat list.

- N ≤ 20 → backtracking / bitmask DP (2^N · N is fine).
- N ≤ 100 → O(N⁴) quadruple loop is fine.
- N ≤ 500 → O(N³) Floyd-Warshall, interval DP.
- N ≤ 5,000 → O(N²) basic DP, brute pairs.
- N ≤ 10⁵ → O(N log N) target — sort, heap, segment tree.
- N ≤ 10⁶ → O(N) — sliding window, hash, two pointers.
- N ≥ 10⁷ → O(log N) or O(1) — math, bit tricks, binary search on answer.

State this *before* coding. If your algorithm doesn't fit, switch patterns before writing a line.

### Q2. Recite the keyword-to-pattern signals.

- **Sorted array, pair sums** → two pointers.
- **Contiguous subarray with constraint** → sliding window.
- **Subarray sum / count / property equals K** → prefix sum + hash map.
- **Next greater / previous smaller / sliding max** → monotonic stack or deque.
- **Kth / top K** → heap of size K (or quickselect for O(N) avg).
- **Median of stream** → two heaps.
- **Intervals / meetings** → sort by start, sweep.
- **Prerequisites / build order** → topological sort.
- **Connected components / dynamic union** → DFS, BFS, or Union Find.
- **Unweighted shortest path** → BFS.
- **Non-negative weighted shortest** → Dijkstra.
- **Negative weights** → Bellman-Ford.
- **All-pairs, V ≤ 400** → Floyd-Warshall.
- **Permutations / combinations / subsets / all possible** → backtracking.
- **Number of ways / longest subseq / can reach / minimum ops** → DP.
- **Prefix / autocomplete / word search** → trie.
- **Single number / XOR / power of 2** → bit manipulation.
- **Array of integers in [1, N], O(1) space** → cyclic sort or index-as-hash.

Read each one aloud. The signal should map to the pattern in under a second.

### Q3. Recite the language-specific gotchas.

- **Python heapq is min-only** — negate values for max-heap behaviour.
- **Floyd's cycle detection** — for "find cycle start in linked list".
- **Dijkstra with `if d > dist[u]: continue`** — lazy stale-entry skip in Python (no decrease-key).
- **Integer overflow** — `mid = (left + right) // 2` in Java/C++; Python is safe.
- **Recursion depth** — Python default 1000; `sys.setrecursionlimit(10**6)` for deep DFS.
- **DP five questions** — state, transition, base, order, answer.
- **Amortised analysis** — name it for sliding window, monotonic stack/deque, Union Find.

These are the language- and pattern-specific reminders that catch even prepared candidates.

### Q4. Walk me through your pre-coding narration ritual.

(1) Restate the problem in your own words to confirm understanding. (2) State the constraints — N range, value range, time limit. (3) Derive target complexity from N. (4) Enumerate edge cases — empty, single, duplicates, negatives, sorted. (5) State the brute-force baseline complexity. (6) Name the pattern and articulate the signal that led you to it. (7) Sketch the algorithm at a high level (state, transition, traversal order — whichever applies). (8) Start coding.

This is 60-90 seconds of narration. Junior candidates skip steps 1-7 and start at 8; senior candidates do all eight. The interviewer is grading on *what you say*, not just what you write.

### Q5. What's your daily drill schedule?

The recommended pace: five LeetCode prompts per day, each given 30-60 seconds for pattern recognition before checking the solution. Drill the **Recognition Decision Tree** and the **Pattern Signal Tables** at the start of every session — these compress the recognition step. Over four weeks, you'll find:

- Week 1: recognition takes 2-3 minutes per problem; pattern is often wrong.
- Week 2: recognition takes 1-2 minutes; pattern is right ~70% of the time.
- Week 3: recognition takes 30-60 seconds; pattern is right ~90% of the time.
- Week 4: recognition is reflex; pattern is right ~95% of the time, often from the first sentence.

That's the goal state. Drill until reflex.

### Q6. Closing senior interview angle: what's the one piece of advice that compounds the most?

**Recognition speed compounds**. Every other interview skill (template fluency, edge-case discipline, complexity narration, alternative-algorithm awareness) gets *more time to operate* when recognition is fast. If recognition takes 30 seconds instead of 20 minutes, you have an extra 19.5 minutes for coding, testing, edge cases, and the senior-level narration. That extra time is what separates "barely solved" from "solved cleanly with full discipline".

The drill: read five LeetCode prompts daily, name the pattern in 30 seconds out loud, verify. Do this for four weeks and your interview performance changes qualitatively. The 23 patterns in this primer cover 95% of what you'll see. Drill them until recognition is reflex — and bring receipts.


### The 30-second recognition drill

Recognition is a separate skill from implementation, and grinding problems trains the wrong one. If you can already write BFS from memory, solving your fortieth BFS problem teaches you almost nothing. What you actually need is reps at the *first 30 seconds*. Here's how to train that specifically.

**The drill itself.** Open a problem you haven't seen. Read **only the statement and the constraints** — not the examples, not the hints, and certainly not the discussion tab.

1. Start a 30-second timer.
2. Out loud (out loud matters — silent recognition doesn't transfer to the room), say four things: **the input shape**, **the objective**, **the pattern**, and **the target complexity**.
3. Add one sentence of justification: "`n` is 10⁵ so I need `O(n log n)` at worst, and it's a contiguous subarray with all-positive values, so sliding window."
4. Stop the timer. Now read the examples and check.
5. Move on. **Do not solve it.** You can do 40 of these in the time one full implementation takes.

Score yourself as right, wrong, or slow (over 30 seconds). Slow counts as wrong — in the room, a minute of visible floundering costs you more than a wrong-but-quickly-corrected guess.

**Keep a misrecognition log.** One line per miss: the problem, what you said, what it was, and the signal you missed. The log is the whole point — after 50 drills the same three or four confusions will account for most of your misses, and those are the only things worth studying. The pairs that dominate almost everyone's log:

- **Sliding window vs prefix sum** — you missed that negatives were allowed, so the running sum isn't monotonic.
- **Sliding window vs DP** — you missed that the problem said *subsequence*, not *substring*, so contiguity was never on the table.
- **BFS vs Dijkstra** — you missed that edges were weighted, or that "cost" wasn't uniformly 1.
- **Greedy vs DP** — you assumed the locally optimal choice was safe without an exchange argument, which is the single most expensive assumption in this entire subject.
- **Two pointers vs hashing** — you missed either the "already sorted" clue or the `O(1)` space requirement.
- **Backtracking vs DP** — you missed whether the problem wanted *every* solution or just the best value or count.

Each miss is a signal you can add to your own version of the tables in *Pattern Signal Tables*. A log entry that reads "missed: 'subsequence' means non-contiguous" is worth more than an hour of re-reading the DP topic.

**Spacing.** When you get a pattern wrong, re-drill it the next day, then three days later, then a week later. Three correct recognitions spread over a week beats ten in one sitting — that's the whole finding of spaced repetition, and recognition is exactly the kind of retrieval task it works best on. Patterns you've never missed need no schedule at all; leave them alone.

**Converting a miss into a signal.** After each wrong answer, write the *phrase in the prompt* that should have tipped you off — the literal words, not a paraphrase. "At most K distinct" is a signal. "It was about windows" is not. Signals you've written in your own words are the ones you'll actually hear under pressure.

**The day before the interview.**

- **Re-read**: the decision tree in *Recognition & Decision Tree*, the constraint-to-complexity table, and your own misrecognition log. That's it — maybe 30 minutes.
- **Leave alone**: new problems, new patterns, and anything in *Advanced / Less Common*. Learning something new the day before displaces something you already knew and adds nothing you'll be asked.
- **Do**: two or three recognition drills to warm up, and one full implementation of a pattern you're confident in, purely to reassure yourself that your hands still work.
- **Sleep.** Recognition speed degrades faster with fatigue than almost any other cognitive skill, and recognition speed is exactly what you're being tested on.

**When you genuinely don't recognise it in the room** — and it will happen — say so and start working, in this order:

1. **Restate the problem** in your own words and confirm you've understood it. This buys thinking time that reads as diligence rather than stalling.
2. **State the brute force out loud**, with its complexity. There is always a brute force, it is never wrong, and an `O(2ⁿ)` answer on the whiteboard beats a blank whiteboard every single time.
3. **Ask what's wasteful about it** — recomputing the same range, re-scanning after a small change, repeatedly finding the minimum. The waste names the fix: prefix sums, sliding window, a heap.
4. **Say what you're checking** as you check it: "the values can be negative, so a sliding window won't work here — let me try prefix sums with a hash map."

That sequence is itself the senior signal. Interviewers are not hiring people who recognise every problem instantly; they're hiring people who make visible, structured progress on problems they don't recognise. Bring receipts for the patterns you know, and bring a method for the ones you don't.

---

