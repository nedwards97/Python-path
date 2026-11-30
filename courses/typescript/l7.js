/* generated from course-src/typescript/l7.txt — edit the source, not this file */
LEVELS.push({
"n": 7,
"title": "Professional TypeScript",
"blurb": "How TypeScript is used on real teams: typed state machines and reducers, fluent builders, testing values and types, typing UI components and server config, migrating JavaScript, reviewing code for type-safety smells, erasable syntax for modern tooling, and a final point-of-sale checkout system.",
"lessons": [
{
"t": "Typed reducers and state",
"m": 16,
"b": "<p>A <strong>reducer</strong> is a pure function <code>(state, action) =&gt; newState</code>. It's how React's <code>useReducer</code>, Redux and many state libraries manage complex state, and TypeScript makes it airtight:</p>\n<pre><code>type State = { items: Item[]; status: \"idle\" | \"saving\" | \"error\"; error?: string };\ntype Action =\n  | { type: \"add\"; item: Item }\n  | { type: \"remove\"; sku: string }\n  | { type: \"saveStarted\" }\n  | { type: \"saveFailed\"; error: string };\n\nfunction reducer(state: State, action: Action): State {\n  switch (action.type) {\n    case \"add\": return { ...state, items: [...state.items, action.item] };\n    ...\n    default: return assertNever(action);\n  }\n}</code></pre>\n<p>Discriminated unions give every action exactly its payload; the exhaustive switch makes adding an action a guided change; returning new objects (never mutating) keeps the reducer predictable and testable.</p>",
"ex": "type State = { count: number; history: number[] };\ntype Action = { type: \"inc\" } | { type: \"add\"; by: number } | { type: \"reset\" };\nfunction reducer(s: State, a: Action): State {\n  switch (a.type) {\n    case \"inc\": return { count: s.count + 1, history: [...s.history, s.count] };\n    case \"add\": return { count: s.count + a.by, history: [...s.history, s.count] };\n    case \"reset\": return { count: 0, history: [] };\n  }\n}\nconst actions: Action[] = [{ type: \"inc\" }, { type: \"add\", by: 5 }, { type: \"inc\" }];\nconst final = actions.reduce(reducer, { count: 0, history: [] });\nconsole.log(final);",
"task": "<p>Write a cart reducer. <code>type CartState = { lines: { sku: string; qty: number; price: number }[]; coupon: string | null }</code> and <code>type CartAction</code>: <code>add</code> (sku, price: adds 1, or increments an existing line), <code>setQty</code> (sku, qty: qty 0 removes the line), <code>applyCoupon</code> (code) and <code>clear</code>. Use an exhaustive switch with a <code>never</code> check and never mutate state. Run the demo.</p>",
"st": "// CartState, CartAction, cartReducer\n\n// ---- demo (don't change) ----\nconst steps: CartAction[] = [\n  { type: \"add\", sku: \"BAR\", price: 2.5 },\n  { type: \"add\", sku: \"BAR\", price: 2.5 },\n  { type: \"add\", sku: \"WTR\", price: 1.25 },\n  { type: \"setQty\", sku: \"WTR\", qty: 0 },\n  { type: \"applyCoupon\", code: \"SAVE1\" },\n];\nconst initial: CartState = { lines: [], coupon: null };\nconst end = steps.reduce(cartReducer, initial);\nconsole.log(end.lines, end.coupon, initial.lines.length);",
"ck": "assert(kinds.CartAction === \"type\" && [\"add\", \"setQty\", \"applyCoupon\", \"clear\"].every((t) => types.CartAction.includes(`\"${t}\"`)), \"CartAction needs add, setQty, applyCoupon and clear.\");\nassert(/cartReducer\\s*\\(\\s*\\w+\\s*:\\s*CartState\\s*,\\s*\\w+\\s*:\\s*CartAction\\s*\\)\\s*:\\s*CartState/.test(tsSrc), \"Declare cartReducer(state: CartState, action: CartAction): CartState.\");\nassert(/:\\s*never\\s*=/.test(tsSrc), \"Add an exhaustive never check in the default branch.\");\nassert(!/\\.push\\(|\\.splice\\(/.test(tsSrc), \"Don't mutate: no push or splice.\");\nassert(out.trim() === \"[ { sku: 'BAR', qty: 2, price: 2.5 } ] SAVE1 0\", \"Check the demo output.\");",
"h": "case \"add\": { const found = state.lines.some((l) => l.sku === action.sku); return { ...state, lines: found ? state.lines.map((l) => (l.sku === action.sku ? { ...l, qty: l.qty + 1 } : l)) : [...state.lines, { sku: action.sku, qty: 1, price: action.price }] }; }",
"s": "type CartState = { lines: { sku: string; qty: number; price: number }[]; coupon: string | null };\ntype CartAction =\n  | { type: \"add\"; sku: string; price: number }\n  | { type: \"setQty\"; sku: string; qty: number }\n  | { type: \"applyCoupon\"; code: string }\n  | { type: \"clear\" };\n\nfunction cartReducer(state: CartState, action: CartAction): CartState {\n  switch (action.type) {\n    case \"add\": {\n      const exists = state.lines.some((l) => l.sku === action.sku);\n      return {\n        ...state,\n        lines: exists\n          ? state.lines.map((l) => (l.sku === action.sku ? { ...l, qty: l.qty + 1 } : l))\n          : [...state.lines, { sku: action.sku, qty: 1, price: action.price }],\n      };\n    }\n    case \"setQty\":\n      return {\n        ...state,\n        lines: action.qty <= 0\n          ? state.lines.filter((l) => l.sku !== action.sku)\n          : state.lines.map((l) => (l.sku === action.sku ? { ...l, qty: action.qty } : l)),\n      };\n    case \"applyCoupon\":\n      return { ...state, coupon: action.code };\n    case \"clear\":\n      return { lines: [], coupon: null };\n    default: {\n      const unhandled: never = action;\n      return unhandled;\n    }\n  }\n}\n\n// ---- demo (don't change) ----\nconst steps: CartAction[] = [\n  { type: \"add\", sku: \"BAR\", price: 2.5 },\n  { type: \"add\", sku: \"BAR\", price: 2.5 },\n  { type: \"add\", sku: \"WTR\", price: 1.25 },\n  { type: \"setQty\", sku: \"WTR\", qty: 0 },\n  { type: \"applyCoupon\", code: \"SAVE1\" },\n];\nconst initial: CartState = { lines: [], coupon: null };\nconst end = steps.reduce(cartReducer, initial);\nconsole.log(end.lines, end.coupon, initial.lines.length);",
"deeper": "<p>Because the reducer is pure, testing it is trivial: feed actions, compare the result. Redux DevTools even \"time travels\" by replaying actions. The demo's last value (0) proves the initial state was never mutated.</p>\n<p>In React: <code>const [state, dispatch] = useReducer(cartReducer, initial)</code>, and <code>dispatch</code> is typed <code>(action: CartAction) =&gt; void</code>, so components can only dispatch valid actions. Redux Toolkit generates action types like these with <code>createSlice</code>.</p>\n<p><code>return unhandled</code> in the default branch type-checks because never is assignable to CartState; at run time it only happens with bad data.</p>",
"terms": [
[
"reducer",
"A pure function (state, action) => new state."
],
[
"action",
"A discriminated object describing a change."
],
[
"pure function",
"Same inputs, same output, no side effects."
],
[
"dispatch",
"Sending an action to a reducer."
]
],
"mistakes": [
"Mutating state inside a reducer.",
"Actions as loose objects with optional fields.",
"Forgetting the exhaustive default."
],
"recap": [
"State + discriminated Action union.",
"Exhaustive switch, new objects only.",
"Pure → easy to test and replay.",
"Powers useReducer and Redux."
],
"qs": [
{
"q": "Does this compile?",
"w": "add needs by.",
"tc": 1,
"c": "type A = { type: \"inc\" } | { type: \"add\"; by: number };\nconst a: A = { type: \"add\" };",
"a": "no"
},
{
"q": "What's printed?",
"w": "(1 + 1) × 2 + 1.",
"p": 1,
"c": "type S = { n: number };\ntype A = { type: \"inc\" } | { type: \"dbl\" };\nconst r = (s: S, a: A): S => (a.type === \"inc\" ? { n: s.n + 1 } : { n: s.n * 2 });\nconst acts: A[] = [{ type: \"inc\" }, { type: \"dbl\" }, { type: \"inc\" }];\nconsole.log(acts.reduce(r, { n: 1 }).n);",
"a": "5"
},
{
"q": "Why must reducers not mutate state?",
"w": "React and Redux compare references.",
"o": [
"Predictability: old states stay valid and change detection works",
"Mutation is slower",
"TypeScript forbids it"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "\"y\" isn't handled.",
"tc": 1,
"c": "type A = { type: \"x\" } | { type: \"y\" };\nfunction f(a: A): number {\n  switch (a.type) {\n    case \"x\": return 1;\n    default: { const n: never = a; return n; }\n  }\n}",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Which React hook uses a reducer?",
"w": "const [state, dispatch] = useReducer(reducer, initial).",
"a": "useReducer"
},
{
"q": "What's printed?",
"w": "A new object; the old one is untouched.",
"p": 1,
"c": "const s1 = { items: [1] };\nconst s2 = { ...s1, items: [...s1.items, 2] };\nconsole.log(s1.items.length, s2.items.length, s1 === s2);",
"a": "1 2 false"
}
]
},
{
"t": "Fluent builders that accumulate types",
"m": 14,
"b": "<p>A <strong>builder</strong> constructs something step by step with chained calls. TypeScript can make each step change the builder's <em>type</em>, so the final result knows exactly what was added, and invalid sequences don't compile:</p>\n<pre><code>class QueryBuilder&lt;Fields extends string = never&gt; {\n  select&lt;F extends string&gt;(...f: F[]): QueryBuilder&lt;Fields | F&gt; { ... }\n  build(): Record&lt;Fields, unknown&gt; { ... }\n}</code></pre>\n<p>Each <code>select</code> returns a builder with a bigger type parameter. This is how query builders (Kysely, Drizzle), validation libraries (Zod's <code>.extend()</code>) and router builders type their APIs.</p>\n<p>The key trick: methods return a <em>new</em> builder whose type parameter includes what was just added, typically by intersecting: <code>Builder&lt;T &amp; Record&lt;K, V&gt;&gt;</code>.</p>",
"ex": "class FormBuilder<T extends object = {}> {\n  #defaults: Record<string, unknown> = {};\n  field<K extends string, V>(name: K, initial: V): FormBuilder<T & Record<K, V>> {\n    const next = new FormBuilder<T & Record<K, V>>();\n    next.#defaults = { ...this.#defaults, [name]: initial };\n    return next;\n  }\n  build(): T {\n    return { ...this.#defaults } as T;\n  }\n}\nconst form = new FormBuilder().field(\"email\", \"\").field(\"age\", 18).field(\"terms\", false).build();\nconsole.log(form.email === \"\", form.age + 1, form.terms);",
"task": "<p>Write <code>class Config&lt;T extends object = {}&gt;</code> with <code>set&lt;K extends string, V&gt;(key: K, value: V): Config&lt;T &amp; Record&lt;K, V&gt;&gt;</code> (returning a new Config with the value added to a private <code>#values</code>) and <code>get&lt;K extends keyof T&gt;(key: K): T[K]</code>. A single <code>as T[K]</code> in <code>get</code> is acceptable. The demo must compile and print <code>8080 true</code>.</p>",
"st": "// class Config<T extends object = {}>\n\n// ---- demo (don't change) ----\nconst cfg = new Config().set(\"port\", 8080).set(\"debug\", true).set(\"name\", \"pos\");\nconst port: number = cfg.get(\"port\");\nconst debug: boolean = cfg.get(\"debug\");\nconsole.log(port, debug);",
"ck": "assert(/class\\s+Config\\s*<\\s*T\\s+extends\\s+object\\s*=\\s*\\{\\s*\\}\\s*>/.test(tsSrc), \"Declare class Config<T extends object = {}>.\");\nassert(/set\\s*<\\s*K\\s+extends\\s+string\\s*,\\s*V\\s*>\\s*\\(\\s*key\\s*:\\s*K\\s*,\\s*value\\s*:\\s*V\\s*\\)\\s*:\\s*Config\\s*<\\s*T\\s*&\\s*Record\\s*<\\s*K\\s*,\\s*V\\s*>\\s*>/.test(tsSrc), \"Declare set<K extends string, V>(key: K, value: V): Config<T & Record<K, V>>.\");\nassert(/get\\s*<\\s*K\\s+extends\\s+keyof\\s+T\\s*>\\s*\\(\\s*key\\s*:\\s*K\\s*\\)\\s*:\\s*T\\s*\\[\\s*K\\s*\\]/.test(tsSrc), \"Declare get<K extends keyof T>(key: K): T[K].\");\nassert(!/\\bany\\b/.test(tsSrc), \"No any.\");\nassert(out.trim() === \"8080 true\", \"Print 8080 true.\");",
"h": "get<K extends keyof T>(key: K): T[K] { return this.#values[String(key)] as T[K]; }",
"s": "class Config<T extends object = {}> {\n  #values: Record<string, unknown> = {};\n  set<K extends string, V>(key: K, value: V): Config<T & Record<K, V>> {\n    const next = new Config<T & Record<K, V>>();\n    next.#values = { ...this.#values, [key]: value };\n    return next;\n  }\n  get<K extends keyof T>(key: K): T[K] {\n    return this.#values[String(key)] as T[K];\n  }\n}\n\n// ---- demo (don't change) ----\nconst cfg = new Config().set(\"port\", 8080).set(\"debug\", true).set(\"name\", \"pos\");\nconst port: number = cfg.get(\"port\");\nconst debug: boolean = cfg.get(\"debug\");\nconsole.log(port, debug);",
"deeper": "<p>Try <code>cfg.get(\"host\")</code>: a compile error, since \"host\" was never set. The builder's type is a record of everything set so far.</p>\n<p>Returning a new instance (instead of mutating <code>this</code> and returning it) matters: if <code>set</code> returned <code>this</code>, an earlier reference typed with fewer keys would see later values, and the types would lie.</p>\n<p>The same accumulation powers Kysely's typed SQL (<code>db.selectFrom(\"users\").select([\"id\", \"name\"])</code> gives rows typed <code>{ id; name }</code>) and tRPC's procedure builders.</p>",
"terms": [
[
"builder pattern",
"Constructing an object step by step with chained calls."
],
[
"fluent API",
"An API designed for method chaining."
],
[
"type accumulation",
"Growing a type parameter with each call."
]
],
"mistakes": [
"Mutating this and returning it, so types lie.",
"Using any to make chaining compile.",
"Losing literal key types by typing key as string."
],
"recap": [
"Each step returns Builder<Previous & New>.",
"Final methods know every step's types.",
"Return new instances.",
"Used by query builders and validators."
],
"qs": [
{
"q": "Does this compile?",
"w": "b was never set.",
"tc": 1,
"c": "class C<T extends object = {}> {\n  set<K extends string, V>(k: K, v: V): C<T & Record<K, V>> { return new C(); }\n  get<K extends keyof T>(k: K): void {}\n}\nnew C().set(\"a\", 1).get(\"b\");",
"a": "no"
},
{
"q": "Does this compile?",
"w": "b exists now.",
"tc": 1,
"c": "class C<T extends object = {}> {\n  set<K extends string, V>(k: K, v: V): C<T & Record<K, V>> { return new C(); }\n  get<K extends keyof T>(k: K): void {}\n}\nnew C().set(\"a\", 1).set(\"b\", \"x\").get(\"b\");",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What type is Record<\"port\", number> & Record<\"debug\", boolean>?",
"w": "Both properties.",
"o": [
"{ port: number } & { debug: boolean }",
"number | boolean",
"never"
],
"a": 0
},
{
"q": "Why should set() return a new builder instead of this?",
"w": "Types match values.",
"o": [
"So earlier references keep accurate types",
"this can't be returned",
"It's faster"
],
"a": 0
},
{
"q": "What's printed?",
"w": "a is unchanged.",
"p": 1,
"c": "const a = { x: 1 };\nconst b = { ...a, y: 2 };\nconsole.log(Object.keys(a).length, Object.keys(b).length);",
"a": "1 2"
},
{
"q": "Which query builder library uses accumulated types?",
"w": "Also Drizzle.",
"o": [
"Kysely",
"jQuery",
"Moment"
],
"a": 0
}
]
},
{
"t": "Testing values and types",
"m": 14,
"b": "<p>Professional TypeScript is tested at two levels:</p>\n<ul><li><strong>Behaviour</strong>: unit tests with a runner like Vitest or Jest: <code>expect(total(cart)).toBe(7.5)</code>. TypeScript catches wrong types; tests catch wrong logic (a correctly typed function can still compute the wrong answer).</li><li><strong>Types</strong>: for libraries and complex generics, assert the types themselves: Vitest's <code>expectTypeOf(fn).returns.toEqualTypeOf&lt;number&gt;()</code>, or the <code>Expect&lt;Equal&lt;...&gt;&gt;</code> pattern from Level 5, plus <code>// @ts-expect-error</code> to assert that misuse <em>fails</em> to compile.</li></ul>\n<p>Tests for pure functions are short: arrange inputs, act, assert. Table-driven tests (<code>it.each</code>) cover many cases compactly. Aim tests at boundaries: empty inputs, zero, negative numbers, missing optional values, the exact edge of a threshold.</p>\n<p>This lesson uses a tiny test runner so you can see the mechanics.</p>",
"ex": "type TestCase = { name: string; run: () => void };\nconst tests: TestCase[] = [];\nconst it = (name: string, run: () => void) => tests.push({ name, run });\nfunction expectEqual<T>(actual: T, expected: T) {\n  if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(`expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);\n}\nconst clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));\nit(\"keeps values inside the range\", () => expectEqual(clamp(5, 0, 10), 5));\nit(\"clamps low values\", () => expectEqual(clamp(-3, 0, 10), 0));\nit(\"clamps high values\", () => expectEqual(clamp(42, 0, 10), 10));\nfor (const t of tests) {\n  try { t.run(); console.log(\"✓\", t.name); } catch (e) { console.log(\"✗\", t.name, \"-\", e instanceof Error ? e.message : e); }\n}\n// @ts-expect-error clamp needs numbers\nclamp(\"5\", 0, 10);",
"task": "<p>The provided <code>shippingCost</code> has a bug at a boundary. Write at least four tests with the mini runner (free shipping at $50 or more, $5.99 below, $0 for an empty cart, a negative subtotal throws a RangeError). Run them, find the failing test, then fix the function so every test passes. Also keep the <code>@ts-expect-error</code> line. The output should list your tests, all with ✓.</p>",
"st": "type TestCase = { name: string; run: () => void };\nconst tests: TestCase[] = [];\nconst it = (name: string, run: () => void) => tests.push({ name, run });\nfunction expectEqual<T>(actual: T, expected: T) {\n  if (actual !== expected) throw new Error(`expected ${String(expected)}, got ${String(actual)}`);\n}\nfunction expectThrows(fn: () => unknown, type: Function) {\n  try { fn(); } catch (e) { if (e instanceof type) return; throw new Error(\"threw the wrong error type\"); }\n  throw new Error(\"expected an error\");\n}\n\nfunction shippingCost(subtotal: number): number {\n  if (subtotal < 0) throw new RangeError(\"negative subtotal\");\n  if (subtotal === 0) return 0;\n  return subtotal > 50 ? 0 : 5.99;\n}\n\n// your tests here\n\nfor (const t of tests) {\n  try { t.run(); console.log(\"✓\", t.name); } catch (e) { console.log(\"✗\", t.name, \"-\", e instanceof Error ? e.message : e); }\n}\n// @ts-expect-error subtotal must be a number\nshippingCost(\"50\");",
"ck": "assert(/@ts-expect-error/.test(tsSrc), \"Keep the @ts-expect-error line.\");\nconst resultLines = out.trim().split(\"\\n\");\nassert(resultLines.length >= 4, \"Write at least four tests.\");\nassert(resultLines.every((l) => l.startsWith(\"✓\")), \"Every test should pass: fix shippingCost.\");\nassert(/shippingCost\\(\\s*50\\s*\\)/.test(tsSrc), \"Test the exact boundary: shippingCost(50).\");\nassert(/expectThrows/.test(tsSrc.split(\"// your tests here\")[1] || tsSrc), \"Test that a negative subtotal throws with expectThrows.\");\nassert(shippingCost(50) === 0 && shippingCost(49.99) === 5.99, \"shippingCost(50) should be free.\");",
"h": "The bug: subtotal > 50 should be subtotal >= 50. Tests: it(\"is free at exactly $50\", () => expectEqual(shippingCost(50), 0));",
"s": "type TestCase = { name: string; run: () => void };\nconst tests: TestCase[] = [];\nconst it = (name: string, run: () => void) => tests.push({ name, run });\nfunction expectEqual<T>(actual: T, expected: T) {\n  if (actual !== expected) throw new Error(`expected ${String(expected)}, got ${String(actual)}`);\n}\nfunction expectThrows(fn: () => unknown, type: Function) {\n  try { fn(); } catch (e) { if (e instanceof type) return; throw new Error(\"threw the wrong error type\"); }\n  throw new Error(\"expected an error\");\n}\n\nfunction shippingCost(subtotal: number): number {\n  if (subtotal < 0) throw new RangeError(\"negative subtotal\");\n  if (subtotal === 0) return 0;\n  return subtotal >= 50 ? 0 : 5.99;\n}\n\nit(\"is free at exactly $50\", () => expectEqual(shippingCost(50), 0));\nit(\"is free above $50\", () => expectEqual(shippingCost(120), 0));\nit(\"costs $5.99 below $50\", () => expectEqual(shippingCost(49.99), 5.99));\nit(\"is free for an empty cart\", () => expectEqual(shippingCost(0), 0));\nit(\"rejects negative subtotals\", () => expectThrows(() => shippingCost(-1), RangeError));\n\nfor (const t of tests) {\n  try { t.run(); console.log(\"✓\", t.name); } catch (e) { console.log(\"✗\", t.name, \"-\", e instanceof Error ? e.message : e); }\n}\n// @ts-expect-error subtotal must be a number\nshippingCost(\"50\");",
"deeper": "<p>The <code>@ts-expect-error</code> line still <em>runs</em> (types don't stop JavaScript): <code>shippingCost(\"50\")</code> compares a string to numbers and returns 5.99. That's why runtime validation at boundaries matters even in well-typed code.</p>\n<p>Vitest is the modern default for TypeScript projects (fast, native ESM and TS support, Jest-compatible API, built-in <code>expectTypeOf</code>). Playwright handles end-to-end browser tests; this app's own test suite uses it.</p>\n<p>Off-by-one at boundaries (\"at least $50\" vs \"over $50\") is among the most common business-logic bugs; reading the requirement's exact wording and testing the boundary value is the defence.</p>",
"terms": [
[
"unit test",
"A test of one function or module in isolation."
],
[
"type test",
"An assertion about types, checked by the compiler."
],
[
"@ts-expect-error",
"Asserts the next line has a type error."
],
[
"boundary value",
"The exact edge of a rule, like $50."
],
[
"Vitest",
"A fast test runner with first-class TypeScript support."
]
],
"mistakes": [
"Assuming well-typed code is correct.",
"Testing only typical values, not boundaries.",
"Never testing that misuse fails to compile."
],
"recap": [
"Types catch shape errors; tests catch logic errors.",
"Test boundaries and edge cases.",
"@ts-expect-error / expectTypeOf for types.",
"Vitest + Playwright in practice."
],
"qs": [
{
"q": "Does this compile?",
"w": "Unused @ts-expect-error is itself an error.",
"tc": 1,
"c": "// @ts-expect-error\nconst n: number = 5;",
"a": "no"
},
{
"q": "Does this compile?",
"w": "The expected error is there.",
"tc": 1,
"c": "// @ts-expect-error\nconst n: number = \"5\";",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What's printed?",
"w": "50 isn't over 50.",
"p": 1,
"c": "const free = (s: number) => s > 50;\nconsole.log(free(50), free(51));",
"a": "false true"
},
{
"q": "Which test runner has built-in expectTypeOf?",
"w": "Jest-compatible, TS-first.",
"a": "Vitest"
},
{
"q": "Can well-typed code still be wrong?",
"w": "Tests are still needed.",
"o": [
"Yes: types check shapes, not logic",
"No"
],
"a": 0
},
{
"q": "Which value best tests \"free shipping at $50 or more\"?",
"w": "The boundary.",
"o": [
"Exactly 50",
"10",
"1000"
],
"a": 0
}
]
},
{
"t": "Typing UI components and props",
"m": 14,
"b": "<p>In React (and Vue, Svelte, Solid), a component is a function from <strong>props</strong> to UI, and typing props is most of the TypeScript you'll write in front-end work:</p>\n<pre><code>type ButtonProps = {\n  label: string;\n  variant?: \"primary\" | \"secondary\" | \"danger\";\n  disabled?: boolean;\n  onClick: () =&gt; void;\n};\nfunction Button({ label, variant = \"primary\", disabled = false, onClick }: ButtonProps) {\n  return &lt;button className={`btn btn-${variant}`} disabled={disabled} onClick={onClick}&gt;{label}&lt;/button&gt;;\n}</code></pre>\n<p>Patterns worth knowing:</p>\n<ul><li><strong>Discriminated props</strong> for components with modes: <code>{ kind: \"link\"; href: string } | { kind: \"button\"; onClick: () =&gt; void }</code>: a link can't forget its href.</li><li>Children: <code>children: React.ReactNode</code>. Events: <code>(e: React.ChangeEvent&lt;HTMLInputElement&gt;) =&gt; void</code>.</li><li>Extend native element props: <code>React.ComponentProps&lt;\"button\"&gt; &amp; { variant?: ... }</code>.</li></ul>\n<p>JSX isn't available in this app, so the lesson renders components to HTML strings: the typing is identical.</p>",
"ex": "type BadgeProps = { text: string; tone?: \"info\" | \"success\" | \"warning\" };\nfunction Badge({ text, tone = \"info\" }: BadgeProps): string {\n  return `<span class=\"badge badge-${tone}\">${text}</span>`;\n}\ntype CardProps = { title: string; children: string[] };\nfunction Card({ title, children }: CardProps): string {\n  return `<section><h2>${title}</h2>${children.join(\"\")}</section>`;\n}\nconsole.log(Card({ title: \"Today\", children: [Badge({ text: \"3 workouts\" }), Badge({ text: \"Goal met\", tone: \"success\" })] }));",
"task": "<p>Write <code>type ActionProps = { label: string } &amp; ({ kind: \"link\"; href: string } | { kind: \"button\"; onClickName: string; disabled?: boolean })</code> and a component <code>Action(props: ActionProps): string</code> rendering <code>&lt;a href=\"HREF\"&gt;LABEL&lt;/a&gt;</code> for links and <code>&lt;button onclick=\"NAME()\"&gt;LABEL&lt;/button&gt;</code> (with <code> disabled</code> before <code>&gt;</code> when disabled) for buttons. Print the three demo renders.</p>",
"st": "// ActionProps, Action\n\n// ---- demo (don't change) ----\nconsole.log(Action({ kind: \"link\", label: \"Plans\", href: \"/plans\" }));\nconsole.log(Action({ kind: \"button\", label: \"Start\", onClickName: \"start\" }));\nconsole.log(Action({ kind: \"button\", label: \"Sync\", onClickName: \"sync\", disabled: true }));",
"ck": "assert(/type\\s+ActionProps\\s*=/.test(tsSrc) && /kind\\s*:\\s*\"link\"/.test(tsSrc) && /kind\\s*:\\s*\"button\"/.test(tsSrc), \"Declare ActionProps with link and button variants.\");\nassert(/Action\\s*\\(\\s*props\\s*:\\s*ActionProps\\s*\\)\\s*:\\s*string/.test(tsSrc), \"Declare Action(props: ActionProps): string.\");\nassert(out.trim() === '<a href=\"/plans\">Plans</a>\\n<button onclick=\"start()\">Start</button>\\n<button onclick=\"sync()\" disabled>Sync</button>', \"Check the three rendered lines.\");",
"h": "if (props.kind === \"link\") return `<a href=\"${props.href}\">${props.label}</a>`; return `<button onclick=\"${props.onClickName}()\"${props.disabled ? \" disabled\" : \"\"}>${props.label}</button>`;",
"s": "type ActionProps = { label: string } & (\n  | { kind: \"link\"; href: string }\n  | { kind: \"button\"; onClickName: string; disabled?: boolean }\n);\nfunction Action(props: ActionProps): string {\n  if (props.kind === \"link\") return `<a href=\"${props.href}\">${props.label}</a>`;\n  return `<button onclick=\"${props.onClickName}()\"${props.disabled ? \" disabled\" : \"\"}>${props.label}</button>`;\n}\n\n// ---- demo (don't change) ----\nconsole.log(Action({ kind: \"link\", label: \"Plans\", href: \"/plans\" }));\nconsole.log(Action({ kind: \"button\", label: \"Start\", onClickName: \"start\" }));\nconsole.log(Action({ kind: \"button\", label: \"Sync\", onClickName: \"sync\", disabled: true }));",
"deeper": "<p>Destructuring discriminated props in the parameter list breaks narrowing in older TypeScript; narrowing on <code>props.kind</code> (as here) always works. TS 4.6+ also narrows destructured discriminants when they're <code>const</code>.</p>\n<p>Real components escape text to prevent XSS; React does it automatically. Building HTML with template strings, as here, is unsafe with user input unless you escape it.</p>\n<p>The <code>React.FC</code> type was once standard; current guidance is to type props directly on a plain function, as in this lesson.</p>",
"terms": [
[
"props",
"The inputs to a UI component."
],
[
"discriminated props",
"Component props as a discriminated union of modes."
],
[
"ReactNode",
"The type for anything React can render as children."
],
[
"ComponentProps<\"button\">",
"The props of a native element, for extending."
]
],
"mistakes": [
"Optional props that only make sense together (use a union).",
"Typing event handlers as any.",
"Rendering unescaped user input."
],
"recap": [
"Type props as an object type.",
"Discriminated props for modes.",
"Defaults in destructuring.",
"Extend native props with ComponentProps."
],
"qs": [
{
"q": "Does this compile?",
"w": "A link needs href and has no onClick.",
"tc": 1,
"c": "type P = { kind: \"link\"; href: string } | { kind: \"button\"; onClick: () => void };\nconst p: P = { kind: \"link\", onClick: () => {} };",
"a": "no"
},
{
"q": "What's printed?",
"w": "The default tone.",
"p": 1,
"c": "type P = { label: string; tone?: \"a\" | \"b\" };\nconst r = ({ label, tone = \"a\" }: P) => `${label}:${tone}`;\nconsole.log(r({ label: \"x\" }));",
"a": "x:a"
},
{
"q": "Which type covers anything React can render?",
"w": "Strings, numbers, elements, arrays, null...",
"o": [
"React.ReactNode",
"string",
"HTMLElement"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "l isn't a size.",
"tc": 1,
"c": "type P = { size: \"s\" | \"m\" };\nfunction B(p: P) { return p.size; }\nB({ size: \"l\" });",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Why use discriminated props?",
"w": "Impossible states again.",
"o": [
"Invalid combinations of props can't be passed",
"They render faster",
"React requires them"
],
"a": 0
},
{
"q": "Which helper gives a native button's props?",
"w": "Extend it for custom buttons.",
"o": [
"React.ComponentProps<\"button\">",
"React.Button",
"HTMLButtonProps<>"
],
"a": 0
}
]
},
{
"t": "Server-side TypeScript: validating configuration",
"m": 12,
"b": "<p>On the server (Node, Deno, Bun), the classic source of runtime surprises is configuration: <code>process.env.PORT</code> is <code>string | undefined</code>, a missing secret crashes at the worst moment, and <code>\"false\"</code> is truthy.</p>\n<p>The professional fix is to <strong>validate the environment once at startup</strong> into a typed, frozen config object, and fail fast with a clear message:</p>\n<pre><code>const env = loadEnv(process.env);   // throws listing every problem\nenv.PORT       // number\nenv.NODE_ENV   // \"development\" | \"production\" | \"test\"</code></pre>\n<p>Other server patterns: typing request handlers (<code>(req: Request) =&gt; Promise&lt;Response&gt;</code> in modern runtimes), validating request bodies with schemas, and sharing types with the front end. Node 22.6+ runs TypeScript files directly with type stripping; Deno and Bun have always run TypeScript natively.</p>",
"ex": "type RawEnv = Record<string, string | undefined>;\nfunction bool(v: string | undefined): boolean {\n  return v === \"true\" || v === \"1\";\n}\nconst raw: RawEnv = { DEBUG: \"false\", VERBOSE: \"1\" };\nconsole.log(Boolean(raw.DEBUG), bool(raw.DEBUG), bool(raw.VERBOSE));",
"task": "<p>Write <code>loadEnv(raw: Record&lt;string, string | undefined&gt;): Env</code> where <code>type Env = Readonly&lt;{ PORT: number; NODE_ENV: \"development\" | \"production\" | \"test\"; DATABASE_URL: string; DEBUG: boolean }&gt;</code>. PORT defaults to 3000 and must be an integer 1–65535; NODE_ENV defaults to \"development\" and must be one of the three; DATABASE_URL is required; DEBUG is true only for \"true\" or \"1\". Collect <em>all</em> problems and throw one <code>Error(\"Invalid environment: \" + problems.join(\"; \"))</code>. Return a frozen object. Run the demo.</p>",
"st": "type Env = Readonly<{ PORT: number; NODE_ENV: \"development\" | \"production\" | \"test\"; DATABASE_URL: string; DEBUG: boolean }>;\n// loadEnv\n\n// ---- demo (don't change) ----\nconst env = loadEnv({ PORT: \"8080\", DATABASE_URL: \"postgres://localhost/pos\", DEBUG: \"1\" });\nconsole.log(env.PORT + 1, env.NODE_ENV, env.DEBUG, Object.isFrozen(env));\ntry { loadEnv({ PORT: \"99999\", NODE_ENV: \"staging\" }); } catch (e) { console.log(e instanceof Error ? e.message : e); }",
"ck": "assert(/loadEnv\\s*\\(\\s*raw\\s*:\\s*Record\\s*<\\s*string\\s*,\\s*string\\s*\\|\\s*undefined\\s*>\\s*\\)\\s*:\\s*Env/.test(tsSrc), \"Declare loadEnv(raw: Record<string, string | undefined>): Env.\");\nassert(/Object\\.freeze/.test(tsSrc), \"Freeze the result with Object.freeze.\");\nassert(!/\\bany\\b/.test(tsSrc), \"No any.\");\nassert(out.trim() === \"8081 development true true\\nInvalid environment: PORT must be an integer from 1 to 65535; NODE_ENV must be development, production or test; DATABASE_URL is required\", \"Check the demo output (problems in the order PORT, NODE_ENV, DATABASE_URL).\");",
"h": "const ENVS = [\"development\", \"production\", \"test\"] as const; const isEnv = (v: string): v is Env[\"NODE_ENV\"] => ENVS.some((e) => e === v);",
"s": "type Env = Readonly<{ PORT: number; NODE_ENV: \"development\" | \"production\" | \"test\"; DATABASE_URL: string; DEBUG: boolean }>;\nconst NODE_ENVS = [\"development\", \"production\", \"test\"] as const;\nconst isNodeEnv = (v: string): v is Env[\"NODE_ENV\"] => NODE_ENVS.some((e) => e === v);\n\nfunction loadEnv(raw: Record<string, string | undefined>): Env {\n  const problems: string[] = [];\n  const port = Number(raw.PORT ?? \"3000\");\n  if (!Number.isInteger(port) || port < 1 || port > 65535) problems.push(\"PORT must be an integer from 1 to 65535\");\n  const nodeEnv = raw.NODE_ENV ?? \"development\";\n  if (!isNodeEnv(nodeEnv)) problems.push(\"NODE_ENV must be development, production or test\");\n  const db = raw.DATABASE_URL;\n  if (!db) problems.push(\"DATABASE_URL is required\");\n  if (problems.length || !isNodeEnv(nodeEnv) || !db) throw new Error(\"Invalid environment: \" + problems.join(\"; \"));\n  return Object.freeze({ PORT: port, NODE_ENV: nodeEnv, DATABASE_URL: db, DEBUG: raw.DEBUG === \"true\" || raw.DEBUG === \"1\" });\n}\n\n// ---- demo (don't change) ----\nconst env = loadEnv({ PORT: \"8080\", DATABASE_URL: \"postgres://localhost/pos\", DEBUG: \"1\" });\nconsole.log(env.PORT + 1, env.NODE_ENV, env.DEBUG, Object.isFrozen(env));\ntry { loadEnv({ PORT: \"99999\", NODE_ENV: \"staging\" }); } catch (e) { console.log(e instanceof Error ? e.message : e); }",
"deeper": "<p>Repeating <code>!isNodeEnv(nodeEnv) || !db</code> in the final check looks redundant, but it's how TypeScript learns those values are valid on the success path (narrowing doesn't follow the <code>problems</code> array). A small cost for no casts.</p>\n<p>Libraries: <code>@t3-oss/env-core</code> and <code>envalid</code> do this with Zod-style schemas; Node 20.6+ loads <code>.env</code> files natively with <code>--env-file</code>.</p>\n<p>Reporting all problems at once (instead of the first) saves a deploy-fix-deploy cycle per missing variable, a small kindness to whoever is on call.</p>",
"terms": [
[
"environment variable",
"Configuration passed to a process by its environment."
],
[
"fail fast",
"Stopping immediately at startup when configuration is invalid."
],
[
"type stripping",
"Running TypeScript by removing types without checking."
]
],
"mistakes": [
"Reading process.env deep inside the app.",
"Treating the string \"false\" as false with Boolean().",
"Reporting only the first configuration error."
],
"recap": [
"Validate env once at startup.",
"Typed, frozen config object.",
"Collect all problems; fail fast.",
"Node/Deno/Bun run TypeScript."
],
"qs": [
{
"q": "What's printed?",
"w": "Non-empty strings are truthy.",
"p": 1,
"c": "console.log(Boolean(\"false\"), Boolean(\"\"));",
"a": "true false"
},
{
"q": "What type is process.env.PORT in Node's types?",
"w": "Always validate.",
"o": [
"string | undefined",
"number",
"string"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Empty string converts to 0.",
"p": 1,
"c": "console.log(Number(\"8080\"), Number(\"\"), Number(\"80a\"));",
"a": "8080 0 NaN"
},
{
"q": "Which Node flag loads a .env file natively?",
"w": "Node 20.6+.",
"a": "--env-file"
},
{
"q": "Does this compile?",
"w": "PORT is readonly.",
"tc": 1,
"c": "type E = Readonly<{ PORT: number }>;\nconst e: E = Object.freeze({ PORT: 1 });\ne.PORT = 2;",
"a": "no"
},
{
"q": "Why report every invalid variable at once?",
"w": "Fail fast, fully.",
"o": [
"It avoids repeated fix-and-redeploy cycles",
"It's required by Node",
"It's faster"
],
"a": 0
}
]
},
{
"t": "Migrating JavaScript to TypeScript",
"m": 12,
"b": "<p>Most companies didn't start with TypeScript; they migrated. The proven path:</p>\n<ol><li>Add TypeScript with <code>allowJs</code> (JS and TS side by side) and <code>checkJs</code> or per-file <code>// @ts-check</code>.</li><li>Add types to JavaScript with <strong>JSDoc</strong> comments (<code>/** @param {number} n */</code>), which TypeScript understands, without renaming files.</li><li>Rename files to <code>.ts</code> gradually, starting from the leaves (utilities) and moving toward the app's core.</li><li>Start with <code>strict: false</code> if necessary, then enable strict flags one by one, fixing errors per folder.</li><li>Replace <code>any</code> with real types over time; track the count (typescript-eslint's <code>no-explicit-any</code>, or type-coverage tools).</li></ol>\n<p>Airbnb, Slack and others published write-ups of migrating millions of lines this way; Airbnb's ts-migrate tool automates the first pass by adding <code>any</code> and <code>@ts-expect-error</code> comments to be cleaned up later.</p>",
"ex": "/** @param {number} cents */\nfunction formatCents(cents: number): string {\n  return `$${(cents / 100).toFixed(2)}`;\n}\n// Before: function total(items) { return items.reduce((s, i) => s + i.price * i.qty, 0); }\ntype LineItem = { price: number; qty: number };\nfunction total(items: LineItem[]): number {\n  return items.reduce((s, i) => s + i.price * i.qty, 0);\n}\nconsole.log(formatCents(total([{ price: 250, qty: 2 }, { price: 125, qty: 1 }])));",
"task": "<p>Migrate this JavaScript-style code: give every parameter and return a type (introduce <code>type Shift = { employee: string; start: string; end: string; rate: number }</code>), remove the <code>any</code>, and make <code>hours</code> handle shifts that cross midnight (end earlier than start). Times are <code>\"HH:MM\"</code>. Print the payroll lines.</p>",
"st": "function minutes(t: any) {\n  const [h, m] = t.split(\":\").map(Number);\n  return h * 60 + m;\n}\nfunction hours(shift: any) {\n  return (minutes(shift.end) - minutes(shift.start)) / 60;\n}\nfunction pay(shift: any) {\n  return hours(shift) * shift.rate;\n}\nconst shifts = [\n  { employee: \"Nigel\", start: \"16:00\", end: \"22:30\", rate: 22 },\n  { employee: \"Ana\", start: \"21:00\", end: \"01:00\", rate: 20 },\n];\nfor (const s of shifts) console.log(`${s.employee}: ${hours(s)}h, $${pay(s).toFixed(2)}`);",
"ck": "assert(!/\\bany\\b/.test(tsSrc), \"Remove every any.\");\nassert(/type\\s+Shift\\s*=/.test(tsSrc), \"Declare type Shift.\");\nassert(/minutes\\s*\\(\\s*t\\s*:\\s*string\\s*\\)\\s*:\\s*number/.test(tsSrc) && /hours\\s*\\(\\s*shift\\s*:\\s*Shift\\s*\\)\\s*:\\s*number/.test(tsSrc) && /pay\\s*\\(\\s*shift\\s*:\\s*Shift\\s*\\)\\s*:\\s*number/.test(tsSrc), \"Type minutes(t: string): number, hours(shift: Shift): number and pay(shift: Shift): number.\");\nassert(out.trim() === \"Nigel: 6.5h, $143.00\\nAna: 4h, $80.00\", \"Check the payroll lines (Ana's shift crosses midnight).\");",
"h": "let diff = minutes(shift.end) - minutes(shift.start); if (diff < 0) diff += 24 * 60; return diff / 60;",
"s": "type Shift = { employee: string; start: string; end: string; rate: number };\nfunction minutes(t: string): number {\n  const [h, m] = t.split(\":\").map(Number);\n  return h * 60 + m;\n}\nfunction hours(shift: Shift): number {\n  let diff = minutes(shift.end) - minutes(shift.start);\n  if (diff < 0) diff += 24 * 60;\n  return diff / 60;\n}\nfunction pay(shift: Shift): number {\n  return hours(shift) * shift.rate;\n}\nconst shifts: Shift[] = [\n  { employee: \"Nigel\", start: \"16:00\", end: \"22:30\", rate: 22 },\n  { employee: \"Ana\", start: \"21:00\", end: \"01:00\", rate: 20 },\n];\nfor (const s of shifts) console.log(`${s.employee}: ${hours(s)}h, $${pay(s).toFixed(2)}`);",
"deeper": "<p>Notice the midnight bug existed in the JavaScript version too; types didn't find it, but typing the code made you read it carefully, which is a real, under-appreciated benefit of migration.</p>\n<p>With <code>noUncheckedIndexedAccess</code>, <code>const [h, m] = ...</code> would give <code>number | undefined</code>; you'd add a format check (a regex) and throw on malformed input, which also makes the function safer.</p>\n<p>JSDoc types are a legitimate long-term choice: Svelte's codebase and webpack use JSDoc with <code>checkJs</code> to get full type checking without a build step.</p>",
"terms": [
[
"allowJs / checkJs",
"Compile and type-check JavaScript files in a TS project."
],
[
"JSDoc types",
"Type annotations written in comments in JavaScript."
],
[
"incremental migration",
"Converting a codebase file by file."
],
[
"ts-migrate",
"Airbnb's tool for automated first-pass migration."
]
],
"mistakes": [
"Trying to migrate everything at once.",
"Leaving any in place forever.",
"Assuming migration finds every bug."
],
"recap": [
"allowJs → JSDoc → rename leaves first → strict flags.",
"Track and reduce any.",
"Typing forces careful reading.",
"JSDoc + checkJs is a valid end state."
],
"qs": [
{
"q": "Which setting lets .js and .ts files live in one project?",
"w": "Plus checkJs to type-check JS.",
"a": "allowJs"
},
{
"q": "Which comment enables checking in a single JS file?",
"w": "Per-file opt-in.",
"o": [
"// @ts-check",
"// @ts-nocheck",
"// @ts-ignore"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Negative: the shift crosses midnight.",
"p": 1,
"c": "const m = (t: string) => { const [h, mm] = t.split(\":\").map(Number); return h * 60 + mm; };\nconsole.log(m(\"01:00\") - m(\"21:00\"));",
"a": "-1200"
},
{
"q": "Which company's tool adds any and @ts-expect-error automatically to start a migration?",
"w": "A first pass to clean up later.",
"o": [
"Airbnb (ts-migrate)",
"Google",
"Netflix"
],
"a": 0
},
{
"q": "Where should a migration usually start?",
"w": "Few dependencies, quick wins.",
"o": [
"Leaf modules like utilities",
"The app's entry point",
"The largest file"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "Strict null checks catch it.",
"tc": 1,
"c": "function f(x: string) { return x.length; }\nf(undefined);",
"a": "no"
}
]
},
{
"t": "Code review: type-safety smells",
"m": 14,
"b": "<p>In code review, these patterns deserve a comment, because each one hides a bug the type system could have caught:</p>\n<table><tr><th>Smell</th><th>Better</th></tr>\n<tr><td><code>any</code></td><td><code>unknown</code> + narrowing, or a real type</td></tr>\n<tr><td><code>value as Type</code></td><td>an annotation, a type guard, or <code>satisfies</code></td></tr>\n<tr><td><code>user!.name</code></td><td>handle the null case, or restructure so it can't be null</td></tr>\n<tr><td>Optional-property soup: <code>{ status: string; data?: X; error?: string }</code></td><td>a discriminated union</td></tr>\n<tr><td><code>string</code> for a fixed set</td><td>a literal union</td></tr>\n<tr><td>A <code>default:</code> that hides new cases</td><td><code>assertNever</code></td></tr>\n<tr><td>Copy-pasted near-identical types</td><td>utility types or generics</td></tr>\n<tr><td><code>// @ts-ignore</code></td><td>fix it, or <code>@ts-expect-error</code> with a reason</td></tr>\n<tr><td><code>Function</code>, <code>Object</code>, <code>{}</code> as types</td><td>specific function and object types</td></tr></table>\n<p>Being able to spot and fix these is exactly what a TypeScript interview or a senior engineer's review looks for.</p>",
"ex": "// Smelly: optional-property soup + string status + non-null assertion\ntype FetchStateBad = { status: string; data?: string[]; error?: string };\n// Better: impossible states can't be built\ntype FetchState = { status: \"loading\" } | { status: \"ok\"; data: string[] } | { status: \"error\"; error: string };\nfunction view(s: FetchState): string {\n  switch (s.status) {\n    case \"loading\": return \"…\";\n    case \"ok\": return s.data.join(\", \");\n    case \"error\": return `Error: ${s.error}`;\n  }\n}\nconsole.log(view({ status: \"ok\", data: [\"a\", \"b\"] }), view({ status: \"error\", error: \"offline\" }));",
"task": "<p>Refactor this reviewed code: replace the optional-property soup with a discriminated union <code>Payment</code> (<code>\"card\"</code> with <code>last4</code>, <code>\"cash\"</code> with <code>tendered</code>), remove every <code>any</code>, <code>as</code> and <code>!</code>, type <code>status</code> as a literal union <code>\"paid\" | \"refunded\"</code>, and use an exhaustive switch with <code>assertNever</code>. Output must stay the same.</p>",
"st": "type Payment = { method: string; last4?: string; tendered?: number; status: string; total: number };\nfunction describe(p: any): string {\n  if (p.method === \"card\") return `Card ****${p.last4!} (${p.status})`;\n  const change = (p.tendered as number) - p.total;\n  return `Cash, change $${change.toFixed(2)} (${p.status})`;\n}\nconst payments = [\n  { method: \"card\", last4: \"4417\", status: \"paid\", total: 12 } as Payment,\n  { method: \"cash\", tendered: 20, status: \"refunded\", total: 12.5 } as Payment,\n];\nfor (const p of payments) console.log(describe(p));",
"ck": "assert(!/\\bany\\b|\\bas\\s|!\\s*\\)|!\\./.test(tsSrc), \"Remove every any, as and !.\");\nassert(/status\\s*:\\s*\"paid\"\\s*\\|\\s*\"refunded\"/.test(tsSrc) || /type\\s+Status\\s*=\\s*\"paid\"\\s*\\|\\s*\"refunded\"/.test(tsSrc), \"Type status as \\\"paid\\\" | \\\"refunded\\\".\");\nassert(kinds.Payment === \"type\" && /\"card\"/.test(types.Payment) && /\"cash\"/.test(types.Payment), \"Make Payment a discriminated union of card and cash.\");\nassert(/assertNever/.test(tsSrc) && /switch\\s*\\(\\s*p\\.method\\s*\\)/.test(tsSrc), \"Use an exhaustive switch on p.method with assertNever.\");\nassert(out.trim() === \"Card ****4417 (paid)\\nCash, change $7.50 (refunded)\", \"Keep the same output.\");",
"h": "type Base = { status: \"paid\" | \"refunded\"; total: number }; type Payment = (Base & { method: \"card\"; last4: string }) | (Base & { method: \"cash\"; tendered: number });",
"s": "type Status = \"paid\" | \"refunded\";\ntype Base = { status: Status; total: number };\ntype Payment = (Base & { method: \"card\"; last4: string }) | (Base & { method: \"cash\"; tendered: number });\n\nfunction assertNever(x: never): never {\n  throw new Error(\"Unhandled payment \" + JSON.stringify(x));\n}\nfunction describe(p: Payment): string {\n  switch (p.method) {\n    case \"card\": return `Card ****${p.last4} (${p.status})`;\n    case \"cash\": return `Cash, change $${(p.tendered - p.total).toFixed(2)} (${p.status})`;\n    default: return assertNever(p);\n  }\n}\nconst payments: Payment[] = [\n  { method: \"card\", last4: \"4417\", status: \"paid\", total: 12 },\n  { method: \"cash\", tendered: 20, status: \"refunded\", total: 12.5 },\n];\nfor (const p of payments) console.log(describe(p));",
"deeper": "<p>Notice how the original <code>as Payment</code> on each literal hid nothing in this case, but would have accepted <code>{ method: \"crypto\" }</code> silently. After the refactor, adding a payment method is a compile error until <code>describe</code> handles it.</p>\n<p>typescript-eslint's <code>strict-type-checked</code> config flags nearly every smell in the table automatically: no-explicit-any, no-non-null-assertion, no-unsafe-*, switch-exhaustiveness-check, ban-ts-comment.</p>\n<p>When reviewing, phrase comments around risk (\"this as would accept a payment without last4\") rather than style; it makes the case for the change obvious.</p>",
"terms": [
[
"code smell",
"A pattern suggesting a hidden problem."
],
[
"optional-property soup",
"Many optional fields where a union is meant."
],
[
"typescript-eslint",
"Lint rules for TypeScript, including type-aware checks."
]
],
"mistakes": [
"Approving any, as and ! without questions.",
"Strings where literal unions belong.",
"Defaults that swallow new cases."
],
"recap": [
"any → unknown; as → annotation/guard/satisfies; ! → handle null.",
"Optional soup → discriminated union.",
"Exhaustive switches.",
"Let typescript-eslint flag the rest."
],
"qs": [
{
"q": "What's the better replacement for any on external data?",
"w": "Safe by default.",
"o": [
"unknown plus narrowing",
"object",
"Function"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "Even as refuses \"c\": no member has kind \"c\", so the types don't overlap.",
"tc": 1,
"c": "type P = { kind: \"a\"; x: number } | { kind: \"b\" };\nconst p = { kind: \"c\" } as P;",
"a": "no"
},
{
"q": "Does this compile?",
"w": "as accepts it, though x is missing.",
"tc": 1,
"c": "type P = { kind: \"a\"; x: number } | { kind: \"b\" };\nconst p = { kind: \"a\" } as P;",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Which rule flags non-exhaustive switches?",
"w": "From typescript-eslint.",
"a": "switch-exhaustiveness-check"
},
{
"q": "Which is the problem with { status: string; data?: X; error?: string }?",
"w": "Use a union.",
"o": [
"It allows impossible combinations like data and error together",
"It's too short",
"Optional properties are deprecated"
],
"a": 0
},
{
"q": "Which comment is acceptable when a type error is truly expected?",
"w": "It fails if the error disappears.",
"o": [
"// @ts-expect-error with a reason",
"// @ts-ignore",
"// eslint-disable"
],
"a": 0
}
]
},
{
"t": "Modern TypeScript: erasable syntax and the native compiler",
"m": 12,
"b": "<p>Tooling has shifted toward <strong>type stripping</strong>: Node (22.6+), Deno, Bun, esbuild, SWC and Vite remove types without understanding them. That only works for syntax that can simply be deleted. A few older TypeScript features generate code instead:</p>\n<ul><li><code>enum</code> (and <code>namespace</code> with values) → use <code>as const</code> objects and modules.</li><li>Parameter properties (<code>constructor(private x: number)</code>) → declare and assign fields.</li><li><code>import x = require()</code> and legacy decorators.</li></ul>\n<p>The <code>erasableSyntaxOnly</code> flag (TS 5.8) makes these errors, keeping code compatible with every tool.</p>\n<p>Meanwhile, <strong>TypeScript 7</strong> (\"Project Corsa\", <code>tsgo</code>) is the compiler rewritten in Go: roughly 10× faster builds and editor responsiveness, same language. TypeScript 6 (2026) is the bridge release that aligned defaults and deprecated options TS 7 drops. Knowing this landscape is part of working professionally with TypeScript today.</p>",
"ex": "// Erasable version of an enum and a parameter property\nconst Level = { Low: 1, High: 2 } as const;\ntype Level = (typeof Level)[keyof typeof Level];\nclass Sensor {\n  readonly id: string;\n  level: Level;\n  constructor(id: string, level: Level) {\n    this.id = id;\n    this.level = level;\n  }\n}\nconsole.log(new Sensor(\"s1\", Level.High));",
"task": "<p>Rewrite this code with erasable syntax only: replace the <code>enum</code> with an <code>as const</code> object plus a type of the same name, replace the <code>namespace</code> with plain functions/constants (a <code>const Money = { format, parse }</code> object is fine), and replace the parameter properties with declared fields. The output must stay the same.</p>",
"st": "enum Tier { Basic = \"basic\", Plus = \"plus\" }\nnamespace Money {\n  export function format(cents: number): string { return `$${(cents / 100).toFixed(2)}`; }\n}\nclass Member {\n  constructor(public readonly name: string, public tier: Tier) {}\n  price(): string { return Money.format(this.tier === Tier.Plus ? 1999 : 999); }\n}\nconst m = new Member(\"Nigel\", Tier.Plus);\nconsole.log(m.name, m.tier, m.price());",
"ck": "assert(!/\\benum\\b/.test(tsSrc) && !/\\bnamespace\\b/.test(tsSrc), \"Remove the enum and the namespace.\");\nassert(!/constructor\\s*\\([^)]*\\b(public|private|protected|readonly)\\b/.test(tsSrc), \"Replace parameter properties with declared fields.\");\nassert(/const\\s+Tier\\s*=\\s*\\{[^}]*\\}\\s*as\\s+const/.test(tsSrc) && /type\\s+Tier\\s*=/.test(tsSrc), \"Use const Tier = { ... } as const and a Tier type.\");\nassert(out.trim() === \"Nigel plus $19.99\", \"Keep the output: Nigel plus $19.99\");",
"h": "const Tier = { Basic: \"basic\", Plus: \"plus\" } as const; type Tier = (typeof Tier)[keyof typeof Tier]; const Money = { format(cents: number) { ... } };",
"s": "const Tier = { Basic: \"basic\", Plus: \"plus\" } as const;\ntype Tier = (typeof Tier)[keyof typeof Tier];\nconst Money = {\n  format(cents: number): string { return `$${(cents / 100).toFixed(2)}`; },\n};\nclass Member {\n  readonly name: string;\n  tier: Tier;\n  constructor(name: string, tier: Tier) {\n    this.name = name;\n    this.tier = tier;\n  }\n  price(): string { return Money.format(this.tier === Tier.Plus ? 1999 : 999); }\n}\nconst m = new Member(\"Nigel\", Tier.Plus);\nconsole.log(m.name, m.tier, m.price());",
"deeper": "<p>Erasable syntax has a nice property: the JavaScript output is your source with types blanked out, character positions included, so no source maps are needed (Node's stripping literally replaces types with spaces).</p>\n<p>The TC39 \"Type Annotations\" proposal explores letting JavaScript engines themselves ignore type syntax, which would make erasable TypeScript runnable in browsers directly. It's an early-stage proposal; don't count on it yet.</p>\n<p>TypeScript 7's speed comes from native code and shared-memory parallelism; type checking a large monorepo that took a minute takes seconds, which changes how big a codebase stays comfortable.</p>",
"terms": [
[
"type stripping",
"Removing types without checking them."
],
[
"erasableSyntaxOnly",
"Flag forbidding TS features that emit code."
],
[
"TypeScript 7 / tsgo",
"The Go-native TypeScript compiler."
],
[
"namespace",
"Legacy TypeScript module syntax; prefer ES modules."
]
],
"mistakes": [
"Using enums and namespaces in code run by Node directly.",
"Assuming stripping tools check types.",
"Relying on options deprecated in TypeScript 6."
],
"recap": [
"Prefer erasable syntax.",
"as const objects, ES modules, declared fields.",
"erasableSyntaxOnly enforces it.",
"TS 7 = same language, native speed."
],
"qs": [
{
"q": "Which feature is NOT erasable?",
"w": "Enums emit an object.",
"o": [
"enum",
"type aliases",
"interfaces"
],
"a": 0
},
{
"q": "What does Node do with types when running a .ts file?",
"w": "Run tsc to check.",
"o": [
"Strips them without checking",
"Checks and strips them",
"Ignores the whole file"
],
"a": 0
},
{
"q": "What language is TypeScript 7's compiler written in?",
"w": "Project Corsa.",
"a": "Go"
},
{
"q": "Which flag makes non-erasable syntax an error?",
"w": "TS 5.8+.",
"a": "erasableSyntaxOnly"
},
{
"q": "What's printed?",
"w": "No reverse mappings.",
"p": 1,
"c": "const Color = { Red: \"red\", Blue: \"blue\" } as const;\ntype Color = (typeof Color)[keyof typeof Color];\nconst c: Color = Color.Blue;\nconsole.log(c, Object.keys(Color).length);",
"a": "blue 2"
},
{
"q": "Are parameter properties erasable?",
"w": "Declare fields instead.",
"o": [
"No, they generate assignments",
"Yes"
],
"a": 0
}
]
},
{
"t": "Final project: a point-of-sale checkout",
"m": 50,
"project": true,
"b": "<p>Build the core of a point-of-sale checkout, using what the whole course covered. Requirements (no <code>any</code>, no <code>!</code>; <code>as</code> only inside branded-value constructors):</p>\n<ul><li><strong>Money</strong>: branded <code>Cents</code> with <code>cents(dollars: number): Cents</code> (rounded) and <code>fmt(c: Cents): string</code> (<code>$12.50</code>).</li><li><strong>Catalog</strong>: <code>const CATALOG = { ... } as const satisfies Record&lt;string, { name: string; price: number; taxable: boolean }&gt;</code> with BAR ($2.50, taxable), WTR ($1.25, not taxable), CFE ($3.75, taxable); <code>type Sku = keyof typeof CATALOG</code>.</li><li><strong>Cart reducer</strong>: <code>type CartAction = { type: \"scan\"; sku: Sku } | { type: \"void\"; sku: Sku } | { type: \"discount\"; percent: number }</code>; state <code>{ lines: Partial&lt;Record&lt;Sku, number&gt;&gt;; discountPercent: number }</code>; exhaustive switch; immutable updates (void removes one unit; discount must be 0–50 or the action is ignored).</li><li><strong>Totals</strong>: <code>totals(state, taxRate)</code> returning <code>{ subtotal: Cents; discount: Cents; tax: Cents; total: Cents }</code>; tax applies to taxable items after the discount; round at each step with <code>Math.round</code>.</li><li><strong>Payment</strong>: <code>pay(total: Cents, tender: Tender): Result&lt;string&gt;</code> where <code>Tender</code> is a discriminated union of cash (<code>given: Cents</code>) and card (<code>last4: string</code>, 4 digits); cash less than total is an error; return a receipt line.</li></ul>\n<p>The demo must print exactly:</p>\n<pre><code>Subtotal $13.75\nDiscount -$1.38\nTax $0.89\nTotal $13.26\nChange $6.74\nError: card number must be 4 digits</code></pre>",
"ex": "type Brand<T, B extends string> = T & { readonly __brand: B };\ntype Cents = Brand<number, \"Cents\">;\nconst cents = (d: number) => Math.round(d * 100) as Cents;\nconst fmt = (c: Cents) => `$${(c / 100).toFixed(2)}`;\nconsole.log(fmt(cents(12.5)));",
"task": "<p>Build the checkout above the demo. Tax rate: 8.75% (0.0875). Cart: scan BAR ×3, WTR ×2, CFE ×1, void one BAR, scan BAR again (so BAR ×3), apply a 10% discount, try an invalid 80% discount (ignored).</p>",
"st": "type Brand<T, B extends string> = T & { readonly __brand: B };\ntype Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };\n// Cents, cents, fmt, CATALOG, Sku, CartState, CartAction, reducer, totals, Tender, pay\n\n\n// ---- demo (don't change) ----\nconst actions: CartAction[] = [\n  { type: \"scan\", sku: \"BAR\" }, { type: \"scan\", sku: \"BAR\" }, { type: \"scan\", sku: \"BAR\" },\n  { type: \"scan\", sku: \"WTR\" }, { type: \"scan\", sku: \"WTR\" }, { type: \"scan\", sku: \"CFE\" },\n  { type: \"void\", sku: \"BAR\" }, { type: \"scan\", sku: \"BAR\" },\n  { type: \"discount\", percent: 10 }, { type: \"discount\", percent: 80 },\n];\nconst state = actions.reduce(reducer, { lines: {}, discountPercent: 0 });\nconst t = totals(state, 0.0875);\nconsole.log(`Subtotal ${fmt(t.subtotal)}`);\nconsole.log(`Discount -${fmt(t.discount)}`);\nconsole.log(`Tax ${fmt(t.tax)}`);\nconsole.log(`Total ${fmt(t.total)}`);\nfor (const tender of [{ kind: \"cash\", given: cents(20) }, { kind: \"card\", last4: \"44\" }] satisfies Tender[]) {\n  const r = pay(t.total, tender);\n  console.log(r.ok ? r.value : `Error: ${r.error}`);\n}",
"ck": "assert(!/\\bany\\b|!\\./.test(tsSrc), \"No any or !.\");\nassert(/type\\s+Cents\\s*=\\s*Brand\\s*<\\s*number\\s*,\\s*\"Cents\"\\s*>/.test(tsSrc), \"Declare type Cents = Brand<number, \\\"Cents\\\">.\");\nassert(/as\\s+const\\s+satisfies\\s+Record/.test(tsSrc) && /type\\s+Sku\\s*=\\s*keyof\\s+typeof\\s+CATALOG/.test(tsSrc), \"Declare CATALOG with as const satisfies Record<...> and type Sku = keyof typeof CATALOG.\");\nassert(kinds.CartAction === \"type\" && /\"scan\"/.test(types.CartAction) && /\"void\"/.test(types.CartAction) && /\"discount\"/.test(types.CartAction), \"Declare CartAction with scan, void and discount.\");\nassert(/:\\s*never\\b/.test(tsSrc), \"Use an exhaustive never check in the reducer.\");\nassert(kinds.Tender === \"type\" && /\"cash\"/.test(types.Tender) && /\"card\"/.test(types.Tender), \"Declare Tender as a cash | card union.\");\nassert(/pay\\s*\\(\\s*total\\s*:\\s*Cents\\s*,\\s*tender\\s*:\\s*Tender\\s*\\)\\s*:\\s*Result\\s*<\\s*string\\s*>/.test(tsSrc), \"Declare pay(total: Cents, tender: Tender): Result<string>.\");\nassert(!/\\.push\\(/.test(tsSrc), \"Keep the reducer immutable (no push).\");\nassert(out.trim() === \"Subtotal $13.75\\nDiscount -$1.38\\nTax $0.89\\nTotal $13.26\\nChange $6.74\\nError: card number must be 4 digits\", \"Check the demo output line by line.\");",
"h": "Work in cents: subtotal = Σ price × qty; discount = Math.round(subtotal × percent / 100); taxable after discount = Math.round(taxableSubtotal × (1 − percent / 100)); tax = Math.round(that × rate); total = subtotal − discount + tax.",
"s": "type Brand<T, B extends string> = T & { readonly __brand: B };\ntype Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };\n\ntype Cents = Brand<number, \"Cents\">;\nconst asCents = (n: number) => Math.round(n) as Cents;\nconst cents = (dollars: number): Cents => asCents(dollars * 100);\nconst fmt = (c: Cents): string => `$${(c / 100).toFixed(2)}`;\n\nconst CATALOG = {\n  BAR: { name: \"Protein bar\", price: 2.5, taxable: true },\n  WTR: { name: \"Water\", price: 1.25, taxable: false },\n  CFE: { name: \"Coffee\", price: 3.75, taxable: true },\n} as const satisfies Record<string, { name: string; price: number; taxable: boolean }>;\ntype Sku = keyof typeof CATALOG;\n\ntype CartState = { lines: Partial<Record<Sku, number>>; discountPercent: number };\ntype CartAction = { type: \"scan\"; sku: Sku } | { type: \"void\"; sku: Sku } | { type: \"discount\"; percent: number };\n\nfunction reducer(state: CartState, action: CartAction): CartState {\n  switch (action.type) {\n    case \"scan\":\n      return { ...state, lines: { ...state.lines, [action.sku]: (state.lines[action.sku] ?? 0) + 1 } };\n    case \"void\": {\n      const qty = (state.lines[action.sku] ?? 0) - 1;\n      const lines = { ...state.lines };\n      if (qty > 0) lines[action.sku] = qty;\n      else delete lines[action.sku];\n      return { ...state, lines };\n    }\n    case \"discount\":\n      return action.percent >= 0 && action.percent <= 50 ? { ...state, discountPercent: action.percent } : state;\n    default: {\n      const unhandled: never = action;\n      return unhandled;\n    }\n  }\n}\n\nfunction totals(state: CartState, taxRate: number) {\n  let subtotal = 0, taxableSubtotal = 0;\n  for (const sku of Object.keys(CATALOG) as Sku[]) {\n    const qty = state.lines[sku] ?? 0;\n    const line = cents(CATALOG[sku].price) * qty;\n    subtotal += line;\n    if (CATALOG[sku].taxable) taxableSubtotal += line;\n  }\n  const discount = asCents((subtotal * state.discountPercent) / 100);\n  const taxableAfter = Math.round(taxableSubtotal * (1 - state.discountPercent / 100));\n  const tax = asCents(taxableAfter * taxRate);\n  return { subtotal: asCents(subtotal), discount, tax, total: asCents(subtotal - discount + tax) };\n}\n\ntype Tender = { kind: \"cash\"; given: Cents } | { kind: \"card\"; last4: string };\n\nfunction pay(total: Cents, tender: Tender): Result<string> {\n  switch (tender.kind) {\n    case \"cash\":\n      if (tender.given < total) return { ok: false, error: `cash short by ${fmt(asCents(total - tender.given))}` };\n      return { ok: true, value: `Change ${fmt(asCents(tender.given - total))}` };\n    case \"card\":\n      if (!/^\\d{4}$/.test(tender.last4)) return { ok: false, error: \"card number must be 4 digits\" };\n      return { ok: true, value: `Card ****${tender.last4} charged ${fmt(total)}` };\n  }\n}\n\n// ---- demo (don't change) ----\nconst actions: CartAction[] = [\n  { type: \"scan\", sku: \"BAR\" }, { type: \"scan\", sku: \"BAR\" }, { type: \"scan\", sku: \"BAR\" },\n  { type: \"scan\", sku: \"WTR\" }, { type: \"scan\", sku: \"WTR\" }, { type: \"scan\", sku: \"CFE\" },\n  { type: \"void\", sku: \"BAR\" }, { type: \"scan\", sku: \"BAR\" },\n  { type: \"discount\", percent: 10 }, { type: \"discount\", percent: 80 },\n];\nconst state = actions.reduce(reducer, { lines: {}, discountPercent: 0 });\nconst t = totals(state, 0.0875);\nconsole.log(`Subtotal ${fmt(t.subtotal)}`);\nconsole.log(`Discount -${fmt(t.discount)}`);\nconsole.log(`Tax ${fmt(t.tax)}`);\nconsole.log(`Total ${fmt(t.total)}`);\nfor (const tender of [{ kind: \"cash\", given: cents(20) }, { kind: \"card\", last4: \"44\" }] satisfies Tender[]) {\n  const r = pay(t.total, tender);\n  console.log(r.ok ? r.value : `Error: ${r.error}`);\n}",
"deeper": "<p>Real POS systems handle much more: per-item tax categories, jurisdiction-specific rounding rules, split tenders, refunds as negative transactions, and an audit log of every action (which a reducer gives you nearly for free: store the action list).</p>\n<p>The money math stays in integer cents end to end, rounding at defined steps; that's what makes the totals reproducible to the cent. Rounding policy (when and how: half up, banker's rounding) is a business decision worth writing down and testing.</p>\n<p>You've now used, in one program: branded types, as const + satisfies, keyof typeof, Partial and Record, discriminated unions, exhaustive switches, an immutable reducer, Result types and narrowing. That's a professional TypeScript toolkit.</p>",
"terms": [
[
"point of sale (POS)",
"The system that rings up sales and takes payment."
],
[
"tender",
"The method of payment offered, like cash or card."
],
[
"integer money",
"Storing amounts as whole cents to avoid floating-point errors."
],
[
"rounding policy",
"The rules for when and how amounts are rounded."
]
],
"mistakes": [
"Floating-point dollars instead of integer cents.",
"Mutating cart state.",
"Payment types with optional fields instead of a union."
],
"recap": [
"Brands + integer cents for money.",
"as const satisfies for catalogs.",
"Reducer + exhaustive actions for the cart.",
"Result types for payment outcomes."
],
"mac": "<p>Turn this into a real app: a Vite + TypeScript project (<code>npm create vite@latest pos -- --template vanilla-ts</code>) with buttons that dispatch scan actions and a receipt panel, plus Vitest tests for <code>totals</code> and <code>pay</code> (<code>npm i -D vitest</code>, then <code>npx vitest</code>). Deploy it to Netlify the same way as this app.</p>",
"qs": [
{
"q": "Why store money as integer cents?",
"w": "0.1 + 0.2 isn't 0.3.",
"o": [
"To avoid floating-point rounding errors",
"Cents are faster",
"JSON requires it"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Integers are exact.",
"p": 1,
"c": "console.log(0.1 + 0.2 === 0.3, 10 + 20 === 30);",
"a": "false true"
},
{
"q": "Which keyword combination checks the catalog while keeping literal types?",
"w": "Precise and checked.",
"o": [
"as const satisfies",
"as Record",
": Record"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "A card tender has last4, not given.",
"tc": 1,
"c": "type Tender = { kind: \"cash\"; given: number } | { kind: \"card\"; last4: string };\nconst t: Tender = { kind: \"card\", given: 20 };",
"a": "no"
},
{
"q": "What's printed?",
"w": "Math.round rounds half toward +∞.",
"p": 1,
"c": "console.log(Math.round(122.5), Math.round(-122.5));",
"a": "123 -122"
},
{
"q": "Which type lets a cart line map be missing some SKUs?",
"w": "Not every product is in the cart.",
"o": [
"Partial<Record<Sku, number>>",
"Record<Sku, number>",
"Sku[]"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "type A = { type: \"x\" } | { type: \"y\"; n: number };\nconst acts: A[] = [{ type: \"y\", n: 2 }, { type: \"x\" }];\nconsole.log(acts.filter((a) => a.type === \"y\").length);",
"o": [
"1",
"2"
],
"a": "1",
"why": "One y action."
},
{
"c": "const s = Object.freeze({ n: 1 });\nconsole.log(Object.isFrozen(s), s.n);",
"o": [
"true 1",
"false 1"
],
"a": "true 1",
"why": "Frozen at run time."
},
{
"c": "// @ts-expect-error\nconst x: string = 5;\nconsole.log(typeof x);",
"o": [
"number",
"string"
],
"a": "number",
"why": "The line still runs."
},
{
"c": "const Tier = { A: \"a\" } as const;\ntype Tier = (typeof Tier)[keyof typeof Tier];\nconst t: Tier = \"b\";",
"o": [
"no",
"yes"
],
"a": "no",
"why": "Only \"a\" is allowed.",
"tc": 1
},
{
"c": "const lines: Partial<Record<\"a\" | \"b\", number>> = { a: 2 };\nconsole.log((lines.a ?? 0) + (lines.b ?? 0));",
"o": [
"2",
"NaN"
],
"a": "2",
"why": "b defaults to 0."
},
{
"c": "type P = { kind: \"l\"; href: string } | { kind: \"b\"; onClick: () => void };\nfunction r(p: P) { return p.kind === \"l\" ? p.href : \"button\"; }\nconsole.log(r({ kind: \"b\", onClick: () => {} }));",
"o": [
"button",
"undefined"
],
"a": "button",
"why": "The b branch."
},
{
"c": "const priceCents = 1999;\nconst qty = 3;\nconsole.log((priceCents * qty) / 100);",
"o": [
"59.97",
"59.970000000000006"
],
"a": "59.97",
"why": "Integer math first, one division at the end."
},
{
"c": "class C<T extends object = {}> { add<K extends string>(k: K): C<T & Record<K, true>> { return new C(); } }\nconst c: C<{ a: true; b: true }> = new C().add(\"a\").add(\"b\");\nconsole.log(c instanceof C);",
"o": [
"true",
"false"
],
"a": "true",
"why": "The types line up."
},
{
"c": "const env = { PORT: \"abc\" };\nconst port = Number(env.PORT);\nconsole.log(Number.isInteger(port));",
"o": [
"false",
"true"
],
"a": "false",
"why": "NaN isn't an integer."
},
{
"c": "type Status = \"paid\" | \"refunded\";\nconst s: Status = \"pending\";",
"o": [
"no",
"yes"
],
"a": "no",
"why": "pending isn't a Status.",
"tc": 1
}
],
"bugs": [
{
"c": "type S = { items: string[] };\ntype A = { type: \"add\"; item: string };\nfunction reducer(s: S, a: A): S {\n  s.items.push(a.item);\n  return s;\n}\nconst s0: S = { items: [] };\nconst s1 = reducer(s0, { type: \"add\", item: \"x\" });\nconsole.log(s0.items.length, s1.items.length);",
"o": "0 1",
"tip": "Don't mutate: return a new state object.",
"fix": "type S = { items: string[] };\ntype A = { type: \"add\"; item: string };\nfunction reducer(s: S, a: A): S {\n  return { ...s, items: [...s.items, a.item] };\n}\nconst s0: S = { items: [] };\nconst s1 = reducer(s0, { type: \"add\", item: \"x\" });\nconsole.log(s0.items.length, s1.items.length);"
},
{
"c": "const raw: string = \"false\";\nconst debug = Boolean(raw);\nconsole.log(debug ? \"debug on\" : \"debug off\");",
"o": "debug off",
"tip": "Boolean(\"false\") is true: compare the string instead.",
"fix": "const raw: string = \"false\";\nconst debug = raw === \"true\" || raw === \"1\";\nconsole.log(debug ? \"debug on\" : \"debug off\");"
},
{
"c": "function free(subtotal: number): boolean {\n  return subtotal > 50;\n}\nconsole.log(free(50));",
"o": "true",
"tip": "\"Free at $50 or more\" means >=.",
"fix": "function free(subtotal: number): boolean {\n  return subtotal >= 50;\n}\nconsole.log(free(50));"
},
{
"c": "type R<T> = { ok: true; value: T } | { ok: false; error: string };\nfunction parse(s: string): R<number> {\n  const n = Number(s);\n  return Number.isNaN(n) ? { ok: false, error: \"nan\" } : { ok: true, value: n };\n}\nconst r = parse(\"12\");\nconsole.log(r.value + 1);",
"o": "13",
"tip": "Check r.ok before reading value.",
"fix": "type R<T> = { ok: true; value: T } | { ok: false; error: string };\nfunction parse(s: string): R<number> {\n  const n = Number(s);\n  return Number.isNaN(n) ? { ok: false, error: \"nan\" } : { ok: true, value: n };\n}\nconst r = parse(\"12\");\nconsole.log(r.ok ? r.value + 1 : r.error);"
},
{
"c": "const total = 0.1 + 0.2;\nconsole.log(total === 0.3 ? \"exact\" : \"off\");",
"o": "exact",
"tip": "Use integer cents: 10 + 20 === 30.",
"fix": "const totalCents = 10 + 20;\nconsole.log(totalCents === 30 ? \"exact\" : \"off\");"
},
{
"c": "const Size = { S: \"s\", L: \"l\" } as const;\ntype Size = keyof typeof Size;\nconst pick: Size = \"s\";\nconsole.log(pick);",
"o": "s",
"tip": "keyof gives the keys (\"S\" | \"L\"); the values need (typeof Size)[keyof typeof Size].",
"fix": "const Size = { S: \"s\", L: \"l\" } as const;\ntype Size = (typeof Size)[keyof typeof Size];\nconst pick: Size = \"s\";\nconsole.log(pick);"
},
{
"c": "type Props = { label: string; variant?: \"primary\" | \"ghost\" };\nfunction Btn({ label, variant }: Props) { return `<button class=\"${variant}\">${label}</button>`; }\nconsole.log(Btn({ label: \"Go\" }));",
"o": "<button class=\"primary\">Go</button>",
"tip": "Give variant a default of \"primary\".",
"fix": "type Props = { label: string; variant?: \"primary\" | \"ghost\" };\nfunction Btn({ label, variant = \"primary\" }: Props) { return `<button class=\"${variant}\">${label}</button>`; }\nconsole.log(Btn({ label: \"Go\" }));"
},
{
"c": "const user: { name?: string } = {};\nconsole.log(user.name!.toUpperCase());",
"o": "GUEST",
"tip": "Don't assert non-null: fall back to \"guest\".",
"fix": "const user: { name?: string } = {};\nconsole.log((user.name ?? \"guest\").toUpperCase());"
}
]
});
