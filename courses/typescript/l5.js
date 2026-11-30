/* generated from course-src/typescript/l5.txt — edit the source, not this file */
LEVELS.push({
"n": 5,
"title": "Type-level programming",
"blurb": "Computing types from types: conditional types and infer, distribution over unions, mapped types and key remapping, template literal types, recursive types, variadic tuples, and testing types themselves, ending with type-safe route parameters.",
"lessons": [
{
"t": "Conditional types",
"m": 14,
"b": "<p>A <strong>conditional type</strong> chooses between two types, like a ternary for types:</p>\n<pre><code>type IsString&lt;T&gt; = T extends string ? \"yes\" : \"no\";\ntype A = IsString&lt;\"hi\"&gt;;   // \"yes\"\ntype B = IsString&lt;42&gt;;     // \"no\"</code></pre>\n<p><code>T extends U ? X : Y</code> reads \"if T is assignable to U, then X, else Y\". Conditional types let a function's return type depend on its input type:</p>\n<pre><code>type Unwrap&lt;T&gt; = T extends Promise&lt;infer V&gt; ? V : T;   // next lesson\ntype ElementOf&lt;T&gt; = T extends readonly (infer E)[] ? E : never;</code></pre>\n<p>They're how the built-in utility types are written: <code>NonNullable&lt;T&gt; = T &amp; {}</code> today, and <code>Exclude&lt;T, U&gt; = T extends U ? never : T</code>.</p>\n<p>From here on, lessons check your types with <strong>type tests</strong>: <code>Expect&lt;Equal&lt;Actual, Expected&gt;&gt;</code> lines that fail to compile until your type is right (the same technique the type-challenges project and libraries like Zod use).</p>",
"ex": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype IsArray<T> = T extends readonly unknown[] ? true : false;\ntype t1 = Expect<Equal<IsArray<string[]>, true>>;\ntype t2 = Expect<Equal<IsArray<string>, false>>;\n\nfunction describe<T>(v: T): T extends string ? \"text\" : \"other\" {\n  return (typeof v === \"string\" ? \"text\" : \"other\") as T extends string ? \"text\" : \"other\";\n}\nconsole.log(describe(\"hi\"), describe(5));",
"task": "<p>Write <code>type IsNullable&lt;T&gt;</code>: <code>true</code> if T allows <code>null</code>, otherwise <code>false</code> (think about which side of <code>extends</code> null belongs on). Also write <code>type ApiField&lt;T&gt; = T extends Date ? string : T</code> (dates travel as strings in JSON). Make the type tests compile, then print <code>ok</code>.</p>",
"st": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype IsNullable<T> = unknown;\ntype ApiField<T> = unknown;\n\n// ---- type tests (don't change) ----\ntype t1 = Expect<Equal<IsNullable<string | null>, true>>;\ntype t2 = Expect<Equal<IsNullable<string>, false>>;\ntype t3 = Expect<Equal<ApiField<Date>, string>>;\ntype t4 = Expect<Equal<ApiField<number>, number>>;\nconsole.log(\"ok\");",
"ck": "assert(/type t1 = Expect<Equal<IsNullable<string \\| null>, true>>;/.test(tsSrc) && /type t4 = Expect<Equal<ApiField<number>, number>>;/.test(tsSrc), \"Keep the type tests unchanged.\");\nassert(/extends/.test(types.IsNullable || \"\") && /extends\\s+Date/.test(types.ApiField || \"\"), \"Write both as conditional types.\");\nassert(out.trim() === \"ok\", \"Make the tests compile and print ok.\");",
"h": "type IsNullable<T> = null extends T ? true : false;",
"s": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype IsNullable<T> = null extends T ? true : false;\ntype ApiField<T> = T extends Date ? string : T;\n\n// ---- type tests (don't change) ----\ntype t1 = Expect<Equal<IsNullable<string | null>, true>>;\ntype t2 = Expect<Equal<IsNullable<string>, false>>;\ntype t3 = Expect<Equal<ApiField<Date>, string>>;\ntype t4 = Expect<Equal<ApiField<number>, number>>;\nconsole.log(\"ok\");",
"deeper": "<p>Why <code>null extends T</code> rather than <code>T extends null</code>? <code>string | null</code> isn't assignable to null (the string part isn't), but null is assignable to <code>string | null</code>. Direction matters with extends.</p>\n<p>The <code>Equal</code> helper looks strange because a naive <code>A extends B ? B extends A ? true : false : false</code> treats <code>any</code> as equal to everything. The generic-function trick compares types exactly; it's a well-known community idiom.</p>\n<p>The example's function needed an <code>as</code> in its body: TypeScript can't yet check that an implementation matches a conditional return type (TypeScript 5.8+ narrows some simple cases). Conditional return types are best kept for library signatures.</p>",
"terms": [
[
"conditional type",
"T extends U ? X : Y, choosing a type by assignability."
],
[
"type test",
"A compile-time assertion that two types are equal."
],
[
"Equal / Expect",
"Helper types used to write type tests."
]
],
"mistakes": [
"Getting the direction of extends backwards.",
"Using conditional types where an overload or union is clearer.",
"Expecting function bodies to be checked against conditional return types."
],
"recap": [
"T extends U ? X : Y.",
"Direction matters.",
"Utility types are conditional types.",
"Type tests verify type-level code."
],
"qs": [
{
"q": "What is IsString<\"a\"> for type IsString<T> = T extends string ? 1 : 0?",
"w": "\"a\" is a string.",
"a": "1"
},
{
"q": "Does this compile?",
"w": "5 extends number.",
"tc": 1,
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype F<T> = T extends number ? \"num\" : \"other\";\ntype t = Expect<Equal<F<5>, \"num\">>;",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "\"5\" is a string.",
"tc": 1,
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype F<T> = T extends number ? \"num\" : \"other\";\ntype t = Expect<Equal<F<\"5\">, \"num\">>;",
"a": "no"
},
{
"q": "Which built-in is T extends U ? never : T?",
"w": "It drops members assignable to U.",
"o": [
"Exclude",
"Extract",
"Omit"
],
"a": 0
},
{
"q": "Is string | null assignable to null?",
"w": "The string part isn't.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "Why use an Equal helper instead of A extends B both ways?",
"w": "Exact comparison.",
"o": [
"The naive version treats any as equal to everything",
"It's shorter",
"extends doesn't work on unions"
],
"a": 0
}
]
},
{
"t": "infer: extracting types",
"m": 14,
"b": "<p>Inside a conditional type's <code>extends</code> clause, <code>infer X</code> declares a type variable that TypeScript fills in by pattern matching:</p>\n<pre><code>type ElementType&lt;T&gt; = T extends (infer E)[] ? E : never;\ntype Unpromise&lt;T&gt; = T extends Promise&lt;infer V&gt; ? V : T;\ntype FirstArg&lt;F&gt; = F extends (first: infer A, ...rest: any[]) =&gt; any ? A : never;\ntype MyReturnType&lt;F&gt; = F extends (...args: any[]) =&gt; infer R ? R : never;</code></pre>\n<p>It's how <code>ReturnType</code>, <code>Parameters</code> and <code>Awaited</code> are implemented. Patterns can match strings too (next lessons): <code>T extends `${infer Head}/${infer Rest}`</code>.</p>\n<p>(<code>any</code> in these patterns is acceptable: it's the standard way to say \"a function with any parameters\" in a constraint, and nothing flows out of it.)</p>",
"ex": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype ElementType<T> = T extends readonly (infer E)[] ? E : never;\ntype Unpromise<T> = T extends Promise<infer V> ? V : T;\ntype t1 = Expect<Equal<ElementType<string[]>, string>>;\ntype t2 = Expect<Equal<Unpromise<Promise<number>>, number>>;\n\nasync function loadUser() { return { id: 1, name: \"Ada\" }; }\ntype User = Unpromise<ReturnType<typeof loadUser>>;\nconst u: User = { id: 2, name: \"Grace\" };\nconsole.log(u.name);",
"task": "<p>Write <code>type MyReturnType&lt;F&gt;</code> and <code>type LastArg&lt;F&gt;</code> (the type of a function's last parameter, using <code>(...args: [...infer _, infer L]) =&gt; any</code>), then make the tests compile and print <code>ok</code>.</p>",
"st": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype MyReturnType<F> = unknown;\ntype LastArg<F> = unknown;\n\n// ---- type tests (don't change) ----\ndeclare function fmt(amount: number, currency: string, decimals: number): string;\ntype t1 = Expect<Equal<MyReturnType<typeof fmt>, string>>;\ntype t2 = Expect<Equal<LastArg<typeof fmt>, number>>;\ntype t3 = Expect<Equal<LastArg<(a: string, b: boolean) => void>, boolean>>;\nconsole.log(\"ok\");",
"ck": "assert(/infer/.test(types.MyReturnType || \"\") && /infer/.test(types.LastArg || \"\"), \"Use infer in both types.\");\nassert(/type t3 = Expect<Equal<LastArg<\\(a: string, b: boolean\\) => void>, boolean>>;/.test(tsSrc), \"Keep the type tests unchanged.\");\nassert(out.trim() === \"ok\", \"Make the tests compile and print ok.\");",
"h": "type LastArg<F> = F extends (...args: [...infer _, infer L]) => any ? L : never;",
"s": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype MyReturnType<F> = F extends (...args: any[]) => infer R ? R : never;\ntype LastArg<F> = F extends (...args: [...infer _, infer L]) => any ? L : never;\n\n// ---- type tests (don't change) ----\ndeclare function fmt(amount: number, currency: string, decimals: number): string;\ntype t1 = Expect<Equal<MyReturnType<typeof fmt>, string>>;\ntype t2 = Expect<Equal<LastArg<typeof fmt>, number>>;\ntype t3 = Expect<Equal<LastArg<(a: string, b: boolean) => void>, boolean>>;\nconsole.log(\"ok\");",
"deeper": "<p><code>declare function</code> describes a function's type without an implementation, the same syntax used in <code>.d.ts</code> declaration files. It's erased entirely, so it's perfect for type tests.</p>\n<p><code>infer</code> can carry a constraint: <code>T extends [infer H extends string, ...unknown[]]</code> only matches when the first element is a string, and H is typed as string.</p>\n<p>When one infer variable appears in several positions, TypeScript combines candidates: covariant positions produce a union, contravariant (parameter) positions an intersection, a detail that powers the famous <code>UnionToIntersection</code> trick.</p>",
"terms": [
[
"infer",
"Declares a type variable captured by pattern matching in a conditional type."
],
[
"pattern matching (types)",
"Matching a type against a shape to extract parts."
],
[
"declare",
"Describes something's type without implementing it."
]
],
"mistakes": [
"Using infer outside a conditional type's extends clause.",
"Forgetting the false branch (often never).",
"Reimplementing built-ins instead of using ReturnType and friends in real code."
],
"recap": [
"T extends Pattern<infer X> ? X : Fallback.",
"Extract elements, return types, arguments.",
"Built-ins are written this way.",
"declare for type-only functions."
],
"qs": [
{
"q": "What is ElementType<number[]> for type ElementType<T> = T extends (infer E)[] ? E : never?",
"w": "E matches number.",
"a": "number"
},
{
"q": "Does this compile?",
"w": "H is string.",
"tc": 1,
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype First<T> = T extends [infer H, ...unknown[]] ? H : never;\ntype t = Expect<Equal<First<[string, number]>, string>>;",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What is Unpromise<string> for type Unpromise<T> = T extends Promise<infer V> ? V : T?",
"w": "Not a promise, so T itself.",
"o": [
"string",
"never",
"Promise<string>"
],
"a": 0
},
{
"q": "Which built-in uses infer to get a function's result type?",
"w": "ReturnType<F>.",
"a": "ReturnType"
},
{
"q": "Can infer be used outside a conditional type?",
"w": "Only in the extends clause.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "The argument is number.",
"tc": 1,
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype Arg<F> = F extends (a: infer A) => unknown ? A : never;\ntype t = Expect<Equal<Arg<(n: number) => void>, string>>;",
"a": "no"
}
]
},
{
"t": "Distributive conditional types",
"m": 12,
"b": "<p>When a conditional type checks a <em>naked</em> type parameter and receives a union, it runs once per member and unions the results. That's <strong>distribution</strong>:</p>\n<pre><code>type ToArray&lt;T&gt; = T extends unknown ? T[] : never;\ntype A = ToArray&lt;string | number&gt;;   // string[] | number[]   (not (string | number)[])</code></pre>\n<p>It's what makes filtering unions work:</p>\n<pre><code>type MyExclude&lt;T, U&gt; = T extends U ? never : T;\ntype C = MyExclude&lt;\"a\" | \"b\" | \"c\", \"a\"&gt;;   // \"b\" | \"c\"   (never disappears from unions)</code></pre>\n<p>To <em>prevent</em> distribution, wrap both sides in a tuple: <code>[T] extends [U] ? X : Y</code>. That's needed, for example, to test whether a type is exactly <code>never</code> (which, as an empty union, would otherwise distribute to nothing).</p>",
"ex": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype ToArray<T> = T extends unknown ? T[] : never;\ntype ToArrayNoDist<T> = [T] extends [unknown] ? T[] : never;\ntype t1 = Expect<Equal<ToArray<string | number>, string[] | number[]>>;\ntype t2 = Expect<Equal<ToArrayNoDist<string | number>, (string | number)[]>>;\n\ntype Event = { type: \"click\"; x: number } | { type: \"key\"; key: string } | { type: \"focus\" };\ntype EventType = Event[\"type\"];\ntype WithPayload = Extract<Event, { x: number } | { key: string }>[\"type\"];\nconst t: WithPayload = \"key\";\nconsole.log(t);",
"task": "<p>Write <code>MyExtract&lt;T, U&gt;</code> (keep members assignable to U) and <code>IsNever&lt;T&gt;</code> (true only for <code>never</code>; use the tuple wrapping trick). Make the tests compile and print <code>ok</code>.</p>",
"st": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype MyExtract<T, U> = unknown;\ntype IsNever<T> = unknown;\n\n// ---- type tests (don't change) ----\ntype Shape = { kind: \"circle\"; r: number } | { kind: \"square\"; s: number } | { kind: \"line\" };\ntype t1 = Expect<Equal<MyExtract<\"a\" | \"b\" | 1, string>, \"a\" | \"b\">>;\ntype t2 = Expect<Equal<MyExtract<Shape, { kind: \"circle\" | \"square\" }>[\"kind\"], \"circle\" | \"square\">>;\ntype t3 = Expect<Equal<IsNever<never>, true>>;\ntype t4 = Expect<Equal<IsNever<string>, false>>;\nconsole.log(\"ok\");",
"ck": "assert(/type t3 = Expect<Equal<IsNever<never>, true>>;/.test(tsSrc), \"Keep the type tests unchanged.\");\nassert(/\\[\\s*T\\s*\\]\\s*extends\\s*\\[\\s*never\\s*\\]/.test(tsSrc), \"Use [T] extends [never] in IsNever.\");\nassert(out.trim() === \"ok\", \"Make the tests compile and print ok.\");",
"h": "type MyExtract<T, U> = T extends U ? T : never; type IsNever<T> = [T] extends [never] ? true : false;",
"s": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype MyExtract<T, U> = T extends U ? T : never;\ntype IsNever<T> = [T] extends [never] ? true : false;\n\n// ---- type tests (don't change) ----\ntype Shape = { kind: \"circle\"; r: number } | { kind: \"square\"; s: number } | { kind: \"line\" };\ntype t1 = Expect<Equal<MyExtract<\"a\" | \"b\" | 1, string>, \"a\" | \"b\">>;\ntype t2 = Expect<Equal<MyExtract<Shape, { kind: \"circle\" | \"square\" }>[\"kind\"], \"circle\" | \"square\">>;\ntype t3 = Expect<Equal<IsNever<never>, true>>;\ntype t4 = Expect<Equal<IsNever<string>, false>>;\nconsole.log(\"ok\");",
"deeper": "<p>Why does <code>T extends never ? true : false</code> with T = never give never instead of true? never is the empty union; distributing over zero members produces zero results, which is never. The tuple wrapper stops distribution, so the check happens once.</p>\n<p>Distribution only happens when the checked type is a bare type parameter. <code>T[] extends U[]</code>, <code>[T] extends [U]</code> or <code>keyof T extends ...</code> don't distribute.</p>\n<p>The example's WithPayload uses Extract (a distributive conditional) to keep only the events that carry data, then indexes <code>[\"type\"]</code> to get <code>\"click\" | \"key\"</code>.</p>",
"terms": [
[
"distributive conditional type",
"A conditional over a naked type parameter that maps over union members."
],
[
"naked type parameter",
"A type parameter used directly, not wrapped."
],
[
"tuple wrapping",
"[T] extends [U] to prevent distribution."
]
],
"mistakes": [
"Getting string[] | number[] when you wanted (string | number)[].",
"Testing for never without tuple wrapping.",
"Forgetting never vanishes from unions."
],
"recap": [
"Naked T + union → runs per member.",
"Exclude/Extract rely on it.",
"[T] extends [U] stops distribution.",
"never disappears from unions."
],
"qs": [
{
"q": "What is ToArray<\"a\" | \"b\"> for type ToArray<T> = T extends unknown ? T[] : never?",
"w": "It distributes.",
"o": [
"\"a\"[] | \"b\"[]",
"(\"a\" | \"b\")[]",
"never"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "2 is removed.",
"tc": 1,
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype Ex<T, U> = T extends U ? never : T;\ntype t = Expect<Equal<Ex<1 | 2 | 3, 2>, 1 | 3>>;",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What is string | never?",
"w": "never vanishes from unions.",
"a": "string"
},
{
"q": "Does this compile?",
"w": "It distributes over the empty union and gives never.",
"tc": 1,
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype IsNever<T> = T extends never ? true : false;\ntype t = Expect<Equal<IsNever<never>, true>>;",
"a": "no"
},
{
"q": "Which form prevents distribution?",
"w": "Wrap in a tuple.",
"o": [
"[T] extends [U]",
"T extends U",
"T[] | U[]"
],
"a": 0
},
{
"q": "Which built-in is distributive and keeps matching members?",
"w": "Extract<T, U>.",
"a": "Extract"
}
]
},
{
"t": "Mapped types",
"m": 16,
"b": "<p>A <strong>mapped type</strong> builds an object type by iterating over keys:</p>\n<pre><code>type MyPartial&lt;T&gt; = { [K in keyof T]?: T[K] };\ntype MyReadonly&lt;T&gt; = { readonly [K in keyof T]: T[K] };\ntype Flags&lt;T&gt; = { [K in keyof T]: boolean };       // same keys, boolean values</code></pre>\n<p><code>[K in Keys]</code> loops over a union of keys; <code>T[K]</code> is each property's type. Modifiers can be added or removed with <code>+</code>/<code>-</code>: <code>-?</code> makes properties required (that's <code>Required&lt;T&gt;</code>), <code>-readonly</code> makes them mutable.</p>\n<p>Mapped types turn one source type into many derived ones: form state (<code>{ [K in keyof T]: string }</code> for raw input), validation errors (<code>{ [K in keyof T]?: string }</code>), \"dirty\" flags, loaders.</p>",
"ex": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype Member = { name: string; age: number; email: string };\ntype FormErrors<T> = { [K in keyof T]?: string };\ntype Mutable<T> = { -readonly [K in keyof T]: T[K] };\ntype t1 = Expect<Equal<Mutable<Readonly<Member>>, Member>>;\n\nconst errors: FormErrors<Member> = { email: \"Enter a valid email\" };\nconsole.log(Object.entries(errors));",
"task": "<p>Write <code>type Nullable&lt;T&gt;</code> (every property allows null), <code>type Getters&lt;T&gt;</code> (every property becomes a function returning that property's type, same key) and <code>type MyRequired&lt;T&gt;</code> (using <code>-?</code>). Make the tests compile and print <code>ok</code>.</p>",
"st": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype Nullable<T> = unknown;\ntype Getters<T> = unknown;\ntype MyRequired<T> = unknown;\n\n// ---- type tests (don't change) ----\ntype User = { name: string; age?: number };\ntype t1 = Expect<Equal<Nullable<{ a: string }>, { a: string | null }>>;\ntype t2 = Expect<Equal<Getters<{ a: string; b: number }>, { a: () => string; b: () => number }>>;\ntype t3 = Expect<Equal<MyRequired<User>, { name: string; age: number }>>;\nconsole.log(\"ok\");",
"ck": "assert(/\\[\\s*K\\s+in\\s+keyof\\s+T\\s*\\]/.test(tsSrc), \"Use [K in keyof T] mapped types.\");\nassert(/-\\?/.test(tsSrc), \"Use -? in MyRequired.\");\nassert(/type t3 = Expect<Equal<MyRequired<User>, \\{ name: string; age: number \\}>>;/.test(tsSrc), \"Keep the type tests unchanged.\");\nassert(out.trim() === \"ok\", \"Make the tests compile and print ok.\");",
"h": "type Getters<T> = { [K in keyof T]: () => T[K] }; type MyRequired<T> = { [K in keyof T]-?: T[K] };",
"s": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype Nullable<T> = { [K in keyof T]: T[K] | null };\ntype Getters<T> = { [K in keyof T]: () => T[K] };\ntype MyRequired<T> = { [K in keyof T]-?: T[K] };\n\n// ---- type tests (don't change) ----\ntype User = { name: string; age?: number };\ntype t1 = Expect<Equal<Nullable<{ a: string }>, { a: string | null }>>;\ntype t2 = Expect<Equal<Getters<{ a: string; b: number }>, { a: () => string; b: () => number }>>;\ntype t3 = Expect<Equal<MyRequired<User>, { name: string; age: number }>>;\nconsole.log(\"ok\");",
"deeper": "<p>Mapped types over <code>keyof T</code> are <strong>homomorphic</strong>: they preserve each property's optional and readonly modifiers unless you change them. That's why <code>-?</code> is needed in MyRequired, and also why it removes the <code>undefined</code> that <code>?</code> had added.</p>\n<p>You can map over any union of keys, not just keyof: <code>{ [D in \"mon\" | \"tue\"]: number }</code> is <code>Record&lt;\"mon\" | \"tue\", number&gt;</code>, which is exactly how Record is defined.</p>\n<p>Mapped types also work on arrays and tuples, producing arrays and tuples: <code>{ [K in keyof [string, number]]: boolean }</code> gives <code>[boolean, boolean]</code>.</p>",
"terms": [
[
"mapped type",
"{ [K in Keys]: ... }, building a type by iterating keys."
],
[
"homomorphic mapped type",
"A mapping over keyof T that keeps modifiers."
],
[
"modifier +/-",
"Adds or removes ? and readonly in a mapped type."
]
],
"mistakes": [
"Forgetting -? also removes undefined from optional properties.",
"Writing [K in T] instead of [K in keyof T].",
"Hand-writing derived types that a mapping would keep in sync."
],
"recap": [
"{ [K in keyof T]: T[K] } copies a type.",
"Transform values: T[K] | null, () => T[K].",
"+/- ? and readonly.",
"Record, Partial, Readonly are mapped types."
],
"qs": [
{
"q": "What is { [K in \"a\" | \"b\"]: number }?",
"w": "Iterating a key union.",
"o": [
"{ a: number; b: number }",
"number[]",
"Record<number, \"a\" | \"b\">"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "That's Partial.",
"tc": 1,
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype P<T> = { [K in keyof T]?: T[K] };\ntype t = Expect<Equal<P<{ a: number }>, { a?: number }>>;",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Which modifier removes optionality?",
"w": "As in Required<T>.",
"a": "-?"
},
{
"q": "Does this compile?",
"w": "-readonly made n mutable.",
"tc": 1,
"c": "type M<T> = { -readonly [K in keyof T]: T[K] };\nconst v: M<Readonly<{ n: number }>> = { n: 1 };\nv.n = 2;",
"a": "yes"
},
{
"q": "Which built-in is { [P in K]: T }?",
"w": "Record's definition.",
"o": [
"Record<K, T>",
"Pick<T, K>",
"Partial<T>"
],
"a": 0
},
{
"q": "What does a homomorphic mapped type preserve?",
"w": "Unless you change them.",
"o": [
"Optional and readonly modifiers",
"Method implementations",
"Runtime values"
],
"a": 0
}
]
},
{
"t": "Key remapping and filtering",
"m": 14,
"b": "<p>An <code>as</code> clause in a mapped type <strong>renames</strong> keys, often with template literal types (next lesson):</p>\n<pre><code>type Getters&lt;T&gt; = { [K in keyof T as `get${Capitalize&lt;string &amp; K&gt;}`]: () =&gt; T[K] };\n// { name: string } → { getName: () =&gt; string }</code></pre>\n<p>Mapping a key to <code>never</code> <strong>removes</strong> it, which lets you filter properties by their value type:</p>\n<pre><code>type PickByValue&lt;T, V&gt; = { [K in keyof T as T[K] extends V ? K : never]: T[K] };\ntype Numbers = PickByValue&lt;{ a: number; b: string; c: number }, number&gt;;   // { a: number; c: number }</code></pre>\n<p>(<code>string &amp; K</code> narrows K to its string keys, since keys can also be numbers or symbols.)</p>",
"ex": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype Setters<T> = { [K in keyof T as `set${Capitalize<string & K>}`]: (value: T[K]) => void };\ntype t1 = Expect<Equal<Setters<{ volume: number }>, { setVolume: (value: number) => void }>>;\n\ntype Methods<T> = { [K in keyof T as T[K] extends (...args: never[]) => unknown ? K : never]: T[K] };\nconst api = { version: 2, load() { return \"data\"; }, save(s: string) { return s.length; } };\ntype ApiMethods = keyof Methods<typeof api>;\nconst m: ApiMethods = \"save\";\nconsole.log(m);",
"task": "<p>Write <code>type OmitByValue&lt;T, V&gt;</code> (drop properties whose type extends V) and <code>type EventHandlers&lt;T&gt;</code> mapping each key K to <code>on${Capitalize&lt;K&gt;}</code> with a handler <code>(value: T[K]) =&gt; void</code>. Make the tests compile and print <code>ok</code>.</p>",
"st": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype OmitByValue<T, V> = unknown;\ntype EventHandlers<T> = unknown;\n\n// ---- type tests (don't change) ----\ntype Row = { id: number; name: string; save: () => void; remove: () => void };\ntype t1 = Expect<Equal<OmitByValue<Row, Function>, { id: number; name: string }>>;\ntype t2 = Expect<Equal<EventHandlers<{ change: string; close: boolean }>, { onChange: (value: string) => void; onClose: (value: boolean) => void }>>;\nconsole.log(\"ok\");",
"ck": "assert(/\\bas\\s+T\\s*\\[\\s*K\\s*\\]\\s*extends\\s+V\\s*\\?\\s*never\\s*:\\s*K/.test(tsSrc), \"Filter with as T[K] extends V ? never : K.\");\nassert(/`on\\$\\{Capitalize<\\s*string\\s*&\\s*K\\s*>\\}`/.test(tsSrc), \"Rename keys with as `on${Capitalize<string & K>}`.\");\nassert(/type t2 = Expect<Equal<EventHandlers/.test(tsSrc), \"Keep the type tests unchanged.\");\nassert(out.trim() === \"ok\", \"Make the tests compile and print ok.\");",
"h": "type EventHandlers<T> = { [K in keyof T as `on${Capitalize<string & K>}`]: (value: T[K]) => void };",
"s": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype OmitByValue<T, V> = { [K in keyof T as T[K] extends V ? never : K]: T[K] };\ntype EventHandlers<T> = { [K in keyof T as `on${Capitalize<string & K>}`]: (value: T[K]) => void };\n\n// ---- type tests (don't change) ----\ntype Row = { id: number; name: string; save: () => void; remove: () => void };\ntype t1 = Expect<Equal<OmitByValue<Row, Function>, { id: number; name: string }>>;\ntype t2 = Expect<Equal<EventHandlers<{ change: string; close: boolean }>, { onChange: (value: string) => void; onClose: (value: boolean) => void }>>;\nconsole.log(\"ok\");",
"deeper": "<p>This is how React component libraries type props like <code>onValueChange</code> from a value type, and how ORMs generate <code>findByName</code>-style methods.</p>\n<p><code>Function</code> appears in the tests as a type to match any function; it's fine as a constraint target, though as a parameter or variable type it's too loose (it allows calling with anything).</p>\n<p>Key remapping (TS 4.1) replaced older, clumsier patterns built from <code>Pick&lt;T, { [K in keyof T]: ... }[keyof T]&gt;</code>, which you'll still see in older libraries.</p>",
"terms": [
[
"key remapping",
"The as clause renaming keys in a mapped type."
],
[
"filtering keys",
"Mapping keys to never to drop them."
],
[
"Capitalize<S>",
"A built-in that uppercases a string type's first letter."
]
],
"mistakes": [
"Forgetting string & K before Capitalize.",
"Filtering with a conditional on K when you meant T[K].",
"Remapping two keys to the same name (later wins silently)."
],
"recap": [
"[K in keyof T as NewKey].",
"as never drops a key.",
"Template literals build names.",
"Filter by value type."
],
"qs": [
{
"q": "What does mapping a key to never do in a mapped type's as clause?",
"w": "Filtering.",
"o": [
"Removes that property",
"Makes it optional",
"Makes it never-typed"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "age → getAge.",
"tc": 1,
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype G<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };\ntype t = Expect<Equal<G<{ age: number }>, { getAge: () => number }>>;",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What is Capitalize<\"hello\">?",
"w": "First letter uppercased.",
"a": [
"\"Hello\"",
"Hello"
]
},
{
"q": "Why write string & K?",
"w": "Keep only string keys.",
"o": [
"keyof can include number and symbol keys",
"K is always a number",
"Capitalize needs an intersection"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "It keeps a, not b.",
"tc": 1,
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype OnlyStr<T> = { [K in keyof T as T[K] extends string ? K : never]: T[K] };\ntype t = Expect<Equal<OnlyStr<{ a: string; b: number }>, { b: number }>>;",
"a": "no"
},
{
"q": "Which other string utilities exist besides Capitalize?",
"w": "Four intrinsic string types.",
"o": [
"Uppercase, Lowercase, Uncapitalize",
"Trim, Split, Join",
"Reverse"
],
"a": 0
}
]
},
{
"t": "Template literal types",
"m": 14,
"b": "<p><strong>Template literal types</strong> build string types the way template strings build values:</p>\n<pre><code>type Size = \"sm\" | \"md\" | \"lg\";\ntype Color = \"red\" | \"blue\";\ntype ClassName = `btn-${Size}-${Color}`;   // 6 combinations, all checked\ntype Px = `${number}px`;                    // \"12px\", \"0.5px\"... but not \"12em\"\ntype EventName = `on${Capitalize&lt;string&gt;}`;</code></pre>\n<p>Unions inside multiply out. With <code>infer</code>, templates also <em>parse</em> strings at the type level:</p>\n<pre><code>type Domain&lt;E&gt; = E extends `${string}@${infer D}` ? D : never;\ntype D = Domain&lt;\"ada@example.com\"&gt;;   // \"example.com\"</code></pre>\n<p>Practical uses: CSS-like values, event names, i18n keys like <code>\"checkout.title\"</code>, route paths (this level's project), and object paths like <code>\"address.city\"</code>.</p>",
"ex": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype Unit = \"px\" | \"rem\" | \"%\";\ntype Length = `${number}${Unit}`;\nfunction pad(v: Length) { return `padding: ${v}`; }\nconsole.log(pad(\"1.5rem\"), pad(\"8px\"));\n\ntype Split<S extends string, D extends string> = S extends `${infer H}${D}${infer T}` ? [H, ...Split<T, D>] : [S];\ntype t1 = Expect<Equal<Split<\"a.b.c\", \".\">, [\"a\", \"b\", \"c\"]>>;",
"task": "<p>Write <code>type Hex = `#${string}`</code>, <code>type CssVar&lt;N extends string&gt; = `--${N}`</code> and <code>type Extension&lt;F&gt;</code> that extracts a file extension (<code>\"photo.png\"</code> → <code>\"png\"</code>, no dot → <code>never</code>; use <code>`${string}.${infer E}`</code>). Make the tests compile, then print <code>setColor(\"#1f6f5c\")</code> for the provided function.</p>",
"st": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype Hex = unknown;\ntype CssVar<N extends string> = unknown;\ntype Extension<F> = unknown;\n\n// ---- type tests (don't change) ----\ntype t1 = Expect<Equal<CssVar<\"brand\">, \"--brand\">>;\ntype t2 = Expect<Equal<Extension<\"photo.png\">, \"png\">>;\ntype t3 = Expect<Equal<Extension<\"README\">, never>>;\nfunction setColor(c: Hex): string { return `color: ${c}`; }\nconsole.log(setColor(\"#1f6f5c\"));",
"ck": "assert(/type\\s+Hex\\s*=\\s*`#\\$\\{string\\}`/.test(tsSrc), \"Declare type Hex = `#${string}`.\");\nassert(/infer\\s+E/.test(tsSrc), \"Use infer E in Extension.\");\nassert(/type t3 = Expect<Equal<Extension<\"README\">, never>>;/.test(tsSrc), \"Keep the type tests unchanged.\");\nassert(out.trim() === \"color: #1f6f5c\", \"Print color: #1f6f5c\");",
"h": "type Extension<F> = F extends `${string}.${infer E}` ? E : never;",
"s": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype Hex = `#${string}`;\ntype CssVar<N extends string> = `--${N}`;\ntype Extension<F> = F extends `${string}.${infer E}` ? E : never;\n\n// ---- type tests (don't change) ----\ntype t1 = Expect<Equal<CssVar<\"brand\">, \"--brand\">>;\ntype t2 = Expect<Equal<Extension<\"photo.png\">, \"png\">>;\ntype t3 = Expect<Equal<Extension<\"README\">, never>>;\nfunction setColor(c: Hex): string { return `color: ${c}`; }\nconsole.log(setColor(\"#1f6f5c\"));",
"deeper": "<p>Careful with multiple dots: <code>${string}.${infer E}</code> on <code>\"archive.tar.gz\"</code> matches the <em>first</em> dot (<code>${string}</code> is lazy), giving <code>\"tar.gz\"</code>. A recursive type that keeps stripping prefixes finds the last extension.</p>\n<p>Large unions from templates can explode: <code>`${A}-${B}-${C}`</code> with 50 members each is 125,000 strings, and TypeScript caps unions at 100,000 members (TS2590). Keep combinatorics small.</p>\n<p>Template literal types check string <em>shapes</em> only: <code>`#${string}`</code> accepts <code>\"#zzz\"</code>. Pair them with runtime validation and branded types for real guarantees.</p>",
"terms": [
[
"template literal type",
"A string type built from other types with ${}."
],
[
"string parsing (types)",
"Extracting parts of string types with infer."
],
[
"combinatorial explosion",
"Unions growing multiplicatively."
]
],
"mistakes": [
"Expecting template types to fully validate strings.",
"Huge cross-product unions.",
"Forgetting infer matches lazily from the left."
],
"recap": [
"`prefix-${Union}` multiplies out.",
"`${number}px` checks shapes.",
"infer parses string types.",
"Keep unions small."
],
"qs": [
{
"q": "How many members does `${\"a\" | \"b\"}-${\"x\" | \"y\" | \"z\"}` have?",
"w": "2 × 3.",
"a": "6"
},
{
"q": "Does this compile?",
"w": "Must end in px.",
"tc": 1,
"c": "type Px = `${number}px`;\nconst v: Px = \"12em\";",
"a": "no"
},
{
"q": "Does this compile?",
"w": "0.5 is a number.",
"tc": 1,
"c": "type Px = `${number}px`;\nconst v: Px = \"0.5px\";",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "U is the part before @.",
"tc": 1,
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype User<E> = E extends `${infer U}@${string}` ? U : never;\ntype t = Expect<Equal<User<\"ada@x.com\">, \"ada\">>;",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Does `#${string}` reject \"#zzz\"?",
"w": "Shapes, not validity.",
"o": [
"No, it only checks the # prefix",
"Yes"
],
"a": 0
},
{
"q": "What's the approximate union size limit TypeScript enforces?",
"w": "TS2590 beyond that.",
"o": [
"100,000 members",
"1,000 members",
"No limit"
],
"a": 0
}
]
},
{
"t": "Recursive types",
"m": 14,
"b": "<p>Types can refer to themselves, describing nested data of any depth:</p>\n<pre><code>type Json = string | number | boolean | null | Json[] | { [key: string]: Json };\ntype Comment = { text: string; replies: Comment[] };</code></pre>\n<p>Recursive <em>generic</em> types transform nested structures:</p>\n<pre><code>type DeepReadonly&lt;T&gt; = T extends (...args: any[]) =&gt; any ? T\n  : T extends object ? { readonly [K in keyof T]: DeepReadonly&lt;T[K]&gt; }\n  : T;\ntype DeepPartial&lt;T&gt; = { [K in keyof T]?: T[K] extends object ? DeepPartial&lt;T[K]&gt; : T[K] };</code></pre>\n<p>Recursion combined with template literals produces dotted paths (<code>\"address.city\"</code>), the trick behind typed form libraries (React Hook Form) and i18n keys. TypeScript limits recursion depth (around 50 levels for most types, 1000 for tail-recursive conditional types), which is plenty for real data.</p>",
"ex": "type Json = string | number | boolean | null | Json[] | { [key: string]: Json };\nfunction countLeaves(j: Json): number {\n  if (j === null || typeof j !== \"object\") return 1;\n  const children: Json[] = Array.isArray(j) ? j : Object.values(j);\n  return children.reduce((n: number, c) => n + countLeaves(c), 0);\n}\nconst doc: Json = { user: { name: \"Ada\", tags: [\"a\", \"b\"] }, active: true };\nconsole.log(countLeaves(doc));",
"task": "<p>Write <code>type DeepReadonly&lt;T&gt;</code> as described (functions unchanged, objects and arrays readonly all the way down) and <code>type Paths&lt;T&gt;</code> giving dotted paths to every leaf, e.g. <code>{ a: { b: string }; c: number }</code> → <code>\"a.b\" | \"c\"</code>. Make the tests compile and print <code>ok</code>.</p>",
"st": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype DeepReadonly<T> = unknown;\ntype Paths<T> = unknown;\n\n// ---- type tests (don't change) ----\ntype Settings = { theme: { mode: \"dark\" | \"light\"; accent: string }; sounds: boolean };\ntype t1 = Expect<Equal<DeepReadonly<{ a: { b: number[] } }>, { readonly a: { readonly b: readonly number[] } }>>;\ntype t2 = Expect<Equal<Paths<Settings>, \"theme.mode\" | \"theme.accent\" | \"sounds\">>;\nconsole.log(\"ok\");",
"ck": "assert(/DeepReadonly\\s*<\\s*T\\s*\\[\\s*K\\s*\\]\\s*>/.test(tsSrc), \"DeepReadonly should recurse with DeepReadonly<T[K]>.\");\nassert(/Paths\\s*<\\s*T\\s*\\[\\s*K\\s*\\]\\s*>/.test(tsSrc), \"Paths should recurse with Paths<T[K]>.\");\nassert(/type t2 = Expect<Equal<Paths<Settings>, \"theme\\.mode\" \\| \"theme\\.accent\" \\| \"sounds\">>;/.test(tsSrc), \"Keep the type tests unchanged.\");\nassert(out.trim() === \"ok\", \"Make the tests compile and print ok.\");",
"h": "type Paths<T> = { [K in keyof T & string]: T[K] extends object ? `${K}.${Paths<T[K]>}` : K }[keyof T & string];",
"s": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype DeepReadonly<T> = T extends (...args: any[]) => any\n  ? T\n  : T extends object\n    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }\n    : T;\ntype Paths<T> = {\n  [K in keyof T & string]: T[K] extends object ? `${K}.${Paths<T[K]>}` : K;\n}[keyof T & string];\n\n// ---- type tests (don't change) ----\ntype Settings = { theme: { mode: \"dark\" | \"light\"; accent: string }; sounds: boolean };\ntype t1 = Expect<Equal<DeepReadonly<{ a: { b: number[] } }>, { readonly a: { readonly b: readonly number[] } }>>;\ntype t2 = Expect<Equal<Paths<Settings>, \"theme.mode\" | \"theme.accent\" | \"sounds\">>;\nconsole.log(\"ok\");",
"deeper": "<p>Paths uses a powerful idiom: build a mapped type whose values are what you want, then index it with <code>[keyof T]</code> to collect the values into a union. You'll see <code>{ ... }[keyof T]</code> all over advanced type code.</p>\n<p>DeepReadonly applied to an array type maps over it and produces a readonly array, thanks to homomorphic mapped types on arrays.</p>\n<p>Very deep recursive types slow the compiler. Libraries cap depth explicitly (an extra counter parameter like <code>Depth extends unknown[]</code> that grows each level) to keep editors responsive.</p>",
"terms": [
[
"recursive type",
"A type that refers to itself."
],
[
"DeepReadonly / DeepPartial",
"Recursive versions of Readonly and Partial."
],
[
"indexed mapped type",
"{ [K in keyof T]: X }[keyof T], collecting values."
]
],
"mistakes": [
"Recursing into functions (they become weird objects).",
"Unbounded recursion on huge types.",
"Forgetting arrays are objects in conditional checks."
],
"recap": [
"Types can reference themselves.",
"Recursive generics transform nested data.",
"{...}[keyof T] collects values.",
"Mind recursion depth."
],
"qs": [
{
"q": "Does this compile?",
"w": "Valid nested JSON.",
"tc": 1,
"c": "type Json = string | number | boolean | null | Json[] | { [k: string]: Json };\nconst j: Json = { a: [1, { b: null }] };",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "undefined isn't JSON.",
"tc": 1,
"c": "type Json = string | number | boolean | null | Json[] | { [k: string]: Json };\nconst j: Json = { a: undefined };",
"a": "no"
},
{
"q": "What's printed?",
"w": "Three levels.",
"p": 1,
"c": "type Tree = { v: number; kids: Tree[] };\nconst depth = (t: Tree): number => 1 + Math.max(0, ...t.kids.map(depth));\nconsole.log(depth({ v: 1, kids: [{ v: 2, kids: [{ v: 3, kids: [] }] }] }));",
"a": "3"
},
{
"q": "What does { [K in keyof T]: X }[keyof T] produce?",
"w": "Indexing by all keys.",
"o": [
"A union of the mapped values",
"An array",
"An object"
],
"a": 0
},
{
"q": "Why exclude functions in DeepReadonly?",
"w": "Keep functions as they are.",
"o": [
"Mapping over a function's keys would break its callable type",
"Functions are already readonly",
"It's faster"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "b is readonly too.",
"tc": 1,
"c": "type DR<T> = { readonly [K in keyof T]: DR<T[K]> };\nconst v: DR<{ a: { b: number } }> = { a: { b: 1 } };\nv.a.b = 2;",
"a": "no"
}
]
},
{
"t": "Variadic tuple types",
"m": 12,
"b": "<p>Tuple types can spread other tuples, with type parameters, which lets types describe argument lists precisely:</p>\n<pre><code>type Concat&lt;A extends unknown[], B extends unknown[]&gt; = [...A, ...B];\ntype C = Concat&lt;[1, 2], [\"a\"]&gt;;   // [1, 2, \"a\"]\n\ntype Head&lt;T extends unknown[]&gt; = T extends [infer H, ...unknown[]] ? H : never;\ntype Tail&lt;T extends unknown[]&gt; = T extends [unknown, ...infer R] ? R : [];</code></pre>\n<p>A classic use is typing functions that forward or partially apply arguments:</p>\n<pre><code>function partial&lt;A extends unknown[], B extends unknown[], R&gt;(\n  fn: (...args: [...A, ...B]) =&gt; R, ...first: A\n): (...rest: B) =&gt; R {\n  return (...rest) =&gt; fn(...first, ...rest);\n}</code></pre>",
"ex": "function partial<A extends unknown[], B extends unknown[], R>(fn: (...args: [...A, ...B]) => R, ...first: A): (...rest: B) => R {\n  return (...rest) => fn(...first, ...rest);\n}\nfunction price(currency: string, amount: number, decimals: number): string {\n  return `${currency}${amount.toFixed(decimals)}`;\n}\nconst usd = partial(price, \"$\");\nconsole.log(usd(12.5, 2));",
"task": "<p>Write <code>type Last&lt;T extends unknown[]&gt;</code>, <code>type Push&lt;T extends unknown[], V&gt;</code> and <code>type Length&lt;T extends readonly unknown[]&gt; = T[\"length\"]</code>. Then write <code>function append&lt;T extends unknown[], V&gt;(tuple: [...T], value: V): [...T, V]</code>. Make the tests compile and print <code>append([1, \"a\"], true)</code>.</p>",
"st": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype Last<T extends unknown[]> = unknown;\ntype Push<T extends unknown[], V> = unknown;\ntype Length<T extends readonly unknown[]> = unknown;\n\n// ---- type tests (don't change) ----\ntype t1 = Expect<Equal<Last<[1, 2, 3]>, 3>>;\ntype t2 = Expect<Equal<Push<[1], \"x\">, [1, \"x\"]>>;\ntype t3 = Expect<Equal<Length<[1, 2, 3]>, 3>>;",
"ck": "assert(/type t3 = Expect<Equal<Length<\\[1, 2, 3\\]>, 3>>;/.test(tsSrc), \"Keep the type tests unchanged.\");\nassert(/function\\s+append\\s*<\\s*T\\s+extends\\s+unknown\\[\\]\\s*,\\s*V\\s*>\\s*\\(\\s*tuple\\s*:\\s*\\[\\s*\\.\\.\\.T\\s*\\]\\s*,\\s*value\\s*:\\s*V\\s*\\)\\s*:\\s*\\[\\s*\\.\\.\\.T\\s*,\\s*V\\s*\\]/.test(tsSrc), \"Declare append<T extends unknown[], V>(tuple: [...T], value: V): [...T, V].\");\nassert(out.trim() === \"[ 1, 'a', true ]\", \"Print [ 1, 'a', true ].\");",
"h": "type Last<T extends unknown[]> = T extends [...unknown[], infer L] ? L : never;",
"s": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype Last<T extends unknown[]> = T extends [...unknown[], infer L] ? L : never;\ntype Push<T extends unknown[], V> = [...T, V];\ntype Length<T extends readonly unknown[]> = T[\"length\"];\n\n// ---- type tests (don't change) ----\ntype t1 = Expect<Equal<Last<[1, 2, 3]>, 3>>;\ntype t2 = Expect<Equal<Push<[1], \"x\">, [1, \"x\"]>>;\ntype t3 = Expect<Equal<Length<[1, 2, 3]>, 3>>;\n\nfunction append<T extends unknown[], V>(tuple: [...T], value: V): [...T, V] {\n  return [...tuple, value];\n}\nconsole.log(append([1, \"a\"], true));",
"deeper": "<p>Writing the parameter as <code>[...T]</code> instead of <code>T</code> hints TypeScript to infer a tuple (<code>[number, string]</code>) rather than an array (<code>(string | number)[]</code>).</p>\n<p>Because tuple lengths are literal types, people do arithmetic at the type level by building tuples (<code>Length&lt;[...A, ...B]&gt;</code> adds). It's fun, and occasionally useful, but slows the compiler.</p>\n<p>Variadic tuples (TS 4.0) are what made precise typings for <code>Function.prototype.bind</code>, <code>Promise.all</code> and middleware pipelines possible.</p>",
"terms": [
[
"variadic tuple",
"A tuple type that spreads other tuple types."
],
[
"[...T]",
"Spreading a tuple type parameter."
],
[
"T[\"length\"]",
"A tuple's length as a literal type."
]
],
"mistakes": [
"Getting an array type when you wanted a tuple (use [...T]).",
"Type-level arithmetic in production code.",
"Forgetting the extends unknown[] constraint."
],
"recap": [
"[...A, ...B] concatenates tuple types.",
"infer on tuple patterns gets heads, tails, lasts.",
"[...T] infers tuples.",
"T[\"length\"] is a literal."
],
"qs": [
{
"q": "What is [...[1, 2], ...[\"a\"]]?",
"w": "Spread tuples.",
"o": [
"[1, 2, \"a\"]",
"(1 | 2 | \"a\")[]",
"[[1, 2], [\"a\"]]"
],
"a": 0
},
{
"q": "What is Length<[string, number]> for Length<T> = T[\"length\"]?",
"w": "A literal length.",
"a": "2"
},
{
"q": "Does this compile?",
"w": "Everything after the first.",
"tc": 1,
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype Tail<T extends unknown[]> = T extends [unknown, ...infer R] ? R : [];\ntype t = Expect<Equal<Tail<[1, 2, 3]>, [2, 3]>>;",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A three-element tuple.",
"p": 1,
"c": "function tup<T extends unknown[]>(...xs: [...T]): [...T] { return xs; }\nconst t = tup(\"a\", 1, true);\nconsole.log(t.length);",
"a": "3"
},
{
"q": "Why write [...T] instead of T for a parameter?",
"w": "Tuple inference.",
"o": [
"It makes TypeScript infer a tuple rather than an array",
"It's required syntax",
"It copies the array"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "An array's length is number.",
"tc": 1,
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype L<T extends unknown[]> = T[\"length\"];\ntype t = Expect<Equal<L<string[]>, 0>>;",
"a": "no"
}
]
},
{
"t": "Level project: type-safe route parameters",
"m": 40,
"project": true,
"b": "<p>Frameworks like Express, Next.js and React Router use paths like <code>\"/stores/:storeId/orders/:orderId\"</code>. Build types that make route parameters impossible to get wrong:</p>\n<ul><li><code>type Params&lt;Path extends string&gt;</code>: an object type with a <code>string</code> property for each <code>:param</code> segment (no params → <code>{}</code>). Use template literal parsing with recursion.</li><li><code>function buildPath&lt;P extends string&gt;(path: P, params: Params&lt;P&gt;): string</code>: replaces each <code>:name</code> with its value (URL-encode values with <code>encodeURIComponent</code>).</li><li><code>function matchPath&lt;P extends string&gt;(path: P, url: string): Params&lt;P&gt; | null</code>: if the URL matches the pattern (same number of segments, literal segments equal), return the params; otherwise null. Inside the implementation, a single <code>as Params&lt;P&gt;</code> on the built object is acceptable.</li></ul>\n<p>The provided type tests and demo must compile and print:</p>\n<pre><code>/stores/12/orders/A%20100\n{ storeId: '7', orderId: 'B200' }\nnull</code></pre>",
"ex": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype Segments<P extends string> = P extends `${infer H}/${infer T}` ? [H, ...Segments<T>] : [P];\ntype t = Expect<Equal<Segments<\"a/b/c\">, [\"a\", \"b\", \"c\"]>>;\nconsole.log(\"a/b/c\".split(\"/\"));",
"task": "<p>Implement Params, buildPath and matchPath above the tests and demo.</p>",
"st": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\n// Params, buildPath, matchPath\n\n\n// ---- type tests and demo (don't change) ----\ntype t1 = Expect<Equal<Params<\"/stores/:storeId/orders/:orderId\">, { storeId: string; orderId: string }>>;\ntype t2 = Expect<Equal<Params<\"/about\">, {}>>;\ntype t3 = Expect<Equal<Params<\"/u/:id\">, { id: string }>>;\nconsole.log(buildPath(\"/stores/:storeId/orders/:orderId\", { storeId: \"12\", orderId: \"A 100\" }));\nconsole.log(matchPath(\"/stores/:storeId/orders/:orderId\", \"/stores/7/orders/B200\"));\nconsole.log(matchPath(\"/stores/:storeId\", \"/about\"));",
"ck": "assert(!/\\bany\\b/.test(tsSrc), \"No any.\");\nassert(/type t2 = Expect<Equal<Params<\"\\/about\">, \\{\\}>>;/.test(tsSrc), \"Keep the type tests unchanged.\");\nassert(/function\\s+buildPath\\s*<\\s*P\\s+extends\\s+string\\s*>\\s*\\(\\s*path\\s*:\\s*P\\s*,\\s*params\\s*:\\s*Params\\s*<\\s*P\\s*>\\s*\\)\\s*:\\s*string/.test(tsSrc), \"Declare buildPath<P extends string>(path: P, params: Params<P>): string.\");\nassert(/function\\s+matchPath\\s*<\\s*P\\s+extends\\s+string\\s*>\\s*\\(\\s*path\\s*:\\s*P\\s*,\\s*url\\s*:\\s*string\\s*\\)\\s*:\\s*Params\\s*<\\s*P\\s*>\\s*\\|\\s*null/.test(tsSrc), \"Declare matchPath<P extends string>(path: P, url: string): Params<P> | null.\");\nassert(/encodeURIComponent/.test(tsSrc), \"Encode values with encodeURIComponent.\");\nassert(out.trim() === \"/stores/12/orders/A%20100\\n{ storeId: '7', orderId: 'B200' }\\nnull\", \"Check the demo output.\");",
"h": "type ParamNames<P extends string> = P extends `${string}:${infer Name}/${infer Rest}` ? Name | ParamNames<`/${Rest}`> : P extends `${string}:${infer Name}` ? Name : never; type Params<P extends string> = { [K in ParamNames<P>]: string };",
"s": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\n\ntype ParamNames<P extends string> =\n  P extends `${string}:${infer Name}/${infer Rest}`\n    ? Name | ParamNames<`/${Rest}`>\n    : P extends `${string}:${infer Name}`\n      ? Name\n      : never;\ntype Params<P extends string> = { [K in ParamNames<P>]: string };\n\nfunction buildPath<P extends string>(path: P, params: Params<P>): string {\n  const values: Record<string, string> = params;\n  return path.replace(/:([A-Za-z0-9_]+)/g, (_, name: string) => encodeURIComponent(values[name] ?? \"\"));\n}\n\nfunction matchPath<P extends string>(path: P, url: string): Params<P> | null {\n  const pattern = path.split(\"/\"), parts = url.split(\"/\");\n  if (pattern.length !== parts.length) return null;\n  const found: Record<string, string> = {};\n  for (let i = 0; i < pattern.length; i++) {\n    const seg = pattern[i], part = parts[i];\n    if (seg.startsWith(\":\")) found[seg.slice(1)] = decodeURIComponent(part);\n    else if (seg !== part) return null;\n  }\n  return found as Params<P>;\n}\n\n// ---- type tests and demo (don't change) ----\ntype t1 = Expect<Equal<Params<\"/stores/:storeId/orders/:orderId\">, { storeId: string; orderId: string }>>;\ntype t2 = Expect<Equal<Params<\"/about\">, {}>>;\ntype t3 = Expect<Equal<Params<\"/u/:id\">, { id: string }>>;\nconsole.log(buildPath(\"/stores/:storeId/orders/:orderId\", { storeId: \"12\", orderId: \"A 100\" }));\nconsole.log(matchPath(\"/stores/:storeId/orders/:orderId\", \"/stores/7/orders/B200\"));\nconsole.log(matchPath(\"/stores/:storeId\", \"/about\"));",
"deeper": "<p>Try <code>buildPath(\"/u/:id\", { userId: \"1\" })</code>: a compile error naming the missing <code>id</code>. That's exactly how React Router (v6.4+ / v7) and TanStack Router type their links and loaders.</p>\n<p>The <code>const values: Record&lt;string, string&gt; = params</code> line works because <code>Params&lt;P&gt;</code> is assignable to a string record: an implicit, checked widening, nicer than an assertion.</p>\n<p>Production routers also handle optional segments (<code>:id?</code>), wildcards (<code>*</code>) and query strings; each is another branch in the type-level parser.</p>",
"terms": [
[
"route parameter",
"A named variable segment in a URL pattern, like :id."
],
[
"type-level parser",
"Conditional and template types that analyse string literals."
],
[
"URL encoding",
"Escaping special characters in URL parts."
]
],
"mistakes": [
"Typing route params as Record<string, string> and losing safety.",
"Forgetting to encode parameter values.",
"Not decoding matched values."
],
"recap": [
"Parse path strings with template literals + infer.",
"Map names to string properties.",
"Generic functions tie paths to params.",
"Encode on build; decode on match."
],
"mac": "<p>Install Express types and compare: <code>npm i express &amp;&amp; npm i -D @types/express</code>, then hover over <code>req.params</code> in <code>app.get(\"/stores/:storeId\", (req, res) =&gt; ...)</code> in VS Code. Express's own types use the same RouteParameters technique you just built.</p>",
"qs": [
{
"q": "What does Params<\"/a/:x\"> give in this project?",
"w": "One parameter named x.",
"o": [
"{ x: string }",
"{ a: string }",
"string[]"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A space becomes %20.",
"p": 1,
"c": "console.log(encodeURIComponent(\"A 100\"));",
"a": "A%20100"
},
{
"q": "Does this compile?",
"w": "The only allowed value is \"id\".",
"tc": 1,
"c": "type P<S extends string> = S extends `${string}:${infer N}` ? N : never;\nconst n: P<\"/u/:id\"> = \"user\";",
"a": "no"
},
{
"q": "Which real routers type params this way?",
"w": "Also Express's RouteParameters.",
"o": [
"React Router and TanStack Router",
"jQuery",
"Bootstrap"
],
"a": 0
},
{
"q": "Why does matchPath use one as?",
"w": "A documented, contained assertion.",
"o": [
"TypeScript can't verify a runtime-built object matches a computed type",
"as is required for generics",
"To convert strings to numbers"
],
"a": 0
},
{
"q": "What's printed?",
"w": "\"\", \"stores\", \"7\".",
"p": 1,
"c": "console.log(\"/stores/7\".split(\"/\").length);",
"a": "3"
}
]
}
],
"predict": [
{
"c": "type F<T> = T extends string ? \"s\" : \"n\";\nconst v: F<number> = \"n\";\nconsole.log(v);",
"o": [
"n",
"s"
],
"a": "n",
"why": "number isn't a string."
},
{
"c": "type A<T> = T extends unknown ? T[] : never;\nconst v: A<string | number> = [1, \"a\"];",
"o": [
"no",
"yes"
],
"a": "no",
"why": "It's string[] | number[], not a mixed array.",
"tc": 1
},
{
"c": "type M<T> = { [K in keyof T]: string };\nconst m: M<{ a: number; b: boolean }> = { a: \"1\", b: \"true\" };\nconsole.log(Object.values(m).join(\",\"));",
"o": [
"1,true",
"1true"
],
"a": "1,true",
"why": "All values became strings."
},
{
"c": "type E = `${\"get\" | \"set\"}${\"Name\" | \"Age\"}`;\nconst e: E = \"setAge\";\nconsole.log(e.length);",
"o": [
"6",
"4"
],
"a": "6",
"why": "setAge has six letters."
},
{
"c": "type R<T> = T extends Promise<infer V> ? V : T;\nconst r: R<Promise<boolean>> = \"yes\";",
"o": [
"no",
"yes"
],
"a": "no",
"why": "R is boolean.",
"tc": 1
},
{
"c": "type Keys = keyof { [K in \"a\" | \"b\" as `x_${K}`]: number };\nconst k: Keys = \"x_a\";\nconsole.log(k.startsWith(\"x_\"));",
"o": [
"true",
"false"
],
"a": "true",
"why": "Renamed keys."
},
{
"c": "type T = [1, 2, 3][\"length\"];\nconst n: T = 3;\nconsole.log(n + 1);",
"o": [
"4",
"3"
],
"a": "4",
"why": "A literal 3."
},
{
"c": "type N<T> = { [K in keyof T as T[K] extends number ? K : never]: T[K] };\nconst v: N<{ a: number; b: string }> = { a: 1, b: \"x\" };",
"o": [
"no",
"yes"
],
"a": "no",
"why": "b was filtered out.",
"tc": 1
},
{
"c": "type Json = string | number | Json[];\nconst j: Json = [1, [\"a\", [2]]];\nconsole.log(JSON.stringify(j));",
"o": [
"[1,[\"a\",[2]]]",
"1,a,2"
],
"a": "[1,[\"a\",[2]]]",
"why": "Nested arrays are fine."
},
{
"c": "type L<T extends unknown[]> = T extends [...unknown[], infer X] ? X : never;\nconst x: L<[\"a\", \"b\"]> = \"b\";\nconsole.log(x);",
"o": [
"b",
"a"
],
"a": "b",
"why": "The last element."
}
],
"bugs": [
{
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype IsStr<T> = string extends T ? true : false;\ntype t = Expect<Equal<IsStr<\"a\">, true>>;\nconsole.log(\"ok\");",
"o": "ok",
"tip": "The extends direction is backwards: T extends string.",
"fix": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype IsStr<T> = T extends string ? true : false;\ntype t = Expect<Equal<IsStr<\"a\">, true>>;\nconsole.log(\"ok\");"
},
{
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype P<T> = { [K in T]?: T[K] };\ntype t = Expect<Equal<P<{ a: 1 }>, { a?: 1 }>>;\nconsole.log(\"ok\");",
"o": "ok",
"tip": "Iterate over keyof T, not T.",
"fix": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype P<T> = { [K in keyof T]?: T[K] };\ntype t = Expect<Equal<P<{ a: 1 }>, { a?: 1 }>>;\nconsole.log(\"ok\");"
},
{
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype El<T> = T extends (infer E)[] ? E : never;\ntype t = Expect<Equal<El<string[]>, string[]>>;\nconsole.log(\"ok\");",
"o": "ok",
"tip": "El extracts the element type: the expected type should be string.",
"fix": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype El<T> = T extends (infer E)[] ? E : never;\ntype t = Expect<Equal<El<string[]>, string>>;\nconsole.log(\"ok\");"
},
{
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype IsNever<T> = T extends never ? true : false;\ntype t = Expect<Equal<IsNever<never>, true>>;\nconsole.log(\"ok\");",
"o": "ok",
"tip": "Wrap in tuples to stop distribution over never.",
"fix": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype IsNever<T> = [T] extends [never] ? true : false;\ntype t = Expect<Equal<IsNever<never>, true>>;\nconsole.log(\"ok\");"
},
{
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype Get<T> = { [K in keyof T as `get${Capitalize<K>}`]: () => T[K] };\ntype t = Expect<Equal<Get<{ x: number }>, { getX: () => number }>>;\nconsole.log(\"ok\");",
"o": "ok",
"tip": "Capitalize needs a string: use string & K.",
"fix": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype Get<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };\ntype t = Expect<Equal<Get<{ x: number }>, { getX: () => number }>>;\nconsole.log(\"ok\");"
},
{
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype Req<T> = { [K in keyof T]: T[K] };\ntype t = Expect<Equal<Req<{ a?: number }>, { a: number }>>;\nconsole.log(\"ok\");",
"o": "ok",
"tip": "Remove optionality with -?.",
"fix": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype Req<T> = { [K in keyof T]-?: T[K] };\ntype t = Expect<Equal<Req<{ a?: number }>, { a: number }>>;\nconsole.log(\"ok\");"
},
{
"c": "function append<T extends unknown[], V>(t: T, v: V): [...T, V] { return [...t, v]; }\nconst r = append([1, \"a\"], true);\nconst second: string = r[1];\nconsole.log(second);",
"o": "a",
"tip": "T is inferred as an array, so r[1] could be anything: write the parameter as [...T] to infer a tuple.",
"fix": "function append<T extends unknown[], V>(t: [...T], v: V): [...T, V] { return [...t, v]; }\nconst r = append([1, \"a\"], true);\nconst second: string = r[1];\nconsole.log(second);"
},
{
"c": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype Ext<F> = F extends `${string}.${infer E}` ? F : never;\ntype t = Expect<Equal<Ext<\"a.png\">, \"png\">>;\nconsole.log(\"ok\");",
"o": "ok",
"tip": "Return the inferred E, not F.",
"fix": "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;\ntype Expect<T extends true> = T;\ntype Ext<F> = F extends `${string}.${infer E}` ? E : never;\ntype t = Expect<Equal<Ext<\"a.png\">, \"png\">>;\nconsole.log(\"ok\");"
}
]
});
