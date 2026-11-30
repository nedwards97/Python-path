/* generated from course-src/typescript/l1.txt — edit the source, not this file */
LEVELS.push({
"n": 1,
"title": "Modelling data: aliases, interfaces and unions",
"blurb": "Naming types with type and interface, union and literal types, narrowing, discriminated unions with exhaustive checks, intersections, index signatures, and when type assertions are (and aren't) acceptable, ending with a type-safe order tracker.",
"lessons": [
{
"t": "Type aliases",
"m": 12,
"b": "<p>A <strong>type alias</strong> gives a type a name, so you write it once and reuse it everywhere:</p>\n<pre><code>type Meal = {\n  name: string;\n  calories: number;\n  protein: number;\n};\nconst lunch: Meal = { name: \"Chicken bowl\", calories: 640, protein: 48 };\nfunction totalProtein(meals: Meal[]): number { ... }</code></pre>\n<p>Aliases can name <em>any</em> type, not just objects: <code>type Grams = number</code>, <code>type Pair = [string, number]</code>, <code>type Id = string | number</code>. Names are PascalCase by convention.</p>\n<p>An alias doesn't create a new type; it's a nickname. <code>Grams</code> and <code>number</code> are interchangeable (Level 4 shows \"branded\" types when you need them to differ).</p>",
"ex": "type Lift = { name: string; weight: number; reps: number };\ntype Session = { date: string; lifts: Lift[] };\n\nconst session: Session = {\n  date: \"2026-11-29\",\n  lifts: [{ name: \"Squat\", weight: 185, reps: 5 }, { name: \"Bench\", weight: 135, reps: 8 }],\n};\nconst volume = session.lifts.reduce((v, l) => v + l.weight * l.reps, 0);\nconsole.log(`${session.date}: ${volume} lb total volume`);",
"task": "<p>Create a type alias <code>Product</code> with <code>sku: string</code>, <code>name: string</code>, <code>price: number</code> and <code>qty: number</code>. Write <code>inventoryValue(items: Product[]): number</code> returning the sum of <code>price * qty</code>. Call it on two products (<code>Water</code> 1.25 × 24, <code>Chips</code> 2 × 10) and print <code>50</code>.</p>",
"st": "// type Product = ...",
"ck": "assert(kinds.Product === \"type\", \"Declare type Product = { ... }.\");\nassert(/sku\\s*:\\s*string/.test(types.Product) && /price\\s*:\\s*number/.test(types.Product) && /qty\\s*:\\s*number/.test(types.Product), \"Product needs sku: string, name: string, price: number and qty: number.\");\nassert(types.inventoryValue === \"(items: Product[]) => number\", \"inventoryValue should be (items: Product[]) => number. It's \" + types.inventoryValue + \".\");\nassert(out.trim() === \"50\", \"Print 50.\");",
"h": "return items.reduce((sum, p) => sum + p.price * p.qty, 0);",
"s": "type Product = { sku: string; name: string; price: number; qty: number };\n\nfunction inventoryValue(items: Product[]): number {\n  return items.reduce((sum, p) => sum + p.price * p.qty, 0);\n}\n\nconsole.log(inventoryValue([\n  { sku: \"W1\", name: \"Water\", price: 1.25, qty: 24 },\n  { sku: \"C1\", name: \"Chips\", price: 2, qty: 10 },\n]));",
"deeper": "<p>Error messages use alias names for object types (<code>Property 'price' is missing in type ... but required in type 'Product'</code>), so good names make errors readable. For aliases of primitives like <code>type Grams = number</code>, messages usually show the underlying type.</p>\n<p>Aliases are erased like all types; they cost nothing at run time.</p>\n<p>A common project convention is a <code>types.ts</code> file exporting the shared domain types (<code>export type Product = ...</code>), imported wherever needed.</p>",
"terms": [
[
"type alias",
"A name for a type, declared with type."
],
[
"PascalCase",
"The naming convention for types: ProductItem."
],
[
"domain type",
"A type describing a real-world concept in your app."
]
],
"mistakes": [
"Repeating long inline object types instead of naming them.",
"Expecting an alias to be a distinct type from what it names.",
"Lowercase type names that look like variables."
],
"recap": [
"type Name = ...; for any type.",
"Reuse names everywhere.",
"Aliases are nicknames, not new types.",
"PascalCase."
],
"qs": [
{
"q": "Does this compile?",
"w": "An alias is just another name for number.",
"tc": 1,
"c": "type Grams = number;\nconst g: Grams = 50;\nconst n: number = g;",
"a": "yes"
},
{
"q": "Does this compile?",
"w": "y is missing.",
"tc": 1,
"c": "type Point = { x: number; y: number };\nconst p: Point = { x: 1 };",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Which keyword declares a type alias?",
"w": "type Name = ...",
"a": "type"
},
{
"q": "Can a type alias name a union like string | number?",
"w": "Aliases can name any type.",
"o": [
"Yes",
"No, only objects"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A tuple alias.",
"p": 1,
"c": "type Pair = [string, number];\nconst p: Pair = [\"reps\", 8];\nconsole.log(p[1] * 2);",
"a": "16"
},
{
"q": "What naming convention do types use?",
"w": "Product, OrderStatus.",
"o": [
"PascalCase",
"camelCase",
"snake_case"
],
"a": 0
}
]
},
{
"t": "Interfaces",
"m": 14,
"b": "<p>An <strong>interface</strong> is the other way to name an object type:</p>\n<pre><code>interface Member {\n  id: number;\n  name: string;\n  email?: string;\n}</code></pre>\n<p>Interfaces can <strong>extend</strong> others, inheriting their properties:</p>\n<pre><code>interface Staff extends Member { role: \"trainer\" | \"front desk\"; }</code></pre>\n<p><code>type</code> versus <code>interface</code>, in practice:</p>\n<ul><li>Both describe object shapes and are mostly interchangeable.</li><li>Only <code>type</code> can name unions, tuples, primitives and computed types.</li><li>Interfaces can be reopened (\"declaration merging\"): two <code>interface Window</code> declarations combine. That's how libraries let you extend their types, and an occasional surprise.</li><li><code>extends</code> on interfaces reports conflicts clearly and is slightly faster for the compiler than intersecting types.</li></ul>\n<p>A common convention: <code>interface</code> for object shapes, <code>type</code> for everything else. Pick one convention per project and be consistent.</p>",
"ex": "interface Shape { name: string }\ninterface Circle extends Shape { radius: number }\ninterface Rect extends Shape { width: number; height: number }\n\nconst c: Circle = { name: \"wheel\", radius: 2 };\nconst r: Rect = { name: \"card\", width: 3, height: 4 };\nconsole.log(c.name, (Math.PI * c.radius ** 2).toFixed(2));\nconsole.log(r.name, r.width * r.height);",
"task": "<p>Declare <code>interface Person { name: string; email: string }</code> and <code>interface Employee extends Person { id: number; role: string }</code>. Create <code>lead: Employee</code> for Nigel (id 7, role <code>\"Shift lead\"</code>, any email) and print <code>#7 Nigel (Shift lead)</code>.</p>",
"st": "// interface Person ...",
"ck": "assert(kinds.Person === \"interface\" && kinds.Employee === \"interface\", \"Declare both as interfaces.\");\nassert(/interface\\s+Employee\\s+extends\\s+Person/.test(tsSrc), \"Employee should extend Person.\");\nassert(/lead\\s*:\\s*Employee/.test(tsSrc), \"Annotate lead as Employee.\");\nassert(out.trim() === \"#7 Nigel (Shift lead)\", \"Print #7 Nigel (Shift lead)\");",
"h": "interface Employee extends Person { id: number; role: string }",
"s": "interface Person { name: string; email: string }\ninterface Employee extends Person { id: number; role: string }\n\nconst lead: Employee = { name: \"Nigel\", email: \"nigel@example.com\", id: 7, role: \"Shift lead\" };\nconsole.log(`#${lead.id} ${lead.name} (${lead.role})`);",
"deeper": "<p>Declaration merging in action: adding a property to a library's interface (<code>declare global { interface Window { analytics: Analytics } }</code>) is called \"module augmentation\", and it's why some libraries use interfaces for their public types.</p>\n<p>The TypeScript team's own guidance (in the handbook) suggests using interfaces until you need a feature of type aliases. Many codebases do the opposite and use type everywhere; both are fine.</p>\n<p>An interface can extend several others (<code>interface A extends B, C</code>) and can extend a type alias of an object type.</p>",
"terms": [
[
"interface",
"A named object type declared with interface."
],
[
"extends",
"Inherits all properties of another interface."
],
[
"declaration merging",
"Same-named interfaces combining into one."
]
],
"mistakes": [
"Trying to name a union with interface.",
"Accidentally merging two interfaces with the same name.",
"Mixing type and interface without a convention."
],
"recap": [
"interface Name { ... } for object shapes.",
"extends inherits properties.",
"Only type can name unions, tuples and primitives.",
"Pick a convention."
],
"qs": [
{
"q": "Does this compile?",
"w": "x is inherited and required.",
"tc": 1,
"c": "interface A { x: number }\ninterface B extends A { y: number }\nconst b: B = { y: 1 };",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Interfaces can't be unions; use type.",
"tc": 1,
"c": "interface Status = \"open\" | \"closed\";",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "What happens with two interface declarations of the same name?",
"w": "Declaration merging.",
"o": [
"They merge into one",
"The second replaces the first",
"An error"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "The two declarations merged.",
"tc": 1,
"c": "interface Box { w: number }\ninterface Box { h: number }\nconst b: Box = { w: 1, h: 2 };",
"a": "yes"
},
{
"q": "Which keyword makes one interface inherit another?",
"w": "interface B extends A.",
"a": "extends"
},
{
"q": "What's printed?",
"w": "Two tags.",
"p": 1,
"c": "interface Item { name: string; tags: string[] }\nconst it: Item = { name: \"oats\", tags: [\"carb\", \"breakfast\"] };\nconsole.log(it.tags.length);",
"a": "2"
}
]
},
{
"t": "Union types",
"m": 14,
"b": "<p>A <strong>union type</strong> means \"one of these\": <code>A | B</code>.</p>\n<pre><code>type Id = string | number;\nfunction show(id: Id) { console.log(`ID: ${id}`); }\nshow(42); show(\"A-17\");</code></pre>\n<p>On a union, you can only use what <em>all</em> members share without checking first. <code>id.toUpperCase()</code> fails because numbers don't have it; you must narrow (next lessons):</p>\n<pre><code>function normalise(id: string | number): string {\n  return typeof id === \"string\" ? id.toUpperCase() : String(id);\n}</code></pre>\n<p>Unions show up everywhere: optional values (<code>string | undefined</code>), function inputs that accept several forms, arrays of mixed items (<code>(string | number)[]</code>), and results (<code>Success | Failure</code>).</p>",
"ex": "function formatWeight(w: number | string): string {\n  if (typeof w === \"number\") return `${w.toFixed(1)} lb`;\n  return w.trim();\n}\nconst entries: (number | string)[] = [182.4, \" 181 lb \", 180.95];\nconsole.log(entries.map(formatWeight));",
"task": "<p>Write <code>toCents(amount: number | string): number</code>: a number is dollars (multiply by 100 and round); a string like <code>\"$4.99\"</code> has its <code>$</code> removed, is parsed with <code>parseFloat</code>, then converted the same way. Print <code>toCents(4.99)</code> and <code>toCents(\"$12.50\")</code>: <code>499</code> and <code>1250</code>.</p>",
"st": "function toCents(amount: number | string): number {\n  return Math.round(amount * 100);\n}\nconsole.log(toCents(4.99));\nconsole.log(toCents(\"$12.50\"));",
"ck": "assert(types.toCents === \"(amount: number | string) => number\" || types.toCents === \"(amount: string | number) => number\", \"Keep the signature toCents(amount: number | string): number.\");\nassert(/typeof\\s+amount/.test(tsSrc), \"Narrow with typeof amount.\");\nassert(out.trim() === \"499\\n1250\", \"Print 499 then 1250.\");",
"h": "const dollars = typeof amount === \"number\" ? amount : parseFloat(amount.replace(\"$\", \"\")); return Math.round(dollars * 100);",
"s": "function toCents(amount: number | string): number {\n  const dollars = typeof amount === \"number\" ? amount : parseFloat(amount.replace(\"$\", \"\"));\n  return Math.round(dollars * 100);\n}\nconsole.log(toCents(4.99));\nconsole.log(toCents(\"$12.50\"));",
"deeper": "<p>Why <code>Math.round</code>? <code>4.99 * 100</code> is <code>499.00000000000006</code> in floating point. Converting money to integer cents at the boundary is standard practice in payment systems (Stripe's API uses cents).</p>\n<p>Union members are a set: <code>string | string</code> is just <code>string</code>, order doesn't matter, and <code>string | never</code> is <code>string</code>. Unions of literal types are TypeScript's answer to enums (next lesson).</p>\n<p>Don't confuse <code>(string | number)[]</code> (an array mixing both) with <code>string[] | number[]</code> (either all strings or all numbers).</p>",
"terms": [
[
"union type",
"A type that is one of several types: A | B."
],
[
"member",
"One of the types in a union."
],
[
"shared members",
"Properties and methods every member has."
]
],
"mistakes": [
"Using a member-specific method without narrowing.",
"Confusing (A | B)[] with A[] | B[].",
"Using unions where one consistent input type would be simpler."
],
"recap": [
"A | B means either.",
"Only shared members are usable directly.",
"Narrow to use the rest.",
"Unions are everywhere in real code."
],
"qs": [
{
"q": "Does this compile?",
"w": "Strings don't have toFixed.",
"tc": 1,
"c": "function f(x: string | number) { return x.toFixed(2); }",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Both have toString.",
"tc": 1,
"c": "function f(x: string | number) { return x.toString(); }",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "Either all strings or all numbers.",
"tc": 1,
"c": "const a: string[] | number[] = [1, \"two\"];",
"a": "no"
},
{
"q": "What's printed?",
"w": "Two numbers.",
"p": 1,
"c": "const xs: (string | number)[] = [1, \"2\", 3];\nconsole.log(xs.filter((x) => typeof x === \"number\").length);",
"a": "2"
},
{
"q": "What is string | string simplified to?",
"w": "Unions are sets.",
"o": [
"string",
"string[]",
"never"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Both members have length.",
"p": 1,
"c": "function len(v: string | unknown[]) { return v.length; }\nconsole.log(len(\"abc\") + len([1, 2]));",
"a": "5"
}
]
},
{
"t": "Literal types",
"m": 12,
"b": "<p>A <strong>literal type</strong> is a single exact value: <code>\"small\"</code>, <code>42</code>, <code>true</code>. Unions of literals model a fixed set of options, with autocomplete and typo protection:</p>\n<pre><code>type Size = \"small\" | \"medium\" | \"large\";\ntype Dice = 1 | 2 | 3 | 4 | 5 | 6;\nfunction order(size: Size) { ... }\norder(\"medium\");  // OK\norder(\"meduim\");  // error: not assignable to Size</code></pre>\n<p>This is TypeScript's most idiomatic way to represent statuses, modes, directions and categories, usually preferred over enums (Level 4) because it's plain JavaScript strings at run time.</p>\n<p>Watch out for widening: <code>let s = \"small\"</code> infers <code>string</code>, which isn't assignable to <code>Size</code>. Use <code>const</code>, an annotation (<code>let s: Size = \"small\"</code>), or <code>as const</code>.</p>",
"ex": "type Direction = \"up\" | \"down\" | \"left\" | \"right\";\nfunction move(pos: [number, number], dir: Direction): [number, number] {\n  const [x, y] = pos;\n  if (dir === \"up\") return [x, y - 1];\n  if (dir === \"down\") return [x, y + 1];\n  if (dir === \"left\") return [x - 1, y];\n  return [x + 1, y];\n}\nlet p: [number, number] = [0, 0];\nfor (const d of [\"right\", \"right\", \"down\"] as const) p = move(p, d);\nconsole.log(p);",
"task": "<p>Declare <code>type Plan = \"basic\" | \"plus\" | \"pro\"</code> and <code>monthlyPrice(plan: Plan): number</code> returning 10, 20 and 35. Then annotate <code>let mine</code> so it can hold a <code>Plan</code>, set it to <code>\"plus\"</code>, and print the price: <code>20</code>.</p>",
"st": "function monthlyPrice(plan: string): number {\n  if (plan === \"basic\") return 10;\n  if (plan === \"plus\") return 20;\n  return 35;\n}\nlet mine = \"plus\";\nconsole.log(monthlyPrice(mine));",
"ck": "assert(types.Plan && /\"basic\"/.test(types.Plan) && /\"plus\"/.test(types.Plan) && /\"pro\"/.test(types.Plan), \"Declare type Plan = \\\"basic\\\" | \\\"plus\\\" | \\\"pro\\\".\");\nassert(types.monthlyPrice === \"(plan: Plan) => number\", \"monthlyPrice should take plan: Plan. It's \" + types.monthlyPrice + \".\");\nassert(types.mine === \"Plan\" || /\"plus\"/.test(types.mine), \"Annotate mine as Plan.\");\nassert(out.trim() === \"20\", \"Print 20.\");",
"h": "type Plan = \"basic\" | \"plus\" | \"pro\"; let mine: Plan = \"plus\";",
"s": "type Plan = \"basic\" | \"plus\" | \"pro\";\nfunction monthlyPrice(plan: Plan): number {\n  if (plan === \"basic\") return 10;\n  if (plan === \"plus\") return 20;\n  return 35;\n}\nlet mine: Plan = \"plus\";\nconsole.log(monthlyPrice(mine));",
"deeper": "<p>Notice the last <code>return 35</code> is safe only because Plan has exactly three members. If someone adds <code>\"team\"</code>, it silently costs 35. Exhaustiveness checking (two lessons from now) turns that into a compile error.</p>\n<p><code>true</code> and <code>false</code> are literal types too: <code>boolean</code> is literally <code>true | false</code>.</p>\n<p>Template literal types (Level 5) build string literal types from others: <code>`${Size}-${Color}`</code> produces every combination.</p>",
"terms": [
[
"literal type",
"A type that is exactly one value."
],
[
"literal union",
"A union of literals, like \"a\" | \"b\"."
],
[
"widening",
"let turning \"small\" into string."
],
[
"as const",
"Keeps literal types and makes values readonly."
]
],
"mistakes": [
"Using string where a literal union would catch typos.",
"Losing literal types through let without an annotation.",
"Defaulting the last case instead of checking it."
],
"recap": [
"Literal types are exact values.",
"Literal unions model fixed options.",
"Typos become compile errors.",
"Watch let widening."
],
"qs": [
{
"q": "Does this compile?",
"w": "XL isn't a Size.",
"tc": 1,
"c": "type Size = \"S\" | \"M\" | \"L\";\nconst s: Size = \"XL\";",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "s widened to string.",
"tc": 1,
"c": "type Size = \"S\" | \"M\" | \"L\";\nlet s = \"M\";\nconst t: Size = s;",
"a": "no"
},
{
"q": "Does this compile?",
"w": "const keeps the literal \"M\".",
"tc": 1,
"c": "type Size = \"S\" | \"M\" | \"L\";\nconst s = \"M\";\nconst t: Size = s;",
"a": "yes"
},
{
"q": "What is boolean equivalent to?",
"w": "A union of two literals.",
"o": [
"true | false",
"0 | 1",
"\"true\" | \"false\""
],
"a": 0
},
{
"q": "What's printed?",
"w": "25 + 25 + 10 + 1.",
"p": 1,
"c": "type Coin = 1 | 5 | 10 | 25;\nconst coins: Coin[] = [25, 25, 10, 1];\nconsole.log(coins.reduce((a, b) => a + b, 0));",
"a": "61"
},
{
"q": "What type is inferred for d?",
"w": "const keeps the literal.",
"c": "const d = \"north\";",
"a": "\"north\""
}
]
},
{
"t": "Narrowing",
"m": 16,
"b": "<p><strong>Narrowing</strong> is TypeScript following your checks: inside an <code>if</code>, a value's type shrinks to what the check proves. Narrowing tools:</p>\n<ul><li><code>typeof x === \"string\"</code> (also \"number\", \"boolean\", \"bigint\", \"symbol\", \"undefined\", \"function\", \"object\").</li><li>Truthiness: <code>if (name)</code> removes null and undefined (and also \"\" and 0: careful).</li><li>Equality: <code>if (x === null)</code>, <code>if (status === \"paid\")</code>.</li><li><code>\"key\" in obj</code>: narrows to the union members that have that key.</li><li><code>x instanceof Date</code>: for classes.</li><li><code>Array.isArray(x)</code>.</li><li>Early returns: after <code>if (!user) return;</code> the rest of the function knows user exists.</li></ul>\n<p>This is <strong>control-flow analysis</strong>: TypeScript tracks types through every branch, return and assignment.</p>",
"ex": "type Cash = { cash: number };\ntype Card = { last4: string; network: \"visa\" | \"mc\" };\nfunction describe(p: Cash | Card | null): string {\n  if (p === null) return \"no payment\";\n  if (\"cash\" in p) return `cash $${p.cash.toFixed(2)}`;\n  return `${p.network.toUpperCase()} ending ${p.last4}`;\n}\nconsole.log(describe({ cash: 20 }));\nconsole.log(describe({ last4: \"4417\", network: \"visa\" }));\nconsole.log(describe(null));",
"task": "<p>Write <code>label(value: string | number | Date | null): string</code>: <code>null</code> gives <code>\"—\"</code>; a <code>Date</code> gives its <code>toISOString().slice(0, 10)</code>; a number gives it with 2 decimals; a string is returned trimmed. Print the four results for <code>\"  hi \"</code>, <code>3</code>, <code>new Date(\"2026-11-29T12:00:00Z\")</code> and <code>null</code>, one per line.</p>",
"st": "function label(value: string | number | Date | null): string {\n  return value.trim();\n}",
"ck": "assert(/instanceof\\s+Date/.test(tsSrc) && /typeof\\s+value/.test(tsSrc), \"Narrow with instanceof Date and typeof.\");\nassert(out.trim() === \"hi\\n3.00\\n2026-11-29\\n—\", \"Print hi, 3.00, 2026-11-29 and — on four lines.\");",
"h": "if (value === null) return \"—\"; if (value instanceof Date) return ...; if (typeof value === \"number\") return value.toFixed(2); return value.trim();",
"s": "function label(value: string | number | Date | null): string {\n  if (value === null) return \"—\";\n  if (value instanceof Date) return value.toISOString().slice(0, 10);\n  if (typeof value === \"number\") return value.toFixed(2);\n  return value.trim();\n}\nconsole.log(label(\"  hi \"));\nconsole.log(label(3));\nconsole.log(label(new Date(\"2026-11-29T12:00:00Z\")));\nconsole.log(label(null));",
"deeper": "<p><code>typeof null === \"object\"</code> is a famous JavaScript quirk, and TypeScript knows it: after <code>typeof x === \"object\"</code>, x can still be null. Check null first.</p>\n<p>Narrowing doesn't survive across callbacks: inside <code>setTimeout(() =&gt; ...)</code> TypeScript can't assume a <code>let</code> variable is still narrowed, because it could have changed. Copying to a <code>const</code> first fixes it.</p>\n<p>Since TypeScript 5.4, narrowing is preserved in closures created after the last assignment, and 5.5 added inferred type predicates (for example <code>arr.filter(x =&gt; x !== undefined)</code> now narrows the array type).</p>",
"terms": [
[
"narrowing",
"Refining a type based on a runtime check."
],
[
"control-flow analysis",
"TypeScript tracking types through branches and returns."
],
[
"type guard",
"An expression that narrows, like typeof x === \"string\"."
],
[
"in operator",
"Checks whether an object has a property; narrows unions."
]
],
"mistakes": [
"Using truthiness and accidentally excluding 0 or \"\".",
"Forgetting typeof null is \"object\".",
"Checking after using the value instead of before."
],
"recap": [
"typeof, ===, in, instanceof, Array.isArray, truthiness.",
"Early returns narrow the rest of a function.",
"TypeScript tracks every branch.",
"Check null first."
],
"qs": [
{
"q": "Does this compile?",
"w": "Truthiness removes null.",
"tc": 1,
"c": "function f(x: string | null) {\n  if (x) return x.length;\n  return 0;\n}",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "typeof null is \"object\", so x may still be null.",
"tc": 1,
"c": "function f(x: object | null) {\n  if (typeof x === \"object\") return Object.keys(x);\n  return [];\n}",
"a": "no"
},
{
"q": "What's printed?",
"w": "0 is falsy: a classic truthiness trap.",
"p": 1,
"c": "function f(x: number | null) { return x ? \"has value\" : \"empty\"; }\nconsole.log(f(0));",
"a": "empty"
},
{
"q": "Which operator narrows a union by checking a property exists?",
"w": "\"key\" in obj.",
"a": "in"
},
{
"q": "What's printed?",
"w": "2 + 1.",
"p": 1,
"c": "function size(v: string | string[]) { return Array.isArray(v) ? v.length : 1; }\nconsole.log(size([\"a\", \"b\"]) + size(\"c\"));",
"a": "3"
},
{
"q": "Which check narrows to a class instance?",
"w": "x instanceof Date.",
"o": [
"instanceof",
"typeof",
"in"
],
"a": 0
}
]
},
{
"t": "Discriminated unions",
"m": 16,
"b": "<p>A <strong>discriminated union</strong> is a union of object types that share one literal-typed property, the <strong>discriminant</strong> (often <code>kind</code>, <code>type</code> or <code>status</code>):</p>\n<pre><code>type Shape =\n  | { kind: \"circle\"; radius: number }\n  | { kind: \"rect\"; width: number; height: number }\n  | { kind: \"triangle\"; base: number; height: number };\n\nfunction area(s: Shape): number {\n  switch (s.kind) {\n    case \"circle\": return Math.PI * s.radius ** 2;      // s is the circle here\n    case \"rect\": return s.width * s.height;\n    case \"triangle\": return 0.5 * s.base * s.height;\n  }\n}</code></pre>\n<p>Checking the discriminant narrows to exactly one member, so each branch sees only valid properties. This is the single most useful pattern in TypeScript: it models states (loading / success / error), events, messages, API responses and Redux actions, and makes <strong>impossible states unrepresentable</strong> (a \"success\" can't lack data; an \"error\" can't have data).</p>",
"ex": "type Fetch =\n  | { status: \"loading\" }\n  | { status: \"success\"; data: string[] }\n  | { status: \"error\"; message: string };\n\nfunction render(f: Fetch): string {\n  switch (f.status) {\n    case \"loading\": return \"Loading…\";\n    case \"success\": return `Loaded ${f.data.length} items`;\n    case \"error\": return `Error: ${f.message}`;\n  }\n}\nconsole.log(render({ status: \"loading\" }));\nconsole.log(render({ status: \"success\", data: [\"a\", \"b\"] }));\nconsole.log(render({ status: \"error\", message: \"offline\" }));",
"task": "<p>Model payments: <code>type Payment = { method: \"cash\"; tendered: number; total: number } | { method: \"card\"; last4: string; total: number } | { method: \"gift\"; code: string; balance: number; total: number }</code>. Write <code>receiptLine(p: Payment): string</code> with a <code>switch</code> on <code>method</code>: cash → <code>Cash: change $X</code> (tendered − total, 2 decimals); card → <code>Card ****1234</code>; gift → <code>Gift card: $Y left</code> (balance − total, 2 decimals). Print three lines for: cash 20 tendered on 13.75; card 4417; gift with balance 50 on 13.75.</p>",
"st": "// type Payment = ...",
"ck": "assert(kinds.Payment === \"type\" && /\"cash\"/.test(types.Payment) && /\"card\"/.test(types.Payment) && /\"gift\"/.test(types.Payment), \"Declare the Payment union with method \\\"cash\\\", \\\"card\\\" and \\\"gift\\\".\");\nassert(/switch\\s*\\(\\s*p\\.method\\s*\\)/.test(tsSrc), \"switch on p.method.\");\nassert(out.trim() === \"Cash: change $6.25\\nCard ****4417\\nGift card: $36.25 left\", \"Expected:\\nCash: change $6.25\\nCard ****4417\\nGift card: $36.25 left\");",
"h": "case \"cash\": return `Cash: change $${(p.tendered - p.total).toFixed(2)}`;",
"s": "type Payment =\n  | { method: \"cash\"; tendered: number; total: number }\n  | { method: \"card\"; last4: string; total: number }\n  | { method: \"gift\"; code: string; balance: number; total: number };\n\nfunction receiptLine(p: Payment): string {\n  switch (p.method) {\n    case \"cash\": return `Cash: change $${(p.tendered - p.total).toFixed(2)}`;\n    case \"card\": return `Card ****${p.last4}`;\n    case \"gift\": return `Gift card: $${(p.balance - p.total).toFixed(2)} left`;\n  }\n}\n\nconsole.log(receiptLine({ method: \"cash\", tendered: 20, total: 13.75 }));\nconsole.log(receiptLine({ method: \"card\", last4: \"4417\", total: 13.75 }));\nconsole.log(receiptLine({ method: \"gift\", code: \"G-88\", balance: 50, total: 13.75 }));",
"deeper": "<p>Why does <code>receiptLine</code> compile without a final return? Because the switch covers every member, TypeScript knows the end is unreachable. Remove a case and you get \"Function lacks ending return statement\" (TS2366), a free exhaustiveness check.</p>\n<p>Compare the alternative \"bag of optional properties\" model: <code>{ method: string; tendered?: number; last4?: string; ... }</code>. Every consumer has to guess which combinations are valid, and nothing stops <code>{ method: \"cash\", last4: \"1234\" }</code>. Discriminated unions encode the rules in the type.</p>\n<p>The discriminant can be any literal type: strings (most readable), numbers, booleans (<code>{ ok: true; value: T } | { ok: false; error: E }</code>), or even undefined.</p>",
"terms": [
[
"discriminated union",
"A union of object types sharing a literal discriminant property."
],
[
"discriminant",
"The shared property whose literal value identifies the member."
],
[
"impossible states",
"Combinations of data that should never exist."
],
[
"tagged union",
"Another name for a discriminated union."
]
],
"mistakes": [
"Modelling states with many optional properties.",
"Using a non-literal discriminant (plain string) that can't narrow.",
"Defaulting unknown cases instead of handling each one."
],
"recap": [
"Shared literal property + switch = precise narrowing.",
"Each branch sees only that member's properties.",
"Models states, events and results.",
"Makes impossible states unrepresentable."
],
"qs": [
{
"q": "Does this compile?",
"w": "value exists only when ok is true.",
"tc": 1,
"c": "type R = { ok: true; value: number } | { ok: false; error: string };\nfunction f(r: R) { return r.value; }",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Checking ok narrows each branch.",
"tc": 1,
"c": "type R = { ok: true; value: number } | { ok: false; error: string };\nfunction f(r: R) { return r.ok ? r.value : r.error.length; }",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "A kind \"a\" must have x.",
"tc": 1,
"c": "type S = { kind: \"a\"; x: number } | { kind: \"b\"; y: number };\nconst s: S = { kind: \"a\", y: 1 };",
"a": "no"
},
{
"q": "What's the property that identifies the member called?",
"w": "Often kind, type or status.",
"o": [
"The discriminant",
"The index",
"The generic"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Each branch is narrowed.",
"p": 1,
"c": "type Ev = { type: \"click\"; x: number } | { type: \"key\"; key: string };\nconst evs: Ev[] = [{ type: \"click\", x: 3 }, { type: \"key\", key: \"a\" }];\nconsole.log(evs.map((e) => (e.type === \"click\" ? e.x : e.key)).join(\",\"));",
"a": "3,a"
},
{
"q": "What's the error code when a switch misses a case and the function needs a return value?",
"w": "Function lacks ending return statement.",
"tc": 1,
"c": "type S = { kind: \"a\" } | { kind: \"b\" };\nfunction f(s: S): number {\n  switch (s.kind) { case \"a\": return 1; }\n}",
"a": "TS2366"
}
]
},
{
"t": "Exhaustiveness checking with never",
"m": 12,
"b": "<p><code>never</code> is the empty type: no value has it. After you've handled every member of a union, the remaining type is <code>never</code>. Assigning the leftover value to a <code>never</code> variable turns \"I forgot a case\" into a compile error:</p>\n<pre><code>function assertNever(x: never): never {\n  throw new Error(\"Unhandled case: \" + JSON.stringify(x));\n}\n\nswitch (s.kind) {\n  case \"circle\": ...\n  case \"rect\": ...\n  default: return assertNever(s);   // error if a kind is unhandled\n}</code></pre>\n<p>When a teammate adds <code>{ kind: \"hexagon\" }</code> to the union, every switch that doesn't handle it fails to compile, pointing at the exact places to update. It also throws at run time if bad data sneaks in.</p>\n<p>A lighter version: <code>const _exhaustive: never = s;</code> in the default branch. Newer: <code>s satisfies never</code>.</p>",
"ex": "type Status = \"pending\" | \"shipped\" | \"delivered\";\nfunction assertNever(x: never): never { throw new Error(\"Unexpected: \" + x); }\nfunction icon(s: Status): string {\n  switch (s) {\n    case \"pending\": return \"⏳\";\n    case \"shipped\": return \"🚚\";\n    case \"delivered\": return \"✅\";\n    default: return assertNever(s);\n  }\n}\nconsole.log([\"pending\", \"shipped\", \"delivered\"].map((s) => icon(s as Status)).join(\" \"));",
"task": "<p>The union gained a <code>\"cancelled\"</code> status and the switch already has an exhaustiveness check, so the code doesn't compile. Handle the new case (return <code>\"❌\"</code>) and keep the <code>assertNever</code> default. Print <code>icon(\"cancelled\")</code>.</p>",
"st": "type Status = \"pending\" | \"shipped\" | \"delivered\" | \"cancelled\";\nfunction assertNever(x: never): never { throw new Error(\"Unexpected: \" + x); }\nfunction icon(s: Status): string {\n  switch (s) {\n    case \"pending\": return \"⏳\";\n    case \"shipped\": return \"🚚\";\n    case \"delivered\": return \"✅\";\n    default: return assertNever(s);\n  }\n}\nconsole.log(icon(\"cancelled\"));",
"ck": "assert(/default\\s*:\\s*return\\s+assertNever\\(\\s*s\\s*\\)/.test(tsSrc), \"Keep default: return assertNever(s);\");\nassert(/case\\s+\"cancelled\"/.test(tsSrc), \"Add case \\\"cancelled\\\".\");\nassert(out.trim() === \"❌\", \"Print ❌.\");",
"h": "case \"cancelled\": return \"❌\";",
"s": "type Status = \"pending\" | \"shipped\" | \"delivered\" | \"cancelled\";\nfunction assertNever(x: never): never { throw new Error(\"Unexpected: \" + x); }\nfunction icon(s: Status): string {\n  switch (s) {\n    case \"pending\": return \"⏳\";\n    case \"shipped\": return \"🚚\";\n    case \"delivered\": return \"✅\";\n    case \"cancelled\": return \"❌\";\n    default: return assertNever(s);\n  }\n}\nconsole.log(icon(\"cancelled\"));",
"deeper": "<p>The example uses <code>s as Status</code> because <code>map</code> over a string array gives <code>string</code>. Better: declare the array as <code>const all: Status[] = [...]</code>; you'll learn the cleanest version (<code>as const</code> plus a derived type) in Level 3.</p>\n<p>The ESLint rule <code>@typescript-eslint/switch-exhaustiveness-check</code> reports non-exhaustive switches over unions without needing a default branch.</p>\n<p>Exhaustiveness is why discriminated unions scale: adding a variant becomes a guided refactor rather than a hunt.</p>",
"terms": [
[
"never",
"The type with no values."
],
[
"exhaustiveness check",
"A compile-time guarantee that every case is handled."
],
[
"assertNever",
"A helper taking never that errors on unhandled cases."
]
],
"mistakes": [
"A default branch that silently returns something for unknown cases.",
"Removing the exhaustiveness check to make code compile.",
"Forgetting runtime data can still be invalid."
],
"recap": [
"Handled every member → leftover type is never.",
"default: assertNever(x) catches new cases at compile time.",
"It also throws at run time.",
"Scales unions across a codebase."
],
"qs": [
{
"q": "Does this compile?",
"w": "c could still be \"g\".",
"tc": 1,
"c": "type C = \"r\" | \"g\";\nfunction f(c: C) {\n  if (c === \"r\") return 1;\n  const rest: never = c;\n  return rest;\n}",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Every member is handled.",
"tc": 1,
"c": "type C = \"r\" | \"g\";\nfunction f(c: C) {\n  if (c === \"r\") return 1;\n  if (c === \"g\") return 2;\n  const rest: never = c;\n  return rest;\n}",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "How many values does the type never have?",
"w": "It's the empty type.",
"a": [
"0",
"zero",
"none"
]
},
{
"q": "What happens when a new union member is added and a switch uses assertNever?",
"w": "A guided refactor.",
"o": [
"A compile error points to that switch",
"Nothing",
"The app crashes on startup"
],
"a": 0
},
{
"q": "What's the return type of a function that always throws?",
"w": "It never returns normally.",
"a": "never"
},
{
"q": "What's printed?",
"w": "never-returning functions throw.",
"p": 1,
"c": "function fail(msg: string): never { throw new Error(msg); }\ntry { fail(\"boom\"); } catch (e) { console.log(e instanceof Error ? e.message : \"?\"); }",
"a": "boom"
}
]
},
{
"t": "Intersection types",
"m": 12,
"b": "<p>An <strong>intersection</strong> <code>A &amp; B</code> has <em>all</em> the properties of both, a way to combine types:</p>\n<pre><code>type Timestamps = { createdAt: string; updatedAt: string };\ntype WithId = { id: number };\ntype Order = WithId &amp; Timestamps &amp; { total: number };</code></pre>\n<p>Unions (<code>|</code>) widen the set of allowed values (either shape); intersections (<code>&amp;</code>) narrow it (both shapes at once). Intersections are how you add properties to a type you don't own, compose reusable \"mixin\" pieces, and type function results like \"the input plus an id\".</p>\n<p>Intersecting incompatible types gives <code>never</code>: <code>string &amp; number</code> has no values; <code>{ a: string } &amp; { a: number }</code> makes property <code>a</code> never.</p>",
"ex": "type Named = { name: string };\ntype Priced = { price: number };\ntype Stocked = { qty: number };\ntype Product = Named & Priced & Stocked;\n\nfunction withId<T extends object>(obj: T): T & { id: string } {\n  return { ...obj, id: Math.random().toString(36).slice(2, 8) };\n}\nconst p: Product = { name: \"Water\", price: 1.25, qty: 24 };\nconst saved = withId(p);\nconsole.log(saved.name, saved.price, typeof saved.id);",
"task": "<p>Declare <code>type Audit = { createdBy: string; createdAt: string }</code> and <code>type Delivery = { orderId: number; address: string }</code>. Declare <code>type AuditedDelivery = Delivery &amp; Audit</code> and a value <code>d: AuditedDelivery</code> (orderId 101, address <code>\"12 Main St\"</code>, createdBy <code>\"nigel\"</code>, createdAt <code>\"2026-11-29\"</code>). Print <code>#101 to 12 Main St by nigel</code>.</p>",
"st": "// type Audit, type Delivery, type AuditedDelivery",
"ck": "assert(/type\\s+AuditedDelivery\\s*=\\s*(Delivery\\s*&\\s*Audit|Audit\\s*&\\s*Delivery)/.test(tsSrc), \"Declare type AuditedDelivery = Delivery & Audit.\");\nassert(/d\\s*:\\s*AuditedDelivery/.test(tsSrc), \"Annotate d as AuditedDelivery.\");\nassert(out.trim() === \"#101 to 12 Main St by nigel\", \"Print #101 to 12 Main St by nigel\");",
"h": "type AuditedDelivery = Delivery & Audit;",
"s": "type Audit = { createdBy: string; createdAt: string };\ntype Delivery = { orderId: number; address: string };\ntype AuditedDelivery = Delivery & Audit;\n\nconst d: AuditedDelivery = { orderId: 101, address: \"12 Main St\", createdBy: \"nigel\", createdAt: \"2026-11-29\" };\nconsole.log(`#${d.orderId} to ${d.address} by ${d.createdBy}`);",
"deeper": "<p>The example's <code>withId&lt;T extends object&gt;</code> is a generic function (Level 2): it works for any object and returns \"that object's type plus id\", which only intersections can express.</p>\n<p>For object types, <code>interface C extends A, B</code> and <code>type C = A &amp; B</code> are similar, but extends reports conflicting properties as an error at the declaration, while &amp; silently produces never properties. Prefer extends for named object hierarchies.</p>\n<p>Union and intersection names come from set theory: a union of value sets is bigger; an intersection is smaller (values in both). For object types that feels backwards (A &amp; B has <em>more</em> properties), because more required properties means <em>fewer</em> objects qualify.</p>",
"terms": [
[
"intersection type",
"A type with all properties of several types: A & B."
],
[
"mixin",
"A reusable piece combined into other types."
],
[
"never property",
"A property whose type is impossible after a conflicting intersection."
]
],
"mistakes": [
"Confusing & with |.",
"Intersecting conflicting properties and getting never.",
"Using & where interface extends would give clearer errors."
],
"recap": [
"A & B = everything from both.",
"Compose reusable pieces.",
"Conflicts produce never.",
"Prefer extends for named hierarchies."
],
"qs": [
{
"q": "Does this compile?",
"w": "b is required too.",
"tc": 1,
"c": "type A = { a: number };\ntype B = { b: string };\nconst x: A & B = { a: 1 };",
"a": "no"
},
{
"q": "Does this compile?",
"w": "A union accepts either.",
"tc": 1,
"c": "type A = { a: number };\ntype B = { b: string };\nconst x: A | B = { a: 1 };",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What is string & number?",
"w": "No value is both.",
"o": [
"never",
"string | number",
"any"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Both properties exist.",
"p": 1,
"c": "type P = { x: number } & { y: number };\nconst p: P = { x: 2, y: 3 };\nconsole.log(p.x * p.y);",
"a": "6"
},
{
"q": "Which symbol makes an intersection?",
"w": "A & B.",
"a": "&"
},
{
"q": "Does this compile?",
"w": "id becomes never.",
"tc": 1,
"c": "type T = { id: string } & { id: number };\nconst t: T = { id: \"1\" };",
"a": "no"
}
]
},
{
"t": "Index signatures and Record",
"m": 12,
"b": "<p>Sometimes an object is used as a <strong>dictionary</strong>: keys aren't known in advance (product SKUs, usernames, dates). An <strong>index signature</strong> describes that:</p>\n<pre><code>type Stock = { [sku: string]: number };\nconst stock: Stock = { \"PB-12\": 3, \"W-24\": 40 };\nstock[\"NEW-1\"] = 10;   // any string key is allowed</code></pre>\n<p>The built-in <code>Record&lt;K, V&gt;</code> says the same thing more readably: <code>Record&lt;string, number&gt;</code>. With a literal union as K, it requires <em>every</em> key:</p>\n<pre><code>type Day = \"mon\" | \"tue\" | \"wed\";\nconst minutes: Record&lt;Day, number&gt; = { mon: 30, tue: 0, wed: 45 };  // all three required</code></pre>\n<p>Caution: <code>stock[\"typo\"]</code> is typed <code>number</code> even though it's <code>undefined</code> at run time. For real dictionaries, a <code>Map&lt;string, number&gt;</code> (whose <code>get</code> returns <code>number | undefined</code>) or the <code>noUncheckedIndexedAccess</code> flag is safer.</p>",
"ex": "type Macro = \"protein\" | \"carbs\" | \"fat\";\nconst perGram: Record<Macro, number> = { protein: 4, carbs: 4, fat: 9 };\nconst meal: Record<Macro, number> = { protein: 40, carbs: 60, fat: 20 };\nlet kcal = 0;\nfor (const m of Object.keys(perGram) as Macro[]) kcal += perGram[m] * meal[m];\nconsole.log(kcal);\nconst tally: Record<string, number> = {};\nfor (const w of \"the cat and the hat\".split(\" \")) tally[w] = (tally[w] ?? 0) + 1;\nconsole.log(tally);",
"task": "<p>Count deliveries per driver. Declare <code>const counts: Record&lt;string, number&gt; = {}</code>, loop over <code>[\"ana\", \"ben\", \"ana\", \"cy\", \"ana\"]</code> adding 1 per name (start missing names at 0 with <code>??</code>), then print <code>counts</code>: <code>{ ana: 3, ben: 1, cy: 1 }</code>.</p>",
"st": "const drivers = [\"ana\", \"ben\", \"ana\", \"cy\", \"ana\"];\n// counts...",
"ck": "assert(/counts\\s*:\\s*Record\\s*<\\s*string\\s*,\\s*number\\s*>/.test(tsSrc), \"Annotate counts as Record<string, number>.\");\nassert(/\\?\\?\\s*0/.test(tsSrc), \"Use ?? 0 for names not seen yet.\");\nassert(out.trim() === \"{ ana: 3, ben: 1, cy: 1 }\", \"Print { ana: 3, ben: 1, cy: 1 }\");",
"h": "for (const d of drivers) counts[d] = (counts[d] ?? 0) + 1;",
"s": "const drivers = [\"ana\", \"ben\", \"ana\", \"cy\", \"ana\"];\nconst counts: Record<string, number> = {};\nfor (const d of drivers) counts[d] = (counts[d] ?? 0) + 1;\nconsole.log(counts);",
"deeper": "<p><code>Object.keys</code> returns <code>string[]</code>, not <code>(keyof T)[]</code>, because objects can have extra keys at run time (structural typing). That's why the example casts to <code>Macro[]</code>, one of the few reasonable uses of <code>as</code>.</p>\n<p>Index signatures can coexist with known properties: <code>{ total: number; [sku: string]: number }</code>, as long as the known ones fit the index type.</p>\n<p>Keys of plain objects are always strings at run time (numbers are converted). Map keeps keys' real types and insertion order, and has <code>size</code>: prefer it for dynamic collections.</p>",
"terms": [
[
"index signature",
"[key: string]: T, describing arbitrary keys."
],
[
"Record<K, V>",
"An object type with keys K and values V."
],
[
"dictionary",
"An object used as a key-value lookup."
],
[
"Map",
"JavaScript's built-in key-value collection."
]
],
"mistakes": [
"Assuming a looked-up key definitely exists.",
"Using Record<string, ...> when the keys are a known set.",
"Forgetting Object.keys returns string[]."
],
"recap": [
"{ [k: string]: V } or Record<string, V>.",
"Record<Union, V> requires every key.",
"Lookups may be undefined at run time.",
"Map for dynamic collections."
],
"qs": [
{
"q": "Does this compile?",
"w": "tue is required.",
"tc": 1,
"c": "type Day = \"mon\" | \"tue\";\nconst m: Record<Day, number> = { mon: 1 };",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Any string key is allowed.",
"tc": 1,
"c": "const s: Record<string, number> = {};\ns.anything = 5;",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The key doesn't exist at run time.",
"p": 1,
"c": "const prices: Record<string, number> = { tea: 2 };\nconsole.log(prices[\"coffee\"] ?? \"n/a\");",
"a": "n/a"
},
{
"q": "What type does Object.keys(obj) return?",
"w": "Objects may have extra keys.",
"o": [
"string[]",
"(keyof typeof obj)[]",
"any[]"
],
"a": 0
},
{
"q": "What does Map's get() return for Map<string, number>?",
"w": "Missing keys give undefined.",
"o": [
"number | undefined",
"number",
"any"
],
"a": 0
},
{
"q": "What's printed?",
"w": "One entry; b is missing.",
"p": 1,
"c": "const m = new Map<string, number>([[\"a\", 1]]);\nconsole.log(m.get(\"b\") === undefined, m.size);",
"a": "true 1"
}
]
},
{
"t": "Type assertions and when not to use them",
"m": 12,
"b": "<p>A <strong>type assertion</strong> (<code>value as Type</code>) tells the compiler \"treat this as Type\". It changes nothing at run time and checks nothing; if you're wrong, you get exactly the bug TypeScript exists to prevent.</p>\n<pre><code>const el = document.getElementById(\"total\") as HTMLInputElement;  // you know it's an input</code></pre>\n<p>TypeScript only allows assertions between related types (<code>\"hi\" as number</code> is an error); forcing it with <code>as unknown as T</code> is a red flag in code review.</p>\n<p>Acceptable uses are narrow: DOM lookups where you control the HTML, <code>Object.keys</code> on a known object, and tests. Usually there's a better tool:</p>\n<ul><li>Narrowing (<code>typeof</code>, <code>in</code>, a type guard) instead of asserting.</li><li>An annotation (<code>const x: T = ...</code>) instead of <code>{...} as T</code>: annotations check the value; assertions don't. <code>{} as User</code> compiles and is missing every property.</li><li><code>satisfies</code> (Level 3) to check a value against a type while keeping its precise type.</li></ul>",
"exErr": true,
"ex": "type User = { name: string; email: string };\nconst a: User = { name: \"Ada\" };        // annotation: error, email missing\nconst b = { name: \"Ada\" } as User;      // assertion: compiles, but b.email is undefined\nconsole.log(b.email.toUpperCase());",
"task": "<p>The assertion hides a missing property and the program crashes. Replace the assertion with an annotation, add the missing <code>price</code> (<code>3.5</code>), and print <code>Tea: $3.50</code>.</p>",
"st": "type MenuItem = { name: string; price: number };\nconst item = { name: \"Tea\" } as MenuItem;\nconsole.log(`${item.name}: $${item.price.toFixed(2)}`);",
"ck": "assert(!/\\bas\\s+MenuItem/.test(tsSrc), \"Remove the as MenuItem assertion.\");\nassert(/item\\s*:\\s*MenuItem/.test(tsSrc), \"Annotate: const item: MenuItem = { ... }.\");\nassert(out.trim() === \"Tea: $3.50\", \"Print Tea: $3.50\");",
"h": "const item: MenuItem = { name: \"Tea\", price: 3.5 };",
"s": "type MenuItem = { name: string; price: number };\nconst item: MenuItem = { name: \"Tea\", price: 3.5 };\nconsole.log(`${item.name}: $${item.price.toFixed(2)}`);",
"deeper": "<p>The older angle-bracket syntax <code>&lt;User&gt;obj</code> means the same as <code>obj as User</code> but conflicts with JSX in .tsx files, so <code>as</code> is standard.</p>\n<p><code>as const</code> looks like an assertion but is different and safe: it makes the value's type as narrow as possible (literal types, readonly) rather than claiming a different type.</p>\n<p>A good team rule, enforced by typescript-eslint's <code>consistent-type-assertions</code>: no object-literal assertions, and every <code>as</code> needs a comment explaining why the compiler can't know.</p>",
"terms": [
[
"type assertion",
"value as T: an unchecked claim about a value's type."
],
[
"annotation vs assertion",
"Annotations check values; assertions don't."
],
[
"double assertion",
"as unknown as T: forcing an unrelated type, a red flag."
],
[
"as const",
"Makes a value's type as narrow as possible (not a claim)."
]
],
"mistakes": [
"Using as to silence errors.",
"Asserting object literals instead of annotating them.",
"Double assertions through unknown."
],
"recap": [
"as changes no behaviour and checks nothing.",
"Prefer annotations, narrowing and satisfies.",
"Allowed only when you truly know more than the compiler.",
"as const is safe."
],
"qs": [
{
"q": "Does this compile?",
"w": "string and number are unrelated.",
"tc": 1,
"c": "const n = \"hello\" as number;",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Assertions don't check completeness.",
"tc": 1,
"c": "type U = { name: string; age: number };\nconst u = { name: \"Ada\" } as U;",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "The annotation checks the value.",
"tc": 1,
"c": "type U = { name: string; age: number };\nconst u: U = { name: \"Ada\" };",
"a": "no"
},
{
"q": "What does as do at run time?",
"w": "It's erased.",
"o": [
"Nothing",
"Converts the value",
"Throws if wrong"
],
"a": 0
},
{
"q": "Which is safer for checking a value against a type?",
"w": "Annotations check.",
"o": [
"An annotation",
"An assertion"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The double assertion lied.",
"p": 1,
"c": "const v = \"42\" as unknown as number;\nconsole.log(typeof v);",
"a": "string"
}
]
},
{
"t": "Level project: a type-safe order tracker",
"m": 35,
"project": true,
"b": "<p>Model a delivery order's lifecycle so invalid states can't exist. Requirements (no <code>any</code>, no <code>as</code>):</p>\n<ul><li><code>type Item = { sku: string; name: string; qty: number; price: number }</code>.</li><li><code>type Order</code>: a discriminated union on <code>status</code> with four members, each having <code>id: number</code> and <code>items: Item[]</code>:<ul><li><code>\"placed\"</code>: <code>placedAt: string</code></li><li><code>\"out_for_delivery\"</code>: <code>driver: string</code></li><li><code>\"delivered\"</code>: <code>deliveredAt: string</code></li><li><code>\"cancelled\"</code>: <code>reason: string</code></li></ul></li><li><code>orderTotal(o: Order): number</code>: sum of qty × price.</li><li><code>summary(o: Order): string</code> with an exhaustive switch (using <code>assertNever</code>) producing: <code>#1 placed 10:02 · $12.50</code>, <code>#2 with Ana · $7.00</code>, <code>#3 delivered 11:40 · $3.25</code>, <code>#4 cancelled (out of stock)</code>.</li><li>An <code>orders: Order[]</code> array with the four orders, printed with <code>summary</code>.</li></ul>",
"ex": "type Light = { color: \"red\" } | { color: \"green\"; secondsLeft: number };\nconst show = (l: Light) => (l.color === \"red\" ? \"Stop\" : `Go (${l.secondsLeft}s)`);\nconsole.log(show({ color: \"green\", secondsLeft: 12 }));",
"task": "<p>Build the order tracker. The four orders: #1 placed at 10:02 with 5 × $2.50; #2 with driver Ana with 2 × $3.50; #3 delivered at 11:40 with 1 × $3.25; #4 cancelled (out of stock) with 1 × $9.99.</p>",
"st": "// type Item, type Order, assertNever, orderTotal, summary, orders",
"ck": "assert(!/\\bany\\b|\\bas\\s/.test(tsSrc), \"No any or as.\");\nassert(kinds.Order === \"type\" && [\"\\\"placed\\\"\", \"\\\"out_for_delivery\\\"\", \"\\\"delivered\\\"\", \"\\\"cancelled\\\"\"].every((s) => types.Order.includes(s)), \"Order needs the four status members.\");\nassert(/placedAt\\s*:\\s*string/.test(types.Order) && /driver\\s*:\\s*string/.test(types.Order) && /deliveredAt\\s*:\\s*string/.test(types.Order) && /reason\\s*:\\s*string/.test(types.Order), \"Each status needs its own property: placedAt, driver, deliveredAt, reason.\");\nassert(/assertNever\\s*\\(/.test(tsSrc) && /switch\\s*\\(\\s*o\\.status\\s*\\)/.test(tsSrc), \"summary should switch on o.status with an assertNever default.\");\nassert(types.orderTotal === \"(o: Order) => number\" && types.summary === \"(o: Order) => string\", \"Check orderTotal(o: Order): number and summary(o: Order): string.\");\nassert(out.trim() === \"#1 placed 10:02 · $12.50\\n#2 with Ana · $7.00\\n#3 delivered 11:40 · $3.25\\n#4 cancelled (out of stock)\", \"Check the four summary lines.\");",
"h": "type Base = { id: number; items: Item[] }; type Order = (Base & { status: \"placed\"; placedAt: string }) | ...",
"s": "type Item = { sku: string; name: string; qty: number; price: number };\ntype Base = { id: number; items: Item[] };\ntype Order =\n  | (Base & { status: \"placed\"; placedAt: string })\n  | (Base & { status: \"out_for_delivery\"; driver: string })\n  | (Base & { status: \"delivered\"; deliveredAt: string })\n  | (Base & { status: \"cancelled\"; reason: string });\n\nfunction assertNever(x: never): never {\n  throw new Error(\"Unhandled order: \" + JSON.stringify(x));\n}\n\nfunction orderTotal(o: Order): number {\n  return o.items.reduce((sum, i) => sum + i.qty * i.price, 0);\n}\n\nfunction summary(o: Order): string {\n  const money = `$${orderTotal(o).toFixed(2)}`;\n  switch (o.status) {\n    case \"placed\": return `#${o.id} placed ${o.placedAt} · ${money}`;\n    case \"out_for_delivery\": return `#${o.id} with ${o.driver} · ${money}`;\n    case \"delivered\": return `#${o.id} delivered ${o.deliveredAt} · ${money}`;\n    case \"cancelled\": return `#${o.id} cancelled (${o.reason})`;\n    default: return assertNever(o);\n  }\n}\n\nconst orders: Order[] = [\n  { id: 1, status: \"placed\", placedAt: \"10:02\", items: [{ sku: \"B1\", name: \"Bagel\", qty: 5, price: 2.5 }] },\n  { id: 2, status: \"out_for_delivery\", driver: \"Ana\", items: [{ sku: \"C2\", name: \"Cold brew\", qty: 2, price: 3.5 }] },\n  { id: 3, status: \"delivered\", deliveredAt: \"11:40\", items: [{ sku: \"M3\", name: \"Muffin\", qty: 1, price: 3.25 }] },\n  { id: 4, status: \"cancelled\", reason: \"out of stock\", items: [{ sku: \"S4\", name: \"Salad\", qty: 1, price: 9.99 }] },\n];\nfor (const o of orders) console.log(summary(o));",
"deeper": "<p>This is the pattern behind real dispatch and point-of-sale systems: each status carries exactly the data it needs. A \"delivered\" order without a delivery time, or a cancelled order with a driver, can't be constructed.</p>\n<p>Transitions can be typed too: <code>function dispatch(o: Extract&lt;Order, { status: \"placed\" }&gt;, driver: string): Extract&lt;Order, { status: \"out_for_delivery\" }&gt;</code> makes it a compile error to dispatch a delivered order. <code>Extract</code> is a utility type from Level 3.</p>\n<p>Libraries like XState formalise this as statecharts; the type idea is the same.</p>",
"terms": [
[
"state machine",
"A model where data moves between defined states."
],
[
"invalid state",
"A combination of data that shouldn't exist."
],
[
"discriminated union",
"The type pattern that encodes each state."
]
],
"mistakes": [
"A single Order type with many optional fields.",
"Forgetting the exhaustiveness check.",
"Computing totals separately in each branch."
],
"recap": [
"One union member per state.",
"Shared fields via an intersection base.",
"Exhaustive switch with assertNever.",
"Invalid states are unrepresentable."
],
"mac": "<p>Put the tracker in <code>orders.ts</code>, run <code>npx tsc --noEmit --strict orders.ts</code>, then add a fifth status <code>\"returned\"</code> to the union and watch the compiler point straight at <code>summary</code>. That guided refactor is what makes TypeScript worth it in large codebases.</p>",
"qs": [
{
"q": "Which property is the discriminant in this project?",
"w": "Each member has a literal status.",
"a": "status"
},
{
"q": "Does this compile with the project's types?",
"w": "A cancelled order has no placedAt.",
"tc": 1,
"c": "type Order = { status: \"placed\"; placedAt: string } | { status: \"cancelled\"; reason: string };\nconst o: Order = { status: \"cancelled\", placedAt: \"10:00\" };",
"a": "no"
},
{
"q": "What's printed?",
"w": "7 + 1.",
"p": 1,
"c": "const items = [{ qty: 2, price: 3.5 }, { qty: 1, price: 1 }];\nconsole.log(items.reduce((s, i) => s + i.qty * i.price, 0).toFixed(2));",
"a": "8.00"
},
{
"q": "Why use an assertNever default?",
"w": "Exhaustiveness.",
"o": [
"So adding a status breaks the build until it's handled",
"To make the code faster",
"It's required by switch"
],
"a": 0
},
{
"q": "How are the shared id and items fields added to every member?",
"w": "Base & { status: ... }.",
"o": [
"An intersection with a Base type",
"A union with Base",
"A type assertion"
],
"a": 0
},
{
"q": "Which utility type picks union members matching a shape?",
"w": "Extract<Order, { status: \"placed\" }>.",
"o": [
"Extract",
"Pick",
"Omit"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "type T = \"a\" | \"b\";\nconst xs: T[] = [\"a\", \"b\", \"a\"];\nconsole.log(xs.filter((x) => x === \"a\").length);",
"o": [
"2",
"1",
"3"
],
"a": "2",
"why": "Two a's."
},
{
"c": "type A = { x: number } | { y: string };\nconst v: A = { x: 1, y: \"two\" };",
"o": [
"yes",
"no"
],
"a": "yes",
"why": "A union accepts objects matching at least one member; excess checks allow known properties from any member.",
"tc": 1
},
{
"c": "interface P { name: string }\ninterface P { age: number }\nconst p: P = { name: \"Ada\" };",
"o": [
"no",
"yes"
],
"a": "no",
"why": "Merged: age is required.",
"tc": 1
},
{
"c": "function f(v: string | number) { return typeof v === \"string\" ? v.length : v * 2; }\nconsole.log(f(\"abc\") + f(4));",
"o": [
"11",
"7",
"3abc"
],
"a": "11",
"why": "3 + 8."
},
{
"c": "type S = { k: \"a\"; n: number } | { k: \"b\"; s: string };\nconst items: S[] = [{ k: \"a\", n: 2 }, { k: \"b\", s: \"hi\" }];\nconsole.log(items.map((i) => (i.k === \"a\" ? i.n * 10 : i.s)).join(\"|\"));",
"o": [
"20|hi",
"2|hi",
"a|b"
],
"a": "20|hi",
"why": "Narrowed per branch."
},
{
"c": "const r: Record<\"x\" | \"y\", number> = { x: 1, y: 2, z: 3 };",
"o": [
"no",
"yes"
],
"a": "no",
"why": "z is an excess property.",
"tc": 1
},
{
"c": "let size: \"S\" | \"M\" = \"S\";\nsize = \"L\";",
"o": [
"no",
"yes"
],
"a": "no",
"why": "L isn't allowed.",
"tc": 1
},
{
"c": "const v = { id: 1 } as { id: number; name: string };\nconsole.log(v.name === undefined);",
"o": [
"true",
"false"
],
"a": "true",
"why": "The assertion didn't add name."
},
{
"c": "type T = { a: number } & { b: number };\nconst t: T = { a: 1, b: 2 };\nconsole.log(Object.keys(t).length);",
"o": [
"2",
"1"
],
"a": "2",
"why": "Both properties."
},
{
"c": "const tally: Record<string, number> = {};\ntally.x = (tally.x ?? 0) + 1;\ntally.x = (tally.x ?? 0) + 1;\nconsole.log(tally.x);",
"o": [
"2",
"1",
"NaN"
],
"a": "2",
"why": "?? starts at 0."
}
],
"bugs": [
{
"c": "type Shape = { kind: \"sq\"; side: number } | { kind: \"circle\"; r: number };\nfunction area(s: Shape): number {\n  if (s.kind === \"sq\") return s.side ** 2;\n  return s.side * 3.14;\n}\nconsole.log(area({ kind: \"circle\", r: 1 }));",
"o": "3.14",
"tip": "The circle branch uses a property circles don't have: use r (3.14 × r × r).",
"fix": "type Shape = { kind: \"sq\"; side: number } | { kind: \"circle\"; r: number };\nfunction area(s: Shape): number {\n  if (s.kind === \"sq\") return s.side ** 2;\n  return 3.14 * s.r * s.r;\n}\nconsole.log(area({ kind: \"circle\", r: 1 }));"
},
{
"c": "type Mode = \"light\" | \"dark\";\nlet mode = \"dark\";\nfunction apply(m: Mode) { return `theme: ${m}`; }\nconsole.log(apply(mode));",
"o": "theme: dark",
"tip": "mode widened to string: annotate it as Mode.",
"fix": "type Mode = \"light\" | \"dark\";\nlet mode: Mode = \"dark\";\nfunction apply(m: Mode) { return `theme: ${m}`; }\nconsole.log(apply(mode));"
},
{
"c": "interface User { name: string; email: string }\nconst u: User = { name: \"Ada\", emial: \"ada@x.com\" };\nconsole.log(u.email);",
"o": "ada@x.com",
"tip": "A typo in the property name.",
"fix": "interface User { name: string; email: string }\nconst u: User = { name: \"Ada\", email: \"ada@x.com\" };\nconsole.log(u.email);"
},
{
"c": "function count(x: number | null): string {\n  return x ? `${x} items` : \"none\";\n}\nconsole.log(count(0));",
"o": "0 items",
"tip": "Truthiness treats 0 as missing: check for null explicitly.",
"fix": "function count(x: number | null): string {\n  return x !== null ? `${x} items` : \"none\";\n}\nconsole.log(count(0));"
},
{
"c": "type Res = { ok: true; data: number[] } | { ok: false; error: string };\nfunction show(r: Res) { return r.data.length; }\nconsole.log(show({ ok: true, data: [1, 2] }));",
"o": "2",
"tip": "Narrow on ok before reading data (return 0 when not ok).",
"fix": "type Res = { ok: true; data: number[] } | { ok: false; error: string };\nfunction show(r: Res) { return r.ok ? r.data.length : 0; }\nconsole.log(show({ ok: true, data: [1, 2] }));"
},
{
"c": "type Day = \"sat\" | \"sun\";\nconst hours: Record<Day, number> = { sat: 6 };\nconsole.log(hours.sat + hours.sun);",
"o": "10",
"tip": "Record with a union key needs every key: sun is 4.",
"fix": "type Day = \"sat\" | \"sun\";\nconst hours: Record<Day, number> = { sat: 6, sun: 4 };\nconsole.log(hours.sat + hours.sun);"
},
{
"c": "type Item = { name: string; price: number };\nconst tea = { name: \"Tea\" } as Item;\nconsole.log(tea.price.toFixed(2));",
"o": "2.00",
"tip": "The assertion hid a missing price: annotate instead and add price 2.",
"fix": "type Item = { name: string; price: number };\nconst tea: Item = { name: \"Tea\", price: 2 };\nconsole.log(tea.price.toFixed(2));"
},
{
"c": "type C = \"r\" | \"g\" | \"b\";\nfunction hex(c: C): string {\n  switch (c) {\n    case \"r\": return \"#f00\";\n    case \"g\": return \"#0f0\";\n  }\n}\nconsole.log(hex(\"b\"));",
"o": "#00f",
"tip": "One case is missing.",
"fix": "type C = \"r\" | \"g\" | \"b\";\nfunction hex(c: C): string {\n  switch (c) {\n    case \"r\": return \"#f00\";\n    case \"g\": return \"#0f0\";\n    case \"b\": return \"#00f\";\n  }\n}\nconsole.log(hex(\"b\"));"
}
]
});
