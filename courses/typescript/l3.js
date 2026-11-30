/* generated from course-src/typescript/l3.txt — edit the source, not this file */
LEVELS.push({
"n": 3,
"title": "Type operators, generic types and utility types",
"blurb": "Deriving types instead of repeating them: keyof, typeof and indexed access; type-safe property access; generic types like Result<T, E>; the built-in utility types; as const and satisfies, ending with a typed settings store.",
"lessons": [
{
"t": "keyof and typeof",
"m": 14,
"b": "<p>Two operators create types from other things:</p>\n<ul><li><code>keyof T</code>: the union of T's property names. For <code>type Member = { id: number; name: string }</code>, <code>keyof Member</code> is <code>\"id\" | \"name\"</code>.</li><li><code>typeof value</code> (in a type position): the type of a JavaScript value. <code>const config = { retries: 3, url: \"/api\" }; type Config = typeof config;</code></li></ul>\n<p>Together they let types follow your data instead of duplicating it:</p>\n<pre><code>const defaults = { theme: \"dark\", fontSize: 16, sounds: true };\ntype Settings = typeof defaults;        // { theme: string; fontSize: number; sounds: boolean }\ntype SettingName = keyof Settings;      // \"theme\" | \"fontSize\" | \"sounds\"</code></pre>\n<p>Don't confuse type-level <code>typeof</code> (gives a TypeScript type, in type positions) with JavaScript's runtime <code>typeof</code> (gives a string like \"number\", in expressions). Same word, different worlds.</p>",
"ex": "const prices = { coffee: 3.5, tea: 2.75, bagel: 2.25 };\ntype Menu = typeof prices;\ntype MenuItem = keyof Menu;\nfunction priceOf(item: MenuItem): number {\n  return prices[item];\n}\nconsole.log(priceOf(\"tea\"), typeof prices);",
"task": "<p>From the <code>macros</code> object, derive <code>type Macros = typeof macros</code> and <code>type Macro = keyof Macros</code>. Write <code>caloriesFrom(m: Macro, grams: number): number</code> using <code>macros[m]</code>. Print <code>caloriesFrom(\"fat\", 20)</code>: <code>180</code>.</p>",
"st": "const macros = { protein: 4, carbs: 4, fat: 9, alcohol: 7 };\n// type Macros, type Macro, caloriesFrom",
"ck": "assert(/type\\s+Macros\\s*=\\s*typeof\\s+macros/.test(tsSrc) && /type\\s+Macro\\s*=\\s*keyof\\s+Macros/.test(tsSrc), \"Declare type Macros = typeof macros and type Macro = keyof Macros.\");\nassert(/function\\s+caloriesFrom\\s*\\(\\s*m\\s*:\\s*Macro\\s*,\\s*grams\\s*:\\s*number\\s*\\)\\s*:\\s*number/.test(tsSrc), \"Declare function caloriesFrom(m: Macro, grams: number): number.\");\nassert(out.trim() === \"180\", \"Print 180.\");",
"h": "function caloriesFrom(m: Macro, grams: number): number { return macros[m] * grams; }",
"s": "const macros = { protein: 4, carbs: 4, fat: 9, alcohol: 7 };\ntype Macros = typeof macros;\ntype Macro = keyof Macros;\nfunction caloriesFrom(m: Macro, grams: number): number {\n  return macros[m] * grams;\n}\nconsole.log(caloriesFrom(\"fat\", 20));",
"deeper": "<p>For an index signature type, keyof gives the index type: <code>keyof Record&lt;string, number&gt;</code> is <code>string | number</code>, because numeric keys are also allowed on string-indexed objects.</p>\n<p><code>keyof typeof obj</code> is such a common combination that you'll see it constantly, for example to type <code>Object.keys(obj) as (keyof typeof obj)[]</code>.</p>\n<p>\"Single source of truth\" is the design principle here: define the data once and derive types from it, so they can never drift apart.</p>",
"terms": [
[
"keyof",
"The union of a type's property names."
],
[
"typeof (type position)",
"The TypeScript type of a value."
],
[
"single source of truth",
"Defining something once and deriving the rest."
]
],
"mistakes": [
"Hand-writing a union of keys that duplicates an object.",
"Confusing type-level typeof with runtime typeof.",
"Expecting keyof to include methods from prototypes you didn't declare."
],
"recap": [
"keyof T → union of property names.",
"typeof value → that value's type.",
"keyof typeof obj → the object's keys.",
"Derive types from data."
],
"qs": [
{
"q": "What is keyof { a: number; b: string }?",
"w": "The property names.",
"o": [
"\"a\" | \"b\"",
"number | string",
"[\"a\", \"b\"]"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "url isn't a key of cfg.",
"tc": 1,
"c": "const cfg = { port: 3000, host: \"localhost\" };\ntype Key = keyof typeof cfg;\nconst k: Key = \"url\";",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Same shape.",
"tc": 1,
"c": "const cfg = { port: 3000 };\ntype Cfg = typeof cfg;\nconst other: Cfg = { port: 8080 };",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What's printed?",
"w": "m maps to 2.",
"p": 1,
"c": "const sizes = { s: 1, m: 2, l: 3 };\ntype Size = keyof typeof sizes;\nconst pick: Size = \"m\";\nconsole.log(sizes[pick]);",
"a": "2"
},
{
"q": "What does runtime typeof { a: 1 } return?",
"w": "The JavaScript string.",
"a": [
"object",
"\"object\""
]
},
{
"q": "Which principle does deriving types from data follow?",
"w": "Define once, derive the rest.",
"o": [
"Single source of truth",
"Duck typing",
"Separation of concerns"
],
"a": 0
}
]
},
{
"t": "Indexed access types",
"m": 12,
"b": "<p>An <strong>indexed access type</strong> looks up a property's type, using the same bracket syntax as JavaScript:</p>\n<pre><code>type Member = { id: number; name: string; address: { city: string; zip: string } };\ntype MemberId = Member[\"id\"];                 // number\ntype City = Member[\"address\"][\"city\"];        // string\ntype IdOrName = Member[\"id\" | \"name\"];        // number | string</code></pre>\n<p>For arrays and tuples, <code>[number]</code> gives the element type:</p>\n<pre><code>const sizes = [\"S\", \"M\", \"L\"] as const;\ntype Size = (typeof sizes)[number];           // \"S\" | \"M\" | \"L\"\ntype Order = { items: { sku: string; qty: number }[] };\ntype LineItem = Order[\"items\"][number];       // { sku: string; qty: number }</code></pre>\n<p>This lets you name pieces of a big type (often one generated from an API) without copying them.</p>",
"ex": "type ApiUser = {\n  id: string;\n  profile: { displayName: string; avatarUrl: string | null };\n  workouts: { date: string; minutes: number }[];\n};\ntype Workout = ApiUser[\"workouts\"][number];\ntype Profile = ApiUser[\"profile\"];\nconst w: Workout = { date: \"2026-11-29\", minutes: 50 };\nconst p: Profile = { displayName: \"Nigel\", avatarUrl: null };\nconsole.log(w.minutes, p.displayName);",
"task": "<p>Given <code>type Cart</code>, derive <code>type CartItem = Cart[\"items\"][number]</code> and <code>type Coupon = Cart[\"coupon\"]</code> without rewriting them. Write <code>lineTotal(item: CartItem): number</code> (price × qty) and print the sum over <code>cart.items</code> minus the coupon's <code>amount</code> if there's a coupon: <code>17</code>.</p>",
"st": "type Cart = {\n  items: { sku: string; price: number; qty: number }[];\n  coupon: { code: string; amount: number } | null;\n};\nconst cart: Cart = { items: [{ sku: \"A\", price: 4, qty: 3 }, { sku: \"B\", price: 10, qty: 1 }], coupon: { code: \"SAVE5\", amount: 5 } };",
"ck": "assert(/type\\s+CartItem\\s*=\\s*Cart\\[\\s*\"items\"\\s*\\]\\[\\s*number\\s*\\]/.test(tsSrc), \"Declare type CartItem = Cart[\\\"items\\\"][number].\");\nassert(/type\\s+Coupon\\s*=\\s*Cart\\[\\s*\"coupon\"\\s*\\]/.test(tsSrc), \"Declare type Coupon = Cart[\\\"coupon\\\"].\");\nassert(types.lineTotal === \"(item: CartItem) => number\" || types.lineTotal === \"(item: { sku: string; price: number; qty: number; }) => number\", \"lineTotal should take item: CartItem.\");\nassert(out.trim() === \"17\", \"Print 17.\");",
"h": "const subtotal = cart.items.reduce((s, i) => s + lineTotal(i), 0); console.log(subtotal - (cart.coupon?.amount ?? 0));",
"s": "type Cart = {\n  items: { sku: string; price: number; qty: number }[];\n  coupon: { code: string; amount: number } | null;\n};\nconst cart: Cart = { items: [{ sku: \"A\", price: 4, qty: 3 }, { sku: \"B\", price: 10, qty: 1 }], coupon: { code: \"SAVE5\", amount: 5 } };\ntype CartItem = Cart[\"items\"][number];\ntype Coupon = Cart[\"coupon\"];\nfunction lineTotal(item: CartItem): number {\n  return item.price * item.qty;\n}\nconst subtotal = cart.items.reduce((s, i) => s + lineTotal(i), 0);\nconsole.log(subtotal - (cart.coupon?.amount ?? 0));",
"deeper": "<p>Indexed access uses types, not values: <code>Member[key]</code> where key is a variable is an error; write <code>Member[typeof key]</code> or use a literal.</p>\n<p>Generated API types (from OpenAPI via openapi-typescript, or from GraphQL codegen) are deeply nested; indexed access types like <code>paths[\"/users\"][\"get\"][\"responses\"][200]</code> are how you pull out what you need.</p>\n<p><code>T[keyof T]</code> gives the union of all property value types, a building block for many advanced types.</p>",
"terms": [
[
"indexed access type",
"T[\"key\"]: the type of a property."
],
[
"[number]",
"The element type of an array or tuple type."
],
[
"T[keyof T]",
"The union of all property value types."
]
],
"mistakes": [
"Copying nested types instead of indexing into them.",
"Using a runtime variable inside the brackets.",
"Forgetting [number] for array element types."
],
"recap": [
"T[\"prop\"] looks up a property type.",
"Chain: T[\"a\"][\"b\"].",
"Arr[number] → element type.",
"Name pieces of large types."
],
"qs": [
{
"q": "What is { a: string; b: number }[\"b\"]?",
"w": "The type of property b.",
"o": [
"number",
"\"b\"",
"string | number"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "Tag is string.",
"tc": 1,
"c": "type T = { tags: string[] };\ntype Tag = T[\"tags\"][number];\nconst t: Tag = 5;",
"a": "no"
},
{
"q": "What is [\"x\", \"y\"] as const indexed by [number]?",
"w": "The tuple's element union.",
"o": [
"\"x\" | \"y\"",
"string",
"number"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "V is number | string.",
"tc": 1,
"c": "type U = { id: number; name: string };\ntype V = U[\"id\" | \"name\"];\nconst v: V = \"Ada\";",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What's printed?",
"w": "mid is at index 1.",
"p": 1,
"c": "const levels = [\"low\", \"mid\", \"high\"] as const;\ntype Level = (typeof levels)[number];\nconst l: Level = \"mid\";\nconsole.log(levels.indexOf(l));",
"a": "1"
},
{
"q": "Does this compile?",
"w": "nope isn't a property.",
"tc": 1,
"c": "type U = { id: number };\ntype X = U[\"nope\"];",
"a": "no"
}
]
},
{
"t": "Type-safe property access with keyof",
"m": 14,
"b": "<p>Combine generics and keyof to write functions that work with <em>any</em> property while staying exact:</p>\n<pre><code>function getProp&lt;T, K extends keyof T&gt;(obj: T, key: K): T[K] {\n  return obj[key];\n}\nconst m = { name: \"Ada\", visits: 12 };\ngetProp(m, \"visits\");   // number\ngetProp(m, \"name\");     // string\ngetProp(m, \"age\");      // error: \"age\" isn't a key</code></pre>\n<p><code>K extends keyof T</code> means \"K is one of T's keys\", and <code>T[K]</code> is the matching value type. This is how libraries type <code>pluck</code>, <code>sortBy(\"price\")</code>, form field helpers and ORM column names.</p>",
"ex": "function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {\n  return items.map((i) => i[key]);\n}\nfunction sortBy<T, K extends keyof T>(items: T[], key: K): T[] {\n  return items.toSorted((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0));\n}\nconst products = [{ name: \"Water\", price: 1.25 }, { name: \"Bars\", price: 2.5 }, { name: \"Apples\", price: 0.8 }];\nconsole.log(pluck(products, \"name\"));\nconsole.log(sortBy(products, \"price\").map((p) => p.name));",
"task": "<p>Write <code>setProp&lt;T, K extends keyof T&gt;(obj: T, key: K, value: T[K]): T</code> that returns a <em>new</em> object with that property replaced (spread). Use it to change the member's <code>plan</code> to <code>\"pro\"</code> and print the new plan and the original plan: <code>pro basic</code>.</p>",
"st": "type Member = { name: string; plan: \"basic\" | \"plus\" | \"pro\"; visits: number };\nconst member: Member = { name: \"Nigel\", plan: \"basic\", visits: 40 };\n// setProp...",
"ck": "assert(types.setProp === \"<T, K extends keyof T>(obj: T, key: K, value: T[K]) => T\", \"Declare setProp<T, K extends keyof T>(obj: T, key: K, value: T[K]): T. It's \" + types.setProp + \".\");\nassert(/\\.\\.\\.obj/.test(tsSrc), \"Return a new object with { ...obj, [key]: value }.\");\nassert(out.trim() === \"pro basic\", \"Print pro basic.\");",
"h": "return { ...obj, [key]: value };",
"s": "type Member = { name: string; plan: \"basic\" | \"plus\" | \"pro\"; visits: number };\nconst member: Member = { name: \"Nigel\", plan: \"basic\", visits: 40 };\nfunction setProp<T, K extends keyof T>(obj: T, key: K, value: T[K]): T {\n  return { ...obj, [key]: value };\n}\nconst upgraded = setProp(member, \"plan\", \"pro\");\nconsole.log(upgraded.plan, member.plan);",
"deeper": "<p>Try <code>setProp(member, \"plan\", \"gold\")</code> or <code>setProp(member, \"visits\", \"many\")</code>: both are compile errors, because <code>T[K]</code> ties the value to the key you chose.</p>\n<p>There's a subtle soundness gap: if K is inferred as a union (<code>\"plan\" | \"visits\"</code>), T[K] becomes <code>\"basic\" | ... | number</code> and a mismatched pair can slip through. Real libraries sometimes add tricks to prevent K from being a union; for everyday code it's fine.</p>\n<p>The spread with a computed key returns a type TypeScript widens slightly, which is why the return annotation <code>T</code> is useful here.</p>",
"terms": [
[
"K extends keyof T",
"K must be one of T's keys."
],
[
"T[K]",
"The value type for key K."
],
[
"computed property",
"{ [key]: value } with a dynamic key."
]
],
"mistakes": [
"Typing key as string and losing safety.",
"Returning any from generic property helpers.",
"Mutating the input object instead of copying."
],
"recap": [
"<T, K extends keyof T>(obj: T, key: K): T[K].",
"Keys and values stay linked.",
"Typos in keys become errors.",
"Return copies, not mutations."
],
"qs": [
{
"q": "Does this compile?",
"w": "b isn't a key.",
"tc": 1,
"c": "function get<T, K extends keyof T>(o: T, k: K): T[K] { return o[k]; }\nget({ a: 1 }, \"b\");",
"a": "no"
},
{
"q": "What type does v have?",
"w": "T[K] with K = \"b\".",
"c": "function get<T, K extends keyof T>(o: T, k: K): T[K] { return o[k]; }\nconst v = get({ a: 1, b: \"x\" }, \"b\");",
"o": [
"string",
"number",
"string | number"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "n must be a number.",
"tc": 1,
"c": "function set<T, K extends keyof T>(o: T, k: K, v: T[K]) { return { ...o, [k]: v }; }\nset({ n: 1 }, \"n\", \"one\");",
"a": "no"
},
{
"q": "What's printed?",
"w": "2 + 5.",
"p": 1,
"c": "const pluck = <T, K extends keyof T>(xs: T[], k: K): T[K][] => xs.map((x) => x[k]);\nconsole.log(pluck([{ q: 2 }, { q: 5 }], \"q\").reduce((a, b) => a + b, 0));",
"a": "7"
},
{
"q": "What does K extends keyof T guarantee?",
"w": "A key, not a value.",
"o": [
"K is one of T's property names",
"K is a string",
"K is a value of T"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The spread copies; the original is unchanged.",
"p": 1,
"c": "const o = { a: 1 };\nconst copy = { ...o, a: 2 };\nconsole.log(o.a, copy.a);",
"a": "1 2"
}
]
},
{
"t": "Generic types",
"m": 14,
"b": "<p>Types and interfaces can take type parameters too, describing containers and wrappers:</p>\n<pre><code>type ApiResponse&lt;T&gt; = { data: T; fetchedAt: string };\ntype Page&lt;T&gt; = { items: T[]; page: number; total: number };\ninterface Box&lt;T&gt; { value: T; map&lt;U&gt;(fn: (v: T) =&gt; U): Box&lt;U&gt; }\n\nconst r: ApiResponse&lt;string[]&gt; = { data: [\"a\"], fetchedAt: \"...\" };</code></pre>\n<p>Unlike generic functions, generic types usually need their type argument written (<code>Page&lt;Product&gt;</code>), since there's no call to infer from. Type parameters can have constraints and defaults: <code>type Page&lt;T extends object, Meta = {}&gt;</code>.</p>\n<p>Generic types are how you avoid near-duplicate types like <code>ProductPage</code>, <code>UserPage</code>, <code>OrderPage</code>: write <code>Page&lt;T&gt;</code> once.</p>",
"ex": "type Page<T> = { items: T[]; page: number; totalPages: number };\nfunction paginate<T>(all: readonly T[], page: number, size: number): Page<T> {\n  return { items: all.slice((page - 1) * size, page * size), page, totalPages: Math.ceil(all.length / size) };\n}\nconst p = paginate([\"a\", \"b\", \"c\", \"d\", \"e\"], 2, 2);\nconsole.log(p);",
"task": "<p>Declare a generic type <code>Timed&lt;T&gt; = { value: T; ms: number }</code> and a function <code>timed&lt;T&gt;(fn: () =&gt; T): Timed&lt;T&gt;</code> that runs fn and returns its value with an <code>ms</code> of <code>0</code> (use a fixed 0 so output is stable). Store <code>timed(() =&gt; [1, 2, 3].map((n) =&gt; n * n))</code> in <code>result</code> and print <code>result.value</code>.</p>",
"st": "// type Timed<T>, function timed<T>",
"ck": "assert(/type\\s+Timed\\s*<\\s*T\\s*>\\s*=/.test(tsSrc), \"Declare type Timed<T> = { value: T; ms: number }.\");\nassert(types.timed === \"<T>(fn: () => T) => Timed<T>\", \"timed should be <T>(fn: () => T): Timed<T>. It's \" + types.timed + \".\");\nassert(types.result === \"Timed<number[]>\", \"result should be Timed<number[]>. It's \" + types.result + \".\");\nassert(out.trim() === \"[ 1, 4, 9 ]\", \"Print [ 1, 4, 9 ].\");",
"h": "function timed<T>(fn: () => T): Timed<T> { return { value: fn(), ms: 0 }; }",
"s": "type Timed<T> = { value: T; ms: number };\nfunction timed<T>(fn: () => T): Timed<T> {\n  return { value: fn(), ms: 0 };\n}\nconst result = timed(() => [1, 2, 3].map((n) => n * n));\nconsole.log(result.value);",
"deeper": "<p>A real timer would use <code>performance.now()</code> before and after; this lesson fixes ms at 0 so the output is deterministic for checking.</p>\n<p>Generic types can be recursive: <code>type Tree&lt;T&gt; = { value: T; children: Tree&lt;T&gt;[] }</code> describes menus, file systems and comment threads.</p>\n<p>React's types are built from generic types: <code>useState&lt;number&gt;</code>, <code>React.FC&lt;Props&gt;</code>, <code>ChangeEvent&lt;HTMLInputElement&gt;</code>.</p>",
"terms": [
[
"generic type",
"A type with type parameters, like Page<T>."
],
[
"type argument",
"The concrete type passed: Page<Product>."
],
[
"recursive type",
"A type that refers to itself."
]
],
"mistakes": [
"Near-duplicate types instead of one generic.",
"Forgetting the type argument on a generic type annotation.",
"Over-generic types nobody can read."
],
"recap": [
"type Name<T> = ...; interface Name<T> { ... }.",
"Write type arguments where nothing infers them.",
"Constraints and defaults work like in functions.",
"Recursive generics for trees."
],
"qs": [
{
"q": "Does this compile?",
"w": "T is number.",
"tc": 1,
"c": "type Box<T> = { value: T };\nconst b: Box<number> = { value: \"1\" };",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Box needs a type argument.",
"tc": 1,
"c": "type Box<T> = { value: T };\nconst b: Box = { value: 1 };",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "The default fills in.",
"tc": 1,
"c": "type Box<T = string> = { value: T };\nconst b: Box = { value: \"x\" };",
"a": "yes"
},
{
"q": "What's printed?",
"w": "1 + 2 + 3.",
"p": 1,
"c": "type Tree<T> = { v: T; kids: Tree<T>[] };\nconst t: Tree<number> = { v: 1, kids: [{ v: 2, kids: [] }, { v: 3, kids: [] }] };\nconst sum = (n: Tree<number>): number => n.v + n.kids.reduce((s, k) => s + sum(k), 0);\nconsole.log(sum(t));",
"a": "6"
},
{
"q": "Which React hook type is generic?",
"w": "useState<number>(0).",
"o": [
"useState<T>",
"useEffect",
"useId"
],
"a": 0
},
{
"q": "Why use Page<T> instead of ProductPage and UserPage?",
"w": "No duplication.",
"o": [
"One definition serves every element type",
"It's faster at run time",
"Interfaces can't be generic"
],
"a": 0
}
]
},
{
"t": "Utility types: Partial, Required, Readonly, Pick and Omit",
"m": 16,
"b": "<p>TypeScript ships <strong>utility types</strong> that transform object types:</p>\n<table><tr><td><code>Partial&lt;T&gt;</code></td><td>every property optional: perfect for updates/patches</td></tr>\n<tr><td><code>Required&lt;T&gt;</code></td><td>every property required</td></tr>\n<tr><td><code>Readonly&lt;T&gt;</code></td><td>every property readonly</td></tr>\n<tr><td><code>Pick&lt;T, K&gt;</code></td><td>only the listed keys</td></tr>\n<tr><td><code>Omit&lt;T, K&gt;</code></td><td>everything except the listed keys</td></tr></table>\n<pre><code>type Member = { id: number; name: string; email: string; plan: \"basic\" | \"pro\" };\ntype NewMember = Omit&lt;Member, \"id\"&gt;;                 // the server assigns ids\ntype MemberPatch = Partial&lt;Omit&lt;Member, \"id\"&gt;&gt;;      // update any fields except id\ntype MemberCard = Pick&lt;Member, \"name\" | \"plan\"&gt;;     // what a list shows</code></pre>\n<p>They compose, and they stay in sync: add a field to Member and every derived type updates.</p>",
"ex": "type Member = { id: number; name: string; email: string; plan: \"basic\" | \"pro\" };\ntype MemberPatch = Partial<Omit<Member, \"id\">>;\nfunction update(m: Member, patch: MemberPatch): Member {\n  return { ...m, ...patch };\n}\nconst ada: Member = { id: 1, name: \"Ada\", email: \"ada@x.com\", plan: \"basic\" };\nconsole.log(update(ada, { plan: \"pro\" }));\ntype Card = Pick<Member, \"name\" | \"plan\">;\nconst card: Card = { name: ada.name, plan: ada.plan };\nconsole.log(card);",
"task": "<p>Given <code>Product</code>, declare <code>type NewProduct = Omit&lt;Product, \"id\" | \"createdAt\"&gt;</code>, <code>type ProductPatch = Partial&lt;NewProduct&gt;</code> and <code>type ProductRow = Pick&lt;Product, \"id\" | \"name\" | \"price\"&gt;</code>. Write <code>create(p: NewProduct): Product</code> (id 1, createdAt <code>\"2026-11-29\"</code>) and <code>patch(p: Product, changes: ProductPatch): Product</code>. Print the price after creating Oats at 3.99 and patching the price to 3.49: <code>3.49</code>.</p>",
"st": "type Product = { id: number; name: string; price: number; stock: number; createdAt: string };",
"ck": "assert(/type\\s+NewProduct\\s*=\\s*Omit\\s*<\\s*Product\\s*,\\s*(\"id\"\\s*\\|\\s*\"createdAt\"|\"createdAt\"\\s*\\|\\s*\"id\")\\s*>/.test(tsSrc), \"Declare type NewProduct = Omit<Product, \\\"id\\\" | \\\"createdAt\\\">.\");\nassert(/type\\s+ProductPatch\\s*=\\s*Partial\\s*<\\s*NewProduct\\s*>/.test(tsSrc), \"Declare type ProductPatch = Partial<NewProduct>.\");\nassert(/type\\s+ProductRow\\s*=\\s*Pick\\s*<\\s*Product\\s*,/.test(tsSrc), \"Declare type ProductRow = Pick<Product, \\\"id\\\" | \\\"name\\\" | \\\"price\\\">.\");\nassert(/function\\s+create\\s*\\(\\s*p\\s*:\\s*NewProduct\\s*\\)\\s*:\\s*Product/.test(tsSrc) && /function\\s+patch\\s*\\(\\s*p\\s*:\\s*Product\\s*,\\s*changes\\s*:\\s*ProductPatch\\s*\\)\\s*:\\s*Product/.test(tsSrc), \"Declare create(p: NewProduct): Product and patch(p: Product, changes: ProductPatch): Product.\");\nassert(out.trim() === \"3.49\", \"Print 3.49.\");",
"h": "const created = create({ name: \"Oats\", price: 3.99, stock: 10 }); console.log(patch(created, { price: 3.49 }).price);",
"s": "type Product = { id: number; name: string; price: number; stock: number; createdAt: string };\ntype NewProduct = Omit<Product, \"id\" | \"createdAt\">;\ntype ProductPatch = Partial<NewProduct>;\ntype ProductRow = Pick<Product, \"id\" | \"name\" | \"price\">;\n\nfunction create(p: NewProduct): Product {\n  return { ...p, id: 1, createdAt: \"2026-11-29\" };\n}\nfunction patch(p: Product, changes: ProductPatch): Product {\n  return { ...p, ...changes };\n}\nconst created = create({ name: \"Oats\", price: 3.99, stock: 10 });\nconsole.log(patch(created, { price: 3.49 }).price);",
"deeper": "<p>A subtlety: <code>Partial</code> allows explicitly passing <code>undefined</code> (<code>{ price: undefined }</code>), which the spread would copy over, erasing the price. The <code>exactOptionalPropertyTypes</code> flag forbids that; without it, filter out undefined values in patch functions.</p>\n<p><code>Omit</code> doesn't check that the keys exist (<code>Omit&lt;Product, \"typo\"&gt;</code> is allowed), while <code>Pick</code> does. Some teams define a stricter <code>StrictOmit&lt;T, K extends keyof T&gt;</code>.</p>\n<p>All of these are implemented with mapped types (Level 5): <code>type Partial&lt;T&gt; = { [K in keyof T]?: T[K] }</code>. You'll write your own.</p>",
"terms": [
[
"utility type",
"A built-in generic type that transforms types."
],
[
"Partial<T>",
"All properties optional."
],
[
"Pick<T, K>",
"Only keys K."
],
[
"Omit<T, K>",
"All keys except K."
],
[
"patch",
"A partial update to an object."
]
],
"mistakes": [
"Hand-writing near-copies of a type for create and update.",
"Using Omit with misspelled keys.",
"Spreading undefined from a Partial over real values."
],
"recap": [
"Partial, Required, Readonly, Pick, Omit.",
"Compose them: Partial<Omit<T, \"id\">>.",
"Derived types stay in sync.",
"They're mapped types under the hood."
],
"qs": [
{
"q": "Does this compile?",
"w": "Everything is optional.",
"tc": 1,
"c": "type U = { id: number; name: string };\nconst p: Partial<U> = {};",
"a": "yes"
},
{
"q": "Does this compile?",
"w": "id isn't part of the picked type.",
"tc": 1,
"c": "type U = { id: number; name: string };\nconst p: Pick<U, \"name\"> = { name: \"Ada\", id: 1 };",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "id becomes required.",
"tc": 1,
"c": "type U = { id?: number };\nconst r: Required<U> = {};",
"a": "no"
},
{
"q": "Which utility type removes keys?",
"w": "Omit<T, K>.",
"o": [
"Omit",
"Pick",
"Exclude"
],
"a": 0
},
{
"q": "What's printed?",
"w": "b is overridden to 5.",
"p": 1,
"c": "type U = { a: number; b: number };\nconst patch: Partial<U> = { b: 5 };\nconst u: U = { a: 1, b: 2, ...patch };\nconsole.log(u.a + u.b);",
"a": "6"
},
{
"q": "Does Omit check that the keys exist on T?",
"w": "Pick does; Omit doesn't.",
"o": [
"No",
"Yes"
],
"a": 0
}
]
},
{
"t": "Utility types for unions and functions",
"m": 14,
"b": "<p>More built-ins, for unions and functions:</p>\n<table><tr><td><code>Exclude&lt;U, X&gt;</code></td><td>remove members of a union: <code>Exclude&lt;\"a\" | \"b\" | \"c\", \"a\"&gt;</code> → <code>\"b\" | \"c\"</code></td></tr>\n<tr><td><code>Extract&lt;U, X&gt;</code></td><td>keep matching members: <code>Extract&lt;Shape, { kind: \"circle\" }&gt;</code></td></tr>\n<tr><td><code>NonNullable&lt;T&gt;</code></td><td>remove null and undefined</td></tr>\n<tr><td><code>ReturnType&lt;F&gt;</code></td><td>a function type's return type</td></tr>\n<tr><td><code>Parameters&lt;F&gt;</code></td><td>its parameters as a tuple</td></tr>\n<tr><td><code>Awaited&lt;T&gt;</code></td><td>the value a Promise resolves to</td></tr>\n<tr><td><code>Record&lt;K, V&gt;</code></td><td>object with keys K (you've used it)</td></tr></table>\n<p>The function ones shine with <code>typeof</code>: <code>ReturnType&lt;typeof loadUser&gt;</code> names a type you never had to write, and stays correct as the function changes.</p>",
"ex": "type Status = \"draft\" | \"placed\" | \"shipped\" | \"cancelled\";\ntype Active = Exclude<Status, \"draft\" | \"cancelled\">;\nconst a: Active = \"shipped\";\n\nfunction makeUser(name: string, admin = false) {\n  return { name, admin, createdAt: \"2026-11-29\" };\n}\ntype User = ReturnType<typeof makeUser>;\ntype MakeUserArgs = Parameters<typeof makeUser>;\nconst args: MakeUserArgs = [\"Ada\", true];\nconst u: User = makeUser(...args);\nconsole.log(a, u);",
"task": "<p>Given the <code>Event</code> union and the <code>loadSettings</code> function, derive: <code>type ClickEvent = Extract&lt;Event, { type: \"click\" }&gt;</code>, <code>type NonClick = Exclude&lt;Event, { type: \"click\" }&gt;</code>, and <code>type Settings = ReturnType&lt;typeof loadSettings&gt;</code>. Write <code>describeClick(e: ClickEvent): string</code> returning <code>click at X,Y</code>, and print it for <code>{ type: \"click\", x: 3, y: 4 }</code>, followed by <code>loadSettings().theme</code>.</p>",
"st": "type Event = { type: \"click\"; x: number; y: number } | { type: \"key\"; key: string } | { type: \"scroll\"; dy: number };\nfunction loadSettings() {\n  return { theme: \"dark\" as \"dark\" | \"light\", volume: 7 };\n}",
"ck": "assert(/type\\s+ClickEvent\\s*=\\s*Extract\\s*<\\s*Event\\s*,/.test(tsSrc) && /type\\s+NonClick\\s*=\\s*Exclude\\s*<\\s*Event\\s*,/.test(tsSrc), \"Declare ClickEvent with Extract and NonClick with Exclude.\");\nassert(/type\\s+Settings\\s*=\\s*ReturnType\\s*<\\s*typeof\\s+loadSettings\\s*>/.test(tsSrc), \"Declare type Settings = ReturnType<typeof loadSettings>.\");\nassert(/describeClick\\s*\\(\\s*e\\s*:\\s*ClickEvent\\s*\\)/.test(tsSrc), \"describeClick should take e: ClickEvent.\");\nassert(out.trim() === \"click at 3,4\\ndark\", \"Print click at 3,4 then dark.\");",
"h": "type ClickEvent = Extract<Event, { type: \"click\" }>;",
"s": "type Event = { type: \"click\"; x: number; y: number } | { type: \"key\"; key: string } | { type: \"scroll\"; dy: number };\nfunction loadSettings() {\n  return { theme: \"dark\" as \"dark\" | \"light\", volume: 7 };\n}\ntype ClickEvent = Extract<Event, { type: \"click\" }>;\ntype NonClick = Exclude<Event, { type: \"click\" }>;\ntype Settings = ReturnType<typeof loadSettings>;\nfunction describeClick(e: ClickEvent): string {\n  return `click at ${e.x},${e.y}`;\n}\nconsole.log(describeClick({ type: \"click\", x: 3, y: 4 }));\nconst s: Settings = loadSettings();\nconsole.log(s.theme);",
"deeper": "<p>The starter's <code>\"dark\" as \"dark\" | \"light\"</code> widens a literal to a union, one of the legitimate uses of <code>as</code> (it's checked: \"dark\" must fit). <code>satisfies</code> (later this level) is often cleaner.</p>\n<p>Exclude and Extract are <strong>distributive conditional types</strong>: <code>Exclude&lt;U, X&gt; = U extends X ? never : U</code>, applied to each union member separately. You'll write them yourself in Level 5.</p>\n<p>Other built-ins worth knowing: <code>InstanceType</code>, <code>ConstructorParameters</code>, <code>ThisParameterType</code>, <code>NoInfer</code> (TS 5.4, blocks inference from a parameter), and the string ones <code>Uppercase</code>, <code>Lowercase</code>, <code>Capitalize</code>, <code>Uncapitalize</code>.</p>",
"terms": [
[
"Exclude<U, X>",
"Removes union members assignable to X."
],
[
"Extract<U, X>",
"Keeps union members assignable to X."
],
[
"NonNullable<T>",
"Removes null and undefined."
],
[
"ReturnType<F>",
"The return type of function type F."
],
[
"Parameters<F>",
"The parameter types of F as a tuple."
]
],
"mistakes": [
"Confusing Omit (object keys) with Exclude (union members).",
"Writing ReturnType<loadSettings> without typeof.",
"Hand-copying a function's return shape."
],
"recap": [
"Exclude/Extract filter unions.",
"NonNullable strips null and undefined.",
"ReturnType/Parameters with typeof fn.",
"Awaited unwraps promises."
],
"qs": [
{
"q": "What is Exclude<\"a\" | \"b\" | \"c\", \"b\">?",
"w": "b is removed.",
"o": [
"\"a\" | \"c\"",
"\"b\"",
"never"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "f is a value; use typeof f.",
"tc": 1,
"c": "function f() { return { ok: true, n: 1 }; }\ntype R = ReturnType<f>;",
"a": "no"
},
{
"q": "What is NonNullable<string | null | undefined>?",
"w": "null and undefined removed.",
"a": "string"
},
{
"q": "Does this compile?",
"w": "A is the \"a\" member.",
"tc": 1,
"c": "type S = { k: \"a\"; x: number } | { k: \"b\"; y: string };\ntype A = Extract<S, { k: \"a\" }>;\nconst a: A = { k: \"a\", x: 1 };",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What is Awaited<Promise<number[]>>?",
"w": "The resolved value.",
"o": [
"number[]",
"Promise<number[]>",
"number"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A tuple of the parameters.",
"p": 1,
"c": "function add(a: number, b: number) { return a + b; }\nconst args: Parameters<typeof add> = [2, 3];\nconsole.log(add(...args));",
"a": "5"
}
]
},
{
"t": "as const and deriving types from values",
"m": 14,
"b": "<p><code>as const</code> makes a value as specific as possible: literal types instead of string/number, and readonly everywhere (deeply):</p>\n<pre><code>const ROLES = [\"member\", \"trainer\", \"admin\"] as const;\n// readonly [\"member\", \"trainer\", \"admin\"]\ntype Role = (typeof ROLES)[number];   // \"member\" | \"trainer\" | \"admin\"</code></pre>\n<p>This is the idiomatic way to keep a runtime list and a type in sync: the array drives dropdowns and validation at run time; the derived type checks the code. Add a role in one place and both update.</p>\n<p>It works for objects too, giving an enum-like constant:</p>\n<pre><code>const STATUS = { Draft: \"draft\", Live: \"live\", Archived: \"archived\" } as const;\ntype Status = (typeof STATUS)[keyof typeof STATUS];   // \"draft\" | \"live\" | \"archived\"</code></pre>\n<p>A runtime validator follows naturally: <code>function isRole(x: string): x is Role { return (ROLES as readonly string[]).includes(x); }</code>.</p>",
"ex": "const SIZES = [\"S\", \"M\", \"L\", \"XL\"] as const;\ntype Size = (typeof SIZES)[number];\nfunction isSize(x: string): x is Size {\n  return (SIZES as readonly string[]).includes(x);\n}\nfor (const input of [\"M\", \"XXL\"]) {\n  console.log(input, isSize(input) ? \"valid\" : `invalid (choose ${SIZES.join(\"/\")})`);\n}",
"task": "<p>Declare <code>const DAYS = [\"mon\", \"tue\", \"wed\", \"thu\", \"fri\", \"sat\", \"sun\"] as const</code> and derive <code>type Day = (typeof DAYS)[number]</code>. Write <code>isDay(x: string): x is Day</code>. Then for the inputs, print each valid day uppercased, skipping invalid ones: <code>MON</code> then <code>FRI</code>.</p>",
"st": "const inputs = [\"mon\", \"funday\", \"fri\"];",
"ck": "assert(/as\\s+const/.test(tsSrc) && types.DAYS === 'readonly [\"mon\", \"tue\", \"wed\", \"thu\", \"fri\", \"sat\", \"sun\"]', \"Declare DAYS with as const.\");\nassert(/type\\s+Day\\s*=\\s*\\(\\s*typeof\\s+DAYS\\s*\\)\\s*\\[\\s*number\\s*\\]/.test(tsSrc), \"Derive type Day = (typeof DAYS)[number].\");\nassert(/isDay\\s*\\(\\s*x\\s*:\\s*string\\s*\\)\\s*:\\s*x\\s+is\\s+Day/.test(tsSrc), \"Declare isDay(x: string): x is Day.\");\nassert(out.trim() === \"MON\\nFRI\", \"Print MON then FRI.\");",
"h": "for (const i of inputs) if (isDay(i)) console.log(i.toUpperCase());",
"s": "const inputs = [\"mon\", \"funday\", \"fri\"];\nconst DAYS = [\"mon\", \"tue\", \"wed\", \"thu\", \"fri\", \"sat\", \"sun\"] as const;\ntype Day = (typeof DAYS)[number];\nfunction isDay(x: string): x is Day {\n  return (DAYS as readonly string[]).includes(x);\n}\nfor (const i of inputs) if (isDay(i)) console.log(i.toUpperCase());",
"deeper": "<p>Why <code>(DAYS as readonly string[]).includes(x)</code>? <code>includes</code> on a tuple of literals only accepts those literals as arguments, so passing a general string is an error. Widening the array for the check is a safe, common workaround (or use <code>DAYS.some(d =&gt; d === x)</code>).</p>\n<p>This pattern replaces TypeScript enums in many codebases (Level 4 compares them). The TypeScript 5.0 <code>const</code> type parameter brings as const inference to generic functions.</p>\n<p>as const also prevents accidental mutation: <code>DAYS.push(\"funday\")</code> is a compile error.</p>",
"terms": [
[
"as const",
"Infers literal, deeply readonly types for a value."
],
[
"const assertion",
"Another name for as const."
],
[
"derived union",
"A union type computed from a constant array or object."
]
],
"mistakes": [
"Maintaining a union type and a separate array of the same values.",
"Calling includes with a general string on a literal tuple.",
"Forgetting as const, so the array is just string[]."
],
"recap": [
"as const → literals + readonly.",
"(typeof ARR)[number] → union of elements.",
"(typeof OBJ)[keyof typeof OBJ] → union of values.",
"One source for runtime list and type."
],
"qs": [
{
"q": "What type does x have?",
"w": "A readonly tuple of literals.",
"c": "const x = [\"a\", \"b\"] as const;",
"o": [
"readonly [\"a\", \"b\"]",
"string[]",
"(\"a\" | \"b\")[]"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "as const arrays are readonly.",
"tc": 1,
"c": "const C = [\"red\", \"green\"] as const;\nC.push(\"blue\");",
"a": "no"
},
{
"q": "Does this compile?",
"w": "blue isn't in the list.",
"tc": 1,
"c": "const C = [\"red\", \"green\"] as const;\ntype Color = (typeof C)[number];\nconst c: Color = \"blue\";",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "16 / 2.",
"p": 1,
"c": "const M = { small: 8, large: 16 } as const;\ntype Size = keyof typeof M;\nconst s: Size = \"large\";\nconsole.log(M[s] / 2);",
"a": "8"
},
{
"q": "What type does v have?",
"w": "The literal is kept.",
"c": "const cfg = { mode: \"fast\" } as const;\nconst v = cfg.mode;",
"a": "\"fast\""
},
{
"q": "Why derive the union from the array?",
"w": "Single source of truth.",
"o": [
"So the runtime list and the type can't drift apart",
"Arrays are faster than unions",
"Unions can't be written by hand"
],
"a": 0
}
]
},
{
"t": "satisfies",
"m": 12,
"b": "<p>Annotations check a value <em>and</em> replace its inferred type with the annotation. Sometimes you want the check but to keep the precise type. That's <code>satisfies</code> (TypeScript 4.9):</p>\n<pre><code>type Theme = Record&lt;\"bg\" | \"text\" | \"accent\", string&gt;;\n\nconst a: Theme = { bg: \"#fff\", text: \"#111\", accent: \"teal\" };\na.accent.toUpperCase();      // fine, but type is just Theme\n\nconst routes = {\n  home: \"/\",\n  profile: (id: string) =&gt; `/u/${id}`,\n} satisfies Record&lt;string, string | ((id: string) =&gt; string)&gt;;\nroutes.profile(\"ada\");       // OK: TypeScript still knows profile is a function\nroutes.home.toUpperCase();   // OK: and home is a string</code></pre>\n<p>With an annotation, <code>routes.profile</code> would be <code>string | function</code> and need narrowing. <code>satisfies</code> also catches missing or misspelled keys, and combines with as const: <code>{...} as const satisfies Config</code>.</p>",
"ex": "type Macro = \"protein\" | \"carbs\" | \"fat\";\nconst targets = { protein: 180, carbs: 220, fat: 70 } satisfies Record<Macro, number>;\nconst kcal = targets.protein * 4 + targets.carbs * 4 + targets.fat * 9;\nconsole.log(kcal);\nconst palette = { primary: \"#1f6f5c\", warning: [255, 165, 0] } satisfies Record<string, string | number[]>;\nconsole.log(palette.primary.toUpperCase(), palette.warning.join(\",\"));",
"task": "<p>Replace the annotation with <code>satisfies</code> so <code>config.retries</code> stays a <code>number</code> and <code>config.endpoints</code> keeps its exact keys. Then print <code>config.retries * 2</code> and <code>config.endpoints.orders</code>: <code>6</code> then <code>/api/orders</code>.</p>",
"st": "type Config = { retries: number | string; endpoints: Record<string, string> };\nconst config: Config = { retries: 3, endpoints: { users: \"/api/users\", orders: \"/api/orders\" } };\nconsole.log(config.retries * 2);\nconsole.log(config.endpoints.orders);",
"ck": "assert(/\\}\\s*satisfies\\s+Config/.test(tsSrc) && !/config\\s*:\\s*Config/.test(tsSrc), \"Use satisfies Config instead of the : Config annotation.\");\nassert(/retries: number/.test(types.config) && /orders: string/.test(types.config), \"config should keep retries: number and its endpoint keys. It's \" + types.config + \".\");\nassert(out.trim() === \"6\\n/api/orders\", \"Print 6 then /api/orders.\");",
"h": "const config = { retries: 3, endpoints: { ... } } satisfies Config;",
"s": "type Config = { retries: number | string; endpoints: Record<string, string> };\nconst config = { retries: 3, endpoints: { users: \"/api/users\", orders: \"/api/orders\" } } satisfies Config;\nconsole.log(config.retries * 2);\nconsole.log(config.endpoints.orders);",
"deeper": "<p>Rule of thumb: annotate when you want the variable to <em>be</em> the wider type (so it can be reassigned to other valid values); use satisfies for constants you want checked but precisely typed, like config objects, lookup tables and route maps.</p>\n<p><code>satisfies</code> is erased like everything else; it's purely a compile-time check.</p>\n<p>It also makes excess-property and missing-key errors appear at the definition rather than at some later use.</p>",
"terms": [
[
"satisfies",
"Checks a value against a type without changing its inferred type."
],
[
"annotation",
": T, which checks and also sets the type to T."
],
[
"type widening",
"Replacing a precise inferred type with a broader declared one."
]
],
"mistakes": [
"Annotating constants and then needing casts to use specific properties.",
"Using as instead of satisfies (as doesn't check completeness).",
"Expecting satisfies to widen the type."
],
"recap": [
"value satisfies T: checked, precise.",
": T annotation: checked, widened to T.",
"Great for config and lookup tables.",
"Works with as const."
],
"qs": [
{
"q": "Does this compile?",
"w": "b is missing.",
"tc": 1,
"c": "const c = { a: 1 } satisfies { a: number; b: number };",
"a": "no"
},
{
"q": "Does this compile?",
"w": "c.n is still number.",
"tc": 1,
"c": "const c = { n: 5 } satisfies { n: number | string };\nconsole.log(c.n.toFixed(1));",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "The annotation widened n.",
"tc": 1,
"c": "const c: { n: number | string } = { n: 5 };\nconsole.log(c.n.toFixed(1));",
"a": "no"
},
{
"q": "What's printed?",
"w": "Precise and checked.",
"p": 1,
"c": "const m = { x: 2, y: 3 } satisfies Record<string, number>;\nconsole.log(m.x * m.y);",
"a": "6"
},
{
"q": "Which checks a value but keeps its inferred type?",
"w": "Introduced in 4.9.",
"o": [
"satisfies",
"as",
"a : T annotation"
],
"a": 0
},
{
"q": "Does satisfies exist at run time?",
"w": "Erased.",
"o": [
"No",
"Yes"
],
"a": 0
}
]
},
{
"t": "Result types: errors as values",
"m": 14,
"b": "<p>Exceptions are invisible in TypeScript's types: a function that throws looks the same as one that doesn't, and <code>catch (e)</code> gives <code>unknown</code>. A popular alternative for <em>expected</em> failures (validation, parsing, \"not found\") is returning a <strong>Result</strong>, a generic discriminated union:</p>\n<pre><code>type Result&lt;T, E = string&gt; =\n  | { ok: true; value: T }\n  | { ok: false; error: E };\n\nfunction parseQty(input: string): Result&lt;number&gt; {\n  const n = Number(input);\n  if (!Number.isInteger(n) || n &lt; 1) return { ok: false, error: `\"${input}\" isn't a quantity` };\n  return { ok: true, value: n };\n}</code></pre>\n<p>Callers <em>must</em> check <code>ok</code> before reading <code>value</code>, and the possible failure is part of the signature. Keep exceptions for unexpected situations (bugs, a crashed network); use Results for outcomes you plan to handle. Rust, Swift and Go build this idea into the language.</p>",
"ex": "type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };\nconst ok = <T,>(value: T): Result<T, never> => ({ ok: true, value });\nconst err = <E,>(error: E): Result<never, E> => ({ ok: false, error });\n\nfunction parsePercent(s: string): Result<number> {\n  const n = parseFloat(s);\n  if (Number.isNaN(n)) return err(`not a number: ${s}`);\n  if (n < 0 || n > 100) return err(`out of range: ${n}`);\n  return ok(n / 100);\n}\nfor (const s of [\"25\", \"abc\", \"140\"]) {\n  const r = parsePercent(s);\n  console.log(r.ok ? r.value : `Error: ${r.error}`);\n}",
"task": "<p>Declare <code>type Result&lt;T, E = string&gt;</code> as above. Write <code>parseSku(s: string): Result&lt;{ prefix: string; num: number }&gt;</code>: valid SKUs look like <code>AB-123</code> (two capital letters, a dash, digits; use <code>/^([A-Z]{2})-(\\d+)$/</code>). Print each input's result: <code>AB:123</code> for valid ones, <code>Error: bad SKU x</code> otherwise, for <code>[\"AB-123\", \"x\", \"QZ-7\"]</code>.</p>",
"st": "// type Result<T, E = string>, parseSku",
"ck": "assert(/type\\s+Result\\s*<\\s*T\\s*,\\s*E\\s*=\\s*string\\s*>/.test(tsSrc), \"Declare type Result<T, E = string>.\");\nassert(/parseSku\\s*\\(\\s*s\\s*:\\s*string\\s*\\)\\s*:\\s*Result\\s*<\\s*\\{\\s*prefix\\s*:\\s*string\\s*[;,]\\s*num\\s*:\\s*number\\s*;?\\s*\\}\\s*>/.test(tsSrc), \"Declare parseSku(s: string): Result<{ prefix: string; num: number }>.\");\nassert(!/\\bthrow\\b/.test(tsSrc), \"Return errors as values instead of throwing.\");\nassert(out.trim() === \"AB:123\\nError: bad SKU x\\nQZ:7\", \"Print AB:123, Error: bad SKU x, QZ:7.\");",
"h": "const m = s.match(/^([A-Z]{2})-(\\d+)$/); if (!m) return { ok: false, error: `bad SKU ${s}` }; return { ok: true, value: { prefix: m[1], num: Number(m[2]) } };",
"s": "type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };\n\nfunction parseSku(s: string): Result<{ prefix: string; num: number }> {\n  const m = s.match(/^([A-Z]{2})-(\\d+)$/);\n  if (!m) return { ok: false, error: `bad SKU ${s}` };\n  return { ok: true, value: { prefix: m[1], num: Number(m[2]) } };\n}\n\nfor (const s of [\"AB-123\", \"x\", \"QZ-7\"]) {\n  const r = parseSku(s);\n  console.log(r.ok ? `${r.value.prefix}:${r.value.num}` : `Error: ${r.error}`);\n}",
"deeper": "<p>The example's helpers return <code>Result&lt;T, never&gt;</code> and <code>Result&lt;never, E&gt;</code>; since never is assignable to everything, those fit any Result. That's a neat use of never.</p>\n<p>Libraries: neverthrow and Effect provide Result types with chaining (<code>map</code>, <code>andThen</code>). Zod's <code>safeParse</code> returns exactly this shape: <code>{ success: true, data } | { success: false, error }</code>.</p>\n<p>Error types can themselves be discriminated unions: <code>Result&lt;User, { kind: \"not_found\" } | { kind: \"forbidden\" }&gt;</code>, so callers can handle each failure differently, exhaustively.</p>",
"terms": [
[
"Result type",
"A union representing success with a value or failure with an error."
],
[
"errors as values",
"Returning failures instead of throwing them."
],
[
"expected failure",
"A failure you plan to handle, like invalid input."
]
],
"mistakes": [
"Throwing for ordinary validation failures.",
"Reading value without checking ok.",
"Using a single string error when callers need to distinguish causes."
],
"recap": [
"Result<T, E> = { ok: true; value } | { ok: false; error }.",
"Failure is part of the signature.",
"Callers must narrow on ok.",
"Exceptions for the unexpected."
],
"qs": [
{
"q": "Does this compile?",
"w": "Check ok first.",
"tc": 1,
"c": "type R = { ok: true; value: number } | { ok: false; error: string };\nfunction f(r: R) { return r.value * 2; }",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Only successes are summed.",
"p": 1,
"c": "type R<T> = { ok: true; value: T } | { ok: false; error: string };\nconst rs: R<number>[] = [{ ok: true, value: 2 }, { ok: false, error: \"x\" }, { ok: true, value: 3 }];\nconsole.log(rs.reduce((s, r) => (r.ok ? s + r.value : s), 0));",
"a": "5"
},
{
"q": "Which Zod method returns a result-like object?",
"w": "{ success, data | error }.",
"a": "safeParse"
},
{
"q": "When are exceptions still the right choice?",
"w": "Results for expected failures.",
"o": [
"Unexpected failures like bugs or crashes",
"Every validation error",
"Never"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "A failure has error, not value.",
"tc": 1,
"c": "type R<T> = { ok: true; value: T } | { ok: false; error: string };\nconst r: R<string> = { ok: false, value: \"x\" };",
"a": "no"
},
{
"q": "What does E = string in Result<T, E = string> mean?",
"w": "A default type parameter.",
"o": [
"E defaults to string if not given",
"E must be a string",
"E is always string"
],
"a": 0
}
]
},
{
"t": "Level project: a typed settings store",
"m": 35,
"project": true,
"b": "<p>Build a small, type-safe settings store like the one behind this app's Settings screen. Requirements (no <code>any</code>, no <code>as</code> except <code>as const</code>):</p>\n<ul><li><code>const THEMES = [\"light\", \"dark\", \"system\"] as const</code> and <code>type Theme = (typeof THEMES)[number]</code>.</li><li><code>const defaults = { theme: \"system\", fontSize: 16, sounds: true, dailyGoal: 2 } satisfies Settings</code>, where <code>type Settings = { theme: Theme; fontSize: number; sounds: boolean; dailyGoal: number }</code>.</li><li><code>createStore(initial: Settings)</code> returning an object with:<ul><li><code>get&lt;K extends keyof Settings&gt;(key: K): Settings[K]</code></li><li><code>set&lt;K extends keyof Settings&gt;(key: K, value: Settings[K]): void</code></li><li><code>update(patch: Partial&lt;Settings&gt;): void</code></li><li><code>snapshot(): Readonly&lt;Settings&gt;</code> (a copy)</li></ul></li><li><code>parseTheme(input: string): Result&lt;Theme&gt;</code> (with your Result type) for validating user input.</li></ul>\n<p>The demo must print:</p>\n<pre><code>system 16\ndark 18\nError: unknown theme \"neon\"\n{ theme: 'dark', fontSize: 18, sounds: false, dailyGoal: 3 }</code></pre>",
"ex": "function counter(start: number) {\n  let n = start;\n  return { inc: () => ++n, get: () => n };\n}\nconst c = counter(5);\nc.inc();\nconsole.log(c.get());",
"task": "<p>Implement the store above the demo.</p>",
"st": "// THEMES, Theme, Settings, defaults, Result, createStore, parseTheme\n\n\n// ---- demo (don't change) ----\nconst store = createStore(defaults);\nconsole.log(store.get(\"theme\"), store.get(\"fontSize\"));\nstore.set(\"theme\", \"dark\");\nstore.update({ fontSize: 18 });\nconsole.log(store.get(\"theme\"), store.get(\"fontSize\"));\nconst parsed = parseTheme(\"neon\");\nconsole.log(parsed.ok ? parsed.value : `Error: ${parsed.error}`);\nstore.update({ sounds: false, dailyGoal: 3 });\nconsole.log(store.snapshot());",
"ck": "assert(!/\\bany\\b/.test(tsSrc) && !/\\bas\\s+(?!const)/.test(tsSrc), \"No any, and no as except as const.\");\nassert(types.THEMES === 'readonly [\"light\", \"dark\", \"system\"]' && /type\\s+Theme\\s*=\\s*\\(\\s*typeof\\s+THEMES\\s*\\)\\s*\\[\\s*number\\s*\\]/.test(tsSrc), \"Declare THEMES as const and derive Theme from it.\");\nassert(/\\}\\s*satisfies\\s+Settings/.test(tsSrc), \"Declare defaults with satisfies Settings.\");\nassert(/get\\s*<\\s*K\\s+extends\\s+keyof\\s+Settings\\s*>\\s*\\(\\s*key\\s*:\\s*K\\s*\\)\\s*:\\s*Settings\\s*\\[\\s*K\\s*\\]/.test(tsSrc), \"Declare get<K extends keyof Settings>(key: K): Settings[K].\");\nassert(/set\\s*<\\s*K\\s+extends\\s+keyof\\s+Settings\\s*>\\s*\\(\\s*key\\s*:\\s*K\\s*,\\s*value\\s*:\\s*Settings\\s*\\[\\s*K\\s*\\]\\s*\\)/.test(tsSrc), \"Declare set<K extends keyof Settings>(key: K, value: Settings[K]).\");\nassert(/update\\s*\\(\\s*patch\\s*:\\s*Partial\\s*<\\s*Settings\\s*>\\s*\\)/.test(tsSrc) && /snapshot\\s*\\(\\s*\\)\\s*:\\s*Readonly\\s*<\\s*Settings\\s*>/.test(tsSrc), \"Declare update(patch: Partial<Settings>) and snapshot(): Readonly<Settings>.\");\nassert(/parseTheme\\s*\\(\\s*input\\s*:\\s*string\\s*\\)\\s*:\\s*Result\\s*<\\s*Theme\\s*>/.test(tsSrc), \"Declare parseTheme(input: string): Result<Theme>.\");\nassert(out.trim() === \"system 16\\ndark 18\\nError: unknown theme \\\"neon\\\"\\n{ theme: 'dark', fontSize: 18, sounds: false, dailyGoal: 3 }\", \"Check the demo output.\");",
"h": "function createStore(initial: Settings) { let state: Settings = { ...initial }; return { get<K extends keyof Settings>(key: K): Settings[K] { return state[key]; }, ... }; }",
"s": "const THEMES = [\"light\", \"dark\", \"system\"] as const;\ntype Theme = (typeof THEMES)[number];\ntype Settings = { theme: Theme; fontSize: number; sounds: boolean; dailyGoal: number };\ntype Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };\n\nconst defaults = { theme: \"system\", fontSize: 16, sounds: true, dailyGoal: 2 } satisfies Settings;\n\nfunction createStore(initial: Settings) {\n  let state: Settings = { ...initial };\n  return {\n    get<K extends keyof Settings>(key: K): Settings[K] {\n      return state[key];\n    },\n    set<K extends keyof Settings>(key: K, value: Settings[K]): void {\n      state = { ...state, [key]: value };\n    },\n    update(patch: Partial<Settings>): void {\n      state = { ...state, ...patch };\n    },\n    snapshot(): Readonly<Settings> {\n      return { ...state };\n    },\n  };\n}\n\nfunction isTheme(x: string): x is Theme {\n  return THEMES.some((t) => t === x);\n}\nfunction parseTheme(input: string): Result<Theme> {\n  return isTheme(input) ? { ok: true, value: input } : { ok: false, error: `unknown theme \"${input}\"` };\n}\n\n// ---- demo (don't change) ----\nconst store = createStore(defaults);\nconsole.log(store.get(\"theme\"), store.get(\"fontSize\"));\nstore.set(\"theme\", \"dark\");\nstore.update({ fontSize: 18 });\nconsole.log(store.get(\"theme\"), store.get(\"fontSize\"));\nconst parsed = parseTheme(\"neon\");\nconsole.log(parsed.ok ? parsed.value : `Error: ${parsed.error}`);\nstore.update({ sounds: false, dailyGoal: 3 });\nconsole.log(store.snapshot());",
"deeper": "<p>Try <code>store.set(\"fontSize\", \"big\")</code> or <code>store.get(\"colour\")</code>: both fail to compile. That's the payoff of K extends keyof T: the store's API is exactly as wide as the Settings type, and adding a setting updates every method automatically.</p>\n<p>This app's real settings are saved to localStorage and synced; adding a <code>subscribe(listener)</code> method (a typed observer) is the next step, and it's how state libraries like Zustand are typed.</p>\n<p><code>createStore</code>'s return type is inferred from the object literal; <code>ReturnType&lt;typeof createStore&gt;</code> names it if other code needs it.</p>",
"terms": [
[
"store",
"An object that holds state and exposes typed operations on it."
],
[
"closure",
"A function keeping access to variables from where it was created."
],
[
"keyof-driven API",
"Methods whose valid keys come from a type."
]
],
"mistakes": [
"Typing get/set with key: string and value: unknown.",
"Returning the live state object from snapshot.",
"Duplicating the theme list in the type and the validator."
],
"recap": [
"as const + (typeof X)[number] for options.",
"satisfies for checked defaults.",
"K extends keyof T for get/set.",
"Partial for updates; Readonly for snapshots."
],
"mac": "<p>Persist the store: in a browser page, load <code>JSON.parse(localStorage.getItem(\"settings\") ?? \"null\")</code> on start (validate it: it's unknown!) and save in <code>set</code>/<code>update</code>. Run it with Vite (<code>npm create vite@latest</code>, pick Vanilla + TypeScript) to see it in Safari.</p>",
"qs": [
{
"q": "Does this compile with the store?",
"w": "m isn't a setting.",
"tc": 1,
"c": "type S = { n: number };\nfunction get<K extends keyof S>(k: K): S[K] { return { n: 1 }[k]; }\nget(\"m\");",
"a": "no"
},
{
"q": "What's printed?",
"w": "b is patched.",
"p": 1,
"c": "let state = { a: 1, b: 2 };\nstate = { ...state, ...{ b: 5 } };\nconsole.log(state.a + state.b);",
"a": "6"
},
{
"q": "Why does snapshot return a copy?",
"w": "Readonly is compile-time only.",
"o": [
"So callers can't change the store's internal state",
"Copies are faster",
"Readonly requires it"
],
"a": 0
},
{
"q": "Which utility type types the update patch?",
"w": "Any subset of settings.",
"a": [
"Partial<Settings>",
"Partial"
]
},
{
"q": "Which operator checks defaults against Settings without widening theme?",
"w": "Keeps \"system\" as a literal.",
"o": [
"satisfies",
"as",
"typeof"
],
"a": 0
},
{
"q": "What type does Settings[\"theme\"] resolve to?",
"w": "Derived from THEMES.",
"o": [
"\"light\" | \"dark\" | \"system\"",
"string",
"Theme[]"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "const o = { a: 1, b: \"x\" };\ntype K = keyof typeof o;\nconst keys: K[] = [\"a\", \"b\"];\nconsole.log(keys.length);",
"o": [
"2",
"1"
],
"a": "2",
"why": "Two keys."
},
{
"c": "type T = { a: number };\nconst t: Readonly<T> = { a: 1 };\nt.a++;",
"o": [
"no",
"yes"
],
"a": "no",
"why": "a is readonly.",
"tc": 1
},
{
"c": "const xs = [1, 2, 3] as const;\ntype X = (typeof xs)[number];\nconst v: X = 2;\nconsole.log(xs.includes(v));",
"o": [
"true",
"false"
],
"a": "true",
"why": "2 is in the list."
},
{
"c": "type P = Partial<{ a: number; b: number }>;\nconst p: P = { b: 3 };\nconsole.log(p.a ?? 0, p.b ?? 0);",
"o": [
"0 3",
"undefined 3"
],
"a": "0 3",
"why": "?? fills a."
},
{
"c": "type U = \"x\" | \"y\" | \"z\";\nconst v: Exclude<U, \"x\"> = \"x\";",
"o": [
"no",
"yes"
],
"a": "no",
"why": "x was excluded.",
"tc": 1
},
{
"c": "function f() { return [1, \"a\"] as const; }\ntype R = ReturnType<typeof f>;\nconst r: R = [1, \"a\"];\nconsole.log(r[1]);",
"o": [
"a",
"1"
],
"a": "a",
"why": "The readonly tuple's second element."
},
{
"c": "const cfg = { n: 2 } satisfies { n: number };\nconsole.log(cfg.n ** 3);",
"o": [
"8",
"6"
],
"a": "8",
"why": "2 cubed."
},
{
"c": "type Box<T> = { v: T };\nconst b: Box<string[]> = { v: [\"a\", \"b\"] };\nconsole.log(b.v.map((s) => s.toUpperCase()).join(\"\"));",
"o": [
"AB",
"ab"
],
"a": "AB",
"why": "v is string[]."
},
{
"c": "type M = { a: number; b: string };\ntype V = M[keyof M];\nconst v: V = true;",
"o": [
"no",
"yes"
],
"a": "no",
"why": "V is number | string.",
"tc": 1
},
{
"c": "type R<T> = { ok: true; v: T } | { ok: false };\nconst r: R<number> = { ok: false };\nconsole.log(\"v\" in r);",
"o": [
"false",
"true"
],
"a": "false",
"why": "No v on the failure."
}
],
"bugs": [
{
"c": "const ROLES = [\"member\", \"admin\"];\ntype Role = (typeof ROLES)[number];\nconst r: Role = \"owner\";\nconsole.log(r);",
"o": "admin",
"tip": "Without as const, Role is just string. Add as const and use a valid role (\"admin\").",
"fix": "const ROLES = [\"member\", \"admin\"] as const;\ntype Role = (typeof ROLES)[number];\nconst r: Role = \"admin\";\nconsole.log(r);"
},
{
"c": "type User = { id: number; name: string };\ntype NewUser = Pick<User, \"id\">;\nconst u: NewUser = { name: \"Ada\" };\nconsole.log(u.name);",
"o": "Ada",
"tip": "A new user shouldn't need an id: use Omit<User, \"id\">.",
"fix": "type User = { id: number; name: string };\ntype NewUser = Omit<User, \"id\">;\nconst u: NewUser = { name: \"Ada\" };\nconsole.log(u.name);"
},
{
"c": "function get<T, K>(obj: T, key: K) {\n  return obj[key];\n}\nconsole.log(get({ a: 5 }, \"a\"));",
"o": "5",
"tip": "K must be constrained to keyof T.",
"fix": "function get<T, K extends keyof T>(obj: T, key: K) {\n  return obj[key];\n}\nconsole.log(get({ a: 5 }, \"a\"));"
},
{
"c": "const limits: Record<string, number> = { daily: 3, weekly: 15 };\nconsole.log(limits.monthly.toFixed(0));",
"o": "15",
"tip": "Use satisfies so only real keys are allowed, and read weekly.",
"fix": "const limits = { daily: 3, weekly: 15 } satisfies Record<string, number>;\nconsole.log(limits.weekly.toFixed(0));"
},
{
"c": "function load() { return { version: 2, items: [\"a\"] }; }\ntype Data = ReturnType<load>;\nconst d: Data = load();\nconsole.log(d.version);",
"o": "2",
"tip": "ReturnType needs typeof for a function value.",
"fix": "function load() { return { version: 2, items: [\"a\"] }; }\ntype Data = ReturnType<typeof load>;\nconst d: Data = load();\nconsole.log(d.version);"
},
{
"c": "type Result<T> = { ok: true; value: T } | { ok: false; error: string };\nfunction half(n: number): Result<number> {\n  return n % 2 === 0 ? { ok: true, value: n / 2 } : { ok: false, value: \"odd\" };\n}\nconst r = half(3);\nconsole.log(r.ok ? r.value : r.error);",
"o": "odd",
"tip": "A failure carries error, not value.",
"fix": "type Result<T> = { ok: true; value: T } | { ok: false; error: string };\nfunction half(n: number): Result<number> {\n  return n % 2 === 0 ? { ok: true, value: n / 2 } : { ok: false, error: \"odd\" };\n}\nconst r = half(3);\nconsole.log(r.ok ? r.value : r.error);"
},
{
"c": "type Item = { name: string; tags: string[] };\ntype Tag = Item[\"tags\"];\nconst t: Tag = \"sale\";\nconsole.log(t);",
"o": "sale",
"tip": "The element type of the array needs [number].",
"fix": "type Item = { name: string; tags: string[] };\ntype Tag = Item[\"tags\"][number];\nconst t: Tag = \"sale\";\nconsole.log(t);"
},
{
"c": "const SIZES = [\"S\", \"M\"] as const;\ntype Size = (typeof SIZES)[number];\nfunction isSize(x: string): x is Size {\n  return SIZES.includes(x);\n}\nconsole.log(isSize(\"M\"));",
"o": "true",
"tip": "includes on a literal tuple rejects a plain string: widen the array for the check.",
"fix": "const SIZES = [\"S\", \"M\"] as const;\ntype Size = (typeof SIZES)[number];\nfunction isSize(x: string): x is Size {\n  return (SIZES as readonly string[]).includes(x);\n}\nconsole.log(isSize(\"M\"));"
}
]
});
