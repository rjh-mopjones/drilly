---
type: interview-prep
---

# Kotlin Interview Primer — 170+ Questions

Comprehensive Q+A primer covering Kotlin for backend interviews, Android development, and senior roles. Each answer is interview-shaped: 2–6 sentences, code where useful, no textbook padding.

**Sections:**
1. [[#Kotlin Fundamentals]]
2. [[#Null Safety & Type System]]
3. [[#Functions, Lambdas & Functional Programming]]
4. [[#Collections & Sequences]]
5. [[#Coroutines]]
6. [[#OOP, Operators & Delegation]]
7. [[#Spring on Kotlin]]
8. [[#Testing in Kotlin]]
9. [[#Common Idioms, Pitfalls & Spot-the-Bug]]
10. [[#Android & Platform Context]]
11. [[#DSL Design]]
12. [[#Reflection, Metaprogramming & Compiler Plugins]]
13. [[#Performance, Memory & GC]]
14. [[#Java Interoperability]]
15. [[#Advanced Concepts & Miscellaneous]]

---

## Kotlin Fundamentals

### Summary

**What this topic covers**

The language primitives every Kotlin interviewer warms up on — the building blocks that define how Kotlin actually feels, and that every later topic in this primer silently assumes. Three concern areas live here: (1) the **value model** — `val` vs `var`, properties with auto-generated accessors, data classes, sealed classes, the `object` keyword for singletons and companion objects; (2) the **type system as ergonomics** — smart casts, type aliases, destructuring, scope functions (`let`, `run`, `apply`, `also`, `with`), `when` as a pattern-matching expression; and (3) the **inheritance posture** — classes and methods are `final` by default, `open` is opt-in, and `inline`/`reified` close the performance gap that higher-order functions would otherwise open. The 16 questions in this topic surface what every Kotlin engineer is expected to write without thinking.

**Mental model**

Think of Kotlin as a deliberate reaction to two decades of Java pain. Every defaults inversion you'll see — `val` over `var`, `final` over `open`, non-null over nullable — is the language betting on safety first and giving you syntax to escape when you need to. The second mental shift is that **most control flow is an expression**. `if`, `when`, `try` — all return values, which is why `val x = if (...) a else b` is idiomatic and ternary operators don't exist. The third shift is **structural sugar that compiles to plain JVM bytecode**. Data classes are POJOs with generated `equals`/`hashCode`/`copy`. Extension functions are static methods with the receiver as their first argument. Companion objects are singletons. Scope functions are inline higher-order functions. None of this is magic — it's careful syntax over the same JVM you already know.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" role="img" aria-label="Scope functions by receiver name and return value" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Scope functions: two questions pick one</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="148" y="50" text-anchor="middle">Get back the object</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="312" y="50" text-anchor="middle">Get back the result</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="92" text-anchor="start">Object</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="108" text-anchor="start">is this</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="160" text-anchor="start">Object</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="176" text-anchor="start">is it</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="72" y="64" width="152" height="58" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="148" y="89.6" text-anchor="middle">apply</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="148" y="104.6" text-anchor="middle">configure an object</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="236" y="64" width="150" height="58" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="311" y="89.6" text-anchor="middle">run, with</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="311" y="104.6" text-anchor="middle">compute from members</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="72" y="132" width="152" height="58" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="148" y="157.6" text-anchor="middle">also</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="148" y="172.6" text-anchor="middle">log or other side effect</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="236" y="132" width="150" height="58" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="311" y="157.6" text-anchor="middle">let</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="311" y="172.6" text-anchor="middle">transform, null check</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="212" text-anchor="middle">Object back: keep chaining on the same thing.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="227" text-anchor="middle">Result back: the last line of the block is the value.</text>
</svg>
```

**Key terms**

- **`val` vs `var`** — immutable vs mutable reference; `val` is the default, `var` is opt-in. Note: `val` does not freeze the referenced object, only the binding.
- **Property** — first-class language construct; `val name: String` auto-generates a getter, `var` adds a setter, both can be customised with `get()`/`set(value)` blocks and an implicit `field`.
- **Data class** — auto-generates `equals`, `hashCode`, `toString`, `componentN`, and `copy`. Intended for value objects; combine with `val` properties.
- **Sealed class** — closed inheritance hierarchy; `when` over a sealed type is checked for exhaustiveness by the compiler, eliminating the `else` branch.
- **`object`** — singleton declaration; thread-safe lazy init handled by the JVM. Used for top-level singletons, companion objects, and anonymous instances.
- **Companion object** — singleton nested in a class, accessed as `MyClass.foo`; Kotlin's substitute for Java `static`, but can implement interfaces.
- **Extension function** — adds a method to an existing type without subclassing; resolves statically at compile time on the declared receiver type.
- **Scope functions** — `let`, `run`, `apply`, `also`, `with`; differ on receiver (`this` vs `it`) and return value (block vs receiver).
- **`open`/`final`** — Kotlin inverts Java: classes and methods are `final` by default; `open` opts in to inheritance.
- **`inline`** — copies the function body into each call site; eliminates lambda allocation for higher-order functions and enables `reified` type parameters.
- **`reified`** — preserves a generic type at runtime; only valid in `inline` functions because the type is substituted at the call site.
- **Smart cast** — after an `is` check, the compiler narrows the type automatically inside the branch.

**Why interviewers ask this**

Three signals. (1) **Idiom check** — can you write `data class User(val id: Int, val name: String)` and explain what gets generated without hedging? Junior candidates describe Kotlin as "Java with less code"; senior candidates name the specific defaults that change behaviour. (2) **Defaults awareness** — questions about `val`/`var`, `open`/`final`, and sealed classes test whether you understand that Kotlin's defaults express a design opinion, not just terseness. Get this right and the rest of the interview gets harder questions; get it wrong and you'll spend the rest of the round defending basics. (3) **Compilation model** — `inline`, `reified`, and extension functions look like magic until you can describe what the compiler emits. Interviewers want to know you can reason about cost, not just syntax.

**Common confusions**

- "`val` means immutable" — `val` means the *reference* cannot be reassigned. `val xs = mutableListOf<Int>(); xs.add(1)` is legal. For deep immutability, use `val` plus a truly immutable type such as `PersistentList<T>` from `kotlinx.collections.immutable`; `List<T>` is only a read-only view.
- "Companion objects are Java `static`" — they're singletons with their own type, can implement interfaces, and can be referenced as `MyClass.Companion`. The bytecode is closer to a nested singleton instance than a static field.
- "Extension functions are added to the class" — they're not. They compile to static methods with the receiver as the first argument. Member functions always win in dispatch; an extension with the same signature is shadowed.
- "Sealed classes are like enums" — enums enumerate *instances*; sealed classes enumerate *subtypes*. Each sealed subtype can carry its own state and be a `data class`.
- "`inline` is always faster" — `inline` removes call overhead and lambda allocation but duplicates bytecode at every call site. Overuse bloats class files and can defeat JIT inlining heuristics.
- "Scope functions are interchangeable" — they're not. Pick on two axes: do you want the receiver back (`apply`/`also`) or the block result (`let`/`run`/`with`), and do you want `this` (configuration) or `it` (chained transforms)?

**What follows from this topic**

Every later section assumes you can read this syntax fluently. Null Safety builds on properties and smart casts. Functions & Lambdas builds on `inline`, scope functions, and extension functions. Coroutines picks its threads through an `object` singleton (`Dispatchers.IO`). DSL Design is just lambdas with receivers plus `@DslMarker`. If you stumble on `val` vs `var` in question one, the interviewer rarely makes it to coroutines.

### Q1. What is Kotlin and how does it relate to Java?

Kotlin is a statically-typed language that compiles to JVM bytecode (or JavaScript/Native), designed for interoperability with Java while reducing boilerplate and improving safety. It runs on the JVM, can use the whole Java standard library alongside its own, and code from both languages can coexist in the same project seamlessly. Kotlin's goals: conciseness, safety (null safety, extension functions), and performance without sacrificing readability.

### Q2. What is the difference between `val` and `var` in Kotlin?

`val` declares an immutable (read-only) reference — you cannot reassign it after initialization, but if it holds a mutable object, the object's state can change. `var` declares a mutable reference that can be reassigned. Prefer `val` by default for safety and reasoning; only use `var` when reassignment is needed. This idiom differs from Java where everything is mutable by default.

### Q3. Explain Kotlin's property system and how it differs from Java getters/setters.

Kotlin unifies fields and accessors: `val name: String` automatically generates a getter, `var age: Int` generates both getter and setter. You can override the default behavior with custom get/set blocks. Unlike Java where fields and accessors are separate, Kotlin properties are first-class language constructs with implicit backing fields. This eliminates boilerplate while maintaining encapsulation.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 214" role="img" aria-label="Reads of age go through get and writes go through set to one backing field" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A property: accessors in front of a field</text>
  <rect x="118" y="32" width="272" height="126" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="130" y="50" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">var age</text>
  <rect x="14" y="88" width="70" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="49.0" y="108.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Caller</text>
  <rect x="140" y="62" width="90" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="185.0" y="80.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">get()</text>
  <rect x="140" y="116" width="90" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="185.0" y="134.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">set(value)</text>
  <rect x="300" y="86" width="78" height="34" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="339.0" y="107.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">field</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="300.0,96.0 236.8,79.7"/>
  <path d="M230.0,78.0L237.8,75.9L235.8,83.6Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="140.0,78.0 90.6,94.8"/>
  <path d="M84.0,97.0L89.3,91.0L91.9,98.5Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="84.0,111.0 133.3,126.9"/>
  <path d="M140.0,129.0L132.1,130.7L134.6,123.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="230.0,129.0 293.2,111.8"/>
  <path d="M300.0,110.0L294.3,115.7L292.2,108.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="100" y="78" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">read</text>
  <text x="100" y="138" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">write</text>
  <text x="244" y="146" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">above 0, else 0</text>
  <text x="200" y="180" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Outside code only ever reaches the accessors.</text>
  <text x="200" y="197" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A val gets a getter only, a var gets both.</text>
</svg>
```

```kotlin
var age: Int = 0
  get() = field
  set(value) { field = if (value > 0) value else 0 }
```

### Q4. What are extension functions and what are their use cases?

Extension functions allow you to add methods to a class without inheritance or delegation. Declared outside the class: `fun String.isEmail() = ...`. They are syntactic sugar — the receiver becomes the first parameter under the hood. Use cases: enriching standard library classes, adding domain-specific operations, creating fluent APIs. They are resolved at compile-time (unlike virtual methods), so they don't affect performance.

### Q5. Explain Kotlin's `companion object`.

A `companion object` is a singleton object nested inside a class, accessed via the class name without instantiation. It's Kotlin's way of implementing static members — `companion object { const val DEBUG = true }` inside a class is accessed as `MyClass.DEBUG`. Only one companion per class. Unlike Java static fields, companions can implement interfaces and have their own type.

```kotlin
class Logger {
  companion object {
    fun log(msg: String) = println(msg)
  }
}
Logger.log("Hello")
```

### Q6. What is the `object` keyword and when do you use it?

`object` declares a singleton instance — exactly one instance created lazily on first use. Used for: singletons (e.g., `object Database`), companion objects (nested), and anonymous objects. Thread-safe by default (JVM handles lazy init). Unlike `class`, you cannot instantiate `object` multiple times. Preferred over the Java singleton pattern because the language handles thread-safety and serialization.

### Q7. Explain data classes in Kotlin.

Data classes (`data class User(val id: Int, val name: String)`) auto-generate `equals()`, `hashCode()`, `toString()`, and `copy()` based on the properties in the primary constructor. Useful for value objects and DTOs. Kotlin enforces immutability by convention — declare properties as `val` and use `copy()` for modifications. Data classes must have at least one constructor parameter and cannot be abstract, open, sealed, or inner.

### Q8. What are sealed classes and when should you use them?

Sealed classes restrict which classes can inherit from them — all subclasses must be defined in the same file (or package in newer versions). Useful for representing restricted hierarchies (e.g., `sealed class Result { data class Success(...) : Result() }`). When you exhaust all sealed subclasses in a `when`, the compiler enforces completeness without a default clause. Enables safe pattern matching and compile-time guarantees about variants.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 230" role="img" aria-label="A sealed Result has a fixed set of subclasses and none can be added elsewhere" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A sealed class: the full list is known</text>
  <rect x="14" y="32" width="246" height="138" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="24" y="160" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">same file (newer: same package)</text>
  <rect x="77" y="44" width="120" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="137.0" y="62.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">sealed Result</text>
  <rect x="26" y="108" width="104" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="78.0" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Success</text>
  <rect x="144" y="108" width="104" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="196.0" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Failure</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="78.0,108.0 109.1,76.9"/>
  <path d="M114.0,72.0L111.9,79.8L106.2,74.1Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="196.0,108.0 164.9,76.9"/>
  <path d="M160.0,72.0L167.8,74.1L162.1,79.8Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="286" y="108" width="100" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="336.0" y="126.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Subclass</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="336.0,108.0 336.0,58.0 204.0,58.0"/>
  <path d="M197.0,58.0L204.0,54.0L204.0,62.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="336" y="152" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">elsewhere:</text>
  <text x="336" y="168" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">not allowed</text>
  <text x="200" y="196" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">So a when that covers every subclass is complete:</text>
  <text x="200" y="213" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">the compiler checks it, and no else is needed.</text>
</svg>
```

### Q9. What is the difference between `open` and `final` in Kotlin?

Classes and methods are `final` by default in Kotlin — you cannot override them. To allow inheritance, explicitly mark with `open`. This is the opposite of Java (where everything is open by default). Design principle: you must explicitly allow override, preventing fragile base class problems. If you're designing a library, carefully choose which methods should be open; users cannot override final methods even if it breaks their use case.

### Q10. Explain the `inline` keyword and its purpose.

`inline` functions are substituted at the call site instead of being called normally — the compiler copies the function body into each call location. Useful for reducing function call overhead and enabling higher-order functions without allocation. `inline` is especially valuable for lambdas: `inline fun <T> List<T>.myForEach(action: (T) -> Unit)` avoids creating an object for the lambda. Caveat: can increase bytecode size if overused.

```kotlin
inline fun <T> measureTime(block: () -> T): T {
  val start = System.currentTimeMillis()
  val result = block()
  println(System.currentTimeMillis() - start)
  return result
}
```

### Q11. What are scope functions (`let`, `run`, `apply`, `also`, `with`)?

Scope functions execute a block of code in the context of an object, providing different return values and receiver access:
- `let`: receiver as parameter `it`, returns block result (good for null checks: `obj?.let { ... }`)
- `run`: receiver as `this`, returns block result (configuration blocks)
- `apply`: receiver as `this`, returns the receiver itself (builder pattern)
- `also`: receiver as parameter `it`, returns receiver (debugging, side effects)
- `with`: non-extension, receiver as `this`, returns block result (operate on multiple properties)

Choose based on whether you want the object back and how you access it.

### Q12. What is a type alias and when is it useful?

A type alias gives a new name to an existing type: `typealias Predicate<T> = (T) -> Boolean`. Used for: documenting intent (e.g., `typealias UserId = Int` is clearer than `Int` everywhere), shortening complex generic types (e.g., `typealias Network = suspend () -> Result`), and giving types domain names without runtime overhead. Type aliases are purely compile-time; they don't create new types, so a `UserId` and a plain `Int` are interchangeable. Use a `value class` for a distinct type.

### Q13. Explain Kotlin's smart cast feature.

After an `is` check, the compiler automatically casts the variable to the narrower type — no explicit cast needed. Example: `if (obj is String) println(obj.length)` — `obj` is smart-cast to `String` inside the block without writing `(obj as String).length`. Works with `is`, `!is`, and in `when` expressions. This eliminates verbose casting code and reduces errors from forgetting to cast.

### Q14. What are destructuring declarations and where are they useful?

Destructuring lets you unpack components of an object into separate variables: `val (x, y) = point` unpacks a `data class Point(val x: Int, val y: Int)`. Works with: data classes (via generated `componentN()` functions), Pair/Triple, maps, and custom `operator fun componentN()`. Use cases: unpacking function returns, iterating over maps, pattern matching. Reduces intermediate variables and improves code readability.

```kotlin
val (name, age) = user
for ((key, value) in map) { ... }
```

### Q15. Explain when expressions in Kotlin.

`when` is Kotlin's pattern matching construct — more powerful than switch. Supports: value matching, ranges (`1..10`), type checking with smart cast, conditions, and an else clause. All branches return a value, so you can assign: `val category = when (x) { in 1..10 -> "small" else -> "large" }`. Unlike switch, it supports arbitrary expressions and is expression-oriented, making it safer and more functional.

```kotlin
when (x) {
  is String -> println(x.length)
  in 1..10 -> println("small")
  else -> println("other")
}
```

### Q16. What is a reified type parameter and why is it needed?

In Java/Kotlin, generic type information is erased at runtime — `List<Int>` and `List<String>` are indistinguishable. Reified type parameters (only in `inline` functions) preserve type info: `inline fun <reified T> parseAs(json: String): T`. At compile time, Kotlin substitutes the actual type, allowing `T::class` and `is T` checks. Essential for reflection-based libraries (JSON parsing, dependency injection). Cannot be used in non-inline functions.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" role="img" aria-label="A plain generic loses T at runtime, a reified inline function has the real type copied in" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">What happens to T</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Plain generic function</text>
  <rect x="14" y="50" width="110" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="69.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">call, T = User</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="124.0,65.0 189.0,65.0"/>
  <path d="M196.0,65.0L189.0,69.0L189.0,61.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="160" y="58" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">compile</text>
  <rect x="196" y="50" width="190" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="291.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">one shared body, T erased</text>
  <text x="291" y="97" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">T::class and is T: not allowed</text>
  <text x="14" y="130" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">inline function with reified T</text>
  <rect x="14" y="138" width="110" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="69.0" y="157.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">call, T = User</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="124.0,153.0 189.0,153.0"/>
  <path d="M196.0,153.0L189.0,157.0L189.0,149.0Z" fill="var(--accent)"/>
  <text x="160" y="146" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">compile</text>
  <rect x="196" y="138" width="190" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="291.0" y="157.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">body copied in, T is User</text>
  <text x="291" y="185" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">T::class becomes User::class</text>
  <text x="200" y="214" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The copy at the call site is what carries the type,</text>
  <text x="200" y="231" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">so reified works only in inline functions.</text>
</svg>
```

```kotlin
inline fun <reified T> fromJson(json: String): T = gson.fromJson(json, T::class.java)
```

---

## Null Safety & Type System

### Summary

**What this topic covers**

The feature that sells Kotlin to most Java teams and the type system machinery that makes it work. Three concern areas live here: (1) the **nullability split** — `String` vs `String?`, the safe call (`?.`), Elvis (`?:`), and not-null assertion (`!!`) operators, `lateinit` as the escape hatch for non-null deferred init, and platform types (`String!`) where the Kotlin type system meets Java's null-unaware signatures; (2) **variance** — invariant by default, `out T` for covariance (producer), `in T` for contravariance (consumer), the difference between declaration-site and use-site variance, and how all of this plays against JVM type erasure; (3) **the top and bottom of the type lattice** — `Any` and `Any?` as the universal supertypes, `Nothing` as the bottom type that inhabits no value and is the return type of `throw`, and star projection `<*>` as "I don't care which subtype". The 14 questions here are the type-theory backbone of every other topic.

**Mental model**

Two ideas explain everything. (1) **Nullability is part of the type**, not a runtime flag. `String` and `String?` are distinct types, and the compiler refuses to let you call `.length` on a `String?` without unwrapping it. The JVM still represents them identically at runtime, but the compile-time distinction means most NPEs become compile errors. (2) **Variance is about who can substitute for whom**. `List<out Number>` means "I produce Numbers, so I can be a list of Int", whereas `Comparator<in Number>` means "I consume Numbers, so I can compare Ints". The mnemonic is PECS — producer extends (`out`), consumer super (`in`) — borrowed from Java but enforced by the compiler in Kotlin. Add a third idea: **Java interop is the leak**. Platform types exist because Java methods don't carry nullability, and `!!`, `lateinit`, and explicit annotations are the tools you use to plug the hole the JVM has left.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 292" role="img" aria-label="Type lattice from Any? down to Nothing" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">String and String? are different types</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="145" y="36" width="110" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="56.1" text-anchor="middle">Any?</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="30" y="98" width="110" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="85" y="118.1" text-anchor="middle">Any</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="260" y="98" width="110" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="315" y="118.1" text-anchor="middle">String?</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="145" y="160" width="110" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="180.1" text-anchor="middle">String</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="145" y="216" width="110" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="236.1" text-anchor="middle">Nothing</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="85,98 142.7,73.2"/>
  <path fill="currentColor" fill-opacity=".8" d="M150,70L144.4,77.3L140.9,69Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="315,98 257.3,73.2"/>
  <path fill="currentColor" fill-opacity=".8" d="M250,70L259.1,69L255.6,77.3Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="165,160 107.3,135.2"/>
  <path fill="var(--accent)" d="M100,132L109.1,131L105.6,139.3Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="235,160 292.7,135.2"/>
  <path fill="var(--accent)" d="M300,132L294.4,139.3L290.9,131Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="200,216 200,202"/>
  <path fill="currentColor" fill-opacity=".8" d="M200,194L204.5,202L195.5,202Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="14" y="220" text-anchor="start">throw, TODO()</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="14" y="235" text-anchor="start">have this type</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="270" y="236" text-anchor="start">holds no value</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="268" text-anchor="middle">Arrow: can be used as. None runs from String? to</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="283" text-anchor="middle">String, so handle the null first, say with ?:.</text>
</svg>
```

**Key terms**

- **Nullable type (`T?`)** — type that includes `null`; cannot be dereferenced without `?.`, `!!`, or a smart-cast guard.
- **Safe call (`?.`)** — short-circuits to `null` if the receiver is null; chains naturally: `user?.address?.city`.
- **Elvis (`?:`)** — supplies a fallback when the left side is null; commonly used with `return` or `throw` on the right.
- **Not-null assertion (`!!`)** — converts `T?` to `T`, throwing NPE if null; a code smell outside guard-clause patterns.
- **`lateinit`** — defers non-null var initialisation; `::prop.isInitialized` checks state. Cannot be used on primitives, `val`, or nullable types.
- **Platform type (`T!`)** — Kotlin's representation of a Java type with unknown nullability; you choose whether to treat it as `T` or `T?`.
- **Variance modifiers (`out`/`in`)** — declaration-site control of subtyping for generics; `out` for producers, `in` for consumers.
- **Type projection** — use-site variance: `List<out Any>` reads as "some list of unknown subtype of Any".
- **Star projection (`<*>`)** — "I don't care about the type parameter"; roughly `<out Any?>` for reads.
- **`Any` / `Any?`** — top types; `Any` is the non-null root, `Any?` includes null.
- **`Nothing`** — bottom type with no instances; return type of `throw`, `TODO()`, and infinite loops; subtype of every type.
- **Type erasure** — generics live only at compile time on the JVM; drives the existence of `reified` and forces `is List<*>` instead of `is List<String>`.

**Why interviewers ask this**

Three signals. (1) **Can you actually use the feature you're selling?** Every Kotlin candidate talks about null safety; few can explain why `String!` is unsafe or when `lateinit` beats nullable. (2) **Variance is the divider question** — junior candidates have memorised "PECS" but can't say why `MutableList<T>` is invariant. Senior candidates explain it in two sentences: a mutable list both produces and consumes `T`, so neither `out` nor `in` is sound. (3) **Java interop awareness** — most production Kotlin calls into Java libraries (Spring, JDBC, AWS SDKs). Knowing that platform types defer the null check to runtime, and that you should wrap Java APIs at the boundary with explicit `T?`, is what separates someone who has shipped Kotlin from someone who has only written greenfield demos.

**Common confusions**

- "`!!` is fine because I know it's not null" — if you knew, the compiler would too. `!!` is the language saying "I'm overriding the type checker"; treat every one as a future bug report.
- "`lateinit var x: String?` is allowed" — it's not. `lateinit` requires a non-nullable, non-primitive `var`. If you want nullability, just use `var x: String? = null`.
- "`String!` and `String?` are the same" — they're not. `String!` is a *flexible* type that the compiler will accept anywhere `String` or `String?` is expected without warning. That flexibility is what makes it dangerous.
- "Variance is the same as bounds" — bounds (`<T : Number>`) constrain *what* `T` can be; variance (`<out T>`) constrains *how* the parameter behaves in subtyping. They're orthogonal.
- "`Nothing` is `void`" — `void`/`Unit` is "returns nothing meaningful"; `Nothing` is "does not return". Functions that `throw` or loop forever return `Nothing`, and the compiler uses that to track unreachable code.
- "Star projection equals raw type" — raw types lose all type info at use; star projection is type-safe (`List<*>` lets you read `Any?` but blocks writes).

**What follows from this topic**

Everything downstream leans on this. Collections distinguishes `List<T>` from `MutableList<T>` and the variance of each. Coroutines uses `Nothing` as the return type of `awaitCancellation()` and `suspend inline fun <reified T>` patterns for type-preserving builders. Reflection & Metaprogramming depends on `KClass<T>` and reified generics. Java Interoperability is just "platform types, all the way down". If null safety and variance feel slippery, the rest of the primer will too.

### Q17. Explain Kotlin's null safety and nullable vs non-null types.

Kotlin distinguishes nullable types (`String?`) from non-nullable types (`String`) at compile time. By default, a variable is non-nullable — you cannot assign `null` without explicitly opting in. Access a nullable via the safe call operator (`?.`), Elvis operator (`?:`), or null check. This eliminates null pointer exceptions at the language level — if your code compiles, most null errors are prevented. The most significant design difference from Java.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="The nullable type holds every String and also null, and safe call with Elvis handles both cases" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">String? is String plus null</text>
  <rect x="14" y="30" width="200" height="88" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="24" y="48" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">String?</text>
  <rect x="24" y="58" width="112" height="48" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="80.0" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">String</text>
  <rect x="148" y="66" width="54" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="175.0" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">null</text>
  <text x="226" y="48" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">String into String?</text>
  <text x="226" y="64" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">always allowed</text>
  <text x="226" y="90" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">String? into String</text>
  <text x="226" y="106" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">refused by the compiler</text>
  <text x="14" y="148" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">name?.length ?: 0</text>
  <rect x="14" y="172" width="80" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="54.0" y="191.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">name</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="94.0,181.0 233.0,168.6"/>
  <path d="M240.0,168.0L233.4,172.6L232.7,164.6Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="94.0,193.0 233.0,205.4"/>
  <path d="M240.0,206.0L232.7,209.4L233.4,201.4Z" fill="currentColor" fill-opacity=".75"/>
  <text x="167" y="164" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">not null</text>
  <text x="167" y="216" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">null</text>
  <rect x="240" y="153" width="146" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="313.0" y="171.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">its length, by ?.</text>
  <rect x="240" y="193" width="146" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="313.0" y="211.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0, by ?:</text>
  <text x="200" y="242" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Both paths end in an Int, so length is never null.</text>
</svg>
```

```kotlin
val name: String? = null
val length = name?.length ?: 0  // safe call + Elvis
```

### Q18. What is the Elvis operator and how does it work?

The Elvis operator (`?:`) provides a default value if the left side is null: `val name = user.name ?: "Unknown"`. If `user.name` is non-null, use it; otherwise use `"Unknown"`. Named after Elvis because `?:` looks like his hair and eyes. It's shorthand for the ternary: `if (x != null) x else y`. Commonly chained: `a ?: b ?: c ?: default`.

### Q19. Explain the not-null assertion operator (`!!`) and when to use it.

The `!!` operator (not-null assertion) converts a nullable type to non-nullable, throwing `NullPointerException` if it's null: `val name: String = user.name!!`. Use sparingly — only when you're certain the value is non-null. It defeats null safety, so avoid unless you have a strong reason (e.g., after a guard clause). Better alternatives: null-safe operators, Elvis operator, or `requireNotNull()` for clearer intent.

### Q20. What is platform-specific type and how does it relate to Java interop?

When calling Java code from Kotlin, types without nullability annotations become platform types (marked with `!`): `String!` means "could be null or not." This is Kotlin's way of saying "I don't know from the Java signature whether this is nullable." You must decide: treat as `String?` or `String`. Platform types are unsafe — if you get it wrong, you get NPE at runtime. Always be explicit when wrapping Java code.

### Q21. Explain the `lateinit` keyword and when to use it.

`lateinit` defers initialization of a non-nullable variable: `lateinit var name: String` — you promise to initialize it before use. Useful in Android (`onCreate` initializes properties), dependency injection, and test setup. Call `::name.isInitialized` to check. Throws `UninitializedPropertyAccessException` if accessed before init. Don't confuse with nullable: `lateinit` is non-nullable once init, while `String?` is nullable. Use when you cannot initialize in the constructor but need non-null safety afterwards.

### Q22. What is a bounded type parameter and how does it work?

Bounded type parameters restrict what types can be passed: `fun <T : Number> processNumber(x: T)` only accepts `Number` and subclasses. Use `where` for multiple bounds: `fun <T> process(x: T) where T : Number, T : Comparable<T>`. Bounds enable calling methods on the generic type safely — inside the function, you know `T` has `Number` methods. Covariance/contravariance extend this: `out T` (producer, covariant), `in T` (consumer, contravariant) control subtype relationships.

### Q23. Explain variance in Kotlin (`out` and `in`).

Variance controls whether a generic type is compatible with subtypes:
- **Invariant** (default): `MutableList<Number>` is not compatible with `MutableList<Int>`, even though `Int` is a subtype of `Number`
- **Covariance** (`out T`): `MutableList<out Number>` accepts `MutableList<Int>` (read-only, values come out)
- **Contravariance** (`in T`): `MutableList<in Int>` accepts `MutableList<Number>` (write-only, values go in)

Declaration-site variance (in interface): `interface Producer<out T> { fun get(): T }`. Use-site variance: `fun print(list: MutableList<out Any>)`. Reduces type casts and enables flexible APIs while maintaining type safety.

### Q24. What is a type projection and how does it differ from bounds?

Type projection (`MutableList<out Number>`) limits what you can do with a type at the use site, whereas bounds (`<T : Number>`) constrain the type at declaration. Projections are temporary — you can only read from `MutableList<out Number>`, because the exact element type is unknown there. Bounds commit: `<T : Number>` means `T` is `Number` or a subclass throughout the function. Use projections for maximum flexibility in consumers; use bounds when you need to call methods on the type.

### Q25. Explain any vs Nothing.

`Any` is the root class (like Java's `Object`) — every non-null type is an `Any` (`Any?` also covers nullable types). Useful for: type-erased collections (`List<Any>`), reflection. `Nothing` is the bottom type — it has no instances and can be assigned to any type. Used for: functions that never return normally (`fun fail(): Nothing = throw Exception()`), unreachable code. `Nothing` is useful for type checking unreachable branches and expressing "this doesn't return."

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 252" role="img" aria-label="Any is above every non-null type and Nothing is below all of them" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Any at the top, Nothing at the bottom</text>
  <rect x="150" y="32" width="100" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200.0" y="50.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Any</text>
  <rect x="30" y="98" width="100" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="80.0" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">String</text>
  <rect x="150" y="98" width="100" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Int</text>
  <rect x="270" y="98" width="100" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="320.0" y="116.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">User</text>
  <rect x="150" y="164" width="100" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200.0" y="182.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Nothing</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="80.0,98.0 158.6,62.9"/>
  <path d="M165.0,60.0L160.2,66.5L157.0,59.2Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,98.0 200.0,67.0"/>
  <path d="M200.0,60.0L204.0,67.0L196.0,67.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="320.0,98.0 241.4,62.9"/>
  <path d="M235.0,60.0L243.0,59.2L239.8,66.5Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="165.0,164.0 86.4,128.9"/>
  <path d="M80.0,126.0L88.0,125.2L84.8,132.5Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,164.0 200.0,133.0"/>
  <path d="M200.0,126.0L204.0,133.0L196.0,133.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="235.0,164.0 313.6,128.9"/>
  <path d="M320.0,126.0L315.2,132.5L312.0,125.2Z" fill="currentColor" fill-opacity=".75"/>
  <text x="262" y="44" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">root class,</text>
  <text x="262" y="60" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">like Java's Object</text>
  <text x="262" y="176" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">bottom type,</text>
  <text x="262" y="192" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">has no instances</text>
  <text x="200" y="220" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">An arrow means: can be used as. Non-null types shown.</text>
  <text x="200" y="237" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">fun fail(): Nothing fits wherever any type is expected.</text>
</svg>
```

### Q26. What is star projection and when is it used?

Star projection (`List<*>`) means "I don't care about the type parameter." Equivalent to `List<out Any?>` — you can read but cannot write. Used when: the type parameter doesn't matter (e.g., checking list size), you have external Java code with raw types, or you want maximum flexibility. `List<*>` is less strict than `List<Any>` (which rejects lists with nullable elements). Useful for interop with Java generics but lose type information.

### Q97. Explain contravariance in detail with an example.

Contravariance (`in T`) means type parameter can only be consumed (input), never produced. `(Int) -> Unit` is a function accepting Int. A function accepting `Number` can be passed where `(Int) -> Unit` is expected (contravariance). Why? The caller will only ever pass an `Int`, and a `(Number) -> Unit` can handle that because every Int is a Number. Use case: callbacks, consumers. Declaration-site: `interface Consumer<in T> { fun consume(t: T) }`. Without `in` or `out`, a type parameter is invariant.

### Q98. Explain declaration-site vs use-site variance.

Declaration-site variance is declared on the interface/class: `interface Producer<out T> { fun produce(): T }`. Applies to all usages. Use-site variance is declared where used: `fun print(p: Producer<out Any>)`. Scope: just this function signature. Declaration-site is cleaner (declare once, use everywhere); use-site is flexible (different variance in different contexts). If you control the interface, prefer declaration-site. If using external interfaces, use-site variance lets you be flexible.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 236" role="img" aria-label="Out on the interface covers every use, out at a use covers only that signature" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Where the out is written</text>
  <text x="104" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Declaration site</text>
  <rect x="14" y="52" width="180" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="104.0" y="71.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Producer&lt;out T&gt;</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="56.0,82.0 56.0,109.0"/>
  <path d="M56.0,116.0L52.0,109.0L60.0,109.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="152.0,82.0 152.0,109.0"/>
  <path d="M152.0,116.0L148.0,109.0L156.0,109.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="296" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Use site</text>
  <rect x="206" y="52" width="180" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="296.0" y="71.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Producer&lt;T&gt;</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="248.0,82.0 248.0,109.0"/>
  <path d="M248.0,116.0L244.0,109.0L252.0,109.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="344.0,82.0 344.0,109.0"/>
  <path d="M344.0,116.0L340.0,109.0L348.0,109.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="14" y="116" width="84" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="56.0" y="135.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">use 1</text>
  <rect x="110" y="116" width="84" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="152.0" y="135.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">use 2</text>
  <rect x="206" y="116" width="84" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="248.0" y="135.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">&lt;out Any&gt;</text>
  <rect x="302" y="116" width="84" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="344.0" y="135.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">use 2</text>
  <text x="56" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">covariant</text>
  <text x="152" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">covariant</text>
  <text x="248" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">covariant</text>
  <text x="344" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">invariant</text>
  <text x="200" y="192" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Covariant: a Producer&lt;Int&gt; passes as a Producer&lt;Any&gt;.</text>
  <text x="200" y="209" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Your own interface: write it once, at the declaration.</text>
  <text x="200" y="226" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Someone else's interface: write it at the use.</text>
</svg>
```

### Q99. What are bounds and when do you use upper bounds vs lower bounds?

Upper bounds (`<T : Number>`) restrict T to Number and subclasses — you can call Number methods on T. Kotlin has no lower bounds; the closest thing is an `in` projection at the use site: `MutableList<in Int>` accepts a `MutableList` of Int or any supertype (like Java's `? super Integer`). Upper bounds are common: `fun <T : Comparable<T>> sort(list: List<T>)` ensures T is comparable. Most code uses upper bounds; `in` projections are niche (parameters you only write to).

### Q100. Explain type erasure and how it affects Kotlin.

Generic type information is erased at runtime — `List<Int>` and `List<String>` are indistinguishable at runtime (both are `List`). This is a JVM limitation inherited by Kotlin. Consequences: you cannot `is T` check (type is erased), cannot `T::class.java` in non-inline functions, cannot create `T()` instances. Reified type parameters (inline functions) preserve type info by substituting the actual type at compile time: `inline fun <reified T> parseAs(json: String) = gson.fromJson(json, T::class.java)`. Workaround: pass `Class<T>` explicitly or use inline + reified.

---

## Functions, Lambdas & Functional Programming

### Summary

**What this topic covers**

The functional programming surface area of Kotlin and the lambda mechanics underneath. Three concern areas live here: (1) the **function-as-value model** — function types like `(Int) -> Int`, lambdas with their `it` shorthand and trailing-lambda syntax, higher-order functions that take or return functions, and function references (`::name`); (2) **inlining and its escape hatches** — `inline fun` to eliminate lambda allocation, `crossinline` when the lambda crosses an indirect call boundary, `noinline` when you need to store or pass a lambda by reference, and `tailrec` for tail-call elimination on recursive functions; (3) **functional patterns layered on top** — lambdas with receivers (the DSL primitive), pure functions, immutability, composition over inheritance, currying, partial application, and the `Maybe`/`Option` pattern that Kotlin partially subsumes through nullable types. The 15 questions in this topic cover the syntax and the underlying compilation cost.

**Mental model**

Two ideas anchor everything. (1) **Functions are values, but only at the source level**. `(Int) -> Int` looks like a first-class type, but on the JVM it compiles to an instance of `Function1<Int, Int>`. Every `list.map { it * 2 }` you write allocates a `Function1` object — unless `map` is `inline`, in which case the compiler substitutes the body and there is no allocation at all. That's why the Kotlin stdlib marks almost every collection operator `inline`. (2) **Receivers turn lambdas into mini-languages**. A normal lambda `(T) -> R` receives `T` as `it`; a lambda with receiver `T.() -> R` receives `T` as `this`, so inside the block you can call `T`'s members without prefixing. This single mechanic is what makes `apply { ... }`, `buildString { ... }`, `html { body { } }`, and Gradle's Kotlin DSL all look the way they do. Functional programming in Kotlin is pragmatic, not dogmatic — pure functions and immutability are encouraged, but `var` and mutation are still right there when you need them.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 270" role="img" aria-label="An ordinary higher-order function allocates a Function1 object; inline pastes the bodies into the call site" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">What inline removes</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="46" text-anchor="start">Ordinary function</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="14" y="56" width="104" height="46" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="66" y="75.6" text-anchor="middle">Call site</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="66" y="90.6" text-anchor="middle">passes a lambda</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="118,79 138,79"/>
  <path fill="currentColor" fill-opacity=".8" d="M146,79L138,83.5L138,74.5Z"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="148" y="56" width="104" height="46" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="75.6" text-anchor="middle">Function1</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="90.6" text-anchor="middle">heap object</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="252,79 272,79"/>
  <path fill="currentColor" fill-opacity=".8" d="M280,79L272,83.5L272,74.5Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="282" y="56" width="104" height="46" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="334" y="75.6" text-anchor="middle">Function</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="334" y="90.6" text-anchor="middle">calls invoke()</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="122" text-anchor="middle">One object per lambda, one call per element.</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="14,138 386,138"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="162" text-anchor="start">inline function</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="14" y="172" width="372" height="50" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="26" y="192" text-anchor="start">Call site</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="110" y="180" width="264" height="34" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="242" y="201.1" text-anchor="middle">loop over the items: it * 2</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="242" text-anchor="middle">Both bodies are pasted in: no object, no call. That is</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="257" text-anchor="middle">also what makes non-local return and reified possible.</text>
</svg>
```

**Key terms**

- **Higher-order function** — a function that takes a function as a parameter or returns one. `list.map`, `list.filter`, and `list.fold` are the canonical examples.
- **Lambda** — anonymous function literal, written `{ x -> x * 2 }`. Single-parameter lambdas can use the implicit `it`.
- **Trailing lambda** — if a lambda is the last argument, it moves outside the parentheses: `list.map { it * 2 }`. If it's the only argument, the parentheses disappear entirely.
- **Function type** — `(A, B) -> C`; nullable as `((A) -> B)?`; suspending as `suspend (A) -> B`.
- **Function reference** — `::println`, `String::length`, `obj::method`; converts a named function into a value of function type.
- **Lambda with receiver** — `T.() -> R`; inside the block, `this` is the `T` instance. Powers scope functions and DSLs.
- **`inline`** — copies the function body and lambda bodies into each call site; eliminates allocation and enables non-local `return` from lambdas.
- **`crossinline`** — lambda will be called from a context where non-local return is unsafe (e.g. inside another lambda or a different execution context).
- **`noinline`** — lambda parameter that should *not* be inlined, typically because you want to store it or pass it onward by reference.
- **`tailrec`** — compiler converts a tail-recursive function into a loop, avoiding stack growth. Requires the recursive call to be the last operation.
- **Pure function** — output depends only on inputs; no side effects, no time dependence; trivially testable and parallelisable.
- **Composition** — building behaviour by combining functions (`f(g(x))`) instead of by extending classes; the functional alternative to inheritance.

**Why interviewers ask this**

Three signals. (1) **Cost awareness** — can you explain what `list.map { it * 2 }.filter { it > 10 }` actually costs? Junior candidates say "it makes a new list"; senior candidates name the two `ArrayList` allocations (one of them intermediate), the inlined lambda bodies, and the iterator overhead, then offer `asSequence()` as the alternative. (2) **Inline mastery** — `crossinline` and `noinline` are the questions that separate people who *use* the Kotlin stdlib from people who *write* libraries with it. Get them right and the interviewer knows you've shipped a Kotlin library. (3) **Functional fluency without dogma** — Kotlin shops are pragmatic; interviewers want candidates who can write functional pipelines for transforms and write loops with `var` when that's clearer. Memorising "immutability good, mutation bad" is a junior tell.

**Common confusions**

- "Lambdas are free" — they're not, unless they're inlined. Each non-inlined lambda is an object, and one that captures variables is allocated again on every call. In tight loops this matters; in once-off code it doesn't.
- "`forEach` is the same as `map`" — `forEach` returns `Unit` and is for side effects; `map` returns a new collection. Using `forEach` when you want a transform is a code smell.
- "`tailrec` works on any recursive function" — only when the recursive call is *literally* the last expression. `n * factorial(n-1)` is not tail-recursive; `factorial(n-1, acc * n)` is.
- "`inline` is just an optimisation" — it's also a language feature. Non-local `return` from a lambda, `reified` type parameters, and zero-allocation higher-order functions all require `inline`.
- "Kotlin is a functional language" — it's a multi-paradigm language with strong functional support. It is not Haskell. There is no enforced purity, no required immutability, and no automatic currying.
- "`it` is always available" — `it` only exists in single-parameter lambdas. With two parameters you must name them: `{ a, b -> ... }`.

**What follows from this topic**

Collections & Sequences is this topic applied at scale. Coroutines builders (`launch`, `async`, `runBlocking`) are higher-order functions taking lambdas with receivers. DSL Design is lambdas with receivers plus `@DslMarker`. Spring on Kotlin uses lambdas-with-receivers for the `router { }` DSL and for `beans { }` config. If you can't explain the cost of a lambda, you'll struggle to reason about coroutine and DSL performance later.

### Q27. What is a higher-order function and what is an example?

A higher-order function takes a function as a parameter or returns a function. Example: `fun apply(x: Int, op: (Int) -> Int): Int = op(x)` takes a function `op`. Another: `fun makeAdder(x: Int): (Int) -> Int = { y -> x + y }` returns a function. Higher-order functions enable functional programming patterns: map, filter, reduce. In Kotlin, functions are first-class values — you can pass them around like integers. The syntax `(Int) -> Int` declares a function type.

### Q28. Explain lambda syntax in Kotlin.

Lambdas are anonymous functions. Full syntax: `{ x: Int -> x * 2 }` — parameters, arrow, body. Shortened: `{ x -> x * 2 }` (type inferred), `{ it * 2 }` (implicit parameter `it`). If the lambda is the last argument, move it outside parentheses: `list.map { it * 2 }`. If only parameter, omit parentheses. Multiple parameters: `{ x, y -> x + y }`. Lambdas capture variables from enclosing scope — be aware of closure behavior.

### Q29. What is the difference between `map` and `forEach`?

`map` transforms each element and returns a new collection: `list.map { it * 2 }` returns a list of doubled values. `forEach` performs an action on each element and returns `Unit` (nothing): `list.forEach { println(it) }` is for side effects only. Use `map` when you care about the transformed result; use `forEach` when you only care about the action (printing, logging, mutating external state). Many codebases overuse `forEach` when `map` would be clearer.

### Q30. Explain `flatMap` vs `flatten`.

`flatMap` transforms each element into a collection and flattens: `list.flatMap { listOf(it, it * 2) }` on `[1, 2]` returns `[1, 2, 2, 4]`. It's `map` then `flatten`. `flatten` only flattens: `listOf(listOf(1, 2), listOf(3, 4)).flatten()` returns `[1, 2, 3, 4]`. Use `flatMap` to transform and flatten in one step (avoids intermediate collection); use `flatten` when you only need to flatten an existing nested collection.

### Q31. What is a Sequence and when should you use it over List?

Sequences are lazy — operations are not evaluated until terminal operations (like `toList()` or `forEach`) are called. `(1..1000).map { it * 2 }.filter { it > 100 }` builds a full list at each step; `(1..1000).asSequence().map { it * 2 }.filter { it > 100 }` chains lazily, computing only needed elements. Use Sequence for: chaining many transformations (efficiency), infinite streams, or when you don't need all results. For small collections or when you need random access, List is simpler.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="A list chain builds a new list at each step, a sequence passes single elements to the terminal call" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">List chain and sequence chain</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">List: eager</text>
  <rect x="14" y="52" width="90" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="59.0" y="71.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">source</text>
  <rect x="155" y="52" width="90" height="30" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="71.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">new list</text>
  <rect x="296" y="52" width="90" height="30" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="341.0" y="71.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">new list</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="104.0,67.0 148.0,67.0"/>
  <path d="M155.0,67.0L148.0,71.0L148.0,63.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="128" y="60" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">map</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="245.0,67.0 289.0,67.0"/>
  <path d="M296.0,67.0L289.0,71.0L289.0,63.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="269" y="60" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">filter</text>
  <text x="14" y="101" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Each step runs over everything before the next starts.</text>
  <text x="14" y="136" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Sequence: lazy</text>
  <rect x="14" y="146" width="90" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="59.0" y="165.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">source</text>
  <rect x="155" y="146" width="90" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="200.0" y="165.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">one element</text>
  <rect x="296" y="146" width="90" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="341.0" y="165.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">toList()</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="104.0,161.0 148.0,161.0"/>
  <path d="M155.0,161.0L148.0,165.0L148.0,157.0Z" fill="var(--accent)"/>
  <text x="128" y="154" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">map</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="245.0,161.0 289.0,161.0"/>
  <path d="M296.0,161.0L289.0,165.0L289.0,157.0Z" fill="var(--accent)"/>
  <text x="269" y="154" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">filter</text>
  <text x="14" y="195" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Nothing runs until the terminal call, here toList().</text>
  <text x="200" y="224" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A long chain over many elements: use a sequence.</text>
  <text x="200" y="241" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A small collection or random access: a list is simpler.</text>
</svg>
```

### Q32. Explain tail recursion and the `tailrec` keyword.

Tail recursion is when a function's last operation is a recursive call (no further computation after). The `tailrec` keyword optimizes tail recursion into a loop, preventing stack overflow: `tailrec fun factorial(n: Int, acc: Int = 1): Int = if (n <= 1) acc else factorial(n - 1, n * acc)`. Without `tailrec`, deep recursion causes StackOverflowError. The compiler can only optimize if the call is truly last. Use `tailrec` for recursive algorithms on large inputs.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" role="img" aria-label="Plain recursion keeps a frame per call, tailrec reuses one frame with updated values" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">factorial(4): a stack of calls, or a loop</text>
  <text x="98" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">No tailrec: calls wait</text>
  <rect x="24" y="52" width="148" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="98.0" y="70.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4 * factorial(3)</text>
  <rect x="24" y="84" width="148" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="98.0" y="102.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3 * factorial(2)</text>
  <rect x="24" y="116" width="148" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="98.0" y="134.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2 * factorial(1)</text>
  <rect x="24" y="148" width="148" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="98.0" y="166.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="98" y="194" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">a frame for every call</text>
  <text x="296" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">tailrec: call is last</text>
  <rect x="222" y="52" width="134" height="124" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="262" y="72" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">n</text>
  <text x="316" y="72" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">acc</text>
  <text x="262" y="94" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="316" y="94" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="262" y="117" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <text x="316" y="117" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <text x="262" y="140" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <text x="316" y="140" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">12</text>
  <text x="262" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <text x="316" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">24</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="356.0,158.0 380.0,158.0 380.0,74.0 363.0,74.0"/>
  <path d="M356.0,74.0L363.0,70.0L363.0,78.0Z" fill="var(--accent)"/>
  <text x="296" y="194" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">one frame, values replaced</text>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Deep plain recursion ends in a StackOverflowError.</text>
  <text x="200" y="239" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">acc carries the result, so nothing is left to do after.</text>
</svg>
```

### Q33. What are function types and how are they declared?

Function types describe a function's signature: `(String, Int) -> Boolean` means a function taking `String` and `Int`, returning `Boolean`. Nullable functions: `((String) -> Int)?`. No parameters: `() -> Unit`. Suspend functions: `suspend (Int) -> String`. Function types are first-class — you can use them as type annotations, parameter types, and return types. They're types in their own right, not SAM (single abstract method) interfaces, and are cleaner and more idiomatic.

```kotlin
val adder: (Int, Int) -> Int = { a, b -> a + b }
```

### Q34. Explain Kotlin's DSL capabilities and why they're useful.

Kotlin's syntax allows building Domain-Specific Languages (DSLs) through lambdas with receivers, extension functions, and infix operators. Example: HTML builder `html { body { h1 { +"Hello" } } }`. DSLs: make APIs more expressive and readable, enable declarative configuration, and reduce boilerplate. Kotlin's syntax is perfect for this: lambdas with receivers (`T.() -> Unit`), infix functions, operator overloading all work together. DSLs are everywhere in Kotlin: Gradle, Spring, Exposed (SQL).

### Q35. What is a lambda with receiver and how does it differ from a normal lambda?

A lambda with receiver has access to the receiver object's members via `this`: `String.() -> Int` is a lambda on String. Inside, you can call String methods directly: `val len: String.() -> Int = { length }` calls `String.length` implicitly. Normal lambdas: `(String) -> Int` receive the object as a parameter `it`. Lambdas with receivers enable fluent APIs and DSLs — they feel like adding a method to a class temporarily. `apply`, `run`, `with` all use lambdas with receivers.

### Q36. Explain crossinline and noinline modifiers.

`crossinline` forbids non-local returns in a lambda that is still inlined — used when the inline function calls it from a nested lambda or object, where such a `return` can't work. `noinline` prevents a specific lambda parameter from being inlined, useful when you want to store the lambda in a field. Both are used with `inline fun` to fine-tune inlining behavior. Necessary when an inline function stores its lambda, passes it to a non-inline function, or calls it from a nested context.

### Q124. Explain pure functions and their benefits.

Pure function: output depends only on inputs, no side effects (no mutation, I/O, time-dependent). Example: `fun add(a: Int, b: Int) = a + b` vs `fun add(a: Int, b: Int): Int { println("adding"); return a + b }` (side effect). Benefits: testable, composable, parallelizable, reasoned about. Functional programming encourages pure functions. Kotlin supports both (not purely functional like Haskell) — mix pure and effectful as needed. Mark pure functions explicitly or document them.

### Q125. Explain immutability and its relationship to functional programming.

Immutability: objects don't change after creation. `val` only stops the reference being reassigned; the object it points to can still be mutable. Functional programming relies on immutability (no shared mutable state, easier parallelism). Kotlin encourages but doesn't enforce: `var` exists, mutable collections exist. Best practice: default to immutable (`val`, `List<T>`), use mutable only when necessary. Kotlin's syntax makes immutability ergonomic (`copy()` for updates, `map` chains instead of mutation).

### Q126. Explain composition and why it's superior to inheritance in functional programming.

Composition: build larger behavior from smaller functions (`f(g(x))`). Inheritance: share code through class hierarchy. Functional preference: composition (simpler, more flexible). Example: instead of `class LoggedRepository(val repo: Repository) : Repository by repo { override fun get() = run { log(); repo.get() } }`, use `fun withLogging(repo: Repository) = Repository { log(); repo.get() }`. Composition is easier to test (less coupling), parallelize, and reason about. Functional languages heavily rely on composition.

### Q127. Explain currying and partial application in Kotlin.

Currying: transform function of N args into N functions of 1 arg each. Example: `fun add(a: Int, b: Int) = a + b` becomes `fun curried(a: Int) = { b: Int -> a + b }`. Partial application: call a multi-arg function with some args, get back a function of remaining args. Example: `fun multiply(a: Int, b: Int, c: Int) = a * b * c; val multiplyBy2 = { b: Int, c: Int -> multiply(2, b, c) }`. Useful for: function composition, creating specialized functions. Kotlin doesn't have built-in support; you implement manually.

### Q128. Explain monads and Maybe/Option pattern in Kotlin.

Monad: a pattern for chaining computations that might fail/return nothing. `Maybe<T>` (also called `Option<T>`) wraps a value or nothing. Kotlin's `?.` and `?:` replicate this: `val result = obj?.method() ?: default`. Java Optional is similar: `Optional<T>`. Monadic pattern: `flatMap` chains operations, short-circuiting on None. Example: `Maybe.of(user).flatMap { getMaybeAge(it) }.flatMap { getCategory(it) }` — if any step returns nothing, the result is nothing. Kotlin's nullable types are a simplified monad.

---

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 212" role="img" aria-label="Each step passes a value on, or drops to nothing and the rest of the chain is skipped" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Chaining steps that may return nothing</text>
  <rect x="14" y="52" width="76" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="52.0" y="71.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">user</text>
  <rect x="162" y="52" width="76" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="71.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">age</text>
  <rect x="310" y="52" width="76" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="348.0" y="71.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">category</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="90.0,67.0 155.0,67.0"/>
  <path d="M162.0,67.0L155.0,71.0L155.0,63.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="126" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">getMaybeAge</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="126.0,67.0 126.0,117.0"/>
  <path d="M126.0,124.0L122.0,117.0L130.0,117.0Z" fill="var(--accent)"/>
  <text x="134" y="106" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">no value</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="238.0,67.0 303.0,67.0"/>
  <path d="M310.0,67.0L303.0,71.0L303.0,63.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="274" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">getCategory</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="274.0,67.0 274.0,117.0"/>
  <path d="M274.0,124.0L270.0,117.0L278.0,117.0Z" fill="var(--accent)"/>
  <text x="282" y="106" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">no value</text>
  <rect x="90" y="124" width="296" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="238.0" y="143.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">nothing: later steps are skipped</text>
  <text x="200" y="180" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">flatMap runs the next step only if there is a value.</text>
  <text x="200" y="197" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">On nullable types, ?. does this and ?: adds a default.</text>
</svg>
```

## Collections & Sequences

### Summary

**What this topic covers**

The data-shaping vocabulary that almost every Kotlin codebase uses on every page. Three concern areas live here: (1) the **read-only vs mutable split** — `List<T>` vs `MutableList<T>`, `Map<K,V>` vs `MutableMap<K,V>`, and the factory functions that produce each (`listOf`, `mutableListOf`, `mapOf`, `mutableMapOf`, `linkedMapOf`, `sortedMapOf`, `buildList`, `buildMap`); (2) the **functional transformation toolkit** — `map`, `flatMap`, `flatten`, `filter`, `find`/`first`, `fold`/`reduce`, `any`/`all`, `groupBy`, `partition`, `distinct`/`distinctBy`, `take`/`drop` and their `While` variants, `withIndex`, `zip`/`unzip`; (3) the **eager-vs-lazy choice** — `List` operations are eager and materialise intermediate collections, `Sequence` operations are lazy and stream through one element at a time. The 11 questions in this topic cover the operators every Kotlin engineer is expected to read fluently and reach for without thinking.

**Mental model**

Two ideas explain almost everything. (1) **`List` is not `Collections.unmodifiableList`**. Kotlin's read-only interfaces are a *type-level* contract, not a runtime wrapper. At runtime, `List<T>` and `MutableList<T>` are usually the same `java.util.ArrayList` instance — the read-only view simply hides the mutating methods from the type checker. This matters in Java interop: a Kotlin `List<T>` exposed to Java shows the mutating methods, and they work whenever the underlying object is mutable. (2) **`List` is eager, `Sequence` is lazy**. `xs.map { f(it) }.filter { p(it) }` on a `List` allocates a new list after `map`, then iterates it again to produce the filtered list — two passes, one intermediate allocation. The same pipeline on a `Sequence` fuses into a single pass: for each element, apply `f`, then `p`, then emit if true. Sequences pay a per-element overhead (each operator wraps the iterator) but win on long chains and large inputs. Lists win on short chains, small inputs, and operations that need random access or size.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 290" role="img" aria-label="Evaluation order: a list finishes map before filter; a sequence takes each element through both" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Same pipeline, different order of work</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="99" y="48" text-anchor="middle">List: a step at a time</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="301" y="48" text-anchor="middle">Sequence: an item at a time</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="57" y="68" text-anchor="middle">map</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="149" y="68" text-anchor="middle">filter</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="263" y="68" text-anchor="middle">map</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="345" y="68" text-anchor="middle">filter</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="32" y="78" width="50" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="57" y="98.1" text-anchor="middle">1</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="124" y="78" width="50" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="149" y="98.1" text-anchor="middle">4</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="18" y="98" text-anchor="middle">a</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="224" y="98" text-anchor="middle">a</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="238" y="78" width="50" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="263" y="98.1" text-anchor="middle">1</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="320" y="78" width="50" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="345" y="98.1" text-anchor="middle">2</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="288,94 310,94"/>
  <path fill="var(--accent)" d="M318,94L310,98.5L310,89.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="57,110 57,118"/>
  <path fill="currentColor" fill-opacity=".8" d="M57,126L52.5,118L61.5,118Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="149,110 149,118"/>
  <path fill="currentColor" fill-opacity=".8" d="M149,126L144.5,118L153.5,118Z"/>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="345,110 345,119 263,119 263,119"/>
  <path fill="var(--accent)" d="M263,127L258.5,119L267.5,119Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="32" y="128" width="50" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="57" y="148.1" text-anchor="middle">2</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="124" y="128" width="50" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="149" y="148.1" text-anchor="middle">5</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="18" y="148" text-anchor="middle">b</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="224" y="148" text-anchor="middle">b</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="238" y="128" width="50" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="263" y="148.1" text-anchor="middle">3</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="320" y="128" width="50" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="345" y="148.1" text-anchor="middle">4</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="288,144 310,144"/>
  <path fill="var(--accent)" d="M318,144L310,148.5L310,139.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="57,160 57,168"/>
  <path fill="currentColor" fill-opacity=".8" d="M57,176L52.5,168L61.5,168Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="149,160 149,168"/>
  <path fill="currentColor" fill-opacity=".8" d="M149,176L144.5,168L153.5,168Z"/>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="345,160 345,169 263,169 263,169"/>
  <path fill="var(--accent)" d="M263,177L258.5,169L267.5,169Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="32" y="178" width="50" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="57" y="198.1" text-anchor="middle">3</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="124" y="178" width="50" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="149" y="198.1" text-anchor="middle">6</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="18" y="198" text-anchor="middle">c</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="224" y="198" text-anchor="middle">c</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="238" y="178" width="50" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="263" y="198.1" text-anchor="middle">5</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="320" y="178" width="50" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="345" y="198.1" text-anchor="middle">6</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="288,194 310,194"/>
  <path fill="var(--accent)" d="M318,194L310,198.5L310,189.5Z"/>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="94" y="78" width="18" height="132" rx="4"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="103" y="226" text-anchor="middle">extra list</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="103" y="241" text-anchor="middle">in between</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="304" y="226" text-anchor="middle">no list in between</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="260" text-anchor="middle">Numbers show the order the calls run in.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="275" text-anchor="middle">With first() or take(), a sequence can stop early.</text>
</svg>
```

**Key terms**

- **`List<T>` vs `MutableList<T>`** — read-only view vs read-write; the same underlying object on the JVM, distinguished only by interface.
- **`mapOf` / `mutableMapOf` / `linkedMapOf` / `sortedMapOf`** — read-only, mutable, insertion-ordered, key-sorted map factories. `to` is the infix that produces `Pair`s.
- **`buildList` / `buildMap`** — scoped builders that hand you a `MutableList`/`MutableMap`, then return an immutable result. Better than building-then-freezing manually.
- **`map`** — one-to-one transformation; returns a new collection.
- **`flatMap` vs `flatten`** — `flatMap` does `map` then `flatten` in one pass; `flatten` only flattens an already-nested collection.
- **`find` vs `first`** — both return the first match; `find` returns `null` on miss, `first` throws `NoSuchElementException`.
- **`fold` vs `reduce`** — `fold` takes an explicit accumulator seed and handles empty inputs; `reduce` uses the first element as the seed and throws on empty.
- **`any` / `all` / `none`** — boolean predicates; on empty inputs, `any` is false, `all` is true (vacuous), `none` is true.
- **`groupBy`** — partition into `Map<K, List<T>>` by a key function; `groupingBy` is the streaming variant for aggregations.
- **`partition`** — split into a `Pair<List<T>, List<T>>` by a predicate; single pass, two outputs.
- **`distinct` / `distinctBy`** — dedupe by `equals`/`hashCode` or by a selector; preserves first-occurrence order.
- **`Sequence<T>`** — lazy pipeline, run again by each terminal call; created with `asSequence()`, `sequenceOf`, or `sequence { yield(...) }`.

**Why interviewers ask this**

Three signals. (1) **Idiom fluency** — can you write `users.groupBy { it.team }.mapValues { it.value.sumOf { u -> u.score } }` and explain what each step costs? This is the bread-and-butter of Kotlin services and a fast filter for candidates. (2) **The sequence question** — "when would you reach for `asSequence()`?" separates candidates who memorise operators from candidates who understand allocation costs. The right answer names long chains, large or unbounded inputs, and short-circuiting operators like `first`/`take` where laziness pays off. (3) **Mutability discipline** — production Kotlin codebases default to `List<T>` everywhere; `MutableList<T>` should be visible only inside a function or behind a private field. Interviewers ask about this to test architectural taste, not syntax.

**Common confusions**

- "`List` is immutable" — it's *read-only* from the Kotlin side. The underlying object is usually mutable and is exposed as mutable to Java. For true immutability, use `kotlinx.collections.immutable` or wrap defensively.
- "Sequences are always faster" — false. For short chains over small lists, the per-element wrapper overhead of `Sequence` is more expensive than two array passes. Benchmark; don't cargo-cult.
- "`map` and `forEach` are interchangeable" — `forEach` returns `Unit`. If you ever bind the result of `forEach`, you've made a mistake.
- "`fold` and `reduce` differ only in seed" — they also differ in empty-input behaviour. `reduce` throws on empty; `fold` returns the seed. Production code prefers `fold` for this reason.
- "`distinct` is O(n)" — `distinct` is O(n) *with* a `HashSet` allocation. For tiny collections, a manual `toSet().toList()` may be clearer; for huge collections, `distinctBy` with a cheap key is cheaper than `distinct` with an expensive `equals`/`hashCode`.
- "`flatMap` works on `Map`" — `flatMap` on a `Map<K, V>` iterates entries. If you wanted to merge maps, use `+` or `putAll`, not `flatMap`.

**What follows from this topic**

Collections appears everywhere downstream. Coroutines uses `Flow` operators that mirror `Sequence`'s laziness for asynchronous streams. Performance & GC returns to the question of intermediate allocations and boxing in primitive-heavy pipelines. Spring's repository return types are almost always `List<T>` or `Flow<T>`, and Spot-the-Bug includes the classic `data class Point(var x, var y)` + `Set` mutation trap. Mastering collections is the difference between writing Kotlin and writing Java with Kotlin syntax.

### Q37. Explain the difference between MutableList and List.

`List<T>` is read-only — you cannot add/remove elements through it (no mutating methods), but the underlying list can still change if something else holds it as a `MutableList`. `MutableList<T>` extends `List` and adds mutating methods: `add()`, `remove()`, `clear()`. Kotlin distinguishes read-only from mutable by type, not by runtime checks (unlike Java's `Collections.unmodifiableList` which wraps). Use `List` by default for safety; only use `MutableList` when you need to mutate. This is a design principle: immutability by default makes code easier to reason about.

### Q38. What are the different ways to create a Map in Kotlin?

- `mapOf(1 to "a", 2 to "b")` — read-only map with `to` infix function
- `mutableMapOf(1 to "a")` — mutable map
- `linkedMapOf(...)` — maintains insertion order
- `sortedMapOf(...)` — sorts by keys
- `map { ... }.toMap()` — from a list of pairs
- Map builders: `buildMap { put(1, "a") }` (creates immutable after building)

The `to` infix function creates a `Pair`: `1 to "a"` is `Pair(1, "a")`. Use immutable `Map` by default unless you need mutability.

### Q39. Explain groupBy and its use cases.

`groupBy` partitions a collection into a map of groups: `students.groupBy { it.grade }` returns `Map<Grade, List<Student>>`. Useful for: organizing data by a key, analyzing distributions, generating reports. Example: `lines.groupBy { it.first() }` groups words by their first character. The result is a map where keys are the grouping criteria and values are lists of matching elements. Combine with `mapValues` to transform groups: `groupBy { it.grade }.mapValues { it.value.size }`.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 216" role="img" aria-label="Students are sorted into lists by grade, then each list is replaced by its size" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">groupBy: one list in, a map of lists out</text>
  <text x="59" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">students</text>
  <text x="208" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">groupBy { it.grade }</text>
  <text x="348" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">sizes</text>
  <rect x="14" y="54" width="90" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="59.0" y="72.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Alice, A</text>
  <rect x="14" y="90" width="90" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="59.0" y="108.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Bob, A</text>
  <rect x="14" y="134" width="90" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="59.0" y="152.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Carol, B</text>
  <rect x="150" y="72" width="32" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="166.0" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="182" y="72" width="90" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="227.0" y="90.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Alice, Bob</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="272.0,86.0 311.0,86.0"/>
  <path d="M318.0,86.0L311.0,90.0L311.0,82.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="318" y="72" width="32" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="334.0" y="90.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="350" y="72" width="32" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="366.0" y="90.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="150" y="134" width="32" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="166.0" y="152.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="182" y="134" width="90" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="227.0" y="152.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Carol</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="272.0,148.0 311.0,148.0"/>
  <path d="M318.0,148.0L311.0,152.0L311.0,144.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="318" y="134" width="32" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="334.0" y="152.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="350" y="134" width="32" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="366.0" y="152.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="104.0,68.0 143.3,80.0"/>
  <path d="M150.0,82.0L142.1,83.8L144.5,76.1Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="104.0,104.0 143.3,92.9"/>
  <path d="M150.0,91.0L144.4,96.8L142.2,89.1Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="104.0,148.0 143.0,148.0"/>
  <path d="M150.0,148.0L143.0,152.0L143.0,144.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="200" y="188" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The key is whatever the lambda returns.</text>
  <text x="200" y="205" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Then mapValues { it.value.size } turns lists into counts.</text>
</svg>
```

### Q40. What is the difference between find and first?

`find { condition }` returns the first matching element or `null` (nullable). `first { condition }` returns the first matching element or throws `NoSuchElementException` if not found. Use `find` when absence is normal (nullable result); use `first` when you expect an element to exist (fail fast on absence). There's also `firstOrNull` (same as `find`), `findLast`, and `last` for reverse variants.

### Q41. Explain fold and reduce.

`fold(initial) { acc, x -> ... }` starts with an initial value and accumulates: `listOf(1,2,3).fold(0) { acc, x -> acc + x }` returns 6. `reduce { acc, x -> ... }` is like `fold` but starts with the first element: `listOf(1,2,3).reduce { acc, x -> acc + x }` also returns 6. Difference: `fold` works on empty lists (returns initial), `reduce` throws on empty lists. Use `fold` when you need a starting value (like summing starting from 0); use `reduce` for simpler reductions.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 210" role="img" aria-label="Fold starts from a given value, reduce starts from the first element" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">fold and reduce over 1, 2, 3</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">fold(0): starts from the value you give</text>
  <rect x="24" y="54" width="46" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="47.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">0</text>
  <rect x="126" y="54" width="46" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="149.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="70.0,69.0 119.0,69.0"/>
  <path d="M126.0,69.0L119.0,73.0L119.0,65.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="96" y="62" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">+ 1</text>
  <rect x="228" y="54" width="46" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="251.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="172.0,69.0 221.0,69.0"/>
  <path d="M228.0,69.0L221.0,73.0L221.0,65.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="198" y="62" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">+ 2</text>
  <rect x="330" y="54" width="46" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="353.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="274.0,69.0 323.0,69.0"/>
  <path d="M330.0,69.0L323.0,73.0L323.0,65.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="300" y="62" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">+ 3</text>
  <text x="14" y="104" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Empty list: returns 0, the initial value.</text>
  <text x="14" y="138" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">reduce: starts from the first element</text>
  <rect x="126" y="150" width="46" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="149.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <rect x="228" y="150" width="46" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="251.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="172.0,165.0 221.0,165.0"/>
  <path d="M228.0,165.0L221.0,169.0L221.0,161.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="198" y="158" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">+ 2</text>
  <rect x="330" y="150" width="46" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="353.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">6</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="274.0,165.0 323.0,165.0"/>
  <path d="M330.0,165.0L323.0,169.0L323.0,161.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="300" y="158" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">+ 3</text>
  <text x="14" y="200" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Empty list: throws, there is no first element.</text>
</svg>
```

### Q42. What is the difference between `any` and `all`?

`any { condition }` returns true if at least one element matches. `all { condition }` returns true if all elements match. On empty collections, `any` returns false and `all` returns true (vacuous truth). Example: `list.any { it > 10 }` (is there a large element?), `list.all { it > 0 }` (are all positive?). Often combined: `if (!any { it.invalid } && all { it.verified })` — logical operations on collections.

### Q43. Explain distinct, distinctBy, and dropDuplicates.

`distinct()` returns unique elements (uses `equals` and `hashCode`). `distinctBy { selector }` removes duplicates based on a property: `users.distinctBy { it.email }` keeps first occurrence per email. No `dropDuplicates` in standard — `distinct` is the function. For multisets or complex dedup logic, use `groupBy` then `mapValues { it.value.first() }`. Order is preserved (removes duplicates, keeps first). Useful for: removing API duplicates, deduping database results.

### Q44. What is the difference between take and drop?

`take(n)` returns first n elements. `drop(n)` skips first n elements and returns the rest. `takeWhile { condition }` returns elements while condition is true. `dropWhile { condition }` skips while condition is true. Example: `list.take(3)` gets `[1, 2, 3]` from `[1..5]`; `list.drop(2)` gets `[3, 4, 5]`. Useful for: pagination (`drop(page * size).take(size)`), ignoring headers, reading partial streams.

### Q45. Explain withIndex and its use case.

`withIndex()` pairs each element with its index: `list.withIndex()` returns `Iterable<IndexedValue<T>>`. Access via `.index` and `.value`. Useful when you need indices in a functional chain: `list.withIndex().filter { it.index % 2 == 0 }` gets even-indexed elements. Alternative to manual indexing: `for ((index, value) in list.withIndex())` using destructuring. Cleaner than `list.mapIndexed { i, x -> ... }` when you need only indices, not a transformation.

### Q46. What is partition and when is it useful?

`partition { condition }` splits a collection into two: matching and non-matching. Returns a `Pair<List, List>`: `val (evens, odds) = list.partition { it % 2 == 0 }`. Useful for: separating valid/invalid items, grouping by a binary condition, parallel processing (process evens and odds separately). More explicit than two separate `filter` calls (which iterates twice). Example: `results.partition { it.success }.let { (good, bad) -> ... }`.

### Q47. Explain zip and unzip.

`zip(other)` pairs elements from two collections: `list1.zip(list2)` returns `List<Pair<T, U>>` with minimum length. `zipWithNext()` pairs consecutive elements. `unzip()` reverses: `pairs.unzip()` returns `Pair<List<T>, List<U>>`. Example: `listOf("a", "b").zip(listOf(1, 2))` returns `[(a, 1), (b, 2)]`. Useful for: combining parallel streams, aligning data, transposing. Watch out: zip truncates to the shorter list.

---

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 210" role="img" aria-label="Two lists are paired position by position and the extra element of the longer list is dropped" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">zip pairs by position</text>
  <text x="14" y="57" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">list1</text>
  <text x="14" y="87" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">list2</text>
  <text x="14" y="151" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">zip</text>
  <rect x="90" y="38" width="66" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="123.0" y="56.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">a</text>
  <rect x="90" y="68" width="66" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="123.0" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="123.0,96.0 123.0,125.0"/>
  <path d="M123.0,132.0L119.0,125.0L127.0,125.0Z" fill="var(--accent)"/>
  <rect x="90" y="132" width="66" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="123.0" y="150.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">(a, 1)</text>
  <rect x="176" y="38" width="66" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="209.0" y="56.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">b</text>
  <rect x="176" y="68" width="66" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="209.0" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="209.0,96.0 209.0,125.0"/>
  <path d="M209.0,132.0L205.0,125.0L213.0,125.0Z" fill="var(--accent)"/>
  <rect x="176" y="132" width="66" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="209.0" y="150.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">(b, 2)</text>
  <rect x="262" y="38" width="66" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="295.0" y="56.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">c</text>
  <text x="295" y="86" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">no partner:</text>
  <text x="295" y="102" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">dropped</text>
  <text x="200" y="186" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The result is as long as the shorter list.</text>
  <text x="200" y="203" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">unzip() goes the other way: pairs back to two lists.</text>
</svg>
```

## Coroutines

### Summary

**What this topic covers**

The async story that defines modern Kotlin and the topic that dominates any serious interview. Three concern areas live here: (1) the **execution model** — coroutines as lightweight suspendable computations, `suspend` functions and suspension points, the `Continuation` machinery the compiler emits, threads vs coroutines, dispatchers (`Main`, `IO`, `Default`, `Unconfined`), and `CoroutineContext` as the bag-of-elements that carries job, dispatcher, and exception handler across suspensions; (2) the **structured concurrency model** — `CoroutineScope`, parent-child `Job` hierarchies, `launch` vs `async` vs `runBlocking` vs `withContext`, cooperative cancellation with `isActive`/`yield`/`ensureActive`, `withTimeout`, `SupervisorJob` for independent children, and `CoroutineExceptionHandler` for unhandled failures; (3) the **stream layer on top** — `Flow` as a cold async sequence, `StateFlow` and `SharedFlow` as hot state and event streams, operators (`map`, `filter`, `flatMapLatest`, `collect`, `launchIn`), `Channel`s for actor-style message passing, backpressure strategies, and `Mutex` for coroutine-safe locking. The 25 questions here are the single largest section of this primer for a reason.

**Mental model**

Three ideas anchor everything. (1) **`suspend` is a compile-time transform, not a runtime construct**. Every `suspend fun` is rewritten by the compiler into a state machine that takes a hidden `Continuation` parameter; suspension points are state transitions, and when the coroutine resumes the JVM jumps back into the same state machine. There are no green threads, no fibers — just compiler-generated callbacks that happen to read like sequential code. (2) **Structured concurrency means jobs form a tree**. Every coroutine launched from a scope becomes a child of that scope's job. Cancelling the scope cancels every descendant. A child's failure cancels its siblings (unless the parent is a `SupervisorJob`). This is the safety property that distinguishes coroutines from threads: leaks are nearly impossible if you avoid `GlobalScope`. (3) **Cold vs hot is about who drives emission**. A cold `Flow` runs its block once per collector; a hot `SharedFlow`/`StateFlow` runs forever and broadcasts to whoever is listening. Cold flows are pull-based; hot flows are push-based.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 282" role="img" aria-label="A failing child cancels siblings under a Job but not under a SupervisorJob" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">One child fails: what happens to the others?</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="14" y="42" width="172" height="44" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="100" y="60.6" text-anchor="middle">Job</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="100" y="75.6" text-anchor="middle">cancelled too</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="32,86 32,208"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="32,116 52,116"/>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="52" y="100" width="134" height="32" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="119" y="120.1" text-anchor="middle">A: cancelled</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="32,160 52,160"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="52" y="144" width="134" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="119" y="164.1" text-anchor="middle">B: fails</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="32,204 52,204"/>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="52" y="188" width="134" height="32" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="119" y="208.1" text-anchor="middle">C: cancelled</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="214" y="42" width="172" height="44" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="300" y="60.6" text-anchor="middle">SupervisorJob</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="300" y="75.6" text-anchor="middle">keeps running</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="232,86 232,208"/>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="232,116 252,116"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="252" y="100" width="134" height="32" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="319" y="120.1" text-anchor="middle">A: keeps running</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="232,160 252,160"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="252" y="144" width="134" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="319" y="164.1" text-anchor="middle">B: fails</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="232,204 252,204"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="252" y="188" width="134" height="32" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="319" y="208.1" text-anchor="middle">C: keeps running</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="254" text-anchor="middle">Either way the exception still needs a handler.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="269" text-anchor="middle">Cancel the scope and every child goes with it.</text>
</svg>
```

**Key terms**

- **Coroutine** — a suspendable computation; cheap (thousands per thread) because suspension means returning to the dispatcher, not blocking the OS thread.
- **`suspend` function** — function the compiler may suspend at any call to another `suspend` function; can only be called from another suspend context.
- **`CoroutineScope`** — the entry point for launching coroutines; bound to a lifetime via its `Job`.
- **`Job`** — handle to a coroutine; supports `cancel`, `join`, `invokeOnCompletion`; forms a parent-child tree.
- **`Dispatcher`** — chooses the thread or thread pool a coroutine resumes on; `Main`, `IO` (large pool, blocking-friendly), `Default` (CPU-bound, sized to cores), `Unconfined` (starts on the caller's thread, resumes on whichever thread resumed it).
- **`launch` vs `async` vs `withContext` vs `runBlocking`** — fire-and-forget, deferred result, context switch with a value, and thread-blocking bridge respectively.
- **Structured concurrency** — every coroutine is a child of some scope; cancellation and failure propagate through the tree.
- **`SupervisorJob`** — child failures don't cancel siblings; used for independent concurrent tasks (e.g. multiple network calls).
- **`CoroutineExceptionHandler`** — last-resort handler for uncaught exceptions in `launch` (not `async`, which surfaces on `await`).
- **`Flow`** — cold async stream; lazy, single-shot per collector; built with `flow { emit(...) }` or `flowOf`.
- **`StateFlow` / `SharedFlow`** — hot flows for state (always has a current value) and events (configurable replay/buffer).
- **`Channel`** — coroutine-safe queue with `send`/`receive`; supports buffered, rendezvous, and conflated configurations.

**Why interviewers ask this**

Three signals. (1) **Concurrency reasoning** — backend and Android both rely on coroutines for everything from HTTP handlers to UI state. Interviewers want to hear you talk about cancellation, dispatcher selection, and structured concurrency without prompting. (2) **The cancellation question** — "what happens if you call `delay(1000)` inside a `while(true)` loop and then cancel the scope?" The right answer names `delay` as a suspending function that respects cancellation, the `CancellationException` that propagates through `finally` blocks, and the cooperative-cancellation rule that pure-CPU loops without `yield` won't stop. Get this wrong and you've shipped a coroutine leak. (3) **Flow fluency** — modern Kotlin codebases (especially on Android and in reactive backends) use `StateFlow` for view state, `SharedFlow` for events, `Flow` for streams. Knowing when to use which, and how `flatMapLatest` cancels the previous inner flow, is what senior interviews probe.

**Common confusions**

- "Coroutines are threads" — they're not. A coroutine running on `Dispatchers.IO` may resume on a different thread than it started on; thread-local state is a footgun, dispatcher-context is the right tool.
- "`async` is for concurrency, `launch` is for sequential" — both are concurrent. The difference is `async` returns a `Deferred<T>` you `await` for a value; `launch` returns a `Job` with no result.
- "`runBlocking` is fine in production" — almost never. `runBlocking` blocks an OS thread for the duration of the coroutine; in a server, this defeats the entire async model.
- "Cancellation is automatic" — it's *cooperative*. A coroutine that runs a tight CPU loop without ever calling a suspension point cannot be cancelled. You must check `isActive` or call `yield()`/`ensureActive()`.
- "`async` exceptions wait for `await()`" — only for a root `async` or a direct child of a supervisor, where the exception sits silently in the `Deferred` until you await it. Any other `async` that fails cancels its parent at once, awaited or not.
- "`StateFlow` and `LiveData` are the same" — `StateFlow` is multiplatform, coroutine-native, and not lifecycle-aware. `LiveData` is Android-only and observes the `Lifecycle`. They overlap in role but differ in mechanism.

**What follows from this topic**

Coroutines underpins every modern Kotlin domain. Spring on Kotlin uses `suspend` controller methods and `Flow` return types. Android & Platform Context combines `viewModelScope` with `StateFlow` for UI state. Testing in Kotlin uses `runTest` and virtual time. Spot-the-Bug includes the classic race-condition example because coroutines do not give you free thread safety. If coroutines feel shaky, every other topic from here on becomes harder.

### Q48. What is a coroutine and how does it differ from a thread?

A coroutine is a lightweight abstraction for concurrent code — many can run on a single thread by suspending and resuming. Threads are OS-level; coroutines are language-level. Threads are heavy (stack memory, OS scheduling overhead); coroutines are cheap (thousands can run efficiently). A coroutine can suspend at suspension points (marked `suspend`) and resume later without blocking the thread. Ideal for I/O-heavy code (network, database) where threads would waste resources waiting.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 252" role="img" aria-label="Two blocked threads each hold on while waiting, one thread serves two coroutines that suspend" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Waiting: blocked threads, suspended coroutines</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Two threads, each blocked while it waits</text>
  <text x="14" y="70" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Thread 1</text>
  <rect x="80" y="52" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="110.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="140" y="52" width="170" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="225.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">blocked</text>
  <rect x="310" y="52" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="340.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <text x="14" y="102" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Thread 2</text>
  <rect x="80" y="84" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="110.0" y="101.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="140" y="84" width="170" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="225.0" y="101.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">blocked</text>
  <rect x="310" y="84" width="60" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="340.0" y="101.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <text x="14" y="142" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">One thread, two coroutines</text>
  <text x="14" y="170" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Thread 1</text>
  <rect x="80" y="152" width="60" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="110.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="140" y="152" width="60" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="170.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <rect x="200" y="152" width="66" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="233.0" y="169.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">free</text>
  <rect x="266" y="152" width="60" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="296.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A</text>
  <rect x="326" y="152" width="60" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="356.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="110.0,178.0 110.0,192.0 296.0,192.0 296.0,185.0"/>
  <path d="M296.0,178.0L300.0,185.0L292.0,185.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="203" y="206" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A is suspended here, then resumes</text>
  <text x="200" y="230" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A blocked thread is held for the whole wait.</text>
  <text x="200" y="247" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">A suspended coroutine hands its thread back.</text>
</svg>
```

### Q49. Explain suspend functions and suspension points.

A `suspend` function can be paused and resumed: `suspend fun fetchData(): String`. The `suspend` keyword marks that this function can call other suspend functions and be suspended. Suspension points are calls to other suspend functions (or explicit `suspendCancellableCoroutine`). When a coroutine hits a suspension point, it yields the thread to other work — the thread is not blocked. Suspension points are checked at compile time. You cannot call suspend functions from normal code; you need a coroutine or another `suspend` function.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 224" role="img" aria-label="A coroutine suspends at a call, its thread does other work, and the coroutine resumes when the result is ready" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Through a suspension point and back</text>
  <text x="14" y="72" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Coroutine</text>
  <text x="14" y="134" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Thread</text>
  <rect x="90" y="54" width="90" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="135.0" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">runs</text>
  <rect x="180" y="54" width="116" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="238.0" y="72.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">suspended</text>
  <rect x="296" y="54" width="90" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="341.0" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">resumes</text>
  <rect x="90" y="116" width="90" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="135.0" y="134.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">coroutine</text>
  <rect x="180" y="116" width="116" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="238.0" y="134.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">other work</text>
  <rect x="296" y="116" width="90" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="341.0" y="134.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">coroutine</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="180.0,38.0 180.0,152.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="296.0,38.0 296.0,152.0"/>
  <text x="180" y="168" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">calls fetchData()</text>
  <text x="296" y="168" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">result is ready</text>
  <text x="200" y="195" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The suspension point is the call to a suspend function.</text>
  <text x="200" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The coroutine waits. The thread does not.</text>
</svg>
```

### Q50. What are launch and async builders?

`launch` starts a coroutine that returns `Job` — fire-and-forget, returns immediately. `async` starts a coroutine that returns `Deferred<T>` — you must await the result. Use `launch` for tasks you don't need a result from (logging, analytics). Use `async` when you need the result and want to await it: `val result = async { fetchData() }.await()`. Both inherit parent scope by default (structured concurrency). Neither blocks the thread — they suspend, allowing other work to proceed.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 264" role="img" aria-label="Launch returns a Job and the caller carries on, async returns a Deferred whose result the caller awaits" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">launch and async, seen from the caller</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">launch: returns a Job at once</text>
  <text x="14" y="67" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">caller</text>
  <rect x="80" y="50" width="304" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="232.0" y="67.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">carries on, no result to collect</text>
  <text x="14" y="107" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">coroutine</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="100.0,76.0 100.0,103.0 117.0,103.0"/>
  <path d="M124.0,103.0L117.0,107.0L117.0,99.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="124" y="90" width="166" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="207.0" y="107.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">runs</text>
  <text x="14" y="148" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">async: returns a Deferred&lt;T&gt; at once</text>
  <text x="14" y="173" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">caller</text>
  <rect x="80" y="156" width="120" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="140.0" y="173.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">carries on</text>
  <rect x="200" y="156" width="100" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="250.0" y="173.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">await()</text>
  <rect x="300" y="156" width="84" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="342.0" y="173.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">has result</text>
  <text x="14" y="213" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">coroutine</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="100.0,182.0 100.0,209.0 117.0,209.0"/>
  <path d="M124.0,209.0L117.0,213.0L117.0,205.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="124" y="196" width="146" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="197.0" y="213.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">runs</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="270.0,209.0 314.0,209.0 314.0,189.0"/>
  <path d="M314.0,182.0L318.0,189.0L310.0,189.0Z" fill="var(--accent)"/>
  <text x="322" y="206" text-anchor="start" font-size="11.5" fill="var(--accent)">value</text>
  <text x="200" y="246" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">await() suspends the caller, it does not block the thread.</text>
</svg>
```

```kotlin
GlobalScope.launch { delay(100) }  // fire-and-forget
val result = GlobalScope.async { "hello" }.await()
```

### Q51. Explain CoroutineScope and GlobalScope.

`CoroutineScope` defines the lifetime and context of coroutines launched in it. `GlobalScope` is a scope with no parent — coroutines don't care when they finish. Avoid `GlobalScope` in production code (leaks resources, hard to cancel). Instead, create scopes tied to lifecycles: `viewModelScope`, `lifecycleScope` (Android), or explicit scopes via `MainScope()`. Structured concurrency ties scope lifetime to a parent job — when scope is cancelled, all children cancel. Essential for resource cleanup.

### Q52. What are Dispatchers and how do they work?

Dispatchers specify which thread pool a coroutine runs on:
- `Dispatchers.Main` — main/UI thread (Android, Swing)
- `Dispatchers.IO` — thread pool optimized for I/O (network, files)
- `Dispatchers.Default` — thread pool for CPU-heavy work
- `Dispatchers.Unconfined` — resumes on the thread that called resume (avoid unless you know why)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="Main runs on one UI thread, IO and Default run on thread pools, Unconfined has no pool" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A dispatcher picks the threads</text>
  <text x="59" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Dispatchers.</text>
  <text x="207" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">threads</text>
  <text x="280" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">work</text>
  <rect x="14" y="52" width="90" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="59.0" y="70.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Main</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="104.0,66.0 143.0,66.0"/>
  <path d="M150.0,66.0L143.0,70.0L143.0,62.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="150" y="52" width="114" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="207.0" y="70.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">the UI thread</text>
  <text x="280" y="70" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">UI updates</text>
  <rect x="14" y="92" width="90" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="59.0" y="110.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">IO</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="104.0,106.0 143.0,106.0"/>
  <path d="M150.0,106.0L143.0,110.0L143.0,102.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="150.0" y="92" width="25.5" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="179.5" y="92" width="25.5" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="209.0" y="92" width="25.5" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="238.5" y="92" width="25.5" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="280" y="110" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">network, files</text>
  <rect x="14" y="132" width="90" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="59.0" y="150.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Default</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="104.0,146.0 143.0,146.0"/>
  <path d="M150.0,146.0L143.0,150.0L143.0,142.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="150.0" y="132" width="25.5" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="179.5" y="132" width="25.5" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="209.0" y="132" width="25.5" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="238.5" y="132" width="25.5" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="280" y="150" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">CPU-heavy work</text>
  <rect x="14" y="172" width="90" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="59.0" y="190.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Unconfined</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="104.0,186.0 143.0,186.0"/>
  <path d="M150.0,186.0L143.0,190.0L143.0,182.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="156" y="190" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">whichever thread called resume</text>
  <text x="200" y="224" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">IO and Default stand for pools: sizes are tuned for you.</text>
  <text x="200" y="241" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">withContext moves a coroutine from one to another.</text>
</svg>
```

You specify via `launch(Dispatchers.IO) { ... }` or `withContext(Dispatchers.IO)`. Dispatchers enable switching contexts (e.g., fetch on IO, update UI on Main). The thread pool size is tuned automatically; don't create too many custom dispatchers.

### Q53. What is withContext and when do you use it?

`withContext(dispatcher)` suspends, switches to a different dispatcher, executes the block, then returns to the original dispatcher. Example: `val data = withContext(Dispatchers.IO) { fetchFromNetwork() }` fetches on IO thread, then resumes on the caller's dispatcher. Used for: context switching without launching a separate concurrent coroutine. Unlike `launch`, `withContext` returns a value and suspends, so it's useful for sequential operations requiring different dispatchers.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 212" role="img" aria-label="The coroutine moves from Main to IO for the block and back to Main with the result" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">withContext(Dispatchers.IO), called on Main</text>
  <text x="14" y="62" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Main</text>
  <text x="14" y="130" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">IO</text>
  <rect x="60" y="44" width="84" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="102.0" y="62.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">before</text>
  <rect x="144" y="44" width="146" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="217.0" y="62.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">suspended</text>
  <rect x="290" y="44" width="96" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="338.0" y="62.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">uses data</text>
  <rect x="154" y="112" width="126" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="217.0" y="130.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">fetch</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="134.0,72.0 134.0,126.0 147.0,126.0"/>
  <path d="M154.0,126.0L147.0,130.0L147.0,122.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="280.0,126.0 300.0,126.0 300.0,79.0"/>
  <path d="M300.0,72.0L304.0,79.0L296.0,79.0Z" fill="var(--accent)"/>
  <text x="126" y="104" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">switch</text>
  <text x="308" y="104" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">data, back</text>
  <text x="200" y="170" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">One coroutine all the way: nothing new is launched.</text>
  <text x="200" y="187" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The next line waits for the block, so the code is in order.</text>
  <text x="200" y="204" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Main is free for other work in the meantime.</text>
</svg>
```

### Q54. Explain coroutine cancellation.

Cancellation is cooperative — calling `job.cancel()` sets a flag, but the coroutine must check for cancellation and exit. Check via `yield()` or `isActive`. Example: `while (isActive) { ... }` exits gracefully when cancelled. `delay()`, `withTimeout()`, and other suspend functions respond to cancellation. If a coroutine ignores cancellation, it runs until completion. Always use `try/finally` for cleanup (closing resources, logging) — cancellation throws `CancellationException` but finally blocks always run.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 226" role="img" aria-label="Cancel sets a flag, the loop sees it through isActive or delay, and finally runs" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Cancellation only works if you check</text>
  <rect x="10" y="62" width="96" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="58.0" y="80.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">job.cancel()</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="106.0,76.0 143.0,76.0"/>
  <path d="M150.0,76.0L143.0,80.0L143.0,72.0Z" fill="var(--accent)"/>
  <text x="128" y="68" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">flag</text>
  <rect x="150" y="62" width="100" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200.0" y="80.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">isActive?</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="250.0,76.0 289.0,76.0"/>
  <path d="M296.0,76.0L289.0,80.0L289.0,72.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="272" y="69" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">yes</text>
  <rect x="296" y="62" width="90" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="341.0" y="80.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">work, delay</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="341.0,62.0 341.0,40.0 200.0,40.0 200.0,55.0"/>
  <path d="M200.0,62.0L196.0,55.0L204.0,55.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="270" y="34" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">next round</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,90.0 200.0,129.0"/>
  <path d="M200.0,136.0L196.0,129.0L204.0,129.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="192" y="116" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">no</text>
  <rect x="130" y="136" width="140" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200.0" y="155.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">finally: cleanup()</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="341.0,90.0 341.0,151.0 277.0,151.0"/>
  <path d="M270.0,151.0L277.0,147.0L277.0,155.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="333" y="116" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">delay() throws</text>
  <text x="200" y="194" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">delay() notices the cancel by itself, a plain loop does not.</text>
  <text x="200" y="211" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Code that never checks runs on to its end.</text>
</svg>
```

```kotlin
try {
  while (isActive) { delay(100); ... }
} finally {
  cleanup()
}
```

### Q55. What is withTimeout and withTimeoutOrNull?

`withTimeout(timeMillis) { ... }` throws `TimeoutCancellationException` if the block doesn't complete in time. `withTimeoutOrNull(timeMillis) { ... }` returns null instead of throwing. Example: `val data = withTimeoutOrNull(5000) { fetchData() }` — if fetch takes > 5s, data is null. Useful for: preventing hung operations, respecting user-visible timeouts (network requests, animations). Cancellation happens gracefully — the coroutine exits, finally blocks run, and exceptions are handled.

### Q56. Explain Flow and cold vs hot streams.

`Flow<T>` is a coroutine-friendly stream — lazily evaluated, cold by default (each collector triggers its own execution). Example: `flow { emit(1); emit(2) }` doesn't execute until `collect { ... }` is called. Hot streams (like `SharedFlow`, `StateFlow`) emit regardless of collectors. `Flow` is like Sequence (lazy); hot streams are like List (eager). Use `Flow` for one-time data streams (API responses, database queries); use `StateFlow` for state (current user, UI state) where late collectors need the latest value.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="A cold flow runs once per collector, a hot flow is one source shared by all collectors" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Cold flow and hot flow</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Cold: Flow</text>
  <rect x="30" y="52" width="120" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="90.0" y="70.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">flow { }, run 1</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="150.0,66.0 253.0,66.0"/>
  <path d="M260.0,66.0L253.0,70.0L253.0,62.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="204" y="60" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1, 2</text>
  <rect x="260" y="52" width="110" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="315.0" y="70.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">collector A</text>
  <rect x="30" y="88" width="120" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="90.0" y="106.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">flow { }, run 2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="150.0,102.0 253.0,102.0"/>
  <path d="M260.0,102.0L253.0,106.0L253.0,98.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="204" y="96" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1, 2</text>
  <rect x="260" y="88" width="110" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="315.0" y="106.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">collector B</text>
  <text x="14" y="134" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">Nothing runs until collect. Each one starts its own run.</text>
  <text x="14" y="166" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Hot: SharedFlow, StateFlow</text>
  <rect x="30" y="194" width="120" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="90.0" y="212.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">one source</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="150.0,202.0 253.0,190.8"/>
  <path d="M260.0,190.0L253.5,194.7L252.6,186.8Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="150.0,214.0 253.0,225.2"/>
  <path d="M260.0,226.0L252.6,229.2L253.5,221.3Z" fill="var(--accent)"/>
  <rect x="260" y="176" width="110" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="315.0" y="194.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">collector A</text>
  <rect x="260" y="212" width="110" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="315.0" y="230.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">collector B</text>
  <text x="14" y="256" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">It emits whether or not anyone is collecting.</text>
</svg>
```

### Q57. What are operators on Flow (map, filter, flatMapLatest)?

Flow operators transform the stream:
- `map { transform }` — transforms each element
- `filter { condition }` — keeps matching elements
- `flatMapLatest { Flow }` — replaces the inner flow (cancels previous)
- `take(n)` — emits first n elements
- `collect { action }` — terminal operation, performs action on each

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 232" role="img" aria-label="Each typed value cancels the search before it and only the last search finishes" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">flatMapLatest: a new value cancels the old flow</text>
  <text x="14" y="54" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">typed</text>
  <rect x="80" y="36" width="40" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="100.0" y="54.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">k</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="90.0,64.0 90.0,75.0"/>
  <path d="M90.0,82.0L86.0,75.0L94.0,75.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="80" y="82" width="76" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="118.0" y="99.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">search k</text>
  <rect x="156" y="36" width="40" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="176.0" y="54.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">ko</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="166.0,64.0 166.0,109.0"/>
  <path d="M166.0,116.0L162.0,109.0L170.0,109.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="156" y="116" width="76" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="194.0" y="133.2" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">search ko</text>
  <rect x="232" y="36" width="40" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="252.0" y="54.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">kot</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="242.0,64.0 242.0,143.0"/>
  <path d="M242.0,150.0L238.0,143.0L246.0,143.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="232" y="150" width="110" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="287.0" y="167.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">search kot</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="342.0,163.0 365.0,163.0"/>
  <path d="M372.0,163.0L365.0,167.0L365.0,159.0Z" fill="var(--accent)"/>
  <text x="376" y="142" text-anchor="end" font-size="11.5" fill="var(--accent)">result</text>
  <text x="72" y="99" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">cancelled</text>
  <text x="148" y="133" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">cancelled</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="80.0,192.0 379.0,192.0"/>
  <path d="M386.0,192.0L379.0,196.0L379.0,188.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="72" y="196" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">time</text>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Good for search and for loading only the latest request.</text>
</svg>
```

`flatMapLatest` is special — when a new upstream value arrives, it cancels the previous inner flow and starts a new one. Useful for: searches (when user types, cancel previous search), API requests (fetch latest). Operators are chainable and lazy — nothing happens until `collect` is called.

### Q58. Explain StateFlow and ReplayCache.

`StateFlow<T>` is a hot, state-holding flow — always has a current value, new collectors get the latest immediately. Created via `MutableStateFlow(initialValue)`. Example: `val count = MutableStateFlow(0)` and `count.value = 1`. Unlike `Flow`, `StateFlow` requires a current value and replays it to new collectors. Use for: UI state, reactive variables. A plain `Flow` has no replay cache; to replay n emissions, use `MutableSharedFlow(replay = n)` or convert with `flow.shareIn(scope, started, replay = n)`.

### Q59. Explain SharedFlow.

`SharedFlow<T>` is a hot, multi-collector flow with configurable replay and buffering. `MutableSharedFlow(replay = 1)` replays 1 emission to new collectors. Useful for: events (multiple interested parties), bus patterns, state sharing. Unlike `StateFlow` (which is always `replay(1)`), `SharedFlow` is flexible. Example: `val events = MutableSharedFlow<Event>()` and multiple collectors `events.collect { ... }` all receive the same events. Watch out: the buffer is `replay` + `extraBufferCapacity` (both 0 by default); a large one costs memory, and when it is full `emit` suspends for slow collectors.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 226" role="img" aria-label="A late collector first receives the last event again and then every new one" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">SharedFlow with replay = 1</text>
  <text x="14" y="64" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">events</text>
  <text x="14" y="112" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">collector A</text>
  <text x="14" y="160" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">collector B</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="104.0,60.0 117.0,60.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="143.0,60.0 177.0,60.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="203.0,60.0 317.0,60.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="343.0,60.0 381.0,60.0"/>
  <path d="M388.0,60.0L381.0,64.0L381.0,56.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="130" cy="60" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="130" y="64.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="190" cy="60" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="190" y="64.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="330" cy="60" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="330" y="64.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="104.0,108.0 117.0,108.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="143.0,108.0 177.0,108.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="203.0,108.0 317.0,108.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="343.0,108.0 381.0,108.0"/>
  <path d="M388.0,108.0L381.0,112.0L381.0,104.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="130" cy="108" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="130" y="112.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <circle cx="190" cy="108" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="190" y="112.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="330" cy="108" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="330" y="112.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="236.0,156.0 249.0,156.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="275.0,156.0 317.0,156.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="343.0,156.0 381.0,156.0"/>
  <path d="M388.0,156.0L381.0,160.0L381.0,152.0Z" fill="currentColor" fill-opacity=".75"/>
  <circle cx="262" cy="156" r="13" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="262" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <circle cx="330" cy="156" r="13" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
  <text x="330" y="160.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">3</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="236.0,38.0 236.0,176.0"/>
  <text x="228" y="160" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">joins here</text>
  <text x="262" y="188" text-anchor="middle" font-size="11.5" fill="var(--accent)">replayed</text>
  <text x="200" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Collector B never sees 1. It gets 2 replayed, then 3 live.</text>
</svg>
```

### Q60. What is the difference between Flow.collect and Flow.launchIn?

`collect { ... }` is a suspend function — it collects all emissions and suspends until the flow completes. Must be called from a coroutine. `launchIn(scope)` launches collection in a background coroutine within the scope — returns immediately. Example: `stateFlow.launchIn(viewModelScope)` starts collection without blocking; `flow.collect { ... }` inside a coroutine waits for all emissions. Use `launchIn` for side effects (observation); use `collect` when you need sequential processing or a value afterwards.

### Q101. Explain the job hierarchy and structured concurrency.

Structured concurrency: parent-child job relationships ensure orderly cancellation and error handling. When you `launch { ... }` in a scope, the created job becomes a child. If parent is cancelled, all children cancel. If a child fails, parent is notified (default: cancels all siblings). Example: `GlobalScope.launch { }` has no parent (bad); `viewModelScope.launch { }` has viewModelScope as parent (good). This prevents resource leaks and ensures cleanup. Jobs form a tree; cancellation goes down to the children, while failure goes up to the parent and from there to the siblings.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 254" role="img" aria-label="Cancelling a parent cancels all its children, and a failing child reaches the parent and then its siblings" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">The job tree: how cancel and failure travel</text>
  <text x="100" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Parent is cancelled</text>
  <rect x="56" y="54" width="88" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="100.0" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">parent</text>
  <rect x="14" y="118" width="80" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="54.0" y="136.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">child</text>
  <rect x="106" y="118" width="80" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="146.0" y="136.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">child</text>
  <rect x="14" y="176" width="80" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="54.0" y="194.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">grandchild</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="80.0,82.0 58.1,112.3"/>
  <path d="M54.0,118.0L54.9,110.0L61.3,114.7Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="120.0,82.0 141.9,112.3"/>
  <path d="M146.0,118.0L138.7,114.7L145.1,110.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="54.0,146.0 54.0,169.0"/>
  <path d="M54.0,176.0L50.0,169.0L58.0,169.0Z" fill="var(--accent)"/>
  <text x="146" y="172" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">all of them</text>
  <text x="146" y="188" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">are cancelled</text>
  <text x="300" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A child fails</text>
  <rect x="256" y="54" width="88" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="300.0" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">parent</text>
  <rect x="214" y="118" width="80" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="254.0" y="136.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">fails</text>
  <rect x="306" y="118" width="80" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="346.0" y="136.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">sibling</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="254.0,118.0 275.9,87.7"/>
  <path d="M280.0,82.0L279.1,90.0L272.7,85.3Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="320.0,82.0 341.9,112.3"/>
  <path d="M346.0,118.0L338.7,114.7L345.1,110.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="258" y="102" text-anchor="end" font-size="12.5" font-weight="600" fill="currentColor">1</text>
  <text x="344" y="102" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">2</text>
  <text x="300" y="172" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1. the parent is told</text>
  <text x="300" y="188" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2. siblings are cancelled</text>
  <text x="200" y="228" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The right side is the default, with an ordinary Job.</text>
  <text x="200" y="245" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">GlobalScope.launch has no parent: nothing above cancels it.</text>
</svg>
```

### Q102. What is Dispatchers.Main and why do you need it?

`Dispatchers.Main` executes coroutines on the main/UI thread. Used for: UI updates, event handlers. Other dispatchers (IO, Default) execute on thread pools. You switch to Main via `withContext(Dispatchers.Main)` after background work. Example: `val data = withContext(Dispatchers.IO) { fetch() }; withContext(Dispatchers.Main) { ui.update(data) }`. `Dispatchers.Main` is platform-specific — Android provides it, JVM/desktop don't have a default. Not specifying a dispatcher uses the inherited one (context propagation).

### Q103. Explain channels and their relationship to Flow.

Channels (`Channel<T>`) are queues for coroutine communication — `send()` and `receive()` are suspend functions. Example: `val channel = Channel<Int>(); launch { channel.send(1) }; channel.receive()`. Hot (they exist independently of receivers, though by default `send()` suspends until someone receives). Flow is a separate, cold stream type with operators (map, filter, etc.): its code runs once per collector, and it only uses a channel internally for things like `buffer` and `flowOn`. Channels are lower-level; Flow is higher-level and easier to use. Channels useful for: actor models, complex coordination. Flow preferable for most cases.

```kotlin
val channel = Channel<Int>()
launch { channel.send(1) }
val x = channel.receive()
```

### Q104. Explain context preservation and CoroutineContext.

`CoroutineContext` carries context across suspend points — job, dispatcher, exception handler, etc. When you `launch { }`, the context is inherited: same dispatcher, job parent, etc. You can override: `launch(Dispatchers.IO + exceptionHandler) { }` combines contexts. `withContext(dispatcher)` temporarily switches context, then restores. Context propagation ensures: cleanup works, exceptions are handled, dispatchers are respected. You rarely create context manually; Spring/Android/Ktor manage it.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 224" role="img" aria-label="The child gets its own job under the parent, the passed dispatcher and the inherited handler" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">launch(Dispatchers.IO): what the child gets</text>
  <text x="14" y="73" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Parent</text>
  <text x="14" y="155" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Child</text>
  <text x="120" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Job</text>
  <rect x="70" y="54" width="100" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="120.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Job</text>
  <rect x="70" y="136" width="100" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="120.0" y="155.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">new Job</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="120.0,84.0 120.0,129.0"/>
  <path d="M120.0,136.0L116.0,129.0L124.0,129.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="128" y="114" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">linked</text>
  <text x="225" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Dispatcher</text>
  <rect x="175" y="54" width="100" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="225.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Main</text>
  <rect x="175" y="136" width="100" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="225.0" y="155.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">IO</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="225.0,84.0 225.0,129.0"/>
  <path d="M225.0,136.0L221.0,129.0L229.0,129.0Z" fill="var(--accent)"/>
  <text x="233" y="114" text-anchor="start" font-size="11.5" fill="var(--accent)">replaced</text>
  <text x="330" y="44" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Handler</text>
  <rect x="280" y="54" width="100" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="330.0" y="73.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">handler</text>
  <rect x="280" y="136" width="100" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="330.0" y="155.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">handler</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="330.0,84.0 330.0,129.0"/>
  <path d="M330.0,136.0L326.0,129.0L334.0,129.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="338" y="114" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">kept</text>
  <text x="200" y="194" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">What you pass to launch replaces that part of the context.</text>
  <text x="200" y="211" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The child's Job has the parent's Job as its parent.</text>
</svg>
```

### Q105. Explain exception handling in coroutines (CoroutineExceptionHandler).

By default, unhandled exceptions crash the coroutine and its scope. Use `CoroutineExceptionHandler` to customize: `val handler = CoroutineExceptionHandler { _, ex -> logger.error(ex) }`. Launch with handler: `launch(handler) { throw Exception() }`. The handler is called, exception doesn't crash. Caveat: handler only catches uncaught exceptions from `launch` (fire-and-forget); `async` stores exceptions in the result and rethrows them on `await()`, but a failed child `async` also cancels its parent. The handler only acts on root coroutines (or direct children of a supervisor); on a nested `launch` it is ignored. Always handle exceptions in production code.

### Q106. Explain the `runBlocking` function and when to use it.

`runBlocking` blocks the current thread, running a coroutine to completion, then returns. Example: `runBlocking { delay(1000); println("done") }` — blocks for 1 second. Used in: main functions (to bridge suspend to blocking), integration tests, demonstrations. Avoid in production async code — blocking defeats the purpose of coroutines. Used in examples because a plain `main` isn't suspend (`suspend fun main()` also works). For tests, use `runTest` (kotlinx-coroutines-test) instead.

### Q107. What is the difference between `launch`, `async`, and `runBlocking`?

- `launch`: fire-and-forget, returns `Job`, called on a `CoroutineScope`, non-blocking
- `async`: returns result via `await()`, called on a `CoroutineScope`, non-blocking, returns `Deferred<T>`
- `runBlocking`: blocks current thread, a coroutine builder that bridges blocking code to suspend code

Use `launch` for side effects (logging, analytics). Use `async` for results you need to await. Use `runBlocking` only to bridge suspend to blocking code (main functions, tests). Mixing them: `launch { async { ... }.await() }` is valid but async's advantage is moot (you're not parallelizing).

### Q134. Explain actor pattern with coroutines.

Actor pattern: encapsulate mutable state and expose it via message passing (instead of shared mutable state). Kotlin: `actor<Message> { for (msg in channel) { when (msg) { ... } } }` creates an actor. Send messages: `actor.send(Message(...))`. Useful for: shared resources (database connections, caches), avoiding locks. Actors process messages serially (no concurrency within actor), making state updates safe. Actors scale better than threads because they're lightweight.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 224" role="img" aria-label="Several coroutines send messages into a channel and one loop handles them in turn and owns the count" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">An actor: one loop owns the state</text>
  <rect x="10" y="50" width="72" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="46.0" y="67.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">sender</text>
  <rect x="10" y="88" width="72" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="46.0" y="105.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">sender</text>
  <rect x="10" y="126" width="72" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="46.0" y="143.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">sender</text>
  <rect x="132" y="34" width="258" height="134" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="144" y="52" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">actor</text>
  <rect x="144" y="88" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="166" y="88" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="188" y="88" width="22" height="26" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="177" y="132" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">channel</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="82.0,63.0 137.7,90.9"/>
  <path d="M144.0,94.0L136.0,94.4L139.5,87.3Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="82.0,101.0 137.0,101.0"/>
  <path d="M144.0,101.0L137.0,105.0L137.0,97.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="82.0,139.0 137.7,111.1"/>
  <path d="M144.0,108.0L139.5,114.7L136.0,107.6Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="210.0,101.0 229.0,101.0"/>
  <path d="M236.0,101.0L229.0,105.0L229.0,97.0Z" fill="var(--accent)"/>
  <rect x="236" y="86" width="62" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="267.0" y="105.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">loop</text>
  <text x="267" y="132" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">one message</text>
  <text x="267" y="148" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">at a time</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="298.0,101.0 315.0,101.0"/>
  <path d="M322.0,101.0L315.0,105.0L315.0,97.0Z" fill="var(--accent)"/>
  <rect x="322" y="86" width="58" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="351.0" y="105.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">count</text>
  <text x="351" y="76" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">private</text>
  <text x="200" y="194" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Only the loop touches count, so no lock is needed.</text>
  <text x="200" y="211" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">To read it, send a message that carries a reply slot.</text>
</svg>
```

```kotlin
sealed class CounterMsg
object IncMsg : CounterMsg()
class GetMsg(val response: CompletableFuture<Int>) : CounterMsg()

val counter = actor<CounterMsg> {
  var count = 0
  for (msg in channel) {
    when (msg) {
      is IncMsg -> count++
      is GetMsg -> msg.response.complete(count)
    }
  }
}
```

### Q135. Explain backpressure and how to handle it in coroutines.

Backpressure: producer is faster than consumer, so messages pile up (memory issue). Solutions: buffer (bounded, slow producer when full), drop (drop old messages), suspend (producer waits for consumer). `Channel<T>(capacity)` sets buffer size. `Channel(UNLIMITED)` buffers everything (careful!), `Channel(RENDEZVOUS)` has no buffer (producer waits). `Flow` has built-in backpressure — `emit` suspends until the collector has processed the value. Hot flows (`SharedFlow`, `StateFlow`) with bounded buffers can handle backpressure via drop/buffer strategies.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 284" role="img" aria-label="A fast producer fills the buffer before a slow consumer, with four ways to handle it" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Backpressure: what a full buffer does</text>
  <rect x="14" y="32" width="110" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="69.0" y="50.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">fast producer</text>
  <rect x="156" y="32" width="88" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200.0" y="50.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">buffer</text>
  <rect x="276" y="32" width="110" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="331.0" y="50.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">slow consumer</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="124.0,46.0 149.0,46.0"/>
  <path d="M156.0,46.0L149.0,50.0L149.0,42.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="244.0,46.0 269.0,46.0"/>
  <path d="M276.0,46.0L269.0,50.0L269.0,42.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="14" y="100" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">No buffer</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="92.0,96.0 229.0,96.0"/>
  <path d="M236.0,96.0L229.0,100.0L229.0,92.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="268" y="93" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">producer waits for</text>
  <text x="268" y="109" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">the consumer</text>
  <text x="14" y="144" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Bounded</text>
  <rect x="92" y="126" width="24" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="116" y="126" width="24" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="140" y="126" width="24" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="164" y="126" width="24" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="268" y="137" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">when full, the</text>
  <text x="268" y="153" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">producer waits</text>
  <text x="14" y="188" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Drop</text>
  <rect x="92" y="170" width="24" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="116" y="170" width="24" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="140" y="170" width="24" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="164" y="170" width="24" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="196" y="188" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">oldest</text>
  <text x="268" y="181" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">when full, old</text>
  <text x="268" y="197" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">messages are lost</text>
  <text x="14" y="232" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Unlimited</text>
  <rect x="92" y="214" width="24" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="116" y="214" width="24" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="140" y="214" width="24" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="164" y="214" width="24" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="188" y="214" width="24" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="212" y="214" width="24" height="28" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="246" y="232" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">...</text>
  <text x="268" y="225" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">never full, but</text>
  <text x="268" y="241" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">memory grows</text>
  <text x="200" y="272" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">In a Channel, RENDEZVOUS is the one with no buffer.</text>
</svg>
```

### Q136. Explain mutex and the difference from Java locks.

Mutex: mutual exclusion lock for coroutines (non-blocking). `val lock = Mutex(); lock.withLock { ... }` ensures only one coroutine enters the block at a time. Other coroutines suspend, not block. Advantage over `synchronized`: doesn't block threads. Use `Mutex` in coroutine code; use `ReentrantLock` in blocking code. kotlinx.coroutines has no read-write version; blocking JVM code can use `ReentrantReadWriteLock` (multiple readers, single writer). Avoid low-level locking; high-level patterns (actors, channels) are often better.

### Q137. Explain supervisor jobs and error propagation.

`SupervisorJob` changes error propagation: when a child fails, other children aren't cancelled (only the failed one). Regular job (default): child failure cancels all siblings. Example: `supervisorScope { launch { throw Ex() }; launch { ... } }` — second launch continues even if first throws. Useful for: independent tasks (one failure shouldn't stop others). Exception still isn't caught (must handle with try/catch or exception handler). Supervisor jobs require more thought (not a silver bullet).

### Q138. Explain the `yield` function and cooperative cancellation.

`yield()` is a suspension point: coroutine can be cancelled here. Also yields the thread to other work (scheduler point). Use in loops to allow cancellation: `while (isActive) { work(); yield() }` checks for cancellation and lets scheduler run other coroutines. Without `yield()`, a long-running coroutine blocks others (busy loop). Suspension functions like `delay()` and `suspendCancellableCoroutine` also respond to cancellation. Manual yielding is a cooperative concurrency pattern — essential for large computations.

---

## OOP, Operators & Delegation

### Summary

**What this topic covers**

The object-oriented machinery Kotlin inherits from Java plus the operator and delegation features that distinguish it. Three concern areas live here: (1) the **classical OOP refresher** — abstract classes vs interfaces, overriding vs overloading, the Liskov substitution principle, interface segregation, composition vs inheritance, the template method pattern, and the factory pattern as Kotlin reshapes it with companion-object `invoke`; (2) **delegation** — class delegation via `by` to forward an interface to a backing object, property delegation via `by` to a delegate that implements `getValue`/`setValue`, and the standard delegate suite (`lazy`, `observable`, `vetoable`, `notNull`, and a `Map` as the delegate); (3) **operator overloading** — `plus`, `minus`, `times`, `div`, `rem`, `compareTo`, `equals`, `get`/`set` for `[]`, `invoke` for `()`, `rangeTo` for `..`, `iterator` for `for`, plus the `componentN` operators that power destructuring. The 13 questions in this topic cover the OO design vocabulary every senior interviewer expects.

**Mental model**

Two ideas explain almost everything. (1) **Delegation is composition with syntax sugar**. `class LoggedList<T>(private val backing: MutableList<T>) : MutableList<T> by backing` tells the compiler to generate every `MutableList` method as a forwarding call to `backing`. You then override only what you want to change. This is the decorator pattern made cheap — no boilerplate, no risk of forgetting a method. Property delegation generalises the same idea: `val name by lazy { ... }` lets a delegate object intercept get/set, hiding the storage and timing decisions. (2) **Operators are just methods with conventional names**. `a + b` compiles to `a.plus(b)`. `a[i]` is `a.get(i)`. `a()` is `a.invoke()`. There's no special operator machinery; you implement `operator fun plus(other: T): T` and the compiler wires up the syntax. This is why DSLs can use `+`, `..`, and `()` so freely — they're not magic, just convention-bound method names.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 274" role="img" aria-label="Class delegation: the compiler writes forwarding methods, you override one" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">What "by backing" generates</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="14" y="112" width="70" height="40" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="49" y="136.1" text-anchor="middle">Caller</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="112" y="42" width="160" height="186" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="192" y="60" text-anchor="middle">LoggedList</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="122" y="68" width="140" height="36" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="192" y="82.6" text-anchor="middle">add()</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="192" y="97.6" text-anchor="middle">yours: log, forward</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="262,86 294,86"/>
  <path fill="var(--accent)" d="M302,86L294,90.5L294,81.5Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="122" y="107" width="140" height="36" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="192" y="121.6" text-anchor="middle">get()</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="192" y="136.6" text-anchor="middle">generated</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="262,125 294,125"/>
  <path fill="currentColor" fill-opacity=".8" d="M302,125L294,129.5L294,120.5Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="122" y="146" width="140" height="36" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="192" y="160.6" text-anchor="middle">remove()</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="192" y="175.6" text-anchor="middle">generated</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="262,164 294,164"/>
  <path fill="currentColor" fill-opacity=".8" d="M302,164L294,168.5L294,159.5Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="122" y="185" width="140" height="36" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="192" y="199.6" text-anchor="middle">all the others</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="192" y="214.6" text-anchor="middle">generated</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="262,203 294,203"/>
  <path fill="currentColor" fill-opacity=".8" d="M302,203L294,207.5L294,198.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="84,132 102,132"/>
  <path fill="currentColor" fill-opacity=".8" d="M110,132L102,136.5L102,127.5Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="304" y="68" width="82" height="153" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="345" y="133.6" text-anchor="middle">backing</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="345" y="148.6" text-anchor="middle">the real</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="345" y="163.6" text-anchor="middle">MutableList</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="250" text-anchor="middle">LoggedList implements the interface and holds a list.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="265" text-anchor="middle">It does not extend one: there is no super to call.</text>
</svg>
```

**Key terms**

- **Class delegation (`by`)** — forwards an implemented interface to a constructor-provided object, generating each forwarded method automatically.
- **Property delegation (`by`)** — replaces a property's backing field with a delegate object implementing `getValue`/`setValue` (or `ReadOnlyProperty`/`ReadWriteProperty`).
- **`lazy`** — standard delegate; computes once on first access, caches the result, thread-safe by default (configurable).
- **`observable`/`vetoable`** — delegates that fire callbacks on assignment; `vetoable` can reject the new value.
- **Abstract class vs interface** — abstract classes can hold state and have a constructor; interfaces can have default methods but no state (their properties have no backing field).
- **`override` / `open` / `final`** — Kotlin requires explicit `open` to allow overriding, and explicit `override` when subclassing. Overriding a method preserves `open` by default; mark it `final override` to stop the chain.
- **Liskov substitution** — a subclass must be usable wherever the superclass is expected; Kotlin's variance, immutability, and explicit `override` reinforce this.
- **Operator function** — a method named after an operator and prefixed `operator`; the compiler resolves `a OP b` to the corresponding call.
- **`invoke` operator** — lets an object be called like a function; `obj(x)` compiles to `obj.invoke(x)`.
- **`get` / `set` operators** — power the indexing syntax `obj[k]` and `obj[k] = v`.
- **`componentN`** — destructuring operators; data classes generate them automatically for primary-constructor properties.
- **Factory via companion `invoke`** — `companion object { operator fun invoke(...) = MyClass(...) }` lets `MyClass(x)` route through a factory while still looking like a constructor call.

**Why interviewers ask this**

Three signals. (1) **OO design taste** — composition vs inheritance, ISP, and LSP are evergreen interview questions because they predict whether a candidate will produce a maintainable class hierarchy or a fragile one. Kotlin's `by`, sealed classes, and default-`final` posture all bias toward composition; interviewers want candidates who *agree* with that bias and can articulate why. (2) **Delegation fluency** — `class Foo(impl: Bar) : Bar by impl` is one of Kotlin's most distinctive features. Candidates who can explain when class delegation beats inheritance, and who can name `lazy`/`observable`/`Delegates.notNull` from memory, are signalling real production experience. (3) **Operator restraint** — operator overloading is powerful and easy to misuse. Senior interviews probe whether a candidate knows when *not* to overload (`+` should always mean addition-like; `invoke` should make sense semantically as "calling" the object).

**Common confusions**

- "Class delegation is inheritance" — it's not. `class Foo : Bar by impl` does not extend `Bar`; it implements `Bar` and forwards calls. There is no `super.method()` available.
- "`override` is optional" — it's required. Forgetting `override` is a compile error, by design; this is one of the changes Kotlin made to prevent silent overrides.
- "Abstract classes can do everything interfaces can, and more" — they can hold state, but you only get one. Interfaces let you mix in many capabilities. Prefer interfaces unless you genuinely need state in the base.
- "Operator overloading lets me invent new operators" — it doesn't. The set of overloadable operators is fixed and conventional-name-driven; you can't add `<>` or `**`.
- "`invoke` and `()` are the same as a constructor" — `invoke` lets you call an *instance* like a function. Even `companion object`'s `invoke` is calling the companion *instance*; the syntax happens to look constructor-like.
- "Property delegation has no cost" — each delegated property emits a `KProperty` reference and a delegate object. For one-shot lazy values this is negligible; for thousands of instances it adds up.

**What follows from this topic**

DSL Design layers on top of operator overloading (especially `invoke`, `get`, `rangeTo`) and lambdas with receivers. Spring on Kotlin uses constructor injection plus `by lazy` for expensive beans. Android & Platform Context uses `by viewModels()`, `by navArgs()`, `by lazy` — all property delegates. Advanced Concepts revisits `by` for the decorator pattern. If delegation feels unfamiliar, the Spring and Android sections will read like magic.

### Q61. Explain delegation in Kotlin and the `by` keyword.

Delegation forwards method calls to a delegate object: `class A(val b: B) : Interface by b`. Class A implements Interface by delegating to `b`. Example: `class LoggedList<T>(val list: MutableList<T> = mutableListOf()) : MutableList<T> by list`. Reduces boilerplate — you don't implement all interface methods, just delegate. Useful for: decorators, adapters, mixins. Kotlin supports both class delegation and property delegation (custom getters/setters).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 216" role="img" aria-label="A LoggedList receives calls and forwards each one to the list it wraps" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Class delegation: by list</text>
  <rect x="10" y="88" width="66" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="43.0" y="107.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">caller</text>
  <rect x="118" y="34" width="130" height="138" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="183" y="52" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">LoggedList</text>
  <rect x="306" y="34" width="84" height="138" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="348" y="52" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">list</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="76.0,103.0 111.0,103.0"/>
  <path d="M118.0,103.0L111.0,107.0L111.0,99.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="130" y="64" width="106" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="183.0" y="81.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">add()</text>
  <rect x="314" y="64" width="68" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="348.0" y="81.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">add()</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="236.0,77.0 307.0,77.0"/>
  <path d="M314.0,77.0L307.0,81.0L307.0,73.0Z" fill="var(--accent)"/>
  <rect x="130" y="98" width="106" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="183.0" y="115.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">get()</text>
  <rect x="314" y="98" width="68" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="348.0" y="115.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">get()</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="236.0,111.0 307.0,111.0"/>
  <path d="M314.0,111.0L307.0,115.0L307.0,107.0Z" fill="var(--accent)"/>
  <rect x="130" y="132" width="106" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="183.0" y="149.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">remove()</text>
  <rect x="314" y="132" width="68" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="348.0" y="149.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">remove()</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="236.0,145.0 307.0,145.0"/>
  <path d="M314.0,145.0L307.0,149.0L307.0,141.0Z" fill="var(--accent)"/>
  <text x="200" y="190" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The compiler writes the forwarding methods for you.</text>
  <text x="200" y="207" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">LoggedList is a MutableList, but list does the work.</text>
</svg>
```

### Q62. Explain property delegation and custom delegates.

Property delegation lets you customize property access: `val name: String by lazy { ... }` computes the value on first access. Custom delegates implement `ReadOnlyProperty<C, T>` or `ReadWriteProperty<C, T>` with `getValue` and `setValue`. Useful for: lazy initialization, observable properties (e.g., UI updates on change), validation, computed properties. Standard delegates: `lazy`, `observable`, `vetoable`, `notNull`. Delegates move logic out of the property into a reusable object.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 230" role="img" aria-label="Reading a property calls getValue on its delegate and writing it calls setValue" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Property delegation: reads and writes go elsewhere</text>
  <rect x="14" y="50" width="116" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="72.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">read name</text>
  <rect x="14" y="98" width="116" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="72.0" y="117.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">write name</text>
  <rect x="212" y="34" width="174" height="126" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="226" y="50" width="146" height="30" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="299.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">getValue()</text>
  <rect x="226" y="98" width="146" height="30" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="299.0" y="117.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">setValue()</text>
  <text x="299" y="149" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)">delegate object</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="130.0,65.0 219.0,65.0"/>
  <path d="M226.0,65.0L219.0,69.0L219.0,61.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="130.0,113.0 219.0,113.0"/>
  <path d="M226.0,113.0L219.0,117.0L219.0,109.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="14" y="150" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">var name by delegate</text>
  <text x="14" y="184" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Standard delegates</text>
  <rect x="14" y="193" width="66" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="47.0" y="210.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">lazy</text>
  <rect x="88" y="193" width="100" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="138.0" y="210.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">observable</text>
  <rect x="196" y="193" width="94" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="243.0" y="210.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">vetoable</text>
  <rect x="298" y="193" width="88" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="342.0" y="210.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">notNull</text>
</svg>
```

```kotlin
class User {
  var name: String by observable("") { _, old, new ->
    println("$old -> $new")
  }
}
```

### Q63. What is an abstract class vs an interface in Kotlin?

Abstract classes can have mutable state, constructors, and non-abstract methods. Interfaces cannot have state (their `val` and `var` properties have no backing field) or constructors, but can have default methods. Use abstract class for: shared mutable state, constructor initialization, template methods. Use interface for: capability contracts, multiple inheritance, extension function entry points. With default methods (Java 8, Kotlin always), the gap narrowed. Default: prefer interfaces; use abstract classes only when you need state or constructor.

### Q64. Explain method overriding and how it differs from overloading.

Overriding replaces a parent's method with a child's implementation (virtual dispatch at runtime). Mark parent method `open`, child uses `override`. Overloading defines multiple methods with the same name but different parameters (resolved at compile-time). Kotlin requires `open` explicitly (unlike Java) to prevent accidental fragile base class problems. You cannot override if the parent didn't mark the method `open`. Overloading works normally; Kotlin resolves the right method at compile time.

### Q65. What is the liskov substitution principle and how does Kotlin enforce it?

LSP states: a subclass can replace a parent without breaking code. Kotlin enforces this via type safety — you cannot override a method with an incompatible signature. Variance (`out`/`in`) also enforces LSP for generics. Example: if parent returns `Any`, child can return `String` (covariance) but not vice versa. Immutability helps — data classes are final, so nobody can subclass one and add mutable state. Kotlin's design encourages LSP-safe code.

### Q66. Explain the factory pattern and how Kotlin simplifies it.

Factory pattern creates objects without specifying exact classes. Kotlin simplifies via: `companion object { fun create(...): MyClass = ... }` instead of separate `Factory` class. Better: `invoke` operator: `operator fun invoke(...) = MyClass(...)` on a companion object lets you call `MyClass(...)` as a factory (make the constructor `private`: a visible constructor with the same signature wins). Even better: use sealed classes + factory functions to ensure exhaustiveness. Kotlin's inline functions and DSLs often eliminate factory patterns altogether.

```kotlin
class MyClass private constructor(val x: Int) {
  companion object {
    operator fun invoke(x: Int) = MyClass(x * 2)
  }
}
```

### Q67. Explain interface segregation and how it relates to Kotlin.

Interface segregation: prefer many specific interfaces over one bloated interface. Instead of `interface Repository { fun get(); fun save(); fun delete(); }`, split into `interface Readable { fun get() }` and `interface Writable { fun save(); fun delete() }`. Clients depend only on what they need. Kotlin makes this easy with default methods and composition. Java 8+ allows default methods but Kotlin encourages this from the start. Results in more flexible, testable code.

### Q68. What is composition and how does it relate to inheritance?

Composition: `class A { val b = B() }` — A owns a B. Inheritance: `class A : B` — A is a B. Prefer composition to inheritance (more flexible, easier to test). Kotlin's `by` keyword makes delegation (a composition pattern) idiomatic. Example: `class LoggedList<T>(val list: MutableList<T>) : MutableList<T> by list` is composition under the hood. Inheritance is more rigid — if B changes, A breaks. Composition is flexible — you can replace B with a mock in tests.

### Q69. Explain the template method pattern and how Kotlin simplifies it.

Template method: define a skeleton in a parent, let children fill in details. Example: `abstract class Parser { fun parse() { validate(); process(); output() } }` with abstract `validate()`, `process()`, `output()`. Kotlin simplifies with default methods and functional composition. Often, a higher-order function is cleaner: `fun parse(onValidate: () -> Unit, onProcess: () -> Unit, ...)` eliminates inheritance. Use template method when you have a complex, reusable algorithm with pluggable steps; otherwise, composition is simpler.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="A parent class defines parse as three steps and each subclass fills the steps in" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Template method: the parent fixes the order</text>
  <rect x="14" y="30" width="372" height="98" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200" y="48" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">abstract class Parser</text>
  <text x="26" y="70" text-anchor="start" font-size="11.5" fill="var(--accent)">parse() runs, in this order:</text>
  <rect x="26" y="82" width="100" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="76.0" y="101.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">validate()</text>
  <rect x="150" y="82" width="100" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="200.0" y="101.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">process()</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="126.0,97.0 143.0,97.0"/>
  <path d="M150.0,97.0L143.0,101.0L143.0,93.0Z" fill="var(--accent)"/>
  <rect x="274" y="82" width="100" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="324.0" y="101.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">output()</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="250.0,97.0 267.0,97.0"/>
  <path d="M274.0,97.0L267.0,101.0L267.0,93.0Z" fill="var(--accent)"/>
  <rect x="40" y="166" width="140" height="44" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="110" y="184" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Subclass A</text>
  <text x="110" y="201" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">fills in the steps</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="110.0,166.0 110.0,135.0"/>
  <path d="M110.0,128.0L114.0,135.0L106.0,135.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="220" y="166" width="140" height="44" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="290" y="184" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Subclass B</text>
  <text x="290" y="201" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">fills in the steps</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="290.0,166.0 290.0,135.0"/>
  <path d="M290.0,128.0L294.0,135.0L286.0,135.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="200" y="151" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">extends</text>
  <text x="200" y="236" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Dashed steps are abstract: the parent has no body for them.</text>
</svg>
```

### Q115. Explain operator overloading and common operators.

Operator overloading: implement operator methods. Example: `operator fun plus(other: Complex) = Complex(real + other.real, imag + other.imag)` lets `a + b` call `a.plus(b)`. Common: `+` (plus), `-` (minus), `*` (times), `/` (div), `%` (rem), `==` (equals), `<` (compareTo), `[]` (get/set), `()` (invoke), `..` (rangeTo). Useful for: DSLs, domain-specific values. Don't overload if it's confusing — `+` should mean addition, not something weird.

```kotlin
data class Complex(val real: Double, val imag: Double) {
  operator fun plus(other: Complex) = Complex(real + other.real, imag + other.imag)
}
```

### Q116. Explain the `invoke` operator and its use cases.

`operator fun invoke(...)` lets you call an object like a function: `val adder = { a: Int, b: Int -> a + b }; adder(1, 2)`. More generally: `class Multiplier(val x: Int) { operator fun invoke(y: Int) = x * y }; val times3 = Multiplier(3); times3(5)` returns 15. Use cases: function-like objects, command pattern, strategy pattern. Less common than other operators but powerful for DSLs and functional programming.

### Q117. Explain the `get` and `set` operators.

`operator fun get(key: K): V` lets `obj[key]` return a value. `operator fun set(key: K, value: V)` lets `obj[key] = value` set a value. Example: `class Store { operator fun get(item: String) = prices[item]; operator fun set(item: String, price: Double) { prices[item] = price } }`. Turns objects into maps/arrays. Useful for: matrix libraries, caching, configuration maps. Works on any object; not limited to collections.

### Q118. Explain destructuring with component functions.

`operator fun componentN()` lets destructuring unpack objects: `data class Point(val x: Int, val y: Int)` auto-generates `component1()` (returns x), `component2()` (returns y). Then: `val (a, b) = point` unpacks. Custom: `class Custom { operator fun component1() = "first"; operator fun component2() = "second" }`. Destructuring combines `componentN()` functions. Data classes generate one per primary constructor property; the standard library gives arrays and lists `component1()` to `component5()`. Useful for: returning multiple values, pattern matching.

---

## Spring on Kotlin

### Summary

**What this topic covers**

The intersection of Spring's enterprise machinery and Kotlin's ergonomic upgrades. Three concern areas live here: (1) the **Spring bean and DI vocabulary as Kotlin reshapes it** — `@Bean`, `@Component`/`@Service`/`@Repository`, `@Configuration`, constructor injection without `@Autowired`, named parameters and default arguments as a substitute for builder beans, and the `beans { }` Kotlin DSL as an alternative to annotations; (2) **transactional and data-access concerns** — `@Transactional` semantics including class-level vs method-level scope and the self-invocation proxy trap, Spring Data repository interfaces with Kotlin-friendly extensions like `findByIdOrNull`, and JPA's quirks when applied to Kotlin's null-aware, `val`-by-default class model; (3) **alternatives within the Kotlin ecosystem** — JetBrains Exposed (DAO and DSL flavours) as a Kotlin-first SQL framework, and Ktor as a coroutine-native, lightweight alternative to Spring Boot for greenfield Kotlin services. The 9 questions in this topic cover the architectural choices that define a Kotlin backend project.

**Mental model**

Two ideas explain the section. (1) **Spring loves Kotlin more than Kotlin loves Spring**. Spring 5+ added first-class Kotlin support: null-safe types in `@RequestMapping`, the `beans { }` and `router { }` Kotlin DSLs, `suspend` handler methods in MVC and WebFlux. The combination is genuinely good — Kotlin trims Spring's verbosity by half. But Spring's runtime is still classpath-scanning, proxy-based, and reflection-heavy, which fights Kotlin's compile-time bias. (2) **The `final` default is the friction point**. Kotlin classes are `final` unless declared `open`; Spring's proxies need to subclass at runtime. The `kotlin-spring` Gradle plugin makes `@Component`, `@Service`, `@Repository`, `@Configuration`, `@Controller`, and `@Transactional` classes implicitly `open`. Without it, every class Spring proxies needs an explicit `open` keyword. Similar plugins exist for JPA (`kotlin-jpa` for no-arg constructors) and Allopen (custom annotation-driven opening). Knowing about these plugins is a strong senior signal.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 270" role="img" aria-label="A Spring proxy must subclass the bean; final blocks it until kotlin-spring opens the class" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Why Spring needs the kotlin-spring plugin</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="48" text-anchor="start">Without the plugin</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="14" y="58" width="140" height="46" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="84" y="77.6" text-anchor="middle">Spring proxy</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="84" y="92.6" text-anchor="middle">needs to subclass</text>
  <polyline stroke="currentColor" stroke-opacity=".65" stroke-width="1.6" stroke-dasharray="5 4" fill="none" points="154,81 192,81"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="195,73 211,89"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="195,89 211,73"/>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="250" y="58" width="136" height="46" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="318" y="77.6" text-anchor="middle">Your service</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="318" y="92.6" text-anchor="middle">final by default</text>
  <polyline stroke="currentColor" stroke-opacity=".65" stroke-width="1.6" stroke-dasharray="5 4" fill="none" points="214,81 250,81"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="14" y="124" text-anchor="start">No subclass, so no proxy and no transactions.</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="14,140 386,140"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="164" text-anchor="start">With the plugin</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="14" y="174" width="140" height="46" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="84" y="193.6" text-anchor="middle">Spring proxy</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="84" y="208.6" text-anchor="middle">adds the transaction</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="154,197 240,197"/>
  <path fill="var(--accent)" d="M248,197L240,201.5L240,192.5Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="189" text-anchor="middle">extends</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="250" y="174" width="136" height="46" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="318" y="193.6" text-anchor="middle">Your service</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="318" y="208.6" text-anchor="middle">opened at compile</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="242" text-anchor="middle">Your source does not change. kotlin-jpa does the same</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="257" text-anchor="middle">job for the no-arg constructor Hibernate needs.</text>
</svg>
```

**Key terms**

- **`@Bean`** — method-level annotation that registers the return value as a Spring bean; used in `@Configuration` classes for third-party objects or conditional wiring.
- **`@Component` / `@Service` / `@Repository`** — class-level stereotypes; all register a bean. `@Repository` adds DataAccessException translation; the others are pure semantic markers.
- **`@Configuration`** — marks a class containing `@Bean` factories; Spring CGLIB-proxies the class so inter-`@Bean` calls return cached singletons.
- **Constructor injection** — primary constructor parameters as dependencies; idiomatic in Kotlin, no `@Autowired` needed since Spring 4.3.
- **`@Transactional`** — proxy-based transaction boundary; only intercepts external calls, and never private methods. Self-invocation bypasses the proxy.
- **Spring Data repository** — interface declaring queries; Spring generates the implementation. Kotlin extensions like `findByIdOrNull` smooth the `Optional<T>` returns.
- **`kotlin-spring` compiler plugin** — makes Spring-annotated classes implicitly `open` so the proxy machinery works.
- **`kotlin-jpa` compiler plugin** — synthesises no-arg constructors for `@Entity` classes, which Hibernate requires.
- **Named & default arguments** — replace many `*Builder` patterns; combine cleanly with constructor injection and `@Bean` factories.
- **Exposed** — Kotlin-first SQL library with a typed DSL (`Users.selectAll().where { Users.age greater 18 }`) and an optional DAO layer. No reflection, no proxies.
- **Ktor** — JetBrains' coroutine-native web framework; route DSL, lightweight startup, designed for `suspend` end-to-end.
- **`beans { }` DSL** — Spring 5 Kotlin DSL for registering beans without annotations or reflection; used for functional bean definition.

**Why interviewers ask this**

Three signals. (1) **Real-world wiring** — Spring is the dominant Kotlin backend framework, and most production code is Kotlin Spring. Interviewers ask to confirm you can ship a service, not just write language features in isolation. (2) **The plugin trap** — candidates who don't know about `kotlin-spring` and `kotlin-jpa` write Kotlin Spring code that mysteriously fails until they add `open` everywhere. Naming the plugins is a real-experience signal. (3) **Architectural taste** — the Exposed-vs-JPA and Ktor-vs-Spring questions probe whether a candidate can articulate trade-offs: maturity vs ergonomics, ecosystem depth vs startup time, reflection cost vs feature breadth. Senior interviews want opinions backed by reasoning, not template answers.

**Common confusions**

- "Constructor injection requires `@Autowired`" — not since Spring 4.3 on single-constructor classes. Kotlin's primary-constructor syntax makes this the default.
- "`@Transactional` on a private method works" — it doesn't. Spring's proxy intercepts only external calls to methods it can override. Self-invocation (`this.foo()`) bypasses the proxy entirely.
- "Data classes work fine as JPA entities" — they often don't. JPA requires a no-arg constructor and mutable fields; data classes have neither by default. Use the `kotlin-jpa` plugin and switch to `var`, or model entities as regular classes.
- "Spring is the only option" — Ktor is a real alternative, especially for microservices and coroutine-first designs. Exposed beats JPA for many Kotlin teams.
- "`@Repository` is mandatory" — Spring Data auto-detects repository interfaces; you can omit `@Repository` and it still works. The annotation adds exception translation, not detection.
- "Kotlin and Spring's reflection are friends" — Spring's component scanning, proxy generation, and AOT compilation all assume open classes and mutable beans. Kotlin's defaults work *against* this; the compiler plugins exist precisely because the impedance is real.

**What follows from this topic**

Spring on Kotlin builds on every prior topic — null safety in request/response models, data classes for DTOs, coroutines in WebFlux controllers, delegation for repository decorators. Testing in Kotlin returns here for `@SpringBootTest` integration tests and `MockK` for service mocking. Java Interoperability returns here too: Spring is largely Java code that Kotlin consumes through platform types and SAM conversion. If Spring feels like a black box, treat it as the test of whether you can apply the language fundamentals at production scale.

### Q70. Explain Spring's @Bean annotation and how it works in Kotlin.

`@Bean` marks a method that produces a bean — Spring calls it and registers the return value as a singleton bean. Example: `@Bean fun myService() = MyService()`. Kotlin often uses constructor injection (primary constructor parameters) instead. `@Bean` is useful for: third-party objects (can't annotate the class), conditional beans, complex initialization. Return type is the bean type. Multiple beans of the same type need `@Qualifier` or unique names. In Kotlin, prefer constructor injection and extension functions for creating beans.

### Q71. What is constructor injection and how does Kotlin make it ergonomic?

Constructor injection: pass dependencies via constructor. Spring auto-resolves and injects them. Kotlin syntax: `class UserService(private val repository: UserRepository)` — single expression, no `@Autowired` needed (Spring 4.3+). Advantages: immutable dependencies, testability (pass mocks), explicit dependencies. Java often uses field injection (`@Autowired private UserRepository repo;`) which is weaker (hidden dependencies, harder to test). Kotlin makes constructor injection the default — prefer it over field injection.

### Q72. What is the difference between @Component, @Service, and @Repository?

All are stereotype annotations marking beans for Spring:
- `@Component` — generic bean
- `@Service` — semantic: business logic layer
- `@Repository` — semantic: data access layer, adds exception translation

Spring treats them identically for autowiring; the name is convention for readability and tooling. Use `@Repository` for DAO/repository classes, `@Service` for business logic, `@Component` for generic utilities. In Kotlin with Spring Data, `@Repository` is implicit on interfaces extending `CrudRepository`. Component scanning finds classes by these annotations; an unannotated class needs a `@Bean` method instead.

### Q73. What is @Configuration and how is it different from @Component?

`@Configuration` marks a class containing `@Bean` methods — Spring treats the class specially (CGLIB proxying to ensure singletons). Example: `@Configuration class AppConfig { @Bean fun myService() = ... }`. Unlike `@Component`, Spring intercepts method calls within the class to return singletons (e.g., if you call `myService()` from another `@Bean`, it returns the singleton, not a new instance). Use `@Configuration` for bean factory methods; use `@Component` for regular beans. In Kotlin, you can often use `@Configuration` with `@Bean` to define the entire app context.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" role="img" aria-label="In a Configuration class a proxy returns the singleton, in a Component each call makes a new object" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">@Configuration: calls between @Bean methods</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">@Configuration</text>
  <rect x="14" y="52" width="100" height="40" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="64.0" y="76.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">@Bean other()</text>
  <rect x="170" y="52" width="86" height="40" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="213.0" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">proxy</text>
  <rect x="300" y="52" width="86" height="40" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="343.0" y="76.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">singleton</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="114.0,72.0 163.0,72.0"/>
  <path d="M170.0,72.0L163.0,76.0L163.0,68.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="256.0,72.0 293.0,72.0"/>
  <path d="M300.0,72.0L293.0,76.0L293.0,68.0Z" fill="var(--accent)"/>
  <text x="200" y="111" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">myService() is caught by the CGLIB proxy: always one instance.</text>
  <text x="14" y="148" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">@Component</text>
  <rect x="14" y="158" width="100" height="40" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="64.0" y="182.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">@Bean other()</text>
  <rect x="284" y="158" width="102" height="40" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="335.0" y="182.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">new instance</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="114.0,178.0 277.0,178.0"/>
  <path d="M284.0,178.0L277.0,182.0L277.0,174.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="199" y="170" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">plain call</text>
  <text x="200" y="220" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Nothing catches the call, so the method body runs again.</text>
</svg>
```

### Q74. What is the difference between @Transactional and manual transaction management?

`@Transactional` starts a transaction, runs the method, then commits (or rolls back on exception). Declarative and clean. Manual: `transactionManager.getTransaction(...); try { ... } finally { transactionManager.commit/rollback(); }` — verbose but explicit. Spring also supports programmatic: `TransactionTemplate.execute { ... }`. Declarative is preferred — cleaner, less error-prone. Caveat: `@Transactional` only works on methods the Spring proxy can override (public, and also protected since Spring 6), not private; also doesn't apply to `@Transactional` methods called from other methods in the same class (proxy issue).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 238" role="img" aria-label="Calls from outside pass through the proxy that opens a transaction, calls inside the class skip it" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">@Transactional works through a proxy</text>
  <rect x="10" y="68" width="66" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="43.0" y="87.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">caller</text>
  <rect x="118" y="48" width="100" height="70" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="168" y="88" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Spring proxy</text>
  <rect x="262" y="34" width="126" height="150" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="325" y="52" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">your service</text>
  <rect x="274" y="66" width="102" height="34" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="325.0" y="87.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">save()</text>
  <rect x="274" y="138" width="102" height="34" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="325.0" y="159.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">other()</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="76.0,83.0 111.0,83.0"/>
  <path d="M118.0,83.0L111.0,87.0L111.0,79.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="218.0,83.0 267.0,83.0"/>
  <path d="M274.0,83.0L267.0,87.0L267.0,79.0Z" fill="var(--accent)"/>
  <text x="168" y="136" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">starts a transaction,</text>
  <text x="168" y="152" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">then commits, or rolls</text>
  <text x="168" y="168" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">back on an exception</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="325.0,138.0 325.0,107.0"/>
  <path d="M325.0,100.0L329.0,107.0L321.0,107.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="332" y="123" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">skips it</text>
  <text x="200" y="212" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">save() is @Transactional. A call from other() never reaches</text>
  <text x="200" y="229" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">the proxy, so it starts no transaction.</text>
</svg>
```

### Q75. Explain Kotlin's named parameters and default arguments with Spring.

Named parameters: `myFunction(name = "Alice", age = 30)` names each argument. Default arguments: `fun greet(name: String = "Guest")` provides defaults. Spring benefits: cleaner bean definitions with `@Bean` functions that have many optional params. Example: `@Bean fun service(repo: UserRepository, cache: Cache? = null) = UserService(repo, cache)` — if Spring finds `Cache`, it injects; otherwise uses null. Reduces factory boilerplate. Combined with Kotlin's constructor injection, you get very clean, readable configuration.

### Q76. What is Spring Data and how does Kotlin interact with it?

Spring Data abstracts away boilerplate database code — you define repository interfaces like `interface UserRepository : CrudRepository<User, Long>` and Spring generates implementation. Kotlin pairs well: `CrudRepository.findById(id).orElse(null)` is verbose; Kotlin extension: `fun <T, ID> CrudRepository<T, ID>.findByIdOrNull(id: ID): T? = findById(id).orElse(null)`. Spring Data + Kotlin = minimal code, high productivity. Works with JPA, MongoDB, Redis. Extension functions fill gaps (null handling, functional shortcuts).

### Q77. What is Kotlin's Exposed framework and how does it compare to JPA?

Exposed is a Kotlin-first SQL framework (alternative to JPA/Hibernate). Two APIs: DAO (ORM-like) and DSL (SQL-like). Example DSL: `Users.selectAll().where { Users.age greater 18 }.forEach { ... }`. Advantages: type-safe SQL, simpler than JPA, no reflection needed, composable queries. JPA is more mature, widely used, supports multiple databases easier. Exposed is lighter and more Kotlin-idiomatic but less battle-tested. Use Exposed for new Kotlin projects valuing simplicity; use JPA/Hibernate if you need industry standard or complex relational models.

### Q78. Explain Ktor as an alternative to Spring for Kotlin.

Ktor is a lightweight framework for building async, non-blocking web applications in Kotlin. Built on coroutines, much faster startup, smaller memory footprint than Spring Boot. Example: `get("/users/{id}") { ... }` defines routes. Spring Boot is more feature-complete (transactions, JPA, security modules); Ktor is more minimal and composable. Choose Ktor for: microservices, high-throughput APIs, GraalVM native images, coroutine-first code. Choose Spring for: enterprise, rich ecosystem, widespread team knowledge. Both valid; Ktor is increasingly popular for new Kotlin projects.

---

## Testing in Kotlin

### Summary

**What this topic covers**

The testing toolkit and discipline expected of any Kotlin engineer shipping production code. Three concern areas live here, although the primer's question count is small because the underlying philosophy is shared across languages: (1) **fixture and setup management** — `@BeforeEach`/`@AfterEach` (JUnit 5) and `@BeforeAll`/`@AfterAll` for class-scoped setup, helper factory functions for canonical test data, `by lazy` for expensive shared resources, and the trade-off between sharing fixtures (fast tests, brittle coupling) and re-creating them per test (slow, isolated); (2) **mocking and isolation** — when to use a real dependency, a stub, a spy, or a mock; Mockito-Kotlin and MockK as the two dominant libraries, with MockK being the Kotlin-first choice that handles `final` classes, coroutines, and extension functions out of the box; (3) the **Kotlin testing ecosystem at large** — kotlin.test for assertions, JUnit 5 as the dominant runner, Kotest as the BDD-style alternative, `runTest` from `kotlinx-coroutines-test` for virtual-time coroutine tests, and `@SpringBootTest` / `MockMvc` / `WebTestClient` for integration. The 2 questions here are deliberately broad; the underlying topic is the discipline of writing tests that give confidence to change.

**Mental model**

Two ideas explain the section. (1) **Tests test behaviour, not implementation**. Kotlin's data classes, sealed classes, and value classes make this easier than in Java — equality and structural comparison are built in, so assertions like `assertEquals(expected, actual)` work on whole result graphs. Resist the urge to verify private methods or internal state; if a refactor breaks a test that didn't observe a behaviour change, the test was over-specified. (2) **The mocking decision is structural, not tooling**. If you find yourself mocking many fine-grained collaborators, the design is over-coupled. Kotlin's `class delegation` and constructor injection make it cheap to inject test doubles, but the cheaper path is often to write code with fewer collaborators and use real implementations or thin in-memory fakes. MockK is the right tool when you genuinely need to intercept (e.g. a network client), not when you're papering over a tangled service.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" role="img" aria-label="runBlocking waits out a delay in real time; runTest skips it by moving a virtual clock" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">delay(1000) in a test</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="50" text-anchor="start">runBlocking: real clock</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="14" y="60" width="56" height="32" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="42" y="80.1" text-anchor="middle">act</text>
  <rect fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" x="70" y="60" width="246" height="32" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="193" y="80.1" text-anchor="middle">waits a full second</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="316" y="60" width="70" height="32" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="351" y="80.1" text-anchor="middle">assert</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="122" text-anchor="start">runTest: virtual clock</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="14" y="132" width="56" height="32" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="42" y="152.1" text-anchor="middle">act</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="70" y="132" width="70" height="32" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="105" y="152.1" text-anchor="middle">assert</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="152" y="146" text-anchor="start">the delay is skipped; the test</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="152" y="161" text-anchor="start">clock jumps from 0 to 1000 ms</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="14,182 378,182"/>
  <path fill="currentColor" fill-opacity=".8" d="M386,182L378,186.5L378,177.5Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="198" text-anchor="middle">real time</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="226" text-anchor="middle">Same code under test, same order of events.</text>
</svg>
```

**Key terms**

- **Fixture** — pre-built test data or environment; can be per-test, per-class, or per-suite scope.
- **`@BeforeEach` / `@BeforeAll`** — JUnit 5 lifecycle hooks for per-test and per-class setup; `@AfterEach` / `@AfterAll` are the teardown counterparts.
- **Stub** — a fake that returns canned data; no verification of how it was called.
- **Mock** — a fake that both returns canned data and records calls; you can verify invocations after the fact.
- **Spy** — a real object with selectively-mocked methods; useful when most behaviour is fine but one path needs intercepting.
- **MockK** — Kotlin-first mocking library; handles `final` classes natively, supports `coEvery`/`coVerify` for coroutines, mocks extension functions, top-level functions, and `object` singletons.
- **Mockito-Kotlin** — Mockito wrapper with Kotlin syntax; mocks `final` classes (which Kotlin produces by default) since Mockito 5; older versions need the `mockito-inline` engine.
- **kotlin.test** — multiplatform assertion library; `assertEquals`, `assertTrue`, `assertFailsWith`, `assertNotNull` etc. Wraps the underlying runner (JUnit, JS test framework, etc.).
- **Kotest** — alternative testing framework with BDD-style describe/should blocks, property-based testing, and rich assertion DSL.
- **`runTest`** — coroutine test runner from `kotlinx-coroutines-test`; uses a virtual `TestDispatcher` and skips `delay()` calls to keep tests fast.
- **`TestDispatcher` / `StandardTestDispatcher`** — coroutine dispatcher with controllable virtual time; substitutable for `Dispatchers.Main`/`IO` during tests.
- **`@SpringBootTest`** — full integration test with a real Spring context; pair with `MockMvc` (servlet) or `WebTestClient` (reactive) for HTTP-layer assertions.

**Why interviewers ask this**

Three signals. (1) **Production discipline** — anyone can write a happy-path test; senior candidates know how to test error paths, edge cases, and concurrent behaviour. Asking about `runTest` and virtual time probes whether you've actually shipped coroutine code under test. (2) **The mocking-vs-real decision** — over-mocking is one of the most common antipatterns in Kotlin codebases. Interviewers want to hear "I'd use a real implementation here because it's pure" or "I'd mock this because it talks to the network" — concrete reasoning, not blanket policies. (3) **Tooling fluency** — MockK vs Mockito-Kotlin, JUnit 5 vs Kotest, `@SpringBootTest` vs `@WebMvcTest` are all choices with trade-offs. Candidates who can articulate the choices have shipped at scale; candidates who recite one stack as "the right way" have not.

**Common confusions**

- "Mocks and stubs are the same thing" — stubs return canned data; mocks also record calls so you can verify invocations. A `spy` is a real object with some methods overridden.
- "MockK and Mockito-Kotlin are interchangeable" — MockK is Kotlin-native and handles `final` classes, coroutines, and extension functions out of the box. Mockito-Kotlin mocks `final` classes only since Mockito 5, and needs static mocking for extension functions.
- "Coroutines tests should use `runBlocking`" — they shouldn't. `runBlocking` waits in real time; `runTest` uses virtual time and skips `delay()`. Tests run in milliseconds instead of seconds.
- "Spring tests must be `@SpringBootTest`" — for a controller test, `@WebMvcTest` or `@WebFluxTest` boots only the web layer and is dramatically faster. Full `@SpringBootTest` is the heavyweight, last-resort option.
- "Private methods need direct testing" — if a private method has behaviour worth testing in isolation, it's a public method on a different class. Test the public surface; let private methods be covered by it.
- "More mocks = better isolation" — more mocks = more coupling to implementation. The goal is fewer mocks and richer fakes (or real, in-memory implementations).

**What follows from this topic**

Testing connects every prior topic. Coroutines tests use `runTest` and virtual time. Spring tests use `@SpringBootTest` with MockK or `@MockkBean`. Spot-the-Bug examples are exactly the kind of mistake good tests catch at PR review. If you can't write a confident test for a piece of Kotlin code, you don't really understand what it does — interviewers know this and probe accordingly.

### Q79. What is a test fixture and how do you manage them?

Test fixtures are test data or setup — hardcoded values, mocks, temporary files. Example: `val mockUser = User(1, "Test")` is a fixture. Manage via: `@BeforeEach fun setUp()` (JUnit 5; `@Before` in JUnit 4) for per-test setup, `companion object { @BeforeAll @JvmStatic fun setUpClass() }` (JUnit 5) for once-per-class setup, or Kotlin fixtures: `fun createTestUser() = User(...)`. Keep fixtures minimal and focused on the test's needs — big, shared fixtures make tests brittle. In Kotlin, create fixtures as helper functions or factory objects. Use `by lazy` for expensive setup.

### Q80. Explain mocking and when to use it.

Mocks replace real dependencies with fakes to isolate what you're testing. Example: `val mockRepo = mock<UserRepository> { on { find(1) } doReturn User(1) }` using Mockito. Use mocks when: real dependency is slow (network), has side effects (sends email), or state-dependent (time). Don't mock: value objects, collections, things you're testing. Kotlin libraries: Mockito, MockK (Kotlin-first). Spies: `spy(RealClass())` wraps the real object and verifies calls. Avoid over-mocking — mocks can make tests brittle and hide real bugs.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220" role="img" aria-label="In production the code calls a real repository, in a test it calls a mock with a set answer" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A mock stands in for the real dependency</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">In production</text>
  <rect x="14" y="50" width="100" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="64.0" y="70.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">your code</text>
  <rect x="162" y="50" width="110" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="217.0" y="70.2" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">UserRepository</text>
  <rect x="312" y="50" width="74" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="349.0" y="70.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">database</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="114.0,66.0 155.0,66.0"/>
  <path d="M162.0,66.0L155.0,70.0L155.0,62.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="272.0,66.0 305.0,66.0"/>
  <path d="M312.0,66.0L305.0,70.0L305.0,62.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="14" y="116" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">In a test</text>
  <rect x="14" y="124" width="100" height="32" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="64.0" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">your code</text>
  <rect x="162" y="124" width="110" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="217.0" y="144.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">mockRepo</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="114.0,140.0 155.0,140.0"/>
  <path d="M162.0,140.0L155.0,144.0L155.0,136.0Z" fill="var(--accent)"/>
  <text x="282" y="137" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">find(1) returns</text>
  <text x="282" y="153" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">User(1), as set up</text>
  <text x="200" y="186" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Mock what is slow, has side effects or depends on state.</text>
  <text x="200" y="203" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Do not mock value objects, or the thing you are testing.</text>
</svg>
```

---

## Common Idioms, Pitfalls & Spot-the-Bug

### Summary

**What this topic covers**

The everyday small-syntax decisions a Kotlin engineer makes hundreds of times a day, plus the canonical traps that interviewers love to drop into "spot the bug" rounds. Three concern areas live here: (1) **idiomatic small utilities** — destructuring in `for` loops and elsewhere, `to` for `Pair` construction in map literals, `require`/`requireNotNull`/`check` for precondition validation, `takeIf`/`takeUnless` for conditional pass-through, `repeat` for fixed-count loops, string templates and raw strings; (2) **opinions about defaults** — when not to use `var` (almost always), when not to use `!!` (almost always), and the cultural pressure inside good Kotlin codebases toward `val`, nullable types, and explicit handling; (3) **the spot-the-bug catalogue** — null-safety mistakes, late-init access before initialisation, race conditions from shared mutable state across dispatchers, member-vs-extension dispatch surprises, `inline` plus recursion, `reified` outside `inline`, `data class` with `var` properties breaking `HashSet`/`HashMap` invariants. The 17 questions in this topic are the senior interviewer's playground.

**Mental model**

Two ideas anchor everything. (1) **Kotlin's idioms are opinions, not syntax**. `val` over `var`, `?.` over `!!`, `data class` with all-`val` properties, `require` at the top of a function — none of these are mandated by the compiler, but every well-run Kotlin codebase enforces them via convention, code review, or detekt rules. Knowing the syntax is junior-level; knowing the *defaults* and *escape conditions* is the seniority signal. (2) **Most real bugs share a pattern: they look correct because they compile**. Kotlin's type system catches a vast class of bugs, which conditions readers to trust compiling code. The bugs that remain are the ones the type system *can't* catch — runtime nullability via `!!`, race conditions across dispatchers, `lateinit` before init, member-shadowing of extensions, hash invariants violated by mutation. The skill is reading code with the type checker turned off in your head.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 282" role="img" aria-label="Mutating a data class after adding it to a HashSet sends the lookup to the wrong bucket" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">A var in a data class loses its own bucket</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="192" y="50" text-anchor="middle">Buckets</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="164" y="60" width="56" height="42" rx="4"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="164" y="102" width="56" height="42" rx="4"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="164" y="144" width="56" height="42" rx="4"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="164" y="186" width="56" height="42" rx="4"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="14" y="60" width="112" height="42" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="70" y="77.6" text-anchor="middle">1. add(p)</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="70" y="92.6" text-anchor="middle">x is 1</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="126,81 154,81"/>
  <path fill="currentColor" fill-opacity=".8" d="M162,81L154,85.5L154,76.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="220,81 244,81"/>
  <path fill="currentColor" fill-opacity=".8" d="M252,81L244,85.5L244,76.5Z"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="254" y="60" width="132" height="42" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="320" y="77.6" text-anchor="middle">p lives here</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="320" y="92.6" text-anchor="middle">under its old hash</text>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="14" y="122" width="112" height="34" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="70" y="143.1" text-anchor="middle">2. p.x = 3</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="70,102 70,112"/>
  <path fill="currentColor" fill-opacity=".8" d="M70,120L65.5,112L74.5,112Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="70,156 70,176"/>
  <path fill="currentColor" fill-opacity=".8" d="M70,184L65.5,176L74.5,176Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="14" y="186" width="112" height="42" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="70" y="203.6" text-anchor="middle">3. contains(p)</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="70" y="218.6" text-anchor="middle">x is 3, new hash</text>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="126,207 154,207"/>
  <path fill="var(--accent)" d="M162,207L154,211.5L154,202.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".65" stroke-width="1.6" stroke-dasharray="5 4" fill="none" points="220,207 244,207"/>
  <path fill="currentColor" fill-opacity=".8" d="M252,207L244,211.5L244,202.5Z"/>
  <rect fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" x="254" y="186" width="132" height="42" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="320" y="203.6" text-anchor="middle">Empty</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="320" y="218.6" text-anchor="middle">returns false</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="256" text-anchor="middle">The object is still in the set, but nobody can find it.</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="271" text-anchor="middle">Make the properties val and use copy() instead.</text>
</svg>
```

**Key terms**

- **`require(condition) { msg }`** — precondition check on arguments; throws `IllegalArgumentException`. `requireNotNull(x) { msg }` is the null-specialised variant.
- **`check(condition) { msg }`** — internal state precondition; throws `IllegalStateException`. Use for "this object is in the wrong state" rather than "this argument is wrong".
- **`takeIf { p }` / `takeUnless { p }`** — return the receiver if the predicate holds (or doesn't); otherwise return `null`. Chains naturally with `?.let`.
- **`repeat(n) { ... }`** — `n`-times loop with the iteration index as `it`. Simpler than `for (i in 0 until n)` when you need iteration only, not the index name.
- **`to` infix** — `1 to "a"` returns `Pair(1, "a")`; used in `mapOf` and anywhere a `Pair` is needed.
- **String templates** — `"$name has ${list.size} items"`; raw triple-quoted strings preserve newlines without escaping.
- **`!!` as code smell** — never the right answer in production code unless you've just guarded; prefer `?.`, `?:`, or `requireNotNull` with a real message.
- **`var` discipline** — production Kotlin code defaults to `val`; `var` is justified by a comment or by the obvious need (counters, accumulators inside a loop scope).
- **Member-vs-extension dispatch** — when a member function exists with the same signature as an extension, the member always wins. Adding an extension that's silently shadowed is a debugging hazard.
- **`data class` with `var`** — auto-generated `hashCode` reflects current state; mutating a property after inserting the object into a `HashSet`/`HashMap` breaks the lookup invariant.
- **`lateinit` access before init** — throws `UninitializedPropertyAccessException`; `::prop.isInitialized` guards against it.
- **`inline` with recursion** — `inline` substitutes the body at each call site; a recursive inline call would substitute itself infinitely. The compiler rejects it; you need `tailrec` instead.

**Why interviewers ask this**

Three signals. (1) **Idiomatic instinct** — a candidate who reaches for `require` at the top of a method, uses `?.let` instead of `if (x != null)`, and never types `!!` without grimacing has internalised the language. Idiomatic instinct is hard to fake. (2) **Bug-spotting under pressure** — spot-the-bug questions test whether you read code carefully or skim. The trap snippet usually compiles and looks reasonable; the bug is one line that interacts with a subtle semantic (cancellation, mutability, dispatch order). Candidates who slow down and reason about runtime behaviour win. (3) **Cultural fit with the code review process** — these questions surface the candidate's review eye. Will they catch the `var` in a `data class`? Will they flag a `lateinit` that escapes the constructor without guarantee of init? Will they question a `!!` in a hot path? This predicts whether the candidate will be a net contributor to code quality.

**Common confusions**

- "`require` and `assert` are the same" — `require` is always enforced and throws `IllegalArgumentException`; `assert` is disabled by default at the JVM level and meant for development invariants only. Use `require` for argument validation in production code.
- "`takeIf` short-circuits an exception" — it doesn't. The predicate runs unconditionally; only the *result* changes. If the predicate throws, `takeIf` propagates the exception.
- "`!!` is faster than `?.`" — irrelevant. The throughput difference is negligible; the bug surface is enormous. `!!` is a hostile signal to your reviewers.
- "Mutable `data class` properties are fine if I never put the object in a `Set`" — until someone three months later puts it in a `Set` and the hash invariant collapses silently. Mark properties `val` by default and enforce it in review.
- "Extension functions override members" — they don't. Members always win in dispatch. Naming an extension the same as a member produces a silent shadow.
- "`repeat` provides an index" — yes, as `it`. People often forget this and rewrite `repeat(n) { i -> ... }` unnecessarily.

**What follows from this topic**

This section is the cumulative pressure test. It folds in null safety (Q17–Q26), `inline`/`reified` (Q10, Q16), data classes (Q7), coroutines and dispatchers (Q48–Q60), and member-vs-extension resolution from Fundamentals (Q4). If a candidate breezes through this section, they have actually integrated the language. If they get stuck, the gaps point straight back to whichever earlier topic the trap is built from.

### Q81. Explain destructuring in for loops.

Destructuring in for loops unpacks components: `for ((key, value) in map) { ... }` unpacks map entries. Works on: data classes with `componentN()`, `Pair`, `Triple`, custom objects with `operator fun componentN()`. Example: `for ((index, value) in list.withIndex()) { ... }` unpacks index and value. Reduces intermediate variables and improves readability. Watch out: too many variables cause a compilation error; if you don't need all components, use `_` to ignore: `for ((_, value) in map) { ... }`.

### Q82. Explain the `to` infix function and Pair.

`to` creates a `Pair`: `1 to "a"` is `Pair(1, "a")`. Syntax sugar for `Pair(1, "a")`. Useful in contexts: `mapOf(1 to "a", 2 to "b")` and anywhere a `Pair` is needed. It cannot build a `Triple`: `1 to 2 to 3` is a nested `Pair`. Access via `.first` and `.second`. Kotlin also supports destructuring: `val (a, b) = 1 to "a"`. The real value is readability — `1 to "a"` is clearer than `Pair(1, "a")`. Infix functions in Kotlin allow `a to b` instead of `a.to(b)`.

### Q83. What is the `require` function and when should you use it?

`require(condition) { "message" }` throws `IllegalArgumentException` if condition is false. Used for argument validation: `require(age > 0) { "Age must be positive" }`. Variants: `requireNotNull(x) { "X is required" }` (throws if null), `check(condition)` (precondition check). Good practice: validate at function entry. Unlike assertions, `require` is always checked (assertions can be disabled). Fail fast with clear messages. Better than silent failures or null returns.

```kotlin
fun setAge(age: Int) {
  require(age > 0) { "Age must be positive" }
  this.age = age
}
```

### Q84. Explain the `takeIf` and `takeUnless` functions.

`takeIf { condition }` returns the receiver if condition is true, else null. `takeUnless { condition }` is the opposite. Example: `str.takeIf { it.length > 5 }` returns str if long enough, else null. Useful for: conditional returns without if/else, chaining: `user.takeIf { it.active }?.let { process(it) }`. Replaces: `if (str.length > 5) str else null`. Makes code more functional and readable. Combine with Elvis: `str.takeIf { it.length > 5 } ?: default`.

### Q85. What is the `repeat` function and when is it useful?

`repeat(n) { ... }` executes a block n times. Example: `repeat(5) { println("hello") }` prints "hello" 5 times. Useful for: testing (repeating a test), generating data, simple loops. More concise than `for (i in 0 until 5)` when you don't need the index. If you do need it, `repeat` passes the zero-based index to the lambda: `repeat(5) { i -> println(i) }`.

### Q86. Explain when not to use `var` and prefer `val`.

`var` allows reassignment, but most code doesn't need it. Reassignment makes code harder to reason about — where did the value change? Use `var` only when you actually need to reassign (e.g., loop counters, mutable holders). Prefer `val` + `let` chaining for functional flows. Exception: performance-critical code where reusing a var avoids allocations. Lint rules: many projects forbid `var` unless justified. Kotlin's design encourages `val` (immutability by default).

### Q87. Explain when not to use `!!` (not-null assertion).

`!!` defeats null safety — if the value is null, you get `NullPointerException`. Avoid unless: after a guard clause (`if (x == null) return; x.method()`), inside library code where you document assumptions, or tests (where failure is expected). Alternatives: `x?.method()` (safe call), `x ?: default` (Elvis), `x?.let { method(it) }` (nullable chain). If you find yourself using `!!` often, reconsider your data model — maybe something should be non-nullable, or you need better validation.

### Q88. Explain string templates and formatting.

String templates: `"Hello $name"` interpolates the variable. Complex expressions: `"Result: ${x + 1}"`. Raw strings: `""" line 1 | line 2 """` preserves newlines. For format specifiers, the standard library wraps Java's `String.format` on the JVM: `"%s %d".format(name, age)`. String templates are cleaner than concatenation and Java's `.format()`. For logging/DSLs, use string templates; for user-facing messages, consider i18n.

```kotlin
val msg = "Hello $name, you are ${age + 1} next year"
```

### Q147. Spot the bug: null safety

```kotlin
val name: String? = null
val length = name.length  // Bug: name is nullable, .length is not safe
```

**Fix**: `val length = name?.length ?: 0` (safe call + Elvis) or `val length = name?.length` (nullable result) or guard: `if (name != null) { val length = name.length }`.

### Q148. Spot the bug: mutable default argument

```kotlin
fun createUser(tags: MutableList<String> = mutableListOf()) {
  tags.add("default")
  // Looks like a bug: do all calls share the same list?
}
```

**Fix**: None needed — this is a trick question. Kotlin evaluates a default argument on every call that omits it, so each call gets its own new list (unlike Python, where the default is created once and shared).

### Q149. Spot the bug: late-init access

```kotlin
class Service {
  lateinit var name: String
  fun readName() = name  // Bug: name might not be initialized
}
val s = Service()
println(s.readName())  // UninitializedPropertyAccessException at runtime
```

**Fix**: Check `::name.isInitialized` before use, or guarantee init before access, or use `String? = null` + null check.

### Q150. Spot the bug: concurrency and Dispatchers

```kotlin
var count = 0
launch(Dispatchers.IO) { count++ }
launch(Dispatchers.IO) { count++ }
// Bug: race condition, both launch on IO thread concurrently
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="Two coroutines both read zero and both write one, so one increment is lost" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Two count++ calls, one lost</text>
  <rect x="14" y="30" width="110" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="69.0" y="48.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">coroutine 1</text>
  <rect x="150" y="30" width="100" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="48.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">count</text>
  <rect x="276" y="30" width="110" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="331.0" y="48.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">coroutine 2</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="200.0,58.0 200.0,206.0"/>
  <rect x="24" y="74" width="90" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="69.0" y="90.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">reads 0</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,86.0 121.0,86.0"/>
  <path d="M114.0,86.0L121.0,82.0L121.0,90.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="286" y="106" width="90" height="24" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="331.0" y="122.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">reads 0</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,118.0 279.0,118.0"/>
  <path d="M286.0,118.0L279.0,122.0L279.0,114.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="24" y="138" width="90" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="69.0" y="154.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">writes 1</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="114.0,150.0 193.0,150.0"/>
  <path d="M200.0,150.0L193.0,154.0L193.0,146.0Z" fill="var(--accent)"/>
  <rect x="286" y="170" width="90" height="24" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="331.0" y="186.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">writes 1</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="286.0,182.0 207.0,182.0"/>
  <path d="M200.0,182.0L207.0,178.0L207.0,186.0Z" fill="var(--accent)"/>
  <rect x="150" y="206" width="100" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="224.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">count is 1</text>
  <text x="262" y="224" text-anchor="start" font-size="12.5" font-weight="600" fill="var(--accent)">not 2</text>
  <text x="200" y="254" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">count++ is a read, then a write: they can interleave.</text>
</svg>
```

**Fix**: Use `Mutex`, `AtomicInteger`, or avoid shared mutable state (actor pattern, message passing).

### Q151. Spot the bug: extension function not called

```kotlin
class Foo { fun bar() = "foo" }
fun Foo.bar() = "extension"  // Bug: extension is defined but never called
val f = Foo()
println(f.bar())  // Prints "foo" (member takes precedence)
```

**Fix**: Member functions have precedence over extensions. Extensions only apply if no member exists. Use a different name or move logic to the class.

### Q152. Spot the bug: inline recursion

```kotlin
inline fun factorial(n: Int): Int =
  if (n <= 1) 1 else n * factorial(n - 1)
// Bug: does not compile, an inline function cannot be recursive
```

**Fix**: Drop `inline` and use `tailrec` with an accumulator: `tailrec fun factorial(n: Int, acc: Int = 1): Int = if (n <= 1) acc else factorial(n - 1, n * acc)`. Adding `tailrec` alone is not enough, because `n * factorial(n - 1)` multiplies after the call, so it is not a tail call.

### Q153. Spot the bug: reified type parameter in non-inline

```kotlin
fun <reified T> parse(json: String): T = gson.fromJson(json, T::class.java)
// Bug: reified requires inline
```

**Fix**: `inline fun <reified T> parse(...)`. Reified preserves type info only when the function is inlined (substituted at compile time).

### Q154. Spot the bug: not-null assertion with null value

```kotlin
val name: String? = null
val length = name!!.length  // Bug: name is null, !! throws NPE
```

**Fix**: Use `name?.length ?: 0` or nullable return `name?.length`.

### Q155. Spot the bug: dataclass with var

```kotlin
data class Point(var x: Int, var y: Int)
val p = Point(1, 2)
val s = hashSetOf(p)
p.x = 3  // Bug: mutating point changes its hash, breaks set invariant
s.contains(p)  // May not find p (set uses old hash)
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="A point is stored under its old hash, and after a change the lookup goes to a different bucket" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Change a var and a hash set can lose the object</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">1. Added as Point(1, 2)</text>
  <text x="14" y="142" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">2. After p.x = 3, contains(p)</text>
  <rect x="118" y="84" width="68" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="186" y="84" width="68" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="220.0" y="103.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">p</text>
  <rect x="254" y="84" width="68" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="322" y="84" width="68" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="14" y="103" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">hash buckets</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="110.0,62.0 220.0,62.0 220.0,77.0"/>
  <path d="M220.0,84.0L216.0,77.0L224.0,77.0Z" fill="var(--accent)"/>
  <text x="14" y="66" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">old hash</text>
  <rect x="118" y="184" width="68" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="186" y="184" width="68" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="220.0" y="203.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">p</text>
  <rect x="254" y="184" width="68" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <rect x="322" y="184" width="68" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="14" y="203" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">hash buckets</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="110.0,162.0 356.0,162.0 356.0,177.0"/>
  <path d="M356.0,184.0L352.0,177.0L360.0,177.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="14" y="166" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">new hash</text>
  <text x="200" y="240" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">p is still in the set, but the lookup is in the wrong bucket.</text>
</svg>
```

**Fix**: Use `val x: Int, val y: Int` (immutable). Data classes are intended immutable.

---

## Android & Platform Context

### Summary

**What this topic covers**

The Android platform vocabulary that distinguishes a Kotlin engineer who has shipped an app from one who has only written JVM services. Three concern areas live here: (1) the **lifecycle-aware data model** — `ViewModel` as the configuration-survival container, `LiveData` as the lifecycle-aware observable and its relationship to `StateFlow` in modern code, `viewModelScope` and `lifecycleScope` as structured-concurrency entry points, and the migration story away from `LiveData` toward coroutine-native flows; (2) the **UI layer split** — XML layouts and the imperative `findViewById` / `ViewBinding` world vs Jetpack Compose's declarative `@Composable` functions, `remember { mutableStateOf(...) }` for stateful composables, recomposition mechanics, and why state should always live in `remember` or hoisted higher; (3) **platform glue and storage** — Intents (explicit and implicit) for activity/service/broadcast invocation, Fragments as reusable UI pieces with their own lifecycle, `by lazy` for deferred initialisation of expensive Android objects, SharedPreferences for small key-value storage and DataStore as the coroutine-native replacement. The 8 questions in this topic are the Android subset every senior Kotlin candidate is expected to handle.

**Mental model**

Two ideas explain the section. (1) **Android has its own lifecycle model and Kotlin coroutines bolt onto it via scopes**. `viewModelScope` is cancelled when the `ViewModel` is cleared; `lifecycleScope` is cancelled when the owner's lifecycle reaches `DESTROYED`. Launching coroutines from these scopes is the canonical way to avoid the classic Android leak (a background task outliving the `Activity` it was supposed to update). `GlobalScope.launch { ... }` in an Activity is the bug everyone writes once and then never writes again. (2) **Compose is React with a Kotlin compiler plugin**. `@Composable` functions describe UI as a function of state; when state changes, the framework recomposes the affected subtree. The mental model is functional and declarative — the same intuitions that apply to React with hooks apply to Compose with `remember`. The catch is that Compose's correctness depends on its compiler plugin, on the discipline of keeping state inside `remember`, and on understanding that recomposition can run on every frame.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 282" role="img" aria-label="The ViewModel outlives a rotation; its scope is cancelled when it is cleared; a GlobalScope job leaks" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">What survives a rotation</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="70" text-anchor="start">Activity</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="110" text-anchor="start">ViewModel</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="150" text-anchor="start">viewModelScope</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="190" text-anchor="start">GlobalScope</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="126" y="50" width="74" height="30" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="163" y="69.1" text-anchor="middle">first</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="200" y="50" width="106" height="30" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="253" y="69.1" text-anchor="middle">recreated</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="126" y="90" width="180" height="30" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="216" y="109.1" text-anchor="middle">same instance</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="126" y="130" width="180" height="30" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="216" y="149.1" text-anchor="middle">its coroutines</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="126" y="170" width="180" height="30" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="216" y="189.1" text-anchor="middle">its coroutines</text>
  <polyline stroke="currentColor" stroke-opacity=".65" stroke-width="1.6" stroke-dasharray="5 4" fill="none" points="306,185 378,185"/>
  <path fill="currentColor" fill-opacity=".8" d="M386,185L378,189.5L378,180.5Z"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="346" y="177" text-anchor="middle">leak</text>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="314" y="149" text-anchor="start">cancelled</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="126,214 378,214"/>
  <path fill="currentColor" fill-opacity=".8" d="M386,214L378,218.5L378,209.5Z"/>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="200,208 200,220"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="234" text-anchor="middle">rotation</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="306,208 306,220"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="306" y="234" text-anchor="middle">screen closed</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="258" text-anchor="middle">viewModelScope ends in onCleared(). GlobalScope has no</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="273" text-anchor="middle">parent, so nothing ever cancels its work.</text>
</svg>
```

**Key terms**

- **`ViewModel`** — survives configuration changes (rotation, theme change); cleared when the owning scope is permanently destroyed.
- **`viewModelScope`** — `CoroutineScope` bound to the `ViewModel`'s lifetime; cancels on `onCleared()`.
- **`lifecycleScope`** — `CoroutineScope` bound to a `LifecycleOwner`; cancels at `DESTROYED`. Variants like `launchWhenStarted` pause coroutines while the lifecycle is below the threshold.
- **`LiveData`** — lifecycle-aware observable; only emits to active observers. Pre-coroutines and not deprecated; new Kotlin code usually prefers `StateFlow` + `repeatOnLifecycle`.
- **`StateFlow`** — coroutine-native hot flow with a current value; combine with `lifecycleScope.launch { repeatOnLifecycle(STARTED) { ... } }` for lifecycle-aware collection.
- **Jetpack Compose** — declarative UI framework; `@Composable` functions, automatic recomposition driven by state changes.
- **`remember { mutableStateOf(...) }`** — composable-scoped state that survives recomposition; lost on configuration change unless promoted to `rememberSaveable` or a `ViewModel`.
- **Recomposition** — Compose re-runs the affected `@Composable` functions when their inputs change; smart enough to skip unaffected branches.
- **Intent** — message object for starting components or broadcasting events; explicit (target class named) or implicit (action + data).
- **Fragment** — reusable UI piece with its own lifecycle; Kotlin extensions like `by viewModels()` and `by navArgs()` make boilerplate disappear.
- **`by lazy`** — common in Android for expensive objects (SharedPreferences, ViewBinding, ViewModelProvider) that should be initialised on first access.
- **DataStore** — coroutine-native replacement for SharedPreferences; comes in `Preferences` (key-value) and `Proto` (typed schema) flavours.

**Why interviewers ask this**

Three signals. (1) **Lifecycle discipline** — leaks are the most common Android bug, and structured concurrency is the modern fix. Asking about `viewModelScope` vs `GlobalScope` probes whether the candidate writes code that cleans up. (2) **Compose readiness** — Jetpack Compose is now the default for new Android UI work. Candidates who can explain recomposition, state hoisting, and `remember` semantics are signalling current production experience. Candidates whose Android knowledge stops at XML and `findViewById` are signalling that they haven't shipped a recent app. (3) **Flow vs LiveData** — this is the migration story across the entire Android ecosystem. A senior candidate can articulate why a new project should default to `StateFlow` for view state and `SharedFlow` for one-off events, and when `LiveData` is still worth using (legacy projects, Java-only callers).

**Common confusions**

- "`GlobalScope.launch` in a ViewModel is fine because the ViewModel manages it" — it isn't. `GlobalScope` has no parent; it survives the ViewModel and leaks. Use `viewModelScope`.
- "`LiveData` and `StateFlow` are interchangeable" — they overlap but `LiveData` is Android-only and lifecycle-aware; `StateFlow` is multiplatform and dispatcher-driven. Collection from a `StateFlow` needs `repeatOnLifecycle` for lifecycle awareness.
- "Compose replaces ViewModel" — it doesn't. `ViewModel` still owns business state and survives configuration changes; Compose owns the UI rendering. They coexist.
- "Recomposition runs once per state change" — recomposition can run as often as every frame during an animation. Side effects inside `@Composable` functions must be wrapped in `LaunchedEffect`, `DisposableEffect`, or `SideEffect`.
- "Fragments are deprecated" — they aren't. They're heavily used, especially with the Navigation component. Compose-only apps may skip them, but Fragment + Compose hybrids are common.
- "SharedPreferences is fine" — for new code, DataStore is the recommended replacement: coroutine-native, type-safe in its Proto flavour, supports transactional updates.

**What follows from this topic**

Android pulls together every prior topic into one platform. Coroutines provides `viewModelScope` and the structured-concurrency story. Null Safety governs every Android API call (most returns are nullable). OOP & Delegation gives you `by viewModels()` and `by navArgs()`. DSL Design appears in Compose's nested `@Composable` functions, which feel like a DSL. If a candidate cannot reason about lifecycle and structured concurrency together, the Android section reveals it instantly.

### Q89. What is a ViewModel and how does Kotlin make it ergonomic?

`ViewModel` survives configuration changes (screen rotation) and holds UI state. You extend `ViewModel` and pass data via `by lazy` or fields. Kotlin's conciseness shines: one-liner initialization vs Java's verbose null checks. Example: `val users: LiveData<List<User>> = MutableLiveData()`. Android's `viewModelScope` (Kotlin extension) simplifies coroutine launching: `viewModelScope.launch { fetch() }` — no explicit cancellation needed. Kotlin's property syntax and extension functions make ViewModels clean.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 232" role="img" aria-label="Rotation destroys one activity and creates another while the same ViewModel stays alive" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A ViewModel outlives a screen rotation</text>
  <rect x="14" y="52" width="150" height="36" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="89.0" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Activity</text>
  <rect x="204" y="52" width="150" height="36" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="279.0" y="74.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">new Activity</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="164.0,70.0 197.0,70.0"/>
  <path d="M204.0,70.0L197.0,74.0L197.0,66.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="184" y="42" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">screen rotates</text>
  <rect x="14" y="106" width="340" height="36" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="184.0" y="128.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">the same ViewModel, with its UI state</text>
  <rect x="14" y="154" width="340" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="184.0" y="173.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">viewModelScope coroutines</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="366.0,46.0 366.0,190.0"/>
  <text x="390" y="42" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">closed</text>
  <text x="200" y="208" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">When the ViewModel goes, its scope is cancelled for you.</text>
  <text x="200" y="224" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Rotation alone cancels nothing in it.</text>
</svg>
```

### Q90. What is LiveData and when do you use it vs StateFlow?

`LiveData<T>` is an observable data holder, lifecycle-aware (only notifies active observers). Used heavily pre-Kotlin Coroutines. `StateFlow<T>` is a coroutine-based hot flow, simpler API, no lifecycle awareness. LiveData is Android-specific; StateFlow is multiplatform. Modern choice: `StateFlow` collected inside `repeatOnLifecycle(Lifecycle.State.STARTED)` for lifecycle awareness. LiveData is still valid (widely supported, not deprecated), but new Kotlin code usually prefers flows. If starting a new Android project, prefer `StateFlow` + coroutines.

### Q91. What is Compose and how does it differ from XML layouts?

Jetpack Compose is a declarative UI framework (like React) for building UIs with pure Kotlin functions. Example: `@Composable fun UserCard(user: User) { Text(user.name) }`. Traditional XML layouts are imperative (imperatively update views). Compose: automatic recomposition (state changes trigger UI updates), no manual findViewById, type-safe. Drawback: only works on Android 5.0+; learning curve for imperative developers. Future of Android UI. If targeting modern Android, Compose is preferred; if supporting older API levels, stick with XML.

### Q92. Explain Compose's recomposition and state.

Recomposition: when state changes, Compose re-executes the composable function and updates the UI. `remember { mutableStateOf(value) }` stores state across recompositions. Example: `var count by remember { mutableStateOf(0) }` makes count observable — changing it triggers recomposition. Smart recomposition: only affected composables recompose (not the whole tree). Don't store mutable state outside `remember` — it will reset on recomposition. Compose's model is functional and predictable — state flows one direction (top-down).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 238" role="img" aria-label="A state change re-runs only the composable that reads it, not the whole tree" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Recomposition re-runs only what is affected</text>
  <rect x="150" y="32" width="100" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="50.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Screen</text>
  <rect x="20" y="96" width="100" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="70.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Header</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,60.0 200.0,78.0 70.0,78.0 70.0,89.0"/>
  <path d="M70.0,96.0L66.0,89.0L74.0,89.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="150" y="96" width="100" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Counter</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,60.0 200.0,78.0 200.0,78.0 200.0,89.0"/>
  <path d="M200.0,96.0L196.0,89.0L204.0,89.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="280" y="96" width="100" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="330.0" y="114.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Footer</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,60.0 200.0,78.0 330.0,78.0 330.0,89.0"/>
  <path d="M330.0,96.0L326.0,89.0L334.0,89.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="70" y="142" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">not re-run</text>
  <text x="330" y="142" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">not re-run</text>
  <rect x="130" y="164" width="140" height="30" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="183.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">count: 0 → 1</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="200.0,164.0 200.0,131.0"/>
  <path d="M200.0,124.0L204.0,131.0L196.0,131.0Z" fill="var(--accent)"/>
  <text x="210" y="149" text-anchor="start" font-size="11.5" fill="var(--accent)">re-run</text>
  <text x="14" y="183" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">remembered state</text>
  <text x="200" y="216" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Only Counter reads count, so only Counter runs again.</text>
  <text x="200" y="232" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">remember keeps the value from one run to the next.</text>
</svg>
```

### Q93. What is an Intent in Android and how is it used?

Intent is a message for starting activities, services, or broadcasts. Explicit: `context.startActivity(Intent(context, TargetActivity::class.java))` — starts a specific activity. Implicit: `Intent(ACTION_VIEW, Uri.parse("https://example.com"))` — let Android choose which app handles it. Pass data: `putExtra("key", value)`. Retrieve: `intent.getStringExtra("key")`. Modern Kotlin: use Activity Result APIs (`registerForActivityResult`) instead of `startActivityForResult` callbacks. Intents enable component communication and inter-app interaction.

### Q94. Explain Kotlin's `by lazy` and its use in Android.

`val x by lazy { expensive() }` computes x on first access, then caches the result. Thread-safe by default. Useful in Android: `val sharedPref by lazy { context.getSharedPreferences(...) }` — expensive access deferred. Combine with extensions: `val viewModel by lazy { ViewModelProvider(this).get(MyViewModel::class.java) }` (now simplified by androidx extensions). Lazy is a performance optimization and readability tool. Watch out: the default mode takes a lock so the value is computed only once; `LazyThreadSafetyMode.PUBLICATION` may compute it more than once, and `NONE` is not thread-safe.

### Q95. What is a Fragment and how do Kotlin extensions help?

Fragment is a reusable piece of UI (like a subsection of an activity). Fragments have lifecycles, backstack support, and args passing. Kotlin extensions provide: `val args: MyFragmentArgs by navArgs()` (type-safe args, from `navigation-fragment-ktx`), `viewLifecycleOwner.lifecycleScope` (from `lifecycle-runtime-ktx`), and `by viewModels()` (from `fragment-ktx`). View Binding replaces `findViewById`, but is a build feature, not an extension. Example: `val viewModel: MyViewModel by viewModels()` auto-injects a ViewModel. Kotlin makes Fragment boilerplate-heavy work clean. Modern Navigation Component (Kotlin-first) simplifies fragment management.

### Q96. Explain shared preferences and how to access them in Kotlin.

Shared Preferences store small key-value data (app settings). Access: `getSharedPreferences("name", MODE_PRIVATE).edit { putString("key", value) }`. Kotlin shortcuts: `context.getSharedPreferences(...).edit { ... }` with apply block. Modern: `DataStore` (Kotlin-first replacement for SharedPrefs) using coroutines. `DataStore` is simpler, type-safe in its Proto flavour, and handles migrations. If starting new Android projects, use DataStore; SharedPrefs are legacy but still widely used.

---

## DSL Design

### Summary

**What this topic covers**

The collection of language features that lets Kotlin be used to build Domain-Specific Languages — small, readable, type-safe vocabularies that look like they're part of the language but are really just regular Kotlin code. Three concern areas live here: (1) the **DSL primitives** — lambdas with receivers (`T.() -> R`) so that inside a block `this` is the target type, extension functions to add fluent methods, infix functions to drop the dot, operator overloading (especially `invoke`, `get`, `rangeTo`, `plus`), and `inline` functions to make all this allocation-free; (2) **safety mechanics** — `@DslMarker` annotations that prevent accidental nested scope resolution (so you can't write a `<body>` inside a `<head>` and have the compiler accept it), sealed hierarchies for restricting valid children, and builder return types that constrain what can be called where; (3) **the canonical DSL families** — HTML builders (kotlinx.html), SQL builders (Exposed), Gradle's Kotlin DSL, Spring's `router { }` and `beans { }`, Compose's UI tree, Ktor's routing, Anko (deprecated but historically important), and the test DSLs of Kotest and Spek. The 6 questions in this topic survey the design vocabulary.

**Mental model**

Two ideas explain DSL design entirely. (1) **A Kotlin DSL is a tree of nested lambdas-with-receivers**. The outer block sets the root receiver (`html { }` — receiver is `Html`); inside it, calling `body { }` invokes a member function of `Html` that itself takes a `Body.() -> Unit` lambda; inside that, `h1 { }` calls a member of `Body` taking `H1.() -> Unit`; and so on. The DSL is just method calls, with the lambda-with-receiver mechanic making each level feel like its own mini-language. (2) **`@DslMarker` exists because lambda-with-receiver leaks scope**. By default, inside a nested lambda you have access to all enclosing receivers via implicit `this`. That means inside `body { ... }` you could accidentally call `head { ... }`, nesting a document head inside a body. `@DslMarker` shuts this down: applying it to a marker annotation, then annotating each receiver class with that marker, tells the compiler "only the innermost receiver is accessible implicitly". This single annotation is what makes typed DSLs safe.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 276" role="img" aria-label="Nested receivers: with DslMarker only the innermost is implicit" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Each block changes what this means</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="14" y="42" width="372" height="184" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="26" y="61" text-anchor="start">html {</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="374" y="61" text-anchor="end">this is Html</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="38" y="72" width="336" height="142" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="50" y="91" text-anchor="start">body {</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="362" y="91" text-anchor="end">this is Body</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="62" y="102" width="300" height="100" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="74" y="121" text-anchor="start">h1 {</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="350" y="121" text-anchor="end">this is H1</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="74" y="146" text-anchor="start">+"hi"</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="136" y="146" text-anchor="start">calls a member of H1</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="74" y="168" text-anchor="start">body { }</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="136" y="168" text-anchor="start">compile error with @DslMarker</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="74" y="190" text-anchor="start">this@Html</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="146" y="190" text-anchor="start">outer scope, but you must say so</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="248" text-anchor="middle">Without the marker every outer receiver is in reach,</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="263" text-anchor="middle">so a misplaced tag would compile silently.</text>
</svg>
```

**Key terms**

- **Lambda with receiver (`T.() -> R`)** — a function literal that takes a `T` as an implicit `this`; the DSL primitive.
- **`@DslMarker`** — meta-annotation; annotate a custom annotation with it, then annotate your DSL receiver classes. Prevents implicit access to outer receivers in nested scopes.
- **Builder pattern, Kotlin-style** — a function that creates an instance, applies a configuration lambda-with-receiver to it, and returns it. `buildString { append(...) }` is the stdlib example; `buildList`, `buildMap`, `buildSet` are the others.
- **`apply` / `also` / `run` / `let` / `with`** — the scope-function family; each is a tiny DSL primitive for object configuration, side effects, or scoped computation.
- **Infix function** — declared `infix fun` and callable as `a name b` without dots or parentheses; powers `1 to "a"`, `key shouldEqual value`, `Users.age greater 18`.
- **Operator overloading in DSLs** — `invoke` on `String` lets `"/users" { }` open a block; `get`/`set` enable map-like indexing; `rangeTo` enables `1..10`-style ranges; `plus`/`minus` build expression DSLs.
- **`inline fun` in DSLs** — eliminates the lambda allocation cost, allows non-local `return` from DSL blocks, and enables `reified` for type-driven dispatch.
- **kotlinx.html** — official HTML DSL with type-safe nesting (compile error if you try to put a `<p>` directly inside an `<html>` element).
- **Exposed** — SQL DSL with two layers: a typed query DSL (`Users.selectAll().where { Users.age greater 18 }`) and a higher-level DAO.
- **Gradle Kotlin DSL** — the build script DSL itself; replaces Groovy with type-safe, IDE-friendly Kotlin.
- **Sealed hierarchy for AST nodes** — common DSL pattern; each node type is a sealed subtype and the `when` over them is exhaustive.
- **Type-safe builder** — colloquial term for the whole pattern: nested lambdas-with-receivers + `@DslMarker` + sealed children = compile-time-checked syntax tree.

**Why interviewers ask this**

Three signals. (1) **Language-level reasoning** — DSLs combine almost every Kotlin feature at once. A candidate who can explain how `html { body { h1 { +"hi" } } }` desugars step by step is showing fluency across lambdas, extension receivers, operator overloading, and member resolution. (2) **Library-author taste** — many Kotlin shops maintain internal DSLs (test DSLs, infrastructure DSLs, API client builders). Interviewers probe whether the candidate would design a usable DSL or a confusing one. The right answers favour restraint: shallow nesting, conventional operator names, clear receivers. (3) **`@DslMarker` awareness** — this is the most senior-specific question in the section. Candidates who can name `@DslMarker` and explain why it exists have shipped a DSL or worked deeply inside one. Most candidates have not.

**Common confusions**

- "DSLs are magic" — they're not. Every DSL desugars to ordinary method calls with lambda arguments. If a DSL feels mysterious, the team has either over-used operator overloading or skipped `@DslMarker`.
- "Lambdas with receivers are the same as extension functions" — they're related but distinct. An extension function declares the receiver in its signature; a lambda with receiver has the receiver as part of its *type* (`T.() -> R`).
- "Infix functions are operators" — they're not. Infix is just syntax that drops the dot for binary functions. Operators are a fixed set of conventional names with special syntax (`+`, `*`, `[]`, `()`).
- "Operator overloading lets you invent new operators" — only conventional names work. You can't define `<=>` in Kotlin.
- "`@DslMarker` is optional" — for a real DSL it isn't. Without it, the inner block sees every outer receiver, and naming collisions or accidental nesting silently compile.
- "DSLs are a runtime feature" — almost none of this is runtime. Lambdas with receivers, `@DslMarker`, infix, and operator resolution are all compile-time. Runtime cost is the same as ordinary method calls plus (without `inline`) one lambda allocation per nested block.

**What follows from this topic**

DSL Design is where almost every prior topic converges. Functions & Lambdas provides the lambda machinery; OOP & Operators provides `invoke` and `get`; Spring on Kotlin uses the `router { }` and `beans { }` DSLs; Android & Platform Context uses Compose, which is the largest and most ambitious DSL in the Kotlin ecosystem. If you can design a small DSL, you have demonstrated mastery of the entire language. Most senior interviews end with a DSL design question for exactly this reason.

### Q108. Explain lambda receivers and DSL design patterns.

Lambda with receiver (`String.() -> Int`) has implicit access to String methods: `val len: String.() -> Int = { length }` calls String.length implicitly. Used in DSLs to enable fluent, natural syntax. Example: `html { body { h1 { +"Hello" } } }` — each lambda receives its element implicitly. Without receivers: `html(body(h1(+"Hello")))` is nested and unreadable. Receivers make DSLs feel like language extensions. Gradle, Spring, HTML builders all use this pattern.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 222" role="img" aria-label="Nested html, body and h1 blocks, each with a different this" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Each lambda has its own receiver</text>
  <rect x="14" y="30" width="372" height="152" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="28" y="50" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">html { }</text>
  <text x="372" y="50" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">this is the html element</text>
  <rect x="36" y="62" width="336" height="108" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="50" y="82" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">body { }</text>
  <text x="358" y="82" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">this is the body element</text>
  <rect x="58" y="94" width="300" height="64" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="72" y="114" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">h1 { }</text>
  <text x="344" y="114" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">this is the h1 element</text>
  <text x="72" y="142" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">+"Hello"  is added to the h1</text>
  <text x="200" y="204" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Inside a block you call its element's methods with no prefix.</text>
</svg>
```

### Q109. Explain the builder pattern in Kotlin with an example.

Builder pattern: separate construction from representation. Kotlin simplifies with apply: `StringBuilder().apply { append("a"); append("b") }.toString()`. Even simpler with DSL: `buildString { append("a"); append("b") }`. The builder is implicit — you're inside `StringBuilder` context (`this`). Advantages: clean API, immutability (result is created and done), composability. Kotlin's DSLs are builders — you build up a structure (HTML, SQL, configuration) and finalize it.

```kotlin
val html = buildString {
  append("<div>")
  append("content")
  append("</div>")
}
```

### Q110. Explain the marker interface pattern in Kotlin DSLs.

Kotlin uses a marker annotation, not an interface, to stop nested lambdas implicitly using an outer receiver: `@DslMarker annotation class HtmlMarker`. Annotate classes: `@HtmlMarker class Body { ... }`. Now, inside a `Body` lambda, `this` is Body, not Html. Accessing outer scope requires explicit `this@Html`. Prevents accidental nesting errors (e.g., putting a `<body>` in a `<head>`). Example: `html { body { body { } } }` — the inner `body { }` is caught at compile time because `body` belongs to Html, and `this` is Body, not Html. Safety feature for DSLs.

### Q111. Explain infix functions and their use in DSLs.

Infix functions: `infix fun String.to(other: String) = Pair(this, other)`. Call without dot: `"a" to "b"` instead of `"a".to("b")`. Used in DSLs for: natural-looking syntax (`mapOf(1 to "a")` vs `mapOf(Pair(1, "a"))`), configuration (`should equal "value"`). Infix is syntactic sugar — less dot notation = more readable. Restrict to common operations (to, plus, times). Overuse makes code confusing.

### Q139. Explain HTML DSL and its type safety.

HTML builders are type-safe DSLs: `html { body { h1 { +"Hello" } } }` — compiler ensures valid nesting (h1 is valid in body, not vice versa). Implemented with one class per tag, content interfaces such as `FlowContent`, and lambdas with receivers: each element type has restricted children. Benefits: invalid HTML is caught at compile time, IDE autocomplete, readable syntax. Example: the `html {}` builder in the kotlinx.html library. Type safety prevents entire categories of bugs.

### Q140. Explain SQL DSLs and the Exposed framework.

Exposed provides two DSLs: DAO (ORM-like, object-oriented) and DSL (SQL-like, functional). DSL example: `Users.selectAll().where { Users.age greater 18 }` is type-safe SQL. Type safety: column types are checked, joins are validated. Benefits over raw SQL: no string injection, compile-time checking, refactoring-safe. Exposed's DSL is more idiomatic for Kotlin than raw SQL. Less mature than Hibernate but cleaner and more Kotlin-like.

```kotlin
Users.select(Users.name).where { Users.age greater 18 }.toList()
```

---

## Reflection, Metaprogramming & Compiler Plugins

### Summary

**What this topic covers**

The mechanisms Kotlin offers for working with types, classes, and properties at compile time and at runtime — the advanced territory most senior interviews probe at least once. Three concern areas live here: (1) **Kotlin reflection** — the `kotlin-reflect` library and the `KClass`, `KProperty`, `KFunction`, `KType` hierarchy that wraps Java's `Class`, `Field`, and `Method` with Kotlin-aware metadata (nullability, properties as first-class entities, default parameters, visibility); (2) the **reified-generic trick and serialisation** — `inline fun <reified T>` to preserve a generic type through type erasure, kotlinx.serialization as the compile-time alternative to reflection-based Jackson/Gson, the cost of reflection (slow, large jar) vs codegen (fast, fixed at build time); (3) **compiler-time metaprogramming** — annotation processing via KAPT and KSP (Kotlin Symbol Processing), the Kotlin compiler plugin API used by kotlinx.serialization, Compose, Parcelize, and AllOpen, `@OptIn` for experimental APIs, `@Retention` semantics, and Kotlin Multiplatform's `expect`/`actual` for per-platform implementations of shared APIs. The 6 questions in this topic survey the most advanced corner of the language.

**Mental model**

Two ideas explain everything. (1) **There are two ways to do metaprogramming on Kotlin: reflection at runtime or code generation at compile time, and modern Kotlin strongly prefers the latter**. Java's tradition is runtime reflection (Jackson, Spring, Hibernate). Kotlin's modern stack is code generation: kotlinx.serialization generates serialisers at compile time, Compose generates state machinery at compile time, Room generates DAOs at compile time, Parcelize generates `Parcelable` implementations at compile time. The reflection API exists and is useful, but it's the second choice — slower, larger artefact, harder to optimise for AOT and GraalVM Native Image. (2) **`reified` is the bridge for the common case**. When you want type information at runtime without paying the reflection cost, `inline fun <reified T>` makes the compiler substitute the type at every call site. The function body can then call `T::class` and `is T` as if `T` were a real type, because at the call site it *is* one.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 274" role="img" aria-label="Code generation does the work at compile time; reflection does it at run time" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Who works out the shape of the class?</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="77" y="48" text-anchor="middle">Compile time</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="240" y="48" text-anchor="middle">Run time</text>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="152,40 152,226"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="76" text-anchor="start">Reflection</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="14" y="86" width="126" height="44" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="77" y="104.6" text-anchor="middle">Compiler</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="77" y="119.6" text-anchor="middle">just the class</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="140,108 160,108"/>
  <path fill="currentColor" fill-opacity=".8" d="M168,108L160,112.5L160,103.5Z"/>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="170" y="86" width="132" height="44" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="236" y="104.6" text-anchor="middle">kotlin-reflect</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="236" y="119.6" text-anchor="middle">inspects members</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="302,108 320,108"/>
  <path fill="currentColor" fill-opacity=".8" d="M328,108L320,112.5L320,103.5Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="330" y="86" width="56" height="44" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="358" y="112.1" text-anchor="middle">JSON</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="162" text-anchor="start">Codegen</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="14" y="172" width="126" height="44" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="77" y="190.6" text-anchor="middle">Compiler plugin</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="77" y="205.6" text-anchor="middle">writes a serializer</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="140,194 160,194"/>
  <path fill="currentColor" fill-opacity=".8" d="M168,194L160,198.5L160,189.5Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="170" y="172" width="132" height="44" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="236" y="190.6" text-anchor="middle">Serializer</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="236" y="205.6" text-anchor="middle">ordinary calls</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="302,194 320,194"/>
  <path fill="currentColor" fill-opacity=".8" d="M328,194L320,198.5L320,189.5Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="330" y="172" width="56" height="44" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="358" y="198.1" text-anchor="middle">JSON</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="248" text-anchor="middle">Codegen is faster and suits native images, where</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="263" text-anchor="middle">reflection is restricted.</text>
</svg>
```

**Key terms**

- **`KClass<T>`** — Kotlin's reflection root; obtained via `T::class` or `obj::class`. Distinct from `java.lang.Class<T>` (bridge with `.java`).
- **`KProperty<T>` / `KFunction<T>`** — first-class references to properties and functions; created with `::name`, `Class::name`, or `obj::name`.
- **`memberProperties` / `members`** — reflective listing of a class's properties and methods, inherited ones included, including Kotlin-specific metadata like nullability and default parameters.
- **`kotlin-reflect`** — the reflection library; ~3MB jar, opt-in (most projects don't pull it transitively). Required for full `KClass`/`KProperty` introspection.
- **`reified` type parameter** — only valid in `inline` functions; substitutes the actual type at the call site so `T::class` and `is T` work despite JVM erasure.
- **kotlinx.serialization** — official compile-time serialisation framework; `@Serializable` triggers the compiler plugin to generate `KSerializer` implementations.
- **KAPT** — Kotlin annotation processing tool; lets Java annotation processors (Dagger, Room, Glide) work with Kotlin code. Being phased out in favour of KSP.
- **KSP (Kotlin Symbol Processing)** — Kotlin-first annotation processing API; faster than KAPT (no Java stub generation), supports Kotlin-specific constructs like extension functions and properties.
- **Compiler plugin** — code that hooks into the Kotlin compiler to modify the AST or generate code. Used by kotlinx.serialization, Compose, Parcelize, AllOpen, NoArg.
- **`@Retention`** — controls annotation lifetime: `SOURCE` (compile only), `BINARY` (in bytecode, not reflective), `RUNTIME` (reflective). Kotlin's default is `RUNTIME`.
- **`@OptIn`** — opt-in for APIs marked `@RequiresOptIn`; Kotlin's mechanism for evolving experimental APIs without breaking stable code.
- **`expect` / `actual`** — Kotlin Multiplatform declaration pair; `expect` in shared code declares the API, `actual` in each platform target provides the implementation.

**Why interviewers ask this**

Three signals. (1) **Performance and AOT awareness** — production Kotlin increasingly targets GraalVM Native Image, AOT-compiled Android, and Kotlin/Native, all of which restrict reflection. A candidate who reaches for kotlinx.serialization instead of Jackson, or KSP instead of KAPT, has internalised the modern Kotlin posture. (2) **The reified question** — `inline fun <reified T>` is a common interview probe because it sits at the intersection of generics, type erasure, and the `inline` machinery. Candidates who can explain *why* `reified` requires `inline` are demonstrating mental-model depth, not just syntax recall. (3) **Plugin awareness** — most candidates use compiler plugins daily (`kotlin-spring`, `kotlin-jpa`, `kotlinx.serialization`, Compose) without realising they're plugins. Knowing they exist and what they do is a senior signal; building one is a staff signal.

**Common confusions**

- "Kotlin reflection is free" — it requires `kotlin-reflect`, which adds ~3MB to your jar and is slower than Java reflection because of the additional Kotlin metadata.
- "`T::class` always works in a generic function" — only in `inline` functions with `reified T`. Otherwise the type is erased and `T::class` won't compile.
- "KAPT and KSP are the same thing" — KAPT runs Java annotation processors by generating Java stubs from Kotlin (slow); KSP processes Kotlin source directly via a Kotlin-native API (much faster). KSP is the strategic direction.
- "Reflection and annotation processing are the same" — reflection happens at runtime against loaded classes; annotation processing happens at compile time and generates new source files.
- "Compiler plugins are easy to write" — they aren't. The Kotlin compiler API is internal, unstable, and version-specific. Use existing plugins; write your own only if you're prepared to maintain it across compiler versions.
- "`@Retention(SOURCE)` annotations work at runtime" — they don't. They're erased after compilation; useful only for compile-time tools.

**What follows from this topic**

Reflection and metaprogramming are the most senior territory. Spring on Kotlin's proxy magic is reflection. Testing in Kotlin's MockK uses reflection plus bytecode instrumentation at run time (to intercept calls). Performance & GC returns to the cost of reflection vs codegen. If you can answer `reified` clearly and name two compiler plugins you've used, you've covered the most senior corner of the primer.

### Q112. What is Kotlin reflection and how does it differ from Java reflection?

Kotlin reflection is higher-level than Java reflection — works with Kotlin's type system directly. `MyClass::class` is a `KClass`, not `Class`. Advantages: KClass knows about properties (not just fields), supports extensions, handles nullable types. Example: `MyClass::class.members` lists all members; `MyClass::prop.get(obj)` accesses a property. You can also use Java reflection: `MyClass::class.java` bridges to Java. Kotlin reflection is cleaner but less mature (performance). Necessary for: serialization libraries, dependency injection, advanced type manipulation.

### Q113. Explain serialization and why Kotlin makes it complex.

Serialization (object -> bytes/JSON) requires accessing object state. Kotlin complicates this: null safety, immutability, generics. Two approaches: Java reflection (slow, verbose) or code generation (fast, clean). Kotlinx.serialization uses code generation: `@Serializable data class User(val name: String)` generates serialization code. Alternative: Jackson (Java), Moshi (Android). Kotlinx.serialization is Kotlin-first and recommended for new code. Downside: requires annotation, no dynamic serialization.

### Q114. Explain inline reified with reflection.

Combining `inline` + `reified` with reflection: `inline fun <reified T : Any> getProperty(name: String) = T::class.memberProperties.first { it.name == name }`. `reified` preserves type info, then `T::class` accesses class metadata. Use case: generic serialization, ORM mapping. This is advanced — most code uses libraries that handle it. Understanding it is interview material for senior roles.

### Q141. Explain compiler plugins and their use cases.

Compiler plugins intercept compilation and modify the AST (abstract syntax tree) or generate code. Use cases: serialization libraries (kotlinx.serialization generates serializers), code generation (reducing boilerplate), DSL extensions. Plugins are advanced (require understanding Kotlin compiler internals). Example: `@Serializable` is handled by a plugin (code generation). Other examples: Jetpack Compose, Parcelize. Plugins are powerful but complex — use existing plugins (don't write custom unless necessary). Each Kotlin version requires plugin updates (maintenance burden).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 226" role="img" aria-label="A compiler plugin works on the syntax tree between the source and the compiled output" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Where a compiler plugin sits</text>
  <rect x="14" y="48" width="86" height="36" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="57.0" y="70.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">source</text>
  <rect x="140" y="48" width="110" height="36" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="195.0" y="70.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">syntax tree</text>
  <rect x="290" y="48" width="96" height="36" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="338.0" y="70.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">output</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="100.0,66.0 133.0,66.0"/>
  <path d="M140.0,66.0L133.0,70.0L133.0,62.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="250.0,66.0 283.0,66.0"/>
  <path d="M290.0,66.0L283.0,70.0L283.0,62.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="120" y="122" width="150" height="34" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="195.0" y="143.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">compiler plugin</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="195.0,115.0 195.0,91.0"/>
  <path d="M195.0,84.0L199.0,91.0L191.0,91.0Z" fill="var(--accent)"/>
  <path d="M195.0,122.0L191.0,115.0L199.0,115.0Z" fill="var(--accent)"/>
  <text x="206" y="108" text-anchor="start" font-size="11.5" fill="var(--accent)">changes it or adds code</text>
  <text x="14" y="184" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Plugins you may already use</text>
  <rect x="14" y="192" width="146" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="87.0" y="209.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">kotlinx.serialization</text>
  <rect x="168" y="192" width="122" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="229.0" y="209.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Jetpack Compose</text>
  <rect x="298" y="192" width="88" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="342.0" y="209.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Parcelize</text>
</svg>
```

### Q142. Explain annotation processing and @Retention.

Annotation processing runs during compilation, reading annotations and generating code. `@Retention(RUNTIME)` keeps annotation in runtime bytecode (reflection visible). `@Retention(SOURCE)` removes it after compilation (compile-time tools only). Processing happens in rounds: read annotations, generate files, repeat. Used in: Dagger DI (generates component implementations), Lombok (generates getters/setters), KAPT (Kotlin annotation processing). Kotlin-native approach: compiler plugins (better than Java's annotation processing). KAPT (Kotlin Annotation Processing Tool) allows Java annotation processors to work with Kotlin.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 238" role="img" aria-label="The processor reads annotations and generates files, and repeats until there are no new files" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Annotation processing runs in rounds</text>
  <rect x="14" y="62" width="84" height="36" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="56.0" y="84.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">source</text>
  <rect x="136" y="62" width="120" height="36" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="196.0" y="84.2" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">read annotations</text>
  <rect x="286" y="62" width="106" height="36" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="339.0" y="84.2" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">generate files</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="98.0,80.0 129.0,80.0"/>
  <path d="M136.0,80.0L129.0,84.0L129.0,76.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="256.0,80.0 279.0,80.0"/>
  <path d="M286.0,80.0L279.0,84.0L279.0,76.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="340.0,62.0 340.0,44.0 196.0,44.0 196.0,55.0"/>
  <path d="M196.0,62.0L192.0,55.0L200.0,55.0Z" fill="var(--accent)"/>
  <text x="268" y="38" text-anchor="middle" font-size="11.5" fill="var(--accent)">new files: another round</text>
  <rect x="136" y="134" width="120" height="34" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="196.0" y="155.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">compile</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="196.0,98.0 196.0,127.0"/>
  <path d="M196.0,134.0L192.0,127.0L200.0,127.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="206" y="120" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">nothing new to read</text>
  <text x="200" y="196" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">@Retention(RUNTIME): kept, so reflection can see it.</text>
  <text x="200" y="213" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">@Retention(SOURCE): dropped after compilation.</text>
</svg>
```

### Q143. Explain Kotlin multiplatform and code generation.

Kotlin Multiplatform (KMP) allows sharing code across JVM, JS, Native. Platform-specific code via `expect/actual`: `expect class File` (abstract), then `actual class File` (platform-specific implementation) in each platform. Useful for: libraries (share logic, native I/O per platform), business logic (shared algorithms). Code generation is per-platform. Modern approach: share as much as possible, platform-specific only where necessary (I/O, threading, graphics).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 216" role="img" aria-label="Shared code declares an expected class and each platform supplies the actual one" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Kotlin Multiplatform: expect and actual</text>
  <rect x="60" y="30" width="280" height="58" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200" y="50" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Shared code</text>
  <text x="200" y="72" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">business logic + expect class File</text>
  <rect x="14" y="126" width="116" height="48" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="72" y="145" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">JVM</text>
  <text x="72" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">actual class File</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,88.0 200.0,107.0 72.0,107.0 72.0,119.0"/>
  <path d="M72.0,126.0L68.0,119.0L76.0,119.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="142" y="126" width="116" height="48" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200" y="145" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">JS</text>
  <text x="200" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">actual class File</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,88.0 200.0,107.0 200.0,107.0 200.0,119.0"/>
  <path d="M200.0,126.0L196.0,119.0L204.0,119.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="270" y="126" width="116" height="48" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="328" y="145" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Native</text>
  <text x="328" y="163" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">actual class File</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,88.0 200.0,107.0 328.0,107.0 328.0,119.0"/>
  <path d="M328.0,126.0L324.0,119.0L332.0,119.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="200" y="196" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Share as much as you can. Keep only I/O, threading</text>
  <text x="200" y="211" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">and graphics per platform.</text>
</svg>
```

---

## Performance, Memory & GC

### Summary

**What this topic covers**

The performance-aware corner of Kotlin — the cost model behind the syntax, the allocation traps that show up in profiling, and the memory-management primitives that matter when you're not just writing happy-path business logic. Three concern areas live here: (1) the **cost of language features** — what `inline` actually buys you, what data classes' generated methods cost in hot paths, what sequences win and lose against lists, what string interning means for `==` vs `===`; (2) **boxing, allocation, and GC** — primitive vs object representation, autoboxing in generic code (`List<Int>` boxes every element), object pool patterns, intermediate collection allocations in functional pipelines, and the way GC pressure compounds under naive functional style; (3) **the reference-strength toolkit** — strong references (the default), weak references (don't prevent GC), soft references (GC keeps until memory pressure), and their use cases in caches and observer registries. The 8 questions in this topic sit at the boundary between language ergonomics and JVM reality.

**Mental model**

Two ideas explain everything. (1) **Kotlin is a thin layer over the JVM's allocation and GC model**. Every `data class` instance is a heap object. Every multi-entry `mapOf(...)` is an array of `Pair` objects feeding a `LinkedHashMap`. Every lambda that captures a variable, unless inlined, is a `Function` object allocation. Every `Int` boxed into a `List<Int>` is an `Integer`. Kotlin's syntactic sugar doesn't change the cost — it changes whether you notice it. Profiling tools (JFR, async-profiler, VisualVM) reveal what the language hides. (2) **`inline` and primitive arrays are the main escape hatches**. `inline` removes function-call overhead and lambda allocation for higher-order functions. `IntArray`, `LongArray`, `DoubleArray` etc. give you flat, unboxed storage for primitives — `IntArray(n)` is one allocation of `n * 4` bytes, while `Array<Int>` is one allocation of `n` references plus `n` boxed `Integer` objects. For hot, primitive-heavy code, the difference is order-of-magnitude.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 292" role="img" aria-label="IntArray is one flat block; Array&lt;Int&gt; is references to boxed Integer objects" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">The same four numbers in memory</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="46" text-anchor="start">IntArray</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="14" y="56" width="56" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="42" y="76.1" text-anchor="middle">700</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="70" y="56" width="56" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="98" y="76.1" text-anchor="middle">800</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="126" y="56" width="56" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="154" y="76.1" text-anchor="middle">900</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="182" y="56" width="56" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="210" y="76.1" text-anchor="middle">1000</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="250" y="69" text-anchor="start">one allocation,</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="250" y="84" text-anchor="start">n * 4 bytes, flat</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="14,108 386,108"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="14" y="132" text-anchor="start">Array&lt;Int&gt;, List&lt;Int&gt;</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="14" y="142" width="56" height="32" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="42" y="162.1" text-anchor="middle">ref</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="42,174 44.2,196"/>
  <path fill="currentColor" fill-opacity=".8" d="M45,204L39.7,196.5L48.7,195.6Z"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="14" y="206" width="62" height="36" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="45" y="220.6" text-anchor="middle">700</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="45" y="235.6" text-anchor="middle">Integer</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="70" y="142" width="56" height="32" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="98" y="162.1" text-anchor="middle">ref</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="98,174 112.7,197.2"/>
  <path fill="currentColor" fill-opacity=".8" d="M117,204L108.9,199.6L116.5,194.8Z"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="86" y="206" width="62" height="36" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="117" y="220.6" text-anchor="middle">800</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="117" y="235.6" text-anchor="middle">Integer</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="126" y="142" width="56" height="32" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="154" y="162.1" text-anchor="middle">ref</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="154,174 182.9,198.8"/>
  <path fill="currentColor" fill-opacity=".8" d="M189,204L180,202.2L185.9,195.4Z"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="158" y="206" width="62" height="36" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="189" y="220.6" text-anchor="middle">900</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="189" y="235.6" text-anchor="middle">Integer</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="182" y="142" width="56" height="32" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="210" y="162.1" text-anchor="middle">ref</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="210,174 254.1,199.9"/>
  <path fill="currentColor" fill-opacity=".8" d="M261,204L251.8,203.8L256.4,196.1Z"/>
  <rect fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" x="230" y="206" width="62" height="36" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="261" y="220.6" text-anchor="middle">1000</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="261" y="235.6" text-anchor="middle">Integer</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="250" y="155" text-anchor="start">the references, plus</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="250" y="170" text-anchor="start">n separate objects</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="268" text-anchor="middle">Every read follows a pointer, and every box is</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="283" text-anchor="middle">one more object for the GC.</text>
</svg>
```

**Key terms**

- **`inline` function** — function body and lambda bodies substituted at the call site; eliminates call overhead and lambda allocation; can bloat bytecode if overused on large functions.
- **Autoboxing** — `Int` (primitive on the JVM where possible) becomes `Integer` whenever placed into a generic container, returned through a generic API, or stored in a nullable field.
- **`IntArray` / `LongArray` / `DoubleArray`** — primitive-backed arrays; flat memory, no boxing, the right answer for performance-critical numeric work.
- **`Array<T>` vs primitive array** — `Array<Int>` is `Integer[]` (boxed); `IntArray` is `int[]` (unboxed). Same applies to `Long`, `Double`, `Boolean`, etc.
- **`Sequence<T>`** — lazy stream; avoids intermediate collection allocations on long chains; per-element wrapper overhead can lose on small inputs.
- **`data class` cost** — generated `equals`/`hashCode`/`toString` walk every property; cheap for small classes, observable in profiling for huge classes used in tight loops.
- **String interning** — `"hello" === "hello"` is true because string literals are interned; `String(...)` produces a fresh object that fails `===` but passes `==`.
- **Strong reference** — the default; the object is reachable and won't be GC'd.
- **Weak reference (`WeakReference<T>`)** — does not prevent GC; `ref.get()` returns null after the object is collected. Use for observer/listener registries and caches where you don't want to retain entries past their natural lifetime.
- **Soft reference (`SoftReference<T>`)** — the GC may collect, but only under memory pressure; suitable for image caches and other "drop if needed" patterns.
- **`WeakHashMap`** — Java collection with weak keys; entries disappear when their keys are GC'd. Useful for per-instance metadata that shouldn't outlive the instance.
- **GC pressure** — sustained high allocation rate forcing frequent GC cycles; the most common Kotlin performance pathology, usually caused by intermediate collections and lambda allocations in hot loops.

**Why interviewers ask this**

Three signals. (1) **Profiling instinct** — interviewers want candidates who reach for measurement before optimisation. Asking about `inline` or sequences probes whether the candidate has actually benchmarked the difference or is repeating folklore. The best answers cite specific contexts: "for chains of three-plus operators over collections larger than ~1000 elements, sequences usually win". (2) **JVM literacy** — Kotlin runs on the JVM, and senior interviews want JVM knowledge: GC algorithms (G1, ZGC, Shenandoah), heap sizing, allocation profiling, when to use primitive arrays. (3) **Reference-strength awareness** — most candidates have never used a weak reference. The candidates who have are the ones who've debugged a memory leak in production. Naming `WeakReference` and explaining when to use it is a strong real-experience signal.

**Common confusions**

- "`inline` is always faster" — `inline` copies the function body. For a small function with many call sites, that's bytecode bloat that may *hurt* JIT inlining heuristics. The stdlib uses `inline` strategically, not universally.
- "Sequences are always faster" — they're not. For short chains (one or two operators) over small lists, the per-operator wrapper allocation overhead loses to a single array pass. Benchmark.
- "Data classes are slow" — they're not, unless you're using them as values in extremely hot loops. The generated `hashCode` and `equals` are linear in property count; for a 3-field data class this is a handful of nanoseconds.
- "`==` and `===` are interchangeable" — `==` calls `equals`; `===` is reference identity. For strings, primitives, and value classes, `==` is what you want. `===` is rarely correct.
- "Weak references solve memory leaks" — they prevent retention, but introduce nullability. Misusing them gives you spurious `null`s instead of leaks. Use carefully and always handle the null case.
- "Soft references are like weak references but better" — they're different. Soft references resist collection until memory runs short; weak references are collected at the next GC if otherwise unreachable.

**What follows from this topic**

Performance & GC tightens up almost every previous topic. Collections returns here for the sequence-vs-list decision. Coroutines returns here for the cost of lambda allocation in builders and operator chains. Reflection returns here for the runtime cost of `kotlin-reflect`. Java Interop returns here for boxing across the language boundary. The skill this section tests is the ability to reason about a Kotlin codebase's runtime cost without dropping into bytecode — the senior-engineer move that separates someone who writes Kotlin from someone who ships Kotlin at scale.

### Q119. Explain `inline` functions and their performance implications.

`inline` functions are substituted at compile time (no function call overhead). Useful for: lambdas (avoids allocation), hot paths (small functions called frequently). Downsides: increases bytecode size (code duplication), non-local returns (break out of enclosing scope), cannot be recursive. Benchmark before inlining — the overhead of small functions is often negligible. Modern JITs (HotSpot) inline automatically; manual inlining is a micro-optimization. Use `inline` when: functions take lambdas (avoid allocation) or in frameworks (Kotlin stdlib does this).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" role="img" aria-label="A normal call allocates a lambda object and jumps to a function, an inline call has both bodies copied in" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">What inline does to a call with a lambda</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Normal function</text>
  <rect x="14" y="52" width="100" height="60" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="64.0" y="86.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">call site</text>
  <rect x="210" y="52" width="120" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="270.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">function body</text>
  <rect x="210" y="86" width="120" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="270.0" y="103.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">lambda object</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="114.0,65.0 203.0,65.0"/>
  <path d="M210.0,65.0L203.0,69.0L203.0,61.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="114.0,99.0 203.0,99.0"/>
  <path d="M210.0,99.0L203.0,103.0L203.0,95.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="162" y="59" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">calls</text>
  <text x="162" y="93" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">allocates</text>
  <text x="14" y="148" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">inline function</text>
  <rect x="14" y="158" width="316" height="58" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="64" y="191" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">call site</text>
  <rect x="116" y="172" width="98" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="165.0" y="191.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">function body</text>
  <rect x="222" y="172" width="98" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="271.0" y="191.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">lambda body</text>
  <text x="200" y="238" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Both bodies are copied in: no call and no lambda object.</text>
  <text x="200" y="254" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Every call site gets a copy, so the bytecode grows.</text>
</svg>
```

### Q120. Explain object allocation and garbage collection in Kotlin.

Kotlin objects are allocated on the heap, garbage collected when unreachable. A hash map allocates a node for each entry; an `ArrayList` allocates only its array, plus a box for each primitive. Excessive allocation causes GC pressure, pauses. Optimization: reuse objects (e.g., object pools), use primitives (Int vs Integer via autoboxing), avoid intermediate collections (`sequence` instead of `list` chains). The standard library does not do this for you: `map { }.filter { }` on a List builds a new list at each step unless you call `asSequence()`. Profile before optimizing.

### Q121. What are data classes and their performance characteristics?

Data classes auto-generate `equals()`, `hashCode()`, `toString()`, `copy()`. Advantages: safe for sets/maps, readable error messages. Performance: these methods have overhead (equality checks fields, hashCode hashes fields). For huge datasets, avoid data classes in hot paths if these methods aren't needed. In practice, the overhead is minimal and readability wins. Profile if you suspect issues. Most Kotlin code favors data classes for safety/readability.

### Q122. Explain sequence vs list performance tradeoffs.

`Sequence` is lazy — intermediate operations don't create collections. `list.map { }.filter { }` creates two lists (intermediate); `list.asSequence().map { }.filter { }` chains without intermediate lists. Benefit: for large collections or many transformations, sequences are faster. Cost: some operations (size, sorting, random access) require materialization (toList()). Benchmark: sequences are faster for long chains, lists are faster for small collections or when you need multiple passes. Modern Kotlin often prefers sequences.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 282" role="img" aria-label="A list builds a whole new list at every step, a sequence passes one element at a time through all steps" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">List chain and sequence chain</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">List: a whole list per step</text>
  <rect x="14" y="52" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="28.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="42" y="52" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="56.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="70" y="52" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="84.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="98" y="52" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="112.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="126.0,65.0 163.0,65.0"/>
  <path d="M170.0,65.0L163.0,69.0L163.0,61.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="148" y="59" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">map</text>
  <rect x="170" y="52" width="28" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="184.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="198" y="52" width="28" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="212.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <rect x="226" y="52" width="28" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="240.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <rect x="254" y="52" width="28" height="26" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="268.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">8</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="282.0,65.0 319.0,65.0"/>
  <path d="M326.0,65.0L319.0,69.0L319.0,61.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="304" y="59" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">filter</text>
  <rect x="326" y="52" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="340.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <rect x="354" y="52" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="368.0" y="69.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">8</text>
  <text x="226" y="96" text-anchor="middle" font-size="11.5" fill="var(--accent)">built, used once,</text>
  <text x="226" y="111" text-anchor="middle" font-size="11.5" fill="var(--accent)">thrown away</text>
  <text x="14" y="148" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Sequence: one element at a time</text>
  <rect x="14" y="172" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="28.0" y="189.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">1</text>
  <rect x="42" y="172" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="56.0" y="189.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">2</text>
  <rect x="70" y="172" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="84.0" y="189.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="98" y="172" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="112.0" y="189.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">4</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="126.0,185.0 157.0,185.0"/>
  <path d="M164.0,185.0L157.0,189.0L157.0,181.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="145" y="178" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">3</text>
  <rect x="164" y="170" width="54" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="191.0" y="189.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">map</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="218.0,185.0 245.0,185.0"/>
  <path d="M252.0,185.0L245.0,189.0L245.0,181.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="235" y="178" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <rect x="252" y="170" width="54" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="279.0" y="189.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">filter</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="306.0,185.0 323.0,185.0"/>
  <path d="M330.0,185.0L323.0,189.0L323.0,181.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="330" y="172" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="344.0" y="189.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">6</text>
  <rect x="358" y="172" width="28" height="26" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="372.0" y="189.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">8</text>
  <text x="200" y="222" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">No list in between.</text>
  <text x="200" y="256" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Here map doubles and filter keeps values over 4.</text>
  <text x="200" y="273" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Sequences pay off on long chains and large collections.</text>
</svg>
```

### Q123. Explain string interning and identity vs equality.

String interning: JVM caches string literals (and strings you call `intern()` on). `"hello" === "hello"` is true (same reference). `String("hello".toCharArray()) === "hello"` is false (different object). Equality (`==` calls `equals()`) is safer: `"hello" == String("hello".toCharArray())` is true. Use `==` for comparison; `===` only when you specifically need identity. Interning is an optimization; don't rely on it in code. Kotlin uses `===` rarely (and `==` by default in equals implementations).

### Q144. Explain boxing and autoboxing.

Primitives (Int, Long, Boolean) are unboxed (stack, efficient). Generics require objects, so `List<Int>` boxes ints into `Integer` objects. Each box allocation is memory overhead; unboxing back to primitive is CPU overhead. Kotlin can optimize: the compiler sometimes avoids boxing (it drops redundant box and unbox pairs, but does not specialise generics). Multiplatform Kotlin (Native, JS) handles this differently. For hot paths with millions of elements, be aware of boxing (use specialized collections, primitive arrays).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 248" role="img" aria-label="An IntArray holds the numbers themselves, a List of Int holds references to Integer objects" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Primitive array and List&lt;Int&gt;</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">IntArray: the values themselves</text>
  <rect x="14" y="50" width="90" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="59.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">500</text>
  <rect x="14" y="124" width="90" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="59.0" y="142.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">reference</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="59.0,152.0 59.0,171.0"/>
  <path d="M59.0,178.0L55.0,171.0L63.0,171.0Z" fill="var(--accent)"/>
  <rect x="20" y="178" width="78" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="59.0" y="196.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">500</text>
  <rect x="104" y="50" width="90" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="149.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">600</text>
  <rect x="104" y="124" width="90" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="149.0" y="142.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">reference</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="149.0,152.0 149.0,171.0"/>
  <path d="M149.0,178.0L145.0,171.0L153.0,171.0Z" fill="var(--accent)"/>
  <rect x="110" y="178" width="78" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="149.0" y="196.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">600</text>
  <rect x="194" y="50" width="90" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="239.0" y="69.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">700</text>
  <rect x="194" y="124" width="90" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="239.0" y="142.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">reference</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="239.0,152.0 239.0,171.0"/>
  <path d="M239.0,178.0L235.0,171.0L243.0,171.0Z" fill="var(--accent)"/>
  <rect x="200" y="178" width="78" height="28" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="239.0" y="196.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">700</text>
  <text x="14" y="116" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">List&lt;Int&gt;: a reference to a box each</text>
  <text x="290" y="190" text-anchor="start" font-size="11.5" fill="var(--accent)">Integer objects</text>
  <text x="290" y="205" text-anchor="start" font-size="11.5" fill="var(--accent)">on the heap</text>
  <text x="200" y="226" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Each box costs memory, and reading it back costs CPU.</text>
  <text x="200" y="242" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">It matters on hot paths with millions of elements.</text>
</svg>
```

### Q145. Explain weak references and their use cases.

Weak references don't prevent garbage collection. `val ref = WeakReference(obj)` — if obj is unreachable otherwise, GC collects it despite the weak ref. Use cases: caches (cache entries shouldn't keep objects alive), observers (subjects shouldn't keep listeners alive). Example: Android's context leaks — listeners holding context refs prevent GC. Weak refs: `ref.get()` returns the object or null if collected. Java has `WeakHashMap` (uses weak keys). Kotlin: use with care (unexpected nulls) but useful for memory-efficient patterns.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 248" role="img" aria-label="While a strong reference exists the object stays, with only a weak one left it can be collected" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A weak reference does not keep an object alive</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Something still holds it</text>
  <rect x="14" y="54" width="104" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="66.0" y="72.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">strong ref</text>
  <rect x="14" y="92" width="104" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="66.0" y="110.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">WeakReference</text>
  <rect x="204" y="70" width="76" height="34" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="242.0" y="91.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">object</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="118.0,68.0 197.1,79.0"/>
  <path d="M204.0,80.0L196.5,83.0L197.6,75.1Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="118.0,106.0 197.1,95.0"/>
  <path d="M204.0,94.0L197.6,98.9L196.5,91.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="290" y="84" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">get() returns</text>
  <text x="290" y="99" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">the object</text>
  <text x="14" y="156" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">Only the weak reference is left</text>
  <rect x="14" y="170" width="104" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="66.0" y="188.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">WeakReference</text>
  <rect x="204" y="167" width="76" height="34" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="242.0" y="188.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">collected</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="5 4" points="118.0,184.0 197.0,184.0"/>
  <path d="M204.0,184.0L197.0,188.0L197.0,180.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="290" y="181" text-anchor="start" font-size="11.5" fill="var(--accent)">get() returns</text>
  <text x="290" y="196" text-anchor="start" font-size="11.5" fill="var(--accent)">null</text>
  <text x="200" y="224" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Once the garbage collector has run, the object is gone.</text>
  <text x="200" y="240" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">So always check what get() returns.</text>
</svg>
```

### Q146. Explain soft references.

Soft references are like weak refs but hint to GC: "collect this if you need memory." `SoftReference(obj)` — GC prefers not to collect soft refs (but can if heap is low). Use: resource-intensive caches (images, parsers). More forgiving than weak refs — you get the object if GC hasn't been pressed for memory. Java has no soft ref collections in stdlib; use `java.lang.ref.SoftReference` manually. Less common than weak refs but useful for caching large objects.

---

## Java Interoperability

### Summary

**What this topic covers**

The set of mechanisms that let Kotlin and Java coexist in the same project — and the seams where the two languages don't quite agree. Three concern areas live here: (1) **calling Java from Kotlin** — platform types (`String!`) where Java's null-unaware signatures meet Kotlin's null-aware type system, the absence of checked exceptions in Kotlin, SAM (Single Abstract Method) conversion that lets Kotlin lambdas implement Java functional interfaces transparently, and the way `void`/`Unit` are mapped automatically; (2) **calling Kotlin from Java** — the `@JvmName`, `@JvmStatic`, `@JvmField`, `@JvmOverloads`, `@JvmDefaultWithCompatibility`/`@JvmDefaultWithoutCompatibility`, and `@Throws` annotations that control the JVM-side signatures Kotlin emits, top-level functions ending up in a `FooKt` synthetic class by default, and the boilerplate that Java callers face when consuming Kotlin features like default arguments and extension functions; (3) the **type mapping table at the language boundary** — `Unit` vs `void`, Kotlin's `String?` vs Java's nullable `@Nullable String`, Kotlin's `IntArray` vs Java's `int[]` vs `Integer[]`, Kotlin's `List<T>` vs Java's `List<T>` (mutable from Java even when declared read-only in Kotlin). The 5 questions in this topic survey the interop surface.

**Mental model**

Two ideas explain almost everything. (1) **The compiler bends backwards to make interop seamless, but the null-safety contract leaks at the boundary**. Calling a Java method that returns `String` gives you back `String!` — a *flexible type* that the compiler accepts as either `String` or `String?` without warning. This is by design; mass-annotating every Java return type as nullable would make Java codebases unusable from Kotlin. The cost is that NPEs can sneak in via Java calls. Best practice: wrap Java APIs at the module boundary with Kotlin-typed adapters that explicitly choose `T` or `T?`. (2) **Java callers see whatever the Kotlin compiler emits, which is often surprising**. A top-level `fun foo()` in `Utils.kt` becomes `UtilsKt.foo()` from Java. A property `val name` becomes `getName()`. An object's member is reached through `Foo.INSTANCE.bar()`. Default arguments become method overloads only if you add `@JvmOverloads`. Extension functions become static methods with the receiver as the first parameter. The `@Jvm*` annotation suite exists to make these emissions Java-friendly when you need them to be.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="A Java String becomes a platform type; declaring it String risks an NPE, String? forces a check" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">Null safety leaks at the Java boundary</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="110" y="36" width="180" height="42" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="53.6" text-anchor="middle">Java: String getName()</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="68.6" text-anchor="middle">may return null</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="200,78 200,108"/>
  <path fill="currentColor" fill-opacity=".8" d="M200,116L195.5,108L204.5,108Z"/>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="14,96 186,96"/>
  <polyline stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" fill="none" points="214,96 300,96"/>
  <text fill="var(--accent)" font-size="12.5" font-weight="600" x="386" y="100" text-anchor="end">Java / Kotlin</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="110" y="118" width="180" height="42" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="135.6" text-anchor="middle">String!</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="150.6" text-anchor="middle">nullability unknown</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="150,160 103.8,187.9"/>
  <path fill="currentColor" fill-opacity=".8" d="M97,192L101.5,184L106.2,191.7Z"/>
  <polyline stroke="var(--accent)" stroke-width="2.4" fill="none" points="250,160 296.2,187.9"/>
  <path fill="var(--accent)" d="M303,192L293.8,191.7L298.5,184Z"/>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="14" y="194" width="166" height="58" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="97" y="212.1" text-anchor="middle">val n: String</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="97" y="227.1" text-anchor="middle">compiles; a null throws</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="97" y="242.1" text-anchor="middle">NPE at run time</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="220" y="194" width="166" height="58" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="303" y="212.1" text-anchor="middle">val n: String?</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="303" y="227.1" text-anchor="middle">compiler makes you</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="303" y="242.1" text-anchor="middle">handle the null</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="274" text-anchor="middle">Choose at the boundary, in one wrapper, or annotate</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="289" text-anchor="middle">the Java side with @Nullable and @NotNull.</text>
</svg>
```

**Key terms**

- **Platform type (`T!`)** — Kotlin's representation of a Java type with unknown nullability; the compiler accepts it as both `T` and `T?` without warning.
- **`@Nullable` / `@NotNull`** — JSR-305 / JetBrains / Spring nullability annotations; Kotlin reads these and converts the platform type into a real nullable or non-null type.
- **SAM conversion** — automatic conversion of a Kotlin lambda into an implementation of a Java single-abstract-method interface (e.g. `Runnable`, `Comparator`). Kotlin's own `fun interface` extends this to Kotlin-defined interfaces.
- **Checked exceptions** — Kotlin has none. Java methods that declare `throws IOException` can be called without `try` or `throws`. The exception still propagates at runtime.
- **`Unit` vs `void`** — `Unit` is a singleton type; Kotlin functions returning `Unit` appear as `void` to Java. Java `void` methods appear as returning `Unit` to Kotlin.
- **`@JvmName("...")`** — overrides the JVM-visible name of a function, property, or top-level declaration. Useful for resolving signature clashes or producing Java-friendly names.
- **`@JvmStatic`** — emits a real static method on the enclosing class for a member of a `companion object` or `object`. Without it, Java has to go through `Foo.Companion.bar()`.
- **`@JvmField`** — exposes a property as a public field with no getter/setter, useful for plain constants visible to Java.
- **`@JvmOverloads`** — generates one extra JVM overload per default argument, dropping them from the right, so Java callers can leave out trailing ones.
- **`@Throws`** — declares checked exceptions in the JVM signature so Java callers can catch them (`javac` rejects a `catch` for a checked exception that nothing declares).
- **`@file:JvmName("Foo")`** — file-level annotation that changes the synthetic class name for top-level declarations (default would be `FooKt`).
- **`FileKt` synthetic class** — when you put top-level functions in `Foo.kt`, Java sees them as static methods on `FooKt`. Rename with `@file:JvmName`.

**Why interviewers ask this**

Three signals. (1) **Real-world fluency** — almost no Kotlin project is pure Kotlin. Spring is Java. JDBC is Java. AWS SDK is Java. Most logging frameworks are Java. Interviewers ask about platform types because they predict whether the candidate will write safe code at the Java boundary or scatter NPEs through the codebase. (2) **Library author thinking** — `@JvmStatic`, `@JvmField`, `@JvmOverloads`, `@JvmName` are the toolkit for publishing Kotlin libraries that Java callers can use without rage. Naming them shows the candidate has shipped a library or maintained one. (3) **The collection-mutability surprise** — Kotlin's `List<T>` is read-only at the type level, but the underlying object may be mutable from Java. A senior interview probe is "what happens if you return a Kotlin `List<T>` to Java code that calls `.add(...)`?" The answer is: it compiles, then depends on the runtime object. An `ArrayList` is changed; a `listOf(...)` result throws `UnsupportedOperationException`. Defensive copying at the boundary is the fix.

**Common confusions**

- "`String!` is a real type" — it isn't. It's a *flexible* type only meaningful at the type-checker level; at runtime it's just `String`. The compiler chooses between treating it as `String` or `String?` based on usage.
- "Kotlin has no exceptions" — Kotlin has exceptions; it just doesn't have *checked* exceptions. Java's `try-catch` still works in Kotlin and vice versa.
- "Default arguments work from Java" — they don't, unless you add `@JvmOverloads`. Without it, Java callers must pass every argument.
- "`object` is a Java singleton" — Kotlin `object Foo` is callable from Java as `Foo.INSTANCE`. Members are accessed via the singleton instance unless marked `@JvmStatic`.
- "Companion object members are Java static" — only if you annotate them `@JvmStatic`. Otherwise Java sees `MyClass.Companion.bar()`.
- "Kotlin and Java handle nullability the same way" — they don't. Java has no compile-time nullability; Kotlin treats it as part of the type. Without `@Nullable`/`@NotNull` annotations on the Java side, the boundary is undecidable.

**What follows from this topic**

Java interop is the substrate under almost every production Kotlin codebase. Spring on Kotlin is mostly Java consumed through interop. Testing in Kotlin uses Mockito (Java) or MockK (Kotlin) — both interoperate. Reflection bridges through `KClass::class.java` to `java.lang.Class<T>`. Null Safety's platform type behaviour originates here. If you can wrap a Java library cleanly with Kotlin-typed adapters at the module boundary, you've absorbed the interop story. If not, NPEs from Java leak through your codebase forever.

### Q129. Explain platform types and null safety when calling Java.

When you call Java methods from Kotlin, return types lack null info. A Java method `String getName()` could return null or not. Kotlin represents this as a platform type `String!` — "could be null or not". You must decide: treat as `String?` (nullable) or `String` (non-null). Platform types are unsafe — you lose compile-time null safety. Best practice: wrap Java code with Kotlin nullability: `fun getNameSafe(): String? = obj.getName()` documents the choice and makes it explicit.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 258" role="img" aria-label="A Java String becomes a platform type in Kotlin and you choose nullable or non-null" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A Java return type has no null information</text>
  <rect x="110" y="30" width="180" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="49.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Java: String getName()</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,60.0 200.0,75.0"/>
  <path d="M200.0,82.0L196.0,75.0L204.0,75.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="130" y="82" width="140" height="44" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200" y="100" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">String!</text>
  <text x="200" y="117" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">null or not? unknown</text>
  <rect x="24" y="166" width="150" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="99.0" y="185.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">String?</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,126.0 200.0,146.0 99.0,146.0 99.0,159.0"/>
  <path d="M99.0,166.0L95.0,159.0L103.0,159.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="99" y="213" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">the compiler makes</text>
  <text x="99" y="228" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">you handle null</text>
  <rect x="226" y="166" width="150" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="301.0" y="185.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">String</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,126.0 200.0,146.0 301.0,146.0 301.0,159.0"/>
  <path d="M301.0,166.0L297.0,159.0L305.0,159.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="301" y="213" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">a null here fails</text>
  <text x="301" y="228" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">at runtime</text>
  <text x="200" y="250" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">You choose. Declare the type so the choice is visible.</text>
</svg>
```

### Q130. Explain checked exceptions in Kotlin.

Java has checked exceptions (must be caught or declared). Kotlin has no checked exceptions — all exceptions are unchecked. When you call Java code throwing checked exceptions, Kotlin ignores them. Example: `FileInputStream` throws `FileNotFoundException` (checked); Kotlin code doesn't force you to catch it. You can still catch it: `try { FileInputStream(...) } catch (e: FileNotFoundException)`. This is a design decision: Kotlin treats all exceptions as unchecked, simplifying error handling.

### Q131. What is the difference between Java's `void` and Kotlin's `Unit`?

Java `void` means "no return value". Kotlin `Unit` is an actual type representing "no value" (a singleton object). `fun foo(): Unit = Unit` is valid; `fun bar() { ... }` implicitly returns `Unit`. Benefits: composability (treat Unit as a value, pass it around), consistency (everything is a type). When calling Java methods returning void from Kotlin: they return `Unit`. When calling Kotlin functions returning Unit from Java: they return `void`. Functionally equivalent; Kotlin's model is more consistent.

### Q132. Explain Kotlin's SAM conversion when calling Java.

Java Single Abstract Method interfaces (like `Runnable`) can be implemented as lambdas in Kotlin (automatic SAM conversion): `Thread(Runnable { println("hi") })` simplifies to `Thread { println("hi") }`. Works only with one-method interfaces. Kotlin doesn't require SAM for its own interfaces — it has lambdas natively. SAM conversion is a convenience for Java libraries. To get the same conversion for a Kotlin interface, declare it as `fun interface`.

### Q133. What is `@JvmName` and when should you use it?

`@JvmName("altName")` changes the name of a method/property seen from Java. Useful when Kotlin generates a name that Java doesn't like. Example: a Kotlin property `isEmpty` generates a Java method `isEmpty()`, but if you want the Java name to be different, use `@get:JvmName("empty")`. Less common case: top-level functions in a Kotlin file generate a class `FileKt`; `@file:JvmName("Utils")` at the top of the file changes the class name. Use when: interoperability with Java is important, existing Java code expects certain names.

---

## Advanced Concepts & Miscellaneous

### Summary

**What this topic covers**

The senior-and-staff-level grab bag — features that don't fit neatly into the prior topics but show up in real interviews because they distinguish a Kotlin engineer who has shipped from one who has dabbled. Three concern areas live here: (1) **language features at the edges** — `tailrec` for stack-safe recursion, property delegation revisited (`by lazy`, `by observable`, custom delegates), the `@OptIn` and experimental-API model, `typealias` vs `data class` vs value class for type modelling, value classes (formerly inline classes) for zero-cost type-safe wrappers, `NoSuchElementException` and the `*OrNull` discipline, `crossinline` revisited; (2) **structured-concurrency depth and coroutine ergonomics** — cancellation scopes and `SupervisorJob`, `CoroutineContext` as a composable bag of elements, the `runBlocking`-vs-`runTest` choice for tests vs entrypoints; (3) **design-pattern realisation in Kotlin** — the repository pattern, the decorator pattern via class delegation, Spring's annotation-based configuration revisited, `@Transactional` at class vs method scope. The 15 questions in this topic survey the senior surface and bring earlier topics together at production scale.

**Mental model**

Two ideas anchor everything. (1) **Most advanced Kotlin features are about making a previously-implicit cost explicit and zero**. Value classes (`@JvmInline value class UserId(val id: Int)`) wrap a primitive with type safety but emit as the underlying primitive at runtime — zero allocation, full compile-time type distinction. `tailrec` lets you write recursion with the safety of a loop. `inline` + `reified` preserves type information without runtime reflection. `by lazy` defers expensive initialisation without sacrificing non-null typing. Each of these features answers "how do I get safety/expressivity without paying the runtime cost?" and Kotlin's answer is consistently "the compiler will rewrite it". (2) **The design patterns chapter of the Gang-of-Four book gets shorter in Kotlin**. Singleton is `object`. Decorator is class delegation. Factory is `companion object invoke`. Builder is a scoped lambda-with-receiver. Observer is `Flow` or `StateFlow`. Strategy is a function parameter. The interview question "explain pattern X in Kotlin" usually has a one-line answer that surprises Java-trained candidates.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 276" role="img" aria-label="typealias, value class and data class compared for compile-time type and run-time form" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="15" text-anchor="middle">UserId around an Int, three ways</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="74" y="48" text-anchor="middle">typealias</text>
  <rect fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 3" x="14" y="78" width="120" height="44" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="74" y="96.6" text-anchor="middle">same as Int:</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="74" y="111.6" text-anchor="middle">mix-ups compile</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="49" y="166" width="50" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="74" y="186.1" text-anchor="middle">42</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="48" text-anchor="middle">value class</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="140" y="78" width="120" height="44" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="96.6" text-anchor="middle">its own type:</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="111.6" text-anchor="middle">mix-ups rejected</text>
  <rect fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)" stroke-width="1.4" x="175" y="166" width="50" height="32" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="200" y="186.1" text-anchor="middle">42</text>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="326" y="48" text-anchor="middle">data class</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="266" y="78" width="120" height="44" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="326" y="96.6" text-anchor="middle">its own type:</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="326" y="111.6" text-anchor="middle">mix-ups rejected</text>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="266" y="166" width="34" height="32" rx="8"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="283" y="186.1" text-anchor="middle">ref</text>
  <polyline stroke="currentColor" stroke-opacity=".8" stroke-width="1.8" fill="none" points="300,182 312,182"/>
  <path fill="currentColor" fill-opacity=".8" d="M320,182L312,186.5L312,177.5Z"/>
  <rect fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2" x="322" y="160" width="64" height="44" rx="8"/>
  <text fill="currentColor" font-size="12.5" font-weight="600" x="354" y="178.6" text-anchor="middle">UserId</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="354" y="193.6" text-anchor="middle">42</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="14" y="70" text-anchor="start">To the compiler</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="14" y="150" text-anchor="start">At run time</text>
  <polyline stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" fill="none" points="14,134 386,134"/>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="74" y="218" text-anchor="middle">plain int</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="218" text-anchor="middle">plain int</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="326" y="218" text-anchor="middle">heap object</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="246" text-anchor="middle">A value class gives you the distinct type</text>
  <text fill="currentColor" fill-opacity=".85" font-size="11.5" x="200" y="261" text-anchor="middle">without paying for the wrapper object.</text>
</svg>
```

**Key terms**

- **`tailrec`** — compiler-enforced tail-call optimisation; the recursive call must be the literal last expression. Rewrites recursion into a loop.
- **`by lazy { ... }`** — property delegate; computes on first access, caches the result, thread-safe by default (`LazyThreadSafetyMode.SYNCHRONIZED`). Configurable to `PUBLICATION` or `NONE`.
- **Value class (`@JvmInline value class T(val v: U)`)** — single-property wrapper with zero runtime cost; the underlying value is used directly. Replaces the older `inline class` syntax.
- **`@OptIn(ExperimentalX::class)`** — explicit acknowledgement that you're using an unstable API; Kotlin's evolution mechanism for new features that may change.
- **`typealias` vs value class** — typealias is a pure compile-time rename with no type-safety boundary (`UserId` and `Int` are interchangeable); value class is a real type at compile time, primitive at runtime.
- **`NoSuchElementException`** — thrown by `first`, `last`, `single` when the predicate matches nothing. The `*OrNull` variants return `null` instead — almost always the right choice in production code.
- **`crossinline`** — forbids non-local returns from a lambda parameter; required when the lambda is captured by a different control-flow construct (e.g. passed to a thread or a non-inline call).
- **`SupervisorJob` / `supervisorScope`** — variants that prevent a child failure from cancelling its siblings; used for independent parallel work.
- **`CoroutineContext`** — a composable map of elements (`Job`, `Dispatcher`, `CoroutineExceptionHandler`, custom keys); inherited and overridden when launching child coroutines.
- **`runTest`** — coroutine test runner with virtual time and a `TestDispatcher`; skips `delay` calls to keep tests fast.
- **Repository pattern** — interface-based abstraction over data access; Spring Data turns the interface into an auto-generated implementation.
- **Decorator via `by`** — class delegation that forwards an interface to a backing object, allowing selective override. The Kotlin-idiomatic decorator implementation.

**Why interviewers ask this**

Three signals. (1) **Synthesis** — these questions force the candidate to combine features from earlier topics. Explaining "decorator pattern in Kotlin" requires delegation (Q61), interfaces (Q63), and composition over inheritance (Q68). Senior interviews want to see the candidate join the dots. (2) **Currency** — value classes, `@OptIn`, KSP, and the `runTest`-over-`runBlocking` migration all happened in the last several years. A candidate who knows these features is signalling current production experience; a candidate stuck on Kotlin 1.3 idioms is signalling otherwise. (3) **Production scars** — `NoSuchElementException` from `first()` on an empty list, `var` in a `data class` breaking a `HashSet`, `lateinit` access before init — these are the bugs that real production codebases ship. Candidates who anticipate them have debugged them. Candidates who haven't, will.

**Common confusions**

- "Value classes are the same as data classes" — they're not. Data classes generate methods and exist as real heap objects. Value classes erase to their wrapped value at runtime and exist only at the type level. Use value classes for IDs, units of measurement, and other identity-free wrappers.
- "`tailrec` always works" — only if the recursive call is the *literal* last expression. `n * recurse(n-1)` is not tail-recursive because the multiplication happens after the call.
- "`runBlocking` is fine in tests" — it works but is slow. `runTest` uses virtual time and `TestDispatcher`, finishing in milliseconds rather than waiting for real `delay()`s.
- "`first()` and `firstOrNull()` are interchangeable" — `first()` throws on empty; `firstOrNull()` returns `null`. Production code overwhelmingly prefers `*OrNull` variants with explicit handling.
- "`@OptIn` is a warning suppression" — it's a real opt-in acknowledgement. The compiler flags experimental APIs; `@OptIn` documents that you accept the instability risk.
- "`SupervisorJob` catches exceptions" — it doesn't. It changes propagation so siblings aren't cancelled, but the failing child's exception still surfaces via the handler. You still need `try-catch` or a `CoroutineExceptionHandler`.

**What follows from this topic**

This is the closing section by design. It pulls together fundamentals (`val`/`var`, `lateinit`, scope functions), null safety (`!!`, platform types), coroutines (cancellation, context, structured concurrency), OOP (delegation, decorator), and performance (value classes, `tailrec`). If a candidate handles this section confidently, they have absorbed the full primer. If they stumble, the gaps point back to the specific earlier topic — the section is a diagnostic surface as much as a syllabus.

### Q156. Explain tail call optimization and tailrec.

Tail call: function's last operation is a recursive call. Example: `tailrec fun fib(n: Int, a: Int = 0, b: Int = 1): Int = if (n == 0) a else fib(n-1, b, a+b)`. `tailrec` keyword signals to compiler: optimize this tail recursion into a loop (no stack growth). Without `tailrec`, deep recursion causes StackOverflowError. The compiler rewrites the recursion as a loop internally. Use `tailrec` for algorithmic recursion on large inputs.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" role="img" aria-label="Plain recursion adds a stack frame per call, tailrec reuses one frame in a loop" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">tailrec turns recursion into a loop</text>
  <text x="100" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Without tailrec</text>
  <rect x="40" y="54" width="120" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="100.0" y="72.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">fib(0, ...)</text>
  <rect x="40" y="86" width="120" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="100.0" y="104.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">fib(1, ...)</text>
  <rect x="40" y="118" width="120" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="100.0" y="136.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">fib(2, ...)</text>
  <rect x="40" y="150" width="120" height="28" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="100.0" y="168.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">fib(3, ...)</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="22.0,178.0 22.0,63.0"/>
  <path d="M22.0,56.0L26.0,63.0L18.0,63.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="100" y="198" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">one frame per call</text>
  <text x="300" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">With tailrec</text>
  <rect x="230" y="54" width="120" height="124" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="290" y="74" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">one frame</text>
  <text x="290" y="98" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">n=3  a=0  b=1</text>
  <text x="290" y="119" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">n=2  a=1  b=1</text>
  <text x="290" y="140" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">n=1  a=1  b=2</text>
  <text x="290" y="161" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">n=0  a=2  b=3</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="350.0,164.0 374.0,164.0 374.0,72.0 357.0,72.0"/>
  <path d="M350.0,72.0L357.0,68.0L357.0,76.0Z" fill="var(--accent)"/>
  <text x="300" y="198" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">same frame, new values</text>
  <text x="200" y="224" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Deep recursion on the left ends in StackOverflowError.</text>
  <text x="200" y="241" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">tailrec needs the call to be the very last operation.</text>
</svg>
```

### Q157. Explain `by` property delegation with an example.

Property delegation lets you customize property access without boilerplate. Example: `var name: String by observable("") { _, _, new -> log("Changed to $new") }`. The `observable` delegate handles getting and setting, triggering a callback. Standard delegates: `lazy`, `observable`, `vetoable`, `notNull`. Custom: implement `ReadOnlyProperty<C, T>` or `ReadWriteProperty<C, T>` with `getValue`/`setValue`. Cleaner than overriding `get`/`set` for complex logic.

### Q158. Explain the @OptIn annotation and experimental APIs.

`@OptIn` marks code as using experimental/unstable APIs. Example: `@OptIn(ExperimentalCoroutinesApi::class) fun foo() { ... }` uses experimental coroutines. Stability guarantees: `Experimental` = might change, `Alphas` = early preview, `Beta` = mostly stable, no marker = stable API. Use `@OptIn` when you need experimental features; document the reason. Kotlin team uses this to evolve the language without breaking stable code.

### Q159. Explain typealias vs data class.

`typealias UserId = Int` creates an alias, no runtime overhead, purely compile-time. `data class UserId(val value: Int)` creates a new type, runtime object. Use typealias for: short names for complex types (`typealias Handler = (String) -> Unit`), semantic names (UserId = Int, semantically different from just Int). Use data class when you want a real type (runtime identity, methods). Typealias is lighter; data class is safer.

### Q160. Explain coroutine cancellation scopes and structured concurrency.

Structured concurrency: scope defines lifetime of coroutines. Cancelling scope cancels all children. Example: `viewModelScope.launch { }` — when ViewModel is destroyed, scope is cancelled, all coroutines cleanup. Prevents leaks. Unstructured (bad): `GlobalScope.launch { }` — no parent, no automatic cleanup. Always use structured scopes tied to lifetimes (Android: `viewModelScope`, `lifecycleScope`; backend: explicit `CoroutineScope(Job() + Dispatchers.IO)`). Structured concurrency is the biggest safety improvement coroutines bring.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 214" role="img" aria-label="Cancelling viewModelScope cancels its coroutines, while a GlobalScope coroutine has no parent" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Structured concurrency: the scope owns its children</text>
  <rect x="14" y="34" width="230" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="129.0" y="53.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">viewModelScope</text>
  <rect x="272" y="34" width="114" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="329.0" y="53.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">GlobalScope</text>
  <rect x="14" y="106" width="70" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="49.0" y="125.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">launch</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="49.0,64.0 49.0,99.0"/>
  <path d="M49.0,106.0L45.0,99.0L53.0,99.0Z" fill="var(--accent)"/>
  <text x="49" y="154" text-anchor="middle" font-size="11.5" fill="var(--accent)">cancelled</text>
  <rect x="94" y="106" width="70" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="129.0" y="125.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">launch</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="129.0,64.0 129.0,99.0"/>
  <path d="M129.0,106.0L125.0,99.0L133.0,99.0Z" fill="var(--accent)"/>
  <text x="129" y="154" text-anchor="middle" font-size="11.5" fill="var(--accent)">cancelled</text>
  <rect x="174" y="106" width="70" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="209.0" y="125.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">launch</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="209.0,64.0 209.0,99.0"/>
  <path d="M209.0,106.0L205.0,99.0L213.0,99.0Z" fill="var(--accent)"/>
  <text x="209" y="154" text-anchor="middle" font-size="11.5" fill="var(--accent)">cancelled</text>
  <rect x="294" y="106" width="70" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="329.0" y="125.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">launch</text>
  <text x="329" y="82" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">no parent</text>
  <text x="329" y="154" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">runs on</text>
  <text x="200" y="188" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">ViewModel destroyed: its scope is cancelled, and every child.</text>
  <text x="200" y="205" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Nothing cleans up the GlobalScope coroutine: a leak.</text>
</svg>
```

### Q161. Explain annotation-based configuration in Spring and how Kotlin improves it.

Annotation-based config: `@Service class MyService` marks as bean. Spring scans and registers it. Kotlin improves: constructor injection is implicit, no `@Autowired` needed. Example: `@Service class MyService(private val repo: UserRepository)` — repo is auto-injected. Kotlin's type system and conciseness make annotations cleaner. XML config (old) and Kotlin DSL config (modern) are alternatives. Annotation-based is the most common and most concise in Kotlin.

### Q162. Explain the repository pattern and its benefits.

Repository pattern: abstract database access behind an interface. Example: `interface UserRepository { fun findById(id: Long): User? }` with implementations (JPA, custom SQL, mock). Benefits: testable (mock repository), swappable storage (switch databases), dependency inversion (business logic depends on interface, not DB). Spring Data implements this: `interface UserRepository : CrudRepository<User, Long>` auto-generates implementation. Essential for clean architecture.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 238" role="img" aria-label="Business logic uses the repository interface and three implementations sit behind it" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">The repository pattern: depend on the interface</text>
  <rect x="125" y="30" width="150" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="49.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">business logic</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,60.0 200.0,81.0"/>
  <path d="M200.0,88.0L196.0,81.0L204.0,81.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="208" y="78" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">uses</text>
  <rect x="80" y="88" width="240" height="34" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="200.0" y="109.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">interface UserRepository</text>
  <rect x="14" y="166" width="116" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="72.0" y="185.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">JPA</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="72.0,166.0 72.0,144.0 200.0,144.0"/>
  <rect x="142" y="166" width="116" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="200.0" y="185.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">custom SQL</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,166.0 200.0,144.0 200.0,144.0"/>
  <rect x="270" y="166" width="116" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="328.0" y="185.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">mock</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="328.0,166.0 328.0,144.0 200.0,144.0"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="200.0,146.0 200.0,129.0"/>
  <path d="M200.0,122.0L204.0,129.0L196.0,129.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="208" y="135" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">implement it</text>
  <text x="200" y="216" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Swap the storage, or use the mock in a test:</text>
  <text x="200" y="231" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">the business logic does not change.</text>
</svg>
```

### Q163. Explain lazy evaluation and `by lazy`.

`by lazy { ... }` computes the value on first access, then caches. Example: `val expensive: Data by lazy { computeExpensive() }` — computation defers until first use. Thread-safe by default. Useful: expensive I/O, initialization in constructors, optional fields. Downside: unpredictable timing (first access might be slow), cannot be reset. Use when: initialization is optional, expensive, and can wait until needed.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 216" role="img" aria-label="Nothing runs at creation, the first read computes the value and later reads use the stored one" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">by lazy: compute on first access, then cache</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="14.0,128.0 381.0,128.0"/>
  <path d="M388.0,128.0L381.0,132.0L381.0,124.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="388" y="146" text-anchor="end" font-size="11.5" fill="currentColor" fill-opacity=".85">time</text>
  <rect x="14" y="62" width="80" height="36" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="54.0" y="84.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">created</text>
  <text x="54" y="116" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">nothing runs</text>
  <rect x="116" y="62" width="140" height="36" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="186.0" y="84.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">first read</text>
  <text x="186" y="116" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".85">runs the block, stores it</text>
  <rect x="278" y="62" width="50" height="36" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="303.0" y="84.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">read</text>
  <rect x="336" y="62" width="50" height="36" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="361.0" y="84.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">read</text>
  <text x="332" y="116" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">stored value</text>
  <text x="186" y="50" text-anchor="middle" font-size="11.5" fill="var(--accent)">can be slow</text>
  <text x="332" y="50" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">fast</text>
  <text x="200" y="176" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Thread-safe by default. The value cannot be reset.</text>
  <text x="200" y="193" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">If nobody reads it, the block never runs.</text>
</svg>
```

### Q164. Explain the decorator pattern in Kotlin.

Decorator pattern: wrap an object to add behavior. Example: `class LoggedRepository(val repo: Repository) : Repository by repo { override fun get(id: Long) = run { log("get $id"); repo.get(id) } }`. Delegation (`by repo`) forwards most calls; override specific methods to add logging. Advantages over inheritance: composed dynamically, don't modify original class. Kotlin's `by` keyword makes decorators idiomatic and concise.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 228" role="img" aria-label="A logged repository adds logging to get and forwards every other call to the wrapped repository" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Decorator with by: override one, forward the rest</text>
  <rect x="8" y="86" width="62" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="39.0" y="105.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">caller</text>
  <rect x="106" y="34" width="164" height="142" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="188" y="53" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">LoggedRepository</text>
  <rect x="118" y="66" width="140" height="44" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="188" y="84" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">get(id)</text>
  <text x="188" y="101" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">log, then repo.get</text>
  <rect x="118" y="122" width="140" height="42" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="188" y="139" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">everything else</text>
  <text x="188" y="155" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">forwarded for you</text>
  <rect x="318" y="34" width="74" height="142" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="355.0" y="109.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">repo</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="70.0,101.0 99.0,101.0"/>
  <path d="M106.0,101.0L99.0,105.0L99.0,97.0Z" fill="currentColor" fill-opacity=".75"/>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="258.0,88.0 311.0,88.0"/>
  <path d="M318.0,88.0L311.0,92.0L311.0,84.0Z" fill="var(--accent)"/>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="258.0,143.0 311.0,143.0"/>
  <path d="M318.0,143.0L311.0,147.0L311.0,139.0Z" fill="currentColor" fill-opacity=".75"/>
  <text x="200" y="200" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Both are a Repository, so the caller sees no difference.</text>
  <text x="200" y="217" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">The original class is not touched.</text>
</svg>
```

### Q165. Explain the difference between @Transactional on a class vs method.

`@Transactional` on a class applies to all public methods (Spring proxy intercepts). On a method: only that method is transactional. Class-level is simpler if all methods are transactional; method-level is more precise (only the few methods that need transactions). Caveat: private methods and calls from within the class don't get transactional proxy. Best practice: method-level for clarity (explicit which methods are transactional).

### Q166. Explain the use of `crossinline` in inline functions.

`crossinline` marks a lambda parameter that is still inlined but may not use non-local returns. Example: `inline fun retry(crossinline block: () -> Unit) { ... thread { block() } ... }` — `block` is inlined into the thread's lambda, but it can't `return` from the function that called `retry`, because it runs on another thread. Used when: an inline function calls its lambda from a nested lambda or object rather than directly in its own body. Rare but necessary for correctness.

### Q167. Explain the NoSuchElementException and how to avoid it.

`NoSuchElementException` thrown by `first()`, `last()`, `single()` when no element matches. Example: `list.first { it > 10 }` on an empty list throws. Avoid: use `firstOrNull`, `lastOrNull`, `singleOrNull` (return null instead), or guard with checks. Better: `list.find { it > 10 }` (nullable). In tests, `first()` is okay (fail fast); in production, use `OrNull` variants. Never ignore exceptions in production code.

### Q168. Explain Kotlin's `value` modifier and inline classes.

Inline classes (Kotlin 1.3+, now `value classes`): `@JvmInline value class UserId(val id: Int)` wraps a value with no runtime overhead. At runtime, just `Int` (not a separate object). Use cases: type-safe wrappers (UserId ≠ Int semantically), domain-driven design. Compiler optimizes away the class. Constraints: single property, no inheritance, must be immutable. Useful for: IDs, units of measurement. Replaces the old `typealias` for safety.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 222" role="img" aria-label="In source a UserId wraps an Int, at runtime a value class is just the Int while a data class is an object" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">A value class disappears at runtime</text>
  <text x="116" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">In your source</text>
  <text x="312" y="42" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">At runtime</text>
  <text x="14" y="70" text-anchor="start" font-size="11.5" fill="var(--accent)">value class</text>
  <rect x="14" y="78" width="204" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="116.0" y="98.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">UserId(val id: Int)</text>
  <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="218.0,94.0 255.0,94.0"/>
  <path d="M262.0,94.0L255.0,98.0L255.0,90.0Z" fill="var(--accent)"/>
  <rect x="262" y="78" width="100" height="32" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="312.0" y="98.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Int</text>
  <text x="14" y="138" text-anchor="start" font-size="11.5" fill="currentColor" fill-opacity=".85">data class</text>
  <rect x="14" y="146" width="204" height="38" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="116.0" y="169.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">UserId(val value: Int)</text>
  <polyline fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.6" points="218.0,165.0 255.0,165.0"/>
  <path d="M262.0,165.0L255.0,169.0L255.0,161.0Z" fill="currentColor" fill-opacity=".75"/>
  <rect x="262" y="142" width="100" height="46" rx="6" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="312" y="157" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">object</text>
  <rect x="284" y="162" width="56" height="20" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="312.0" y="176.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Int</text>
  <text x="200" y="210" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Both stop you passing a plain Int where a UserId is needed.</text>
</svg>
```

### Q169. Explain coroutine context and Job hierarchy revisited.

Coroutine context (`CoroutineContext`) is a set of elements: job, dispatcher, exception handler, etc. When you launch: `launch(ctx) { }`, the coroutine inherits ctx. Job hierarchy: job has parent (scope's job), children are jobs launched within the scope. Cancelling parent cancels children. Context propagation ensures: scope lifetime, exception handling, dispatcher. You rarely manipulate context manually; frameworks (Spring, Android) manage it. Understanding context is essential for coroutine mastery.

### Q170. Explain when to use `runBlocking` and when to use `runTest`.

`runBlocking` blocks the calling thread, running coroutines to completion. Used in: `main` functions (bridge suspend to blocking), simple demonstrations. `runTest` (from `kotlinx-coroutines-test`) is designed for tests — controls time (fast-forwards delays), runs on `TestDispatcher`, measures test time. Use `runTest` for all coroutine tests. Use `runBlocking` only at top-level (main function) or when you absolutely need to block. Mixing them: `runTest { runBlocking { } }` is a code smell (redundant).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 224" role="img" aria-label="The same coroutine with a delay takes real time in runBlocking and is fast-forwarded in runTest" font-family="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
  <text x="200" y="15" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">runBlocking waits, runTest skips the wait</text>
  <text x="14" y="42" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">runBlocking: real time</text>
  <rect x="14" y="52" width="60" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="44.0" y="71.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">work</text>
  <rect x="74" y="52" width="220" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="184.0" y="71.2" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">delay</text>
  <rect x="294" y="52" width="60" height="30" rx="6" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
  <text x="324.0" y="71.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">work</text>
  <text x="184" y="100" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">the calling thread is blocked throughout</text>
  <text x="14" y="134" text-anchor="start" font-size="12.5" font-weight="600" fill="currentColor">runTest: test time</text>
  <rect x="14" y="144" width="60" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="44.0" y="163.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">work</text>
  <rect x="74" y="144" width="60" height="30" rx="6" fill="var(--accent)" fill-opacity="0.25" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="104.0" y="163.2" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">work</text>
  <text x="146" y="163" text-anchor="start" font-size="11.5" fill="var(--accent)">delay is fast-forwarded</text>
  <text x="200" y="198" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Use runTest for coroutine tests.</text>
  <text x="200" y="215" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity=".85">Keep runBlocking for main and other top-level bridges.</text>
</svg>
```

---

## Closure

This primer covers Kotlin essentials for interviews. Kotlin's conciseness and safety make it increasingly popular in startups and established tech shops. Coroutines, null safety, and extension functions are the language's defining features — understand these deeply.

**Key takeaways:**
- Null safety is Kotlin's killer feature — deeply understand `?`, `?.`, `?:`, `!!`.
- Coroutines are the modern way to handle concurrency — master `launch`, `async`, `Flow`, and structured concurrency.
- Functional programming and immutability are idiomatic — prefer `val`, lambdas, and declarative transformations.
- Interop with Java is seamless but requires awareness of platform types and checked exceptions.
- DSLs and domain-specific patterns are everywhere in Kotlin — understand lambdas with receivers and sealed classes.

Good luck with your interviews!
