/* generated from course-src/typescript/l2.txt — edit the source, not this file */
LEVELS.push({
"n": 2,
"title": "Functions in depth and first generics",
"blurb": "Function types and callbacks, optional, default and rest parameters, options objects, overloads, custom type guards and assertion functions, readonly inputs, and generic functions with constraints, ending with a reusable typed utility library.",
"lessons": [
{
"t": "Function types and callbacks",
"m": 14,
"b": "<p>Functions are values, so they have types. A <strong>function type</strong> looks like an arrow function without a body:</p>\n<pre><code>type Formatter = (value: number) =&gt; string;\nconst dollars: Formatter = (v) =&gt; `$${v.toFixed(2)}`;   // v is inferred as number</code></pre>\n<p>Function types describe <strong>callbacks</strong>: functions you pass to other functions.</p>\n<pre><code>function applyAll(values: number[], fn: (v: number) =&gt; number): number[] {\n  return values.map(fn);\n}</code></pre>\n<p>Parameter names in function types are just documentation; only their types and order matter. A callback with <em>fewer</em> parameters is fine (that's why <code>arr.map(n =&gt; n * 2)</code> works even though map passes three arguments). A callback type returning <code>void</code> accepts functions that return something; the result is simply ignored.</p>",
"ex": "type Rule = (password: string) => string | null;   // null means OK\nconst minLength: Rule = (p) => (p.length >= 8 ? null : \"at least 8 characters\");\nconst hasDigit: Rule = (p) => (/\\d/.test(p) ? null : \"a number\");\n\nfunction check(p: string, rules: Rule[]): string[] {\n  return rules.map((r) => r(p)).filter((m): m is string => m !== null);\n}\nconsole.log(check(\"hello\", [minLength, hasDigit]));\nconsole.log(check(\"hello123\", [minLength, hasDigit]));",
"task": "<p>Declare <code>type Discount = (subtotal: number) =&gt; number</code> (it returns the new total). Create <code>tenOff: Discount</code> (subtract 10, never below 0) and <code>fifteenPercent: Discount</code>. Write <code>applyDiscounts(subtotal: number, discounts: Discount[]): number</code> that applies them in order. Print <code>applyDiscounts(100, [tenOff, fifteenPercent])</code>: <code>76.5</code>.</p>",
"st": "// type Discount = ...",
"ck": "assert(types.Discount === \"(subtotal: number) => number\", \"Declare type Discount = (subtotal: number) => number.\");\nassert(/tenOff\\s*:\\s*Discount/.test(tsSrc) && /fifteenPercent\\s*:\\s*Discount/.test(tsSrc), \"Annotate tenOff and fifteenPercent as Discount.\");\nassert(types.applyDiscounts === \"(subtotal: number, discounts: Discount[]) => number\", \"applyDiscounts should be (subtotal: number, discounts: Discount[]) => number.\");\nassert(out.trim() === \"76.5\", \"Print 76.5.\");",
"h": "return discounts.reduce((total, d) => d(total), subtotal);",
"s": "type Discount = (subtotal: number) => number;\nconst tenOff: Discount = (s) => Math.max(0, s - 10);\nconst fifteenPercent: Discount = (s) => s * 0.85;\n\nfunction applyDiscounts(subtotal: number, discounts: Discount[]): number {\n  return discounts.reduce((total, d) => d(total), subtotal);\n}\nconsole.log(applyDiscounts(100, [tenOff, fifteenPercent]));",
"deeper": "<p>The example's <code>(m): m is string =&gt; ...</code> is a type predicate (later this level): it tells <code>filter</code> that the result contains only strings. Since TypeScript 5.5, simple predicates like <code>m =&gt; m !== null</code> are inferred automatically.</p>\n<p>Function types can also be written as call signatures in an object type: <code>type Formatter = { (value: number): string; locale: string }</code>, for functions that also have properties.</p>\n<p>Under <code>strictFunctionTypes</code>, function parameters are checked contravariantly: a function accepting <code>string | number</code> can be used where one accepting <code>string</code> is expected, but not the reverse. Intuition: the callback must handle everything the caller might pass.</p>",
"terms": [
[
"function type",
"A type like (x: number) => string."
],
[
"callback",
"A function passed to another function."
],
[
"contextual typing",
"Inferring callback parameter types from where it's used."
],
[
"contravariance",
"Parameter types can be wider, not narrower, in a compatible function."
]
],
"mistakes": [
"Annotating callback parameters that are already inferred.",
"Using Function as a type (it accepts anything and checks nothing).",
"Expecting a callback with more required parameters to fit."
],
"recap": [
"(params) => Return describes a function.",
"Callbacks infer their parameter types.",
"Fewer parameters is fine; more is not.",
"void return types ignore results."
],
"qs": [
{
"q": "Does this compile?",
"w": "Fewer parameters is fine.",
"tc": 1,
"c": "type Fn = (a: number, b: number) => number;\nconst add: Fn = (a) => a;",
"a": "yes"
},
{
"q": "Does this compile?",
"w": "The callback would need an argument that's never passed.",
"tc": 1,
"c": "type Fn = (a: number) => number;\nconst add: Fn = (a, b) => a + b;",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "2 → 6 → 18.",
"p": 1,
"c": "const twice = (f: (n: number) => number, x: number) => f(f(x));\nconsole.log(twice((n) => n * 3, 2));",
"a": "18"
},
{
"q": "Does this compile?",
"w": "A void return type ignores the result.",
"tc": 1,
"c": "type Logger = (msg: string) => void;\nconst log: Logger = (m) => m.length;",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Which type should you avoid for callbacks?",
"w": "It checks nothing.",
"o": [
"Function",
"(x: number) => void",
"() => string"
],
"a": 0
},
{
"q": "What's printed?",
"w": "(4 + 1) × 10.",
"p": 1,
"c": "const ops: ((n: number) => number)[] = [(n) => n + 1, (n) => n * 10];\nconsole.log(ops.reduce((acc, f) => f(acc), 4));",
"a": "50"
}
]
},
{
"t": "Optional, default and rest parameters",
"m": 12,
"b": "<p>Three ways to make calls flexible:</p>\n<ul><li><strong>Optional</strong> <code>p?: T</code>: inside the function its type is <code>T | undefined</code>.</li><li><strong>Default</strong> <code>p = value</code>: type inferred from the value; inside, it's always defined.</li><li><strong>Rest</strong> <code>...ps: T[]</code>: any number of arguments collected into an array. Must be last.</li></ul>\n<pre><code>function total(taxRate = 0.0725, ...prices: number[]): number { ... }\ntotal(undefined, 3, 4.5);   // passing undefined uses the default</code></pre>\n<p>Rest parameters can also be tuples, for precise argument lists: <code>...args: [string, number]</code>. And spreading arrays into calls is checked: <code>Math.max(...nums)</code> requires <code>nums</code> to be numbers.</p>",
"ex": "function joinNames(separator = \", \", ...names: string[]): string {\n  return names.join(separator);\n}\nconsole.log(joinNames(undefined, \"Ada\", \"Grace\", \"Linus\"));\nconsole.log(joinNames(\" & \", \"Salt\", \"Pepper\"));\n\nfunction logEvent(name: string, ...details: [ms: number, ok: boolean]) {\n  console.log(name, details);\n}\nlogEvent(\"sync\", 120, true);",
"task": "<p>Write <code>receipt(storeName: string, taxRate: number = 0.08, ...prices: number[]): string</code> returning <code>STORE: $X</code> where STORE is uppercased and X is the sum of prices with tax, 2 decimals. Print <code>receipt(\"corner shop\", undefined, 2.5, 4, 1.5)</code>: <code>CORNER SHOP: $8.64</code>.</p>",
"st": "// function receipt(...)",
"ck": "assert(/\\.\\.\\.prices\\s*:\\s*number\\[\\]/.test(tsSrc), \"Use a rest parameter ...prices: number[].\");\nassert(/taxRate\\s*(:\\s*number\\s*)?=\\s*0\\.08/.test(tsSrc), \"Give taxRate a default of 0.08.\");\nassert(out.trim() === \"CORNER SHOP: $8.64\", \"Print CORNER SHOP: $8.64\");",
"h": "const sum = prices.reduce((a, b) => a + b, 0); return `${storeName.toUpperCase()}: $${(sum * (1 + taxRate)).toFixed(2)}`;",
"s": "function receipt(storeName: string, taxRate: number = 0.08, ...prices: number[]): string {\n  const sum = prices.reduce((a, b) => a + b, 0);\n  return `${storeName.toUpperCase()}: $${(sum * (1 + taxRate)).toFixed(2)}`;\n}\nconsole.log(receipt(\"corner shop\", undefined, 2.5, 4, 1.5));",
"deeper": "<p>A default in the middle of the list forces callers to pass <code>undefined</code>, which is clunky; that's a sign you want an options object (next lesson).</p>\n<p>Rest parameters are typed arrays, so all of the array methods are available and typed. The <code>arguments</code> object of old-style functions isn't typed usefully: prefer rest parameters.</p>\n<p><code>Parameters&lt;typeof fn&gt;</code> (Level 3) extracts a function's parameter list as a tuple, handy for wrappers that forward arguments.</p>",
"terms": [
[
"optional parameter",
"p?: T, may be omitted; T | undefined inside."
],
[
"default parameter",
"p = value, used when the argument is missing or undefined."
],
[
"rest parameter",
"...ps: T[], collects remaining arguments."
],
[
"spread argument",
"f(...arr), passing array elements as arguments."
]
],
"mistakes": [
"Putting a rest parameter anywhere but last.",
"Using an optional parameter without handling undefined.",
"Long positional parameter lists instead of an options object."
],
"recap": [
"? = may be missing; default = filled in.",
"Rest collects extras into a typed array.",
"Pass undefined to use a middle default.",
"Many options → an options object."
],
"qs": [
{
"q": "Does this compile?",
"w": "Rest parameters must be last.",
"tc": 1,
"c": "function f(...xs: number[], last: string) {}",
"a": "no"
},
{
"q": "What's printed?",
"w": "b defaults to 6.",
"p": 1,
"c": "function f(a: number, b = a * 2) { return a + b; }\nconsole.log(f(3), f(3, 1));",
"a": "9 4"
},
{
"q": "Does this compile?",
"w": "x may be undefined.",
"tc": 1,
"c": "function f(x?: number) { return x.toFixed(1); }",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "No arguments gives an empty array.",
"p": 1,
"c": "const sum = (...n: number[]) => n.reduce((a, b) => a + b, 0);\nconsole.log(sum(), sum(1, 2, 3));",
"a": "0 6"
},
{
"q": "Does this compile?",
"w": "The array includes a string.",
"tc": 1,
"c": "const nums = [1, \"2\", 3];\nconsole.log(Math.max(...nums));",
"a": "no"
},
{
"q": "What does passing undefined for a parameter with a default do?",
"w": "undefined triggers defaults.",
"o": [
"Uses the default",
"Passes undefined through",
"Throws"
],
"a": 0
}
]
},
{
"t": "Options objects and destructured parameters",
"m": 12,
"b": "<p>When a function takes more than two or three settings, use a single <strong>options object</strong>. Calls become self-describing, order stops mattering, and adding options later doesn't break callers:</p>\n<pre><code>type SearchOptions = { query: string; limit?: number; sort?: \"price\" | \"name\"; inStockOnly?: boolean };\n\nfunction search({ query, limit = 10, sort = \"name\", inStockOnly = false }: SearchOptions) {\n  ...\n}\nsearch({ query: \"protein\", sort: \"price\" });</code></pre>\n<p>Destructuring with defaults in the parameter gives you local variables that are always defined. Note where the type goes: after the whole pattern, not inside it (<code>{ query: string }</code> inside a destructuring pattern would <em>rename</em> query to a variable called string!).</p>",
"ex": "type FormatOptions = { currency?: string; decimals?: number; showSign?: boolean };\nfunction money(amount: number, { currency = \"$\", decimals = 2, showSign = false }: FormatOptions = {}): string {\n  const sign = showSign && amount > 0 ? \"+\" : \"\";\n  return `${sign}${currency}${amount.toFixed(decimals)}`;\n}\nconsole.log(money(5));\nconsole.log(money(5, { showSign: true }));\nconsole.log(money(1234.5, { currency: \"€\", decimals: 0 }));",
"task": "<p>Refactor <code>makeLabel</code> to take one options object of type <code>LabelOptions = { name: string; price: number; unit?: string; sale?: boolean }</code>, destructured with defaults <code>unit = \"each\"</code> and <code>sale = false</code>. Keep the same output for the two calls (rewritten as options): <code>Bananas $0.25/each</code> and <code>SALE Rice $1.99/lb</code>.</p>",
"st": "function makeLabel(name: string, price: number, unit: string = \"each\", sale: boolean = false): string {\n  return `${sale ? \"SALE \" : \"\"}${name} $${price.toFixed(2)}/${unit}`;\n}\nconsole.log(makeLabel(\"Bananas\", 0.25));\nconsole.log(makeLabel(\"Rice\", 1.99, \"lb\", true));",
"ck": "assert(kinds.LabelOptions === \"type\" && /unit\\?\\s*:\\s*string/.test(types.LabelOptions) && /sale\\?\\s*:\\s*boolean/.test(types.LabelOptions), \"Declare type LabelOptions = { name: string; price: number; unit?: string; sale?: boolean }.\");\nassert(types.makeLabel === \"({ name, price, unit, sale }: LabelOptions) => string\", \"makeLabel should take one destructured LabelOptions parameter. It's \" + types.makeLabel + \".\");\nassert(out.trim() === \"Bananas $0.25/each\\nSALE Rice $1.99/lb\", \"Keep the same two lines of output.\");",
"h": "function makeLabel({ name, price, unit = \"each\", sale = false }: LabelOptions): string",
"s": "type LabelOptions = { name: string; price: number; unit?: string; sale?: boolean };\nfunction makeLabel({ name, price, unit = \"each\", sale = false }: LabelOptions): string {\n  return `${sale ? \"SALE \" : \"\"}${name} $${price.toFixed(2)}/${unit}`;\n}\nconsole.log(makeLabel({ name: \"Bananas\", price: 0.25 }));\nconsole.log(makeLabel({ name: \"Rice\", price: 1.99, unit: \"lb\", sale: true }));",
"deeper": "<p>The <code>= {}</code> default on the whole parameter (as in the example) lets callers omit the options object entirely.</p>\n<p>Boolean arguments are the classic readability trap: <code>makeLabel(\"Rice\", 1.99, \"lb\", true)</code> doesn't say what true means. Options objects (or literal unions like <code>mode: \"sale\" | \"regular\"</code>) fix that.</p>\n<p>This is how most modern library APIs look: <code>fetch(url, { method, headers })</code>, <code>new Intl.NumberFormat(locale, { style: \"currency\" })</code>.</p>",
"terms": [
[
"options object",
"A single object parameter holding named settings."
],
[
"destructured parameter",
"A parameter written as a pattern: ({ a, b }: T)."
],
[
"boolean trap",
"Unreadable calls like f(true, false)."
]
],
"mistakes": [
"Writing the types inside the destructuring pattern.",
"Long positional parameter lists.",
"Forgetting = {} when the whole options object is optional."
],
"recap": [
"Many settings → one options object.",
"Destructure with defaults in the parameter.",
"The type goes after the whole pattern.",
"Calls become self-documenting."
],
"qs": [
{
"q": "What's printed?",
"w": "Defaults fill missing options.",
"p": 1,
"c": "function f({ a = 1, b = 2 }: { a?: number; b?: number } = {}) { return a * b; }\nconsole.log(f(), f({ b: 5 }));",
"a": "2 5"
},
{
"q": "Does this compile?",
"w": "b is required.",
"tc": 1,
"c": "function f({ a, b }: { a: number; b: number }) { return a + b; }\nf({ a: 1 });",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Order doesn't matter in objects.",
"tc": 1,
"c": "function f({ a, b }: { a: number; b: number }) { return a + b; }\nf({ b: 2, a: 1 });",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "In function f({ name: string }) what is string?",
"w": "Types go after the pattern.",
"o": [
"A new variable name (renaming), not a type",
"The type of name"
],
"a": 0
},
{
"q": "What's the \"boolean trap\"?",
"w": "Options objects fix it.",
"o": [
"Calls like f(true, false) whose meaning is unclear",
"Booleans that can't be null",
"Using === with booleans"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The option overrides the default.",
"p": 1,
"c": "type O = { greeting?: string };\nconst hi = (name: string, { greeting = \"Hi\" }: O = {}) => `${greeting}, ${name}`;\nconsole.log(hi(\"Ada\", { greeting: \"Hey\" }));",
"a": "Hey, Ada"
}
]
},
{
"t": "Function overloads",
"m": 12,
"b": "<p>Sometimes a function's return type depends on its input in a way a single signature can't express. <strong>Overloads</strong> list several call signatures, followed by one implementation that handles them all:</p>\n<pre><code>function parse(input: string): number;\nfunction parse(input: string[]): number[];\nfunction parse(input: string | string[]): number | number[] {\n  return Array.isArray(input) ? input.map(Number) : Number(input);\n}\nconst a = parse(\"4\");          // number\nconst b = parse([\"1\", \"2\"]);   // number[]</code></pre>\n<p>Callers see only the overload signatures, not the implementation signature. The implementation must be compatible with all of them (TypeScript checks this loosely, so test it).</p>\n<p>Before reaching for overloads, consider simpler options: a union parameter when the return type doesn't depend on the input, optional parameters, or a generic (later this level). Overloads are best for library-style functions with genuinely different call shapes.</p>",
"ex": "function pad(value: string, width: number): string;\nfunction pad(value: number, width: number): string;\nfunction pad(value: string | number, width: number): string {\n  return String(value).padStart(width, typeof value === \"number\" ? \"0\" : \" \");\n}\nconsole.log(pad(7, 3), `[${pad(\"ab\", 4)}]`);\n\nfunction first(s: string): string;\nfunction first<T>(arr: T[]): T | undefined;\nfunction first(x: string | unknown[]): unknown {\n  return x[0];\n}\nconst c = first(\"hey\");\nconst n = first([10, 20]);\nconsole.log(c.toUpperCase(), n);",
"task": "<p>Write overloads for <code>toList</code>: given a <code>string</code>, return <code>string[]</code> (split on commas, trimmed); given a <code>number</code>, return <code>number[]</code> (the numbers 1 to n). Implement with a single implementation signature. Print <code>toList(\" a, b ,c\")</code> and <code>toList(3)</code>.</p>",
"st": "function toList(input: string | number): string[] | number[] {\n  if (typeof input === \"string\") return input.split(\",\").map((s) => s.trim());\n  return Array.from({ length: input }, (_, i) => i + 1);\n}\nconst words: string[] = toList(\" a, b ,c\");\nconst nums: number[] = toList(3);\nconsole.log(words);\nconsole.log(nums);",
"ck": "assert((tsSrc.match(/function\\s+toList\\s*\\(/g) || []).length === 3, \"Write two overload signatures plus one implementation.\");\nassert(types.words === \"string[]\" && types.nums === \"number[]\", \"The overloads should make toList(string) return string[] and toList(number) return number[].\");\nassert(out.trim() === \"[ 'a', 'b', 'c' ]\\n[ 1, 2, 3 ]\", \"Print [ 'a', 'b', 'c' ] then [ 1, 2, 3 ].\");",
"h": "function toList(input: string): string[]; function toList(input: number): number[]; then the implementation.",
"s": "function toList(input: string): string[];\nfunction toList(input: number): number[];\nfunction toList(input: string | number): string[] | number[] {\n  if (typeof input === \"string\") return input.split(\",\").map((s) => s.trim());\n  return Array.from({ length: input }, (_, i) => i + 1);\n}\nconst words: string[] = toList(\" a, b ,c\");\nconst nums: number[] = toList(3);\nconsole.log(words);\nconsole.log(nums);",
"deeper": "<p>Overloads are resolved top to bottom; the first matching signature wins, so put more specific signatures first.</p>\n<p>Many built-in functions are overloaded: <code>document.createElement(\"input\")</code> returns <code>HTMLInputElement</code> while <code>createElement(\"div\")</code> returns <code>HTMLDivElement</code> (via a mapped type, a modern alternative), and <code>Array.prototype.reduce</code> has several signatures.</p>\n<p>Conditional types (Level 5) can sometimes replace overloads with a single generic signature, but overloads usually give clearer error messages.</p>",
"terms": [
[
"overload signature",
"One of several call signatures listed before an implementation."
],
[
"implementation signature",
"The real function signature, hidden from callers."
],
[
"overload resolution",
"Choosing the first signature that matches a call."
]
],
"mistakes": [
"Calling with the implementation signature (it isn't visible).",
"Using overloads where a union or generic is simpler.",
"Putting general signatures before specific ones."
],
"recap": [
"List signatures, then one implementation.",
"Callers see only the overloads.",
"Return types can depend on inputs.",
"Prefer simpler tools when they work."
],
"qs": [
{
"q": "Does this compile?",
"w": "No overload accepts a boolean.",
"tc": 1,
"c": "function f(x: string): string;\nfunction f(x: number): number;\nfunction f(x: string | number) { return x; }\nf(true);",
"a": "no"
},
{
"q": "Does this compile?",
"w": "The number overload returns number.",
"tc": 1,
"c": "function f(x: string): string;\nfunction f(x: number): number;\nfunction f(x: string | number) { return x; }\nconst r: number = f(5);",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Can callers use the implementation signature directly?",
"w": "It's hidden.",
"o": [
"No, only the overloads are visible",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "3 + 1.",
"p": 1,
"c": "function len(s: string): number;\nfunction len(a: unknown[]): number;\nfunction len(x: string | unknown[]) { return x.length; }\nconsole.log(len(\"abc\") + len([1]));",
"a": "4"
},
{
"q": "In which order are overloads tried?",
"w": "First match wins.",
"o": [
"Top to bottom",
"Bottom to top",
"Most general first"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "No single overload accepts string | number.",
"tc": 1,
"c": "function g(x: string): string;\nfunction g(x: number): number;\nfunction g(x: string | number) { return x; }\ng(Math.random() > 0.5 ? \"a\" : 1);",
"a": "no"
}
]
},
{
"t": "Type predicates: custom type guards",
"m": 14,
"b": "<p>Narrowing with <code>typeof</code> and <code>in</code> works inline. To reuse a check, write a function whose return type is a <strong>type predicate</strong> <code>param is Type</code>:</p>\n<pre><code>type Cat = { meows: true; name: string };\ntype Dog = { barks: true; name: string };\nfunction isCat(pet: Cat | Dog): pet is Cat {\n  return \"meows\" in pet;\n}\nif (isCat(p)) { p.meows }   // p is Cat here; in else, Dog</code></pre>\n<p>Type guards are essential for <strong>validating unknown data</strong>: they turn runtime checks into compile-time knowledge.</p>\n<pre><code>function isProduct(x: unknown): x is Product {\n  return typeof x === \"object\" &amp;&amp; x !== null &amp;&amp; \"sku\" in x &amp;&amp; typeof x.sku === \"string\" &amp;&amp; ...;\n}</code></pre>\n<p>They also make <code>filter</code> narrow arrays: <code>items.filter(isProduct)</code> returns <code>Product[]</code>. The compiler trusts your predicate, so the check must be correct: a wrong guard is as dangerous as a wrong assertion.</p>",
"ex": "type Product = { sku: string; price: number };\nfunction isProduct(x: unknown): x is Product {\n  return typeof x === \"object\" && x !== null &&\n    \"sku\" in x && typeof x.sku === \"string\" &&\n    \"price\" in x && typeof x.price === \"number\";\n}\nconst rows: unknown[] = JSON.parse('[{\"sku\":\"A\",\"price\":2},{\"sku\":\"B\"},\"junk\",{\"sku\":\"C\",\"price\":5}]');\nconst products = rows.filter(isProduct);\nconsole.log(products.map((p) => p.sku).join(\",\"), products.reduce((s, p) => s + p.price, 0));",
"task": "<p>Write <code>isNonEmptyString(x: unknown): x is string</code> (true for strings with at least one non-space character). Use it to filter <code>inputs</code> to <code>names</code> (inferred as <code>string[]</code>) and print them uppercased, joined with <code>\", \"</code>: <code>ADA, GRACE</code>.</p>",
"st": "const inputs: unknown[] = [\"Ada\", \"\", 42, \"  \", null, \"Grace\"];\n// isNonEmptyString, then names",
"ck": "assert(types.isNonEmptyString === \"(x: unknown) => x is string\", \"Declare isNonEmptyString(x: unknown): x is string. It's \" + types.isNonEmptyString + \".\");\nassert(types.names === \"string[]\", \"names should be string[] via filter(isNonEmptyString). It's \" + types.names + \".\");\nassert(out.trim() === \"ADA, GRACE\", \"Print ADA, GRACE\");",
"h": "return typeof x === \"string\" && x.trim().length > 0;",
"s": "const inputs: unknown[] = [\"Ada\", \"\", 42, \"  \", null, \"Grace\"];\nfunction isNonEmptyString(x: unknown): x is string {\n  return typeof x === \"string\" && x.trim().length > 0;\n}\nconst names = inputs.filter(isNonEmptyString);\nconsole.log(names.map((n) => n.toUpperCase()).join(\", \"));",
"deeper": "<p>The example's <code>\"sku\" in x &amp;&amp; typeof x.sku === \"string\"</code> relies on TypeScript 4.9+, where <code>in</code> narrows unknown objects to include the checked key.</p>\n<p>A predicate narrows in both directions: in the else branch the value is <em>not</em> the type. With <code>x is string</code> on <code>string | number</code>, the else branch gets <code>number</code>. That's why a predicate that returns false for some valid strings (like empty ones here) can be subtly misleading when used with if/else on unions.</p>\n<p>Hand-written guards get long for nested data; schema libraries like Zod generate both the guard and the type from one definition (Level 6).</p>",
"terms": [
[
"type predicate",
"A return type like x is T that narrows when the function returns true."
],
[
"user-defined type guard",
"A function with a type predicate."
],
[
"validation",
"Checking unknown data at run time."
]
],
"mistakes": [
"Writing a predicate that doesn't actually check what it claims.",
"Forgetting null is typeof \"object\".",
"Repeating the same inline checks instead of a reusable guard."
],
"recap": [
"function isT(x: unknown): x is T.",
"true → x is T; false → x is not T.",
"filter(isT) narrows arrays.",
"The compiler trusts you: check correctly."
],
"qs": [
{
"q": "Does this compile?",
"w": "The guard narrows v.",
"tc": 1,
"c": "function isNum(x: unknown): x is number { return typeof x === \"number\"; }\nconst v: unknown = 3;\nif (isNum(v)) console.log(v.toFixed(1));",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A plain boolean filter.",
"p": 1,
"c": "const isEven = (n: number): boolean => n % 2 === 0;\nconsole.log([1, 2, 3, 4].filter(isEven).length);",
"a": "2"
},
{
"q": "What type does names have?",
"w": "The predicate narrows the array.",
"c": "const xs: (string | null)[] = [\"a\", null];\nconst names = xs.filter((x): x is string => x !== null);",
"a": "string[]"
},
{
"q": "Does this compile?",
"w": "Narrowed in both branches.",
"tc": 1,
"c": "type A = { a: number };\ntype B = { b: string };\nfunction isA(v: A | B): v is A { return \"a\" in v; }\nfunction f(v: A | B) { return isA(v) ? v.a : v.b; }",
"a": "yes"
},
{
"q": "What happens if a type predicate's check is wrong?",
"w": "Guards are trusted.",
"o": [
"The compiler trusts it and bugs slip through",
"A compile error",
"A runtime error immediately"
],
"a": 0
},
{
"q": "What does the else branch of if (isString(x)) give for x: string | number?",
"w": "Predicates narrow both ways.",
"o": [
"number",
"string",
"unknown"
],
"a": 0
}
]
},
{
"t": "Assertion functions",
"m": 10,
"b": "<p>An <strong>assertion function</strong> throws if a condition is false, and tells TypeScript that after the call the condition holds. Its return type uses <code>asserts</code>:</p>\n<pre><code>function assert(condition: unknown, message: string): asserts condition {\n  if (!condition) throw new Error(message);\n}\nfunction assertIsString(x: unknown): asserts x is string {\n  if (typeof x !== \"string\") throw new TypeError(\"Expected a string\");\n}\nconst raw: unknown = getInput();\nassertIsString(raw);\nraw.toUpperCase();   // raw is string from here on</code></pre>\n<p>Assertions suit \"this should never happen\" checks and validating inputs at the start of a function, where throwing is the right response. Type predicates suit branching (\"handle both cases\").</p>\n<p>A quirk: assertion functions must be called through an explicitly typed name (a <code>function</code> declaration or a <code>const</code> with an annotation), otherwise TypeScript reports TS2775.</p>",
"ex": "function assertPositive(n: number, label: string): asserts n {\n  if (!(n > 0)) throw new RangeError(`${label} must be positive, got ${n}`);\n}\nfunction pricePerUnit(price: number, qty: number): number {\n  assertPositive(qty, \"qty\");\n  return price / qty;\n}\nconsole.log(pricePerUnit(12, 4));\ntry { pricePerUnit(12, 0); } catch (e) { console.log(e instanceof Error ? e.message : e); }",
"task": "<p>Write <code>assertIsNumberArray(x: unknown): asserts x is number[]</code> that throws a <code>TypeError(\"Expected an array of numbers\")</code> unless x is an array whose elements are all numbers. Then the existing code compiles and prints <code>6</code>; a second call with <code>[\"1\"]</code> should be caught and print the message.</p>",
"st": "const data: unknown = JSON.parse(\"[1, 2, 3]\");\nassertIsNumberArray(data);\nconsole.log(data.reduce((a, b) => a + b, 0));\ntry {\n  const bad: unknown = [\"1\"];\n  assertIsNumberArray(bad);\n} catch (e) {\n  console.log(e instanceof Error ? e.message : e);\n}",
"ck": "assert(types.assertIsNumberArray === \"(x: unknown) => asserts x is number[]\", \"Declare assertIsNumberArray(x: unknown): asserts x is number[]. It's \" + types.assertIsNumberArray + \".\");\nassert(out.trim() === \"6\\nExpected an array of numbers\", \"Print 6 then Expected an array of numbers.\");",
"h": "if (!Array.isArray(x) || !x.every((v) => typeof v === \"number\")) throw new TypeError(\"Expected an array of numbers\");",
"s": "function assertIsNumberArray(x: unknown): asserts x is number[] {\n  if (!Array.isArray(x) || !x.every((v) => typeof v === \"number\")) {\n    throw new TypeError(\"Expected an array of numbers\");\n  }\n}\nconst data: unknown = JSON.parse(\"[1, 2, 3]\");\nassertIsNumberArray(data);\nconsole.log(data.reduce((a, b) => a + b, 0));\ntry {\n  const bad: unknown = [\"1\"];\n  assertIsNumberArray(bad);\n} catch (e) {\n  console.log(e instanceof Error ? e.message : e);\n}",
"deeper": "<p>Node's built-in <code>assert</code> module is typed as an assertion function (<code>assert(value): asserts value</code>), so <code>assert(user)</code> narrows <code>user</code> to non-null in Node code.</p>\n<p>A common surprise: testing helpers like Vitest's <code>expect(x).toBeDefined()</code> do <em>not</em> narrow, because <code>expect</code> isn't an assertion function. Use an explicit assertion function in tests when you need narrowing.</p>\n<p>Assertion functions declared as arrow functions need an explicit annotation on the variable: <code>const assertX: (v: unknown) =&gt; asserts v is X = (v) =&gt; { ... }</code>.</p>",
"terms": [
[
"assertion function",
"A function with an asserts return type that throws or narrows."
],
[
"asserts condition",
"The condition is true after the call returns."
],
[
"asserts x is T",
"x has type T after the call returns."
]
],
"mistakes": [
"Using an assertion when the caller should handle both cases.",
"Forgetting to actually throw on failure.",
"Calling an un-annotated arrow assertion (TS2775)."
],
"recap": [
"asserts x is T: narrows after the call.",
"Throws on failure.",
"Good for invariants and input checks.",
"Predicates for branching, assertions for guarantees."
],
"qs": [
{
"q": "Does this compile?",
"w": "v is string after the call.",
"tc": 1,
"c": "function assertStr(x: unknown): asserts x is string {\n  if (typeof x !== \"string\") throw new Error();\n}\nconst v: unknown = \"hi\";\nassertStr(v);\nconsole.log(v.length);",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What's printed?",
"w": "0 is falsy, so it throws.",
"p": 1,
"c": "function check(n: number): asserts n {\n  if (!n) throw new Error(\"zero\");\n}\ntry { check(0); console.log(\"ok\"); } catch (e) { console.log(\"caught\"); }",
"a": "caught"
},
{
"q": "Which return type makes a function narrow by throwing?",
"w": "x is T is a predicate.",
"o": [
"asserts x is T",
"x is T",
"never"
],
"a": 0
},
{
"q": "When is an assertion function better than a type predicate?",
"w": "Invariants and input checks.",
"o": [
"When failure should stop execution",
"When you want if/else branches",
"Never"
],
"a": 0
},
{
"q": "What does asserts condition mean?",
"w": "Otherwise it throws.",
"o": [
"The condition is truthy after the call returns",
"The function returns a boolean"
],
"a": 0
},
{
"q": "What's printed?",
"w": "name is string after the assertion.",
"p": 1,
"c": "function nonNull<T>(v: T | null): asserts v is T { if (v === null) throw new Error(\"null\"); }\nconst name: string | null = \"Ada\";\nnonNull(name);\nconsole.log(name.length);",
"a": "3"
}
]
},
{
"t": "Readonly inputs and immutability",
"m": 12,
"b": "<p>Functions that receive arrays and objects can accidentally mutate their caller's data. TypeScript can forbid that at compile time:</p>\n<ul><li><code>readonly T[]</code> (or <code>ReadonlyArray&lt;T&gt;</code>): no push, pop, splice, sort, or index assignment.</li><li><code>Readonly&lt;T&gt;</code>: every property of an object becomes readonly.</li><li><code>readonly</code> on individual properties in a type.</li><li><code>as const</code> on a value: deeply readonly, literal types.</li></ul>\n<pre><code>function total(prices: readonly number[]): number {\n  prices.sort();         // error: sort mutates\n  return prices.reduce((a, b) =&gt; a + b, 0);\n}</code></pre>\n<p>Mutable arrays are assignable to readonly parameters, so callers aren't inconvenienced; the function just promises not to change them. Modern non-mutating methods help: <code>toSorted()</code>, <code>toReversed()</code>, <code>with(i, v)</code> and spread copies.</p>\n<p>Readonly is compile-time only (erased); for runtime immutability use <code>Object.freeze</code>.</p>",
"ex": "type Settings = Readonly<{ theme: \"light\" | \"dark\"; fontSize: number }>;\nfunction withLargerText(s: Settings): Settings {\n  return { ...s, fontSize: s.fontSize + 2 };    // new object, original untouched\n}\nconst base: Settings = { theme: \"dark\", fontSize: 16 };\nconst bigger = withLargerText(base);\nconsole.log(base.fontSize, bigger.fontSize);\n\nfunction median(xs: readonly number[]): number {\n  const s = xs.toSorted((a, b) => a - b);\n  return s[Math.floor(s.length / 2)];\n}\nconst weights = [182, 180, 181];\nconsole.log(median(weights), weights);",
"task": "<p>This function sorts its input in place, reordering the caller's array. Change the parameter to <code>readonly number[]</code> and fix the body so it doesn't mutate (use <code>toSorted</code>). The program should print <code>[ 95, 88 ]</code> then the original order <code>[ 70, 95, 88, 60 ]</code>.</p>",
"st": "function topTwo(scores: number[]): number[] {\n  scores.sort((a, b) => b - a);\n  return scores.slice(0, 2);\n}\nconst scores = [70, 95, 88, 60];\nconsole.log(topTwo(scores));\nconsole.log(scores);",
"ck": "assert(/scores\\s*:\\s*readonly\\s+number\\[\\]/.test(tsSrc), \"Make the parameter readonly number[].\");\nassert(out.trim() === \"[ 95, 88 ]\\n[ 70, 95, 88, 60 ]\", \"Print [ 95, 88 ] then the unchanged [ 70, 95, 88, 60 ].\");",
"h": "return scores.toSorted((a, b) => b - a).slice(0, 2);",
"s": "function topTwo(scores: readonly number[]): number[] {\n  return scores.toSorted((a, b) => b - a).slice(0, 2);\n}\nconst scores = [70, 95, 88, 60];\nconsole.log(topTwo(scores));\nconsole.log(scores);",
"deeper": "<p><code>Readonly&lt;T&gt;</code> is shallow: nested objects stay mutable. A recursive <code>DeepReadonly&lt;T&gt;</code> is a classic mapped-type exercise (Level 5).</p>\n<p>Immutability makes code easier to reason about and is required by React state updates (React compares references to decide what to re-render), which is why spreads and <code>toSorted</code>-style methods are everywhere in React code.</p>\n<p><code>toSorted</code>, <code>toReversed</code>, <code>toSpliced</code> and <code>with</code> arrived in ES2023; this app's TypeScript setup includes them.</p>",
"terms": [
[
"readonly array",
"An array type without mutating methods."
],
[
"Readonly<T>",
"Makes every property of T readonly."
],
[
"immutability",
"Not changing data in place; creating new values instead."
],
[
"Object.freeze",
"Runtime (shallow) immutability."
]
],
"mistakes": [
"Sorting or reversing a caller's array in place.",
"Expecting readonly to work at run time.",
"Assuming Readonly<T> is deep."
],
"recap": [
"readonly T[] and Readonly<T> forbid mutation.",
"Mutable values can be passed to readonly params.",
"Use toSorted, spread and with.",
"Compile-time only."
],
"qs": [
{
"q": "Does this compile?",
"w": "No push on readonly arrays.",
"tc": 1,
"c": "function f(xs: readonly number[]) { xs.push(1); }",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Mutable arrays can be passed to readonly params.",
"tc": 1,
"c": "function f(xs: readonly number[]) { return xs.length; }\nconst arr = [1, 2];\nf(arr);",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "A readonly array can't become mutable.",
"tc": 1,
"c": "function f(xs: readonly number[]) { const ys: number[] = xs; }",
"a": "no"
},
{
"q": "What's printed?",
"w": "toSorted copies.",
"p": 1,
"c": "const a = [3, 1, 2];\nconst b = a.toSorted();\nconsole.log(a.join(\"\"), b.join(\"\"));",
"a": "312 123"
},
{
"q": "Is Readonly<T> deep?",
"w": "Nested objects remain mutable.",
"o": [
"No, only the top level",
"Yes"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "n is readonly.",
"tc": 1,
"c": "const cfg: Readonly<{ n: number }> = { n: 1 };\ncfg.n = 2;",
"a": "no"
}
]
},
{
"t": "Generic functions",
"m": 16,
"b": "<p>Some functions work the same way for any type. Without generics you'd lose information:</p>\n<pre><code>function firstAny(arr: any[]): any { return arr[0]; }   // the result is any: unchecked</code></pre>\n<p>A <strong>generic</strong> function has a <strong>type parameter</strong> in angle brackets, a placeholder filled in per call:</p>\n<pre><code>function first&lt;T&gt;(arr: T[]): T | undefined {\n  return arr[0];\n}\nconst n = first([3, 4]);        // T = number, n: number | undefined\nconst s = first([\"a\", \"b\"]);    // T = string</code></pre>\n<p>TypeScript <strong>infers</strong> T from the arguments; you can also pass it explicitly: <code>first&lt;string&gt;([])</code>. Generics connect types: \"the output type is the same as the element type of the input\". You've already used them: <code>Array&lt;T&gt;</code>, <code>Map&lt;K, V&gt;</code>, <code>Promise&lt;T&gt;</code>, <code>Record&lt;K, V&gt;</code>.</p>\n<p>Several type parameters are fine: <code>function pair&lt;A, B&gt;(a: A, b: B): [A, B]</code>. Name them T, U, K, V by convention, or descriptively (<code>TItem</code>) when there are many.</p>",
"ex": "function last<T>(arr: readonly T[]): T | undefined {\n  return arr[arr.length - 1];\n}\nfunction zip<A, B>(as: A[], bs: B[]): [A, B][] {\n  return as.slice(0, Math.min(as.length, bs.length)).map((a, i) => [a, bs[i]]);\n}\nconst lastWeight = last([182.4, 181.9, 181.2]);\nconst pairs = zip([\"Mon\", \"Tue\"], [8000, 10500]);\nconsole.log(lastWeight, pairs);",
"task": "<p>Write a generic <code>groupBy&lt;T&gt;(items: T[], keyFn: (item: T) =&gt; string): Record&lt;string, T[]&gt;</code>. Use it to group the deliveries by driver, store the result in <code>byDriver</code>, and print <code>Object.keys(byDriver)</code> and the number of Ana's deliveries: <code>[ 'Ana', 'Ben' ]</code> then <code>2</code>.</p>",
"st": "const deliveries = [\n  { id: 1, driver: \"Ana\" },\n  { id: 2, driver: \"Ben\" },\n  { id: 3, driver: \"Ana\" },\n];\n// groupBy<T>(...)",
"ck": "assert(types.groupBy === \"<T>(items: T[], keyFn: (item: T) => string) => Record<string, T[]>\", \"Declare groupBy<T>(items: T[], keyFn: (item: T) => string): Record<string, T[]>. It's \" + types.groupBy + \".\");\nassert(types.byDriver === \"Record<string, { id: number; driver: string; }[]>\", \"byDriver should keep the element type: Record<string, { id: number; driver: string; }[]>. It's \" + types.byDriver + \".\");\nassert(out.trim() === \"[ 'Ana', 'Ben' ]\\n2\", \"Print [ 'Ana', 'Ben' ] then 2.\");",
"h": "const out: Record<string, T[]> = {}; for (const it of items) { const k = keyFn(it); (out[k] ??= []).push(it); } return out;",
"s": "const deliveries = [\n  { id: 1, driver: \"Ana\" },\n  { id: 2, driver: \"Ben\" },\n  { id: 3, driver: \"Ana\" },\n];\nfunction groupBy<T>(items: T[], keyFn: (item: T) => string): Record<string, T[]> {\n  const groups: Record<string, T[]> = {};\n  for (const item of items) {\n    const key = keyFn(item);\n    (groups[key] ??= []).push(item);\n  }\n  return groups;\n}\nconst byDriver = groupBy(deliveries, (d) => d.driver);\nconsole.log(Object.keys(byDriver));\nconsole.log(byDriver[\"Ana\"].length);",
"deeper": "<p>JavaScript now has a built-in <code>Object.groupBy(items, fn)</code> (ES2024), typed generically the same way: <code>Partial&lt;Record&lt;K, T[]&gt;&gt;</code>. Writing your own first is how you learn what the built-in's type means.</p>\n<p>A rule of thumb from the TypeScript handbook: a type parameter should appear at least twice (relating two things). <code>function f&lt;T&gt;(x: T): void</code> gains nothing over <code>x: unknown</code>.</p>\n<p>In .tsx files, a generic arrow function needs a trailing comma or a constraint to avoid looking like JSX: <code>const id = &lt;T,&gt;(x: T) =&gt; x</code>.</p>",
"terms": [
[
"generic",
"Code parameterised by types."
],
[
"type parameter",
"A placeholder type like T in <T>."
],
[
"type argument",
"The type filling a parameter, inferred or explicit."
],
[
"type inference (generics)",
"TypeScript working out T from the arguments."
]
],
"mistakes": [
"Using any instead of a type parameter.",
"Type parameters used only once.",
"Specifying type arguments that would be inferred anyway."
],
"recap": [
"function f<T>(x: T): T relates input and output types.",
"T is inferred from arguments.",
"Several parameters: <K, V>.",
"You already use Array<T>, Promise<T>, Map<K, V>."
],
"qs": [
{
"q": "What type does x have?",
"w": "T is inferred as the literal 42 from a const context.",
"c": "function id<T>(v: T): T { return v; }\nconst x = id(42);",
"o": [
"42",
"number",
"T"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "T is number here.",
"tc": 1,
"c": "function first<T>(a: T[]): T | undefined { return a[0]; }\nconst s: string | undefined = first([1, 2]);",
"a": "no"
},
{
"q": "What's printed?",
"w": "T = string.",
"p": 1,
"c": "function repeat<T>(v: T, n: number): T[] { return Array(n).fill(v); }\nconsole.log(repeat(\"ab\", 3).join(\"\"));",
"a": "ababab"
},
{
"q": "Does this compile?",
"w": "A = string, B = number.",
"tc": 1,
"c": "function pair<A, B>(a: A, b: B): [A, B] { return [a, b]; }\nconst p: [string, number] = pair(\"x\", 1);",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Which built-in type is generic?",
"w": "Also Array, Map, Set, Record.",
"o": [
"Promise<T>",
"Date",
"RegExp"
],
"a": 0
},
{
"q": "How many times should a type parameter usually appear in a signature?",
"w": "It should relate things.",
"o": [
"At least twice",
"Exactly once",
"Never in the return type"
],
"a": 0
}
]
},
{
"t": "Generic constraints",
"m": 14,
"b": "<p>A bare <code>T</code> could be anything, so you can't use any properties on it. A <strong>constraint</strong> limits T with <code>extends</code>, unlocking what the constraint guarantees:</p>\n<pre><code>function longest&lt;T extends { length: number }&gt;(a: T, b: T): T {\n  return a.length &gt;= b.length ? a : b;\n}\nlongest(\"apple\", \"fig\");      // T = string\nlongest([1, 2], [1, 2, 3]);   // T = number[]\nlongest(5, 6);                // error: number has no length</code></pre>\n<p>Constraints keep the <em>specific</em> type: <code>longest</code> returns <code>string</code> for strings, not just <code>{ length: number }</code>. That's the difference from simply typing the parameter as the constraint.</p>\n<p>Common constraints: <code>T extends object</code>, <code>T extends string</code>, <code>T extends { id: string }</code> (anything with an id), and, next level, <code>K extends keyof T</code> (a valid key of T).</p>",
"ex": "type HasId = { id: number };\nfunction byId<T extends HasId>(items: T[], id: number): T | undefined {\n  return items.find((i) => i.id === id);\n}\nconst members = [{ id: 1, name: \"Ada\", plan: \"plus\" }, { id: 2, name: \"Linus\", plan: \"basic\" }];\nconst m = byId(members, 2);\nconsole.log(m?.name, m?.plan);   // full member type kept, not just HasId",
"task": "<p>Write <code>maxBy&lt;T&gt;(items: readonly T[], score: (item: T) =&gt; number): T | undefined</code> and <code>sumBy&lt;T extends { qty: number }&gt;(items: readonly T[]): number</code> (sums <code>qty</code>). With the given products, print the name of the most valuable stock line (price × qty) and the total quantity: <code>Protein powder</code> then <code>45</code>.</p>",
"st": "const stock = [\n  { name: \"Water\", price: 1.25, qty: 30 },\n  { name: \"Protein powder\", price: 39.99, qty: 3 },\n  { name: \"Bars\", price: 2.5, qty: 12 },\n];\n// maxBy, sumBy",
"ck": "assert(types.maxBy === \"<T>(items: readonly T[], score: (item: T) => number) => T | undefined\", \"Declare maxBy<T>(items: readonly T[], score: (item: T) => number): T | undefined.\");\nassert(types.sumBy === \"<T extends { qty: number; }>(items: readonly T[]) => number\", \"Declare sumBy<T extends { qty: number }>(items: readonly T[]): number. It's \" + types.sumBy + \".\");\nassert(out.trim() === \"Protein powder\\n45\", \"Print Protein powder then 45.\");",
"h": "let best: T | undefined; let bestScore = -Infinity; for (const it of items) { const s = score(it); if (s > bestScore) { best = it; bestScore = s; } } return best;",
"s": "const stock = [\n  { name: \"Water\", price: 1.25, qty: 30 },\n  { name: \"Protein powder\", price: 39.99, qty: 3 },\n  { name: \"Bars\", price: 2.5, qty: 12 },\n];\nfunction maxBy<T>(items: readonly T[], score: (item: T) => number): T | undefined {\n  let best: T | undefined;\n  let bestScore = -Infinity;\n  for (const item of items) {\n    const s = score(item);\n    if (s > bestScore) { best = item; bestScore = s; }\n  }\n  return best;\n}\nfunction sumBy<T extends { qty: number }>(items: readonly T[]): number {\n  return items.reduce((sum, i) => sum + i.qty, 0);\n}\nconsole.log(maxBy(stock, (s) => s.price * s.qty)?.name);\nconsole.log(sumBy(stock));",
"deeper": "<p>Why not <code>function sumBy(items: readonly { qty: number }[])</code>? For a function that returns a number, that's actually fine and simpler. Constraints matter when the specific type flows to the output (like maxBy returning T or byId returning the full member).</p>\n<p>Default type parameters work like default arguments: <code>function make&lt;T = string&gt;()</code>. And <code>const</code> type parameters (TypeScript 5.0) infer literal types: <code>function tuple&lt;const T extends readonly unknown[]&gt;(...x: T)</code>.</p>\n<p>Constraint errors read \"Argument of type 'number' is not assignable to parameter of type '{ length: number; }'\" because the constraint is checked at each call site.</p>",
"terms": [
[
"constraint",
"A limit on a type parameter: T extends Something."
],
[
"extends (generics)",
"\"Must be assignable to\"."
],
[
"default type parameter",
"A type used when none is given or inferred."
]
],
"mistakes": [
"Using properties of an unconstrained T.",
"Adding generics where a plain parameter type would do.",
"Over-constraining so callers can't use the function."
],
"recap": [
"T extends C limits T and unlocks C's members.",
"The specific type still flows through.",
"Constrain only as much as you need.",
"Generic only if the type flows to the output."
],
"qs": [
{
"q": "Does this compile?",
"w": "T might not have length.",
"tc": 1,
"c": "function len<T>(x: T) { return x.length; }",
"a": "no"
},
{
"q": "Does this compile?",
"w": "number has no length.",
"tc": 1,
"c": "function len<T extends { length: number }>(x: T) { return x.length; }\nlen(42);",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "6 > 4.",
"p": 1,
"c": "function longest<T extends { length: number }>(a: T, b: T): T { return a.length >= b.length ? a : b; }\nconsole.log(longest(\"kiwi\", \"banana\"));",
"a": "banana"
},
{
"q": "What does extends mean in <T extends string>?",
"w": "A constraint.",
"o": [
"T must be assignable to string",
"T inherits from a class",
"T is any string method"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "Extra properties are fine with generics.",
"tc": 1,
"c": "function getId<T extends { id: number }>(x: T): number { return x.id; }\ngetId({ id: 3, name: \"x\" });",
"a": "yes"
},
{
"q": "What's printed?",
"w": "The result keeps n.",
"p": 1,
"c": "function tag<T extends object>(o: T) { return { ...o, tagged: true }; }\nconst t = tag({ n: 1 });\nconsole.log(t.n, t.tagged);",
"a": "1 true"
}
]
},
{
"t": "Level project: a typed utility library",
"m": 35,
"project": true,
"b": "<p>Write a small, reusable, fully generic utility module of the kind every codebase has. Requirements (no <code>any</code>, no <code>as</code>):</p>\n<ul><li><code>isDefined&lt;T&gt;(x: T | null | undefined): x is T</code>.</li><li><code>assertNever(x: never): never</code>.</li><li><code>chunk&lt;T&gt;(items: readonly T[], size: number): T[][]</code> (throw a <code>RangeError</code> if size &lt; 1).</li><li><code>uniqueBy&lt;T&gt;(items: readonly T[], key: (item: T) =&gt; string): T[]</code> (first occurrence wins).</li><li><code>indexBy&lt;T extends { id: string }&gt;(items: readonly T[]): Map&lt;string, T&gt;</code>.</li><li><code>pipe</code>: overloads for one, two and three functions: <code>pipe&lt;A, B&gt;(f: (a: A) =&gt; B): (a: A) =&gt; B</code>, <code>pipe&lt;A, B, C&gt;(f: (a: A) =&gt; B, g: (b: B) =&gt; C): (a: A) =&gt; C</code> and the three-function version.</li></ul>\n<p>The provided demo code must compile and print:</p>\n<pre><code>[ [ 1, 2 ], [ 3, 4 ], [ 5 ] ]\n[ 'A1', 'B2' ]\nBars\n2\n$7.50</code></pre>",
"ex": "const compact = <T,>(xs: (T | null | undefined)[]): T[] => xs.filter((x): x is T => x != null);\nconsole.log(compact([1, null, 2, undefined, 3]));",
"task": "<p>Implement the library above the demo code.</p>",
"st": "// Your utilities here\n\n\n// ---- demo (don't change) ----\nconsole.log(chunk([1, 2, 3, 4, 5], 2));\nconst items = [{ id: \"A1\", name: \"Water\" }, { id: \"B2\", name: \"Bars\" }, { id: \"A1\", name: \"Water (dup)\" }];\nconsole.log(uniqueBy(items, (i) => i.id).map((i) => i.id));\nconsole.log(indexBy(items).get(\"B2\")?.name);\nconst maybe = [1, null, 2, undefined];\nconsole.log(maybe.filter(isDefined).length);\nconst format = pipe((n: number) => n * 1.5, (n: number) => n.toFixed(2), (s: string) => \"$\" + s);\nconsole.log(format(5));",
"ck": "assert(!/\\bany\\b|\\bas\\s/.test(tsSrc), \"No any or as.\");\nassert(types.isDefined === \"<T>(x: T | null | undefined) => x is T\", \"isDefined should be <T>(x: T | null | undefined): x is T.\");\nassert(types.chunk === \"<T>(items: readonly T[], size: number) => T[][]\", \"chunk should be <T>(items: readonly T[], size: number): T[][].\");\nassert(types.uniqueBy === \"<T>(items: readonly T[], key: (item: T) => string) => T[]\", \"uniqueBy should be <T>(items: readonly T[], key: (item: T) => string): T[].\");\nassert(types.indexBy === \"<T extends { id: string; }>(items: readonly T[]) => Map<string, T>\", \"indexBy should be <T extends { id: string }>(items: readonly T[]): Map<string, T>.\");\nassert((tsSrc.match(/function\\s+pipe\\s*</g) || []).length >= 3, \"Write overload signatures for pipe with one, two and three functions.\");\nassert(types.format === \"(a: number) => string\", \"pipe should infer format as (a: number) => string. It's \" + types.format + \".\");\nassert(out.trim() === \"[ [ 1, 2 ], [ 3, 4 ], [ 5 ] ]\\n[ 'A1', 'B2' ]\\nBars\\n2\\n$7.50\", \"Check the demo output.\");\nassert(typeof assertNever === \"function\", \"Declare assertNever.\");",
"h": "pipe's implementation: function pipe(...fns: ((x: unknown) => unknown)[]) { return (x: unknown) => fns.reduce((acc, f) => f(acc), x); }",
"s": "function isDefined<T>(x: T | null | undefined): x is T {\n  return x !== null && x !== undefined;\n}\n\nfunction assertNever(x: never): never {\n  throw new Error(\"Unexpected value: \" + JSON.stringify(x));\n}\n\nfunction chunk<T>(items: readonly T[], size: number): T[][] {\n  if (size < 1) throw new RangeError(\"size must be at least 1\");\n  const out: T[][] = [];\n  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));\n  return out;\n}\n\nfunction uniqueBy<T>(items: readonly T[], key: (item: T) => string): T[] {\n  const seen = new Set<string>();\n  const out: T[] = [];\n  for (const item of items) {\n    const k = key(item);\n    if (!seen.has(k)) { seen.add(k); out.push(item); }\n  }\n  return out;\n}\n\nfunction indexBy<T extends { id: string }>(items: readonly T[]): Map<string, T> {\n  const map = new Map<string, T>();\n  for (const item of items) if (!map.has(item.id)) map.set(item.id, item);\n  return map;\n}\n\nfunction pipe<A, B>(f: (a: A) => B): (a: A) => B;\nfunction pipe<A, B, C>(f: (a: A) => B, g: (b: B) => C): (a: A) => C;\nfunction pipe<A, B, C, D>(f: (a: A) => B, g: (b: B) => C, h: (c: C) => D): (a: A) => D;\nfunction pipe(...fns: ((x: unknown) => unknown)[]): (x: unknown) => unknown {\n  return (x) => fns.reduce((acc, f) => f(acc), x);\n}\n\n// ---- demo (don't change) ----\nconsole.log(chunk([1, 2, 3, 4, 5], 2));\nconst items = [{ id: \"A1\", name: \"Water\" }, { id: \"B2\", name: \"Bars\" }, { id: \"A1\", name: \"Water (dup)\" }];\nconsole.log(uniqueBy(items, (i) => i.id).map((i) => i.id));\nconsole.log(indexBy(items).get(\"B2\")?.name);\nconst maybe = [1, null, 2, undefined];\nconsole.log(maybe.filter(isDefined).length);\nconst format = pipe((n: number) => n * 1.5, (n: number) => n.toFixed(2), (s: string) => \"$\" + s);\nconsole.log(format(5));",
"deeper": "<p>pipe's implementation is loosely typed internally (<code>unknown</code>) while its overloads are precise: a common, accepted pattern for library code, because the overloads are what callers see. Libraries like Effect and fp-ts type pipe with a dozen overloads.</p>\n<p>indexBy keeps the first item for duplicate ids, matching uniqueBy; real code should decide (and document) duplicate handling deliberately.</p>\n<p>Publish utilities like these from a <code>utils.ts</code> module with <code>export</code>, and write tests for them (Level 7): generic helpers are used everywhere, so a bug spreads everywhere.</p>",
"terms": [
[
"utility library",
"Small reusable helpers shared across a codebase."
],
[
"type predicate",
"x is T, used here by isDefined."
],
[
"overloads",
"Several call signatures, used here by pipe."
]
],
"mistakes": [
"Losing element types by typing helpers with any.",
"Ignoring edge cases like size 0 or duplicate keys.",
"Precise implementation types that force casts; let overloads carry the precision."
],
"recap": [
"Generics keep element types flowing.",
"Predicates narrow arrays.",
"Constraints unlock properties.",
"Overloads model variable-arity APIs."
],
"mac": "<p>Move the utilities into <code>utils.ts</code> with <code>export</code> in front of each, import them into <code>main.ts</code> with <code>import { chunk, pipe } from \"./utils.ts\"</code>, and run <code>npx tsc --noEmit</code>. Then hover over <code>format</code> in VS Code to see the type pipe inferred.</p>",
"qs": [
{
"q": "What's printed?",
"w": "Narrowed to number[].",
"p": 1,
"c": "const xs = [1, null, 3];\nconsole.log(xs.filter((x): x is number => x !== null).map((x) => x * 2));",
"a": "[ 2, 6 ]"
},
{
"q": "Which type parameter feature lets indexBy read item.id?",
"w": "Constraints unlock properties.",
"o": [
"A constraint: T extends { id: string }",
"An overload",
"A default type"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "T is number, so the result is number[][].",
"tc": 1,
"c": "function chunk<T>(xs: readonly T[], n: number): T[][] { return [xs.slice(0, n)]; }\nconst c: string[][] = chunk([1, 2, 3], 2);",
"a": "no"
},
{
"q": "What type does pipe((n: number) => String(n)) return?",
"w": "The first overload.",
"o": [
"(a: number) => string",
"(a: unknown) => unknown",
"string"
],
"a": 0
},
{
"q": "Which built-in collection does uniqueBy use to remember keys?",
"w": "new Set<string>().",
"a": "Set"
},
{
"q": "What's printed?",
"w": "[a, b] and [c].",
"p": 1,
"c": "const chunk = <T,>(xs: T[], n: number): T[][] => xs.length ? [xs.slice(0, n), ...chunk(xs.slice(n), n)] : [];\nconsole.log(chunk([\"a\", \"b\", \"c\"], 2).length);",
"a": "2"
}
]
}
],
"predict": [
{
"c": "const apply = <T, R>(x: T, f: (t: T) => R): R => f(x);\nconsole.log(apply(\"hello\", (s) => s.length));",
"o": [
"5",
"hello",
"error"
],
"a": "5",
"why": "R is number."
},
{
"c": "function f(a: number, b?: number) { return b === undefined ? a : a + b; }\nconsole.log(f(2), f(2, 3));",
"o": [
"2 5",
"NaN 5"
],
"a": "2 5",
"why": "b is optional."
},
{
"c": "function f(xs: readonly string[]) { return xs.toReversed()[0]; }\nconst a = [\"x\", \"y\"];\nconsole.log(f(a), a[0]);",
"o": [
"y x",
"y y"
],
"a": "y x",
"why": "toReversed copies."
},
{
"c": "function first<T>(xs: T[]): T { return xs[0]; }\nconst n: number = first([\"a\"]);",
"o": [
"no",
"yes"
],
"a": "no",
"why": "T is string.",
"tc": 1
},
{
"c": "const isStr = (x: unknown): x is string => typeof x === \"string\";\nconst mixed: unknown[] = [1, \"a\", \"b\", true];\nconsole.log(mixed.filter(isStr).join(\"\"));",
"o": [
"ab",
"1abtrue"
],
"a": "ab",
"why": "Only strings remain."
},
{
"c": "function g<T extends string>(x: T) { return x; }\ng(5);",
"o": [
"no",
"yes"
],
"a": "no",
"why": "5 isn't a string.",
"tc": 1
},
{
"c": "type F = (n: number) => void;\nconst f: F = (n) => n * 2;\nconsole.log(f(4));",
"o": [
"8",
"undefined"
],
"a": "8",
"why": "At run time the value is returned; the void type just tells callers not to use it."
},
{
"c": "function opts({ a = 1, b = 2 }: { a?: number; b?: number }) { return a - b; }\nconsole.log(opts({ b: 10 }));",
"o": [
"-9",
"-1",
"9"
],
"a": "-9",
"why": "1 - 10."
},
{
"c": "function over(x: string): string;\nfunction over(x: number): number;\nfunction over(x: string | number) { return x; }\nconst r = over(3);\nconsole.log(typeof r);",
"o": [
"number",
"string"
],
"a": "number",
"why": "The number overload."
},
{
"c": "const sum = (...xs: number[]) => xs.reduce((a, b) => a + b, 0);\nconst arr: [number, number] = [4, 5];\nconsole.log(sum(...arr, 1));",
"o": [
"10",
"9",
"45"
],
"a": "10",
"why": "4 + 5 + 1."
}
],
"bugs": [
{
"c": "function total(...prices: number[], tax: number) {\n  return prices.reduce((a, b) => a + b, 0) * (1 + tax);\n}\nconsole.log(total(10, 20, 0.1).toFixed(2));",
"o": "33.00",
"tip": "A rest parameter must be last: move tax first (and pass it first).",
"fix": "function total(tax: number, ...prices: number[]) {\n  return prices.reduce((a, b) => a + b, 0) * (1 + tax);\n}\nconsole.log(total(0.1, 10, 20).toFixed(2));"
},
{
"c": "function last<T>(xs: T[]): T | undefined {\n  return xs[xs.length];\n}\nconsole.log(last([1, 2, 3]));",
"o": "3",
"tip": "Off by one: the last index is length - 1.",
"fix": "function last<T>(xs: T[]): T | undefined {\n  return xs[xs.length - 1];\n}\nconsole.log(last([1, 2, 3]));"
},
{
"c": "function size<T>(x: T): number {\n  return x.length;\n}\nconsole.log(size(\"hello\"));",
"o": "5",
"tip": "Constrain T so it must have a length.",
"fix": "function size<T extends { length: number }>(x: T): number {\n  return x.length;\n}\nconsole.log(size(\"hello\"));"
},
{
"c": "function isNum(x: unknown): x is number {\n  return typeof x === \"string\";\n}\nconst vals: unknown[] = [1, \"2\", 3];\nconsole.log(vals.filter(isNum).reduce((a, b) => a + b, 0));",
"o": "4",
"tip": "The guard checks the wrong type, so the compiler is misled.",
"fix": "function isNum(x: unknown): x is number {\n  return typeof x === \"number\";\n}\nconst vals: unknown[] = [1, \"2\", 3];\nconsole.log(vals.filter(isNum).reduce((a, b) => a + b, 0));"
},
{
"c": "function sortedCopy(xs: readonly number[]): number[] {\n  return xs.sort((a, b) => a - b);\n}\nconsole.log(sortedCopy([3, 1, 2]));",
"o": "[ 1, 2, 3 ]",
"tip": "sort mutates; use toSorted.",
"fix": "function sortedCopy(xs: readonly number[]): number[] {\n  return xs.toSorted((a, b) => a - b);\n}\nconsole.log(sortedCopy([3, 1, 2]));"
},
{
"c": "function greet({ name: string, loud: boolean }) {\n  return loud ? name.toUpperCase() : name;\n}\nconsole.log(greet({ name: \"Ada\", loud: true }));",
"o": "ADA",
"tip": "Types go after the whole destructuring pattern.",
"fix": "function greet({ name, loud }: { name: string; loud: boolean }) {\n  return loud ? name.toUpperCase() : name;\n}\nconsole.log(greet({ name: \"Ada\", loud: true }));"
},
{
"c": "type Op = (a: number, b: number) => number;\nconst ops: Record<string, Op> = { add: (a, b) => a + b, mul: (a, b) => a * b };\nconsole.log(ops.mul(3));",
"o": "12",
"tip": "mul needs two arguments: 3 and 4.",
"fix": "type Op = (a: number, b: number) => number;\nconst ops: Record<string, Op> = { add: (a, b) => a + b, mul: (a, b) => a * b };\nconsole.log(ops.mul(3, 4));"
},
{
"c": "function assertPositive(n: number): asserts n {\n  if (n > 0) throw new Error(\"not positive\");\n}\nassertPositive(5);\nconsole.log(\"ok\");",
"o": "ok",
"tip": "The condition is inverted: throw when n is NOT positive.",
"fix": "function assertPositive(n: number): asserts n {\n  if (!(n > 0)) throw new Error(\"not positive\");\n}\nassertPositive(5);\nconsole.log(\"ok\");"
}
]
});
