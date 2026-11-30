/* generated from course-src/typescript/l6.txt — edit the source, not this file */
LEVELS.push({
"n": 6,
"title": "Async code, real-world data and project structure",
"blurb": "Typed promises and async functions, safe error handling, validating untrusted API data with type guards and schemas, typed generators, typed event emitters, modules and type-only imports, declaration files, and tsconfig, ending with a validated API client.",
"lessons": [
{
"t": "Typing promises and async functions",
"m": 14,
"b": "<p>An <code>async</code> function always returns a <code>Promise&lt;T&gt;</code>, where T is what it <code>return</code>s:</p>\n<pre><code>async function loadCount(): Promise&lt;number&gt; {\n  const n = await fetchCount();   // n: number if fetchCount returns Promise&lt;number&gt;\n  return n;\n}</code></pre>\n<ul><li><code>await</code> unwraps: <code>Awaited&lt;Promise&lt;T&gt;&gt;</code> is T.</li><li><code>Promise.all([a, b])</code> returns a typed tuple: <code>[A, B]</code>.</li><li>Constructing a promise: <code>new Promise&lt;string&gt;((resolve, reject) =&gt; ...)</code>; resolve accepts only strings.</li><li>A common bug TypeScript catches: forgetting <code>await</code>, so you use a Promise as if it were the value (<code>user.name</code> on a <code>Promise&lt;User&gt;</code> is an error). The lint rule <code>no-floating-promises</code> catches promises you never await.</li></ul>",
"ex": "const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));\nasync function getPrice(sku: string): Promise<number> {\n  await wait(50);\n  return sku === \"PB-12\" ? 2.5 : 1.25;\n}\nasync function getStock(sku: string): Promise<{ sku: string; qty: number }> {\n  await wait(30);\n  return { sku, qty: 12 };\n}\nasync function main() {\n  const [price, stock] = await Promise.all([getPrice(\"PB-12\"), getStock(\"PB-12\")]);\n  console.log(price * stock.qty);\n}\nawait main();",
"task": "<p>Write <code>async function fetchMember(id: number): Promise&lt;{ id: number; name: string }&gt;</code> that waits 20 ms (use the provided <code>wait</code>) and returns <code>{ id, name: \"Member \" + id }</code>. Then load members 1, 2 and 3 in parallel with <code>Promise.all</code> and print their names joined with <code>\", \"</code>.</p>",
"st": "const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));",
"ck": "assert(/async\\s+function\\s+fetchMember\\s*\\(\\s*id\\s*:\\s*number\\s*\\)\\s*:\\s*Promise\\s*<\\s*\\{\\s*id\\s*:\\s*number\\s*;\\s*name\\s*:\\s*string\\s*;?\\s*\\}\\s*>/.test(tsSrc), \"Declare async function fetchMember(id: number): Promise<{ id: number; name: string }>.\");\nassert(/Promise\\.all/.test(tsSrc), \"Load them in parallel with Promise.all.\");\nassert(out.trim() === \"Member 1, Member 2, Member 3\", \"Print Member 1, Member 2, Member 3\");",
"h": "const members = await Promise.all([1, 2, 3].map(fetchMember)); console.log(members.map((m) => m.name).join(\", \"));",
"s": "const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));\nasync function fetchMember(id: number): Promise<{ id: number; name: string }> {\n  await wait(20);\n  return { id, name: \"Member \" + id };\n}\nconst members = await Promise.all([1, 2, 3].map(fetchMember));\nconsole.log(members.map((m) => m.name).join(\", \"));",
"deeper": "<p>Top-level <code>await</code> (used here) works in ES modules; this app runs your file as a module, and so do modern Node (.mts or \"type\": \"module\") and browsers with <code>&lt;script type=\"module\"&gt;</code>.</p>\n<p><code>Promise.allSettled</code> returns <code>PromiseSettledResult&lt;T&gt;[]</code>, a discriminated union on <code>status: \"fulfilled\" | \"rejected\"</code>, so you narrow before reading <code>value</code> or <code>reason</code>.</p>\n<p>Promise rejection reasons are typed <code>any</code> in TypeScript's lib (there's no way to type them), which is one more reason to treat caught errors as unknown (next lesson).</p>",
"terms": [
[
"Promise<T>",
"An eventual value of type T."
],
[
"async function",
"A function that returns a Promise of its return value."
],
[
"await",
"Pauses until a promise settles, giving its value."
],
[
"Promise.all",
"Runs promises in parallel, resolving to a typed tuple or array."
],
[
"floating promise",
"A promise that's never awaited or handled."
]
],
"mistakes": [
"Forgetting await and using a Promise as a value.",
"Awaiting in a loop when Promise.all would run in parallel.",
"Annotating an async function's return type without Promise<>."
],
"recap": [
"async functions return Promise<T>.",
"await unwraps; Awaited<T> types it.",
"Promise.all gives typed tuples.",
"Never leave promises floating."
],
"qs": [
{
"q": "Does this compile?",
"w": "An async function's return type must be a Promise.",
"tc": 1,
"c": "async function n(): number { return 1; }",
"a": "no"
},
{
"q": "Does this compile?",
"w": "u is a Promise: await it.",
"tc": 1,
"c": "async function user() { return { name: \"Ada\" }; }\nconst u = user();\nconsole.log(u.name);",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "n: number, s: string.",
"p": 1,
"c": "const a = Promise.resolve(2), b = Promise.resolve(\"x\");\nconst [n, s] = await Promise.all([a, b]);\nconsole.log(s.repeat(n));",
"a": "xx"
},
{
"q": "What is Awaited<Promise<Promise<string>>>?",
"w": "Awaited unwraps recursively.",
"o": [
"string",
"Promise<string>",
"never"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The executor runs immediately.",
"p": 1,
"c": "const order: string[] = [];\nconst p = new Promise<void>((r) => { order.push(\"inside\"); r(); });\norder.push(\"after\");\nawait p;\nconsole.log(order.join(\",\"));",
"a": "inside,after"
},
{
"q": "Which lint rule flags unhandled promises?",
"w": "From typescript-eslint.",
"a": "no-floating-promises"
}
]
},
{
"t": "Error handling with unknown",
"m": 14,
"b": "<p>In strict mode, the variable in <code>catch (e)</code> is <code>unknown</code> (<code>useUnknownInCatchVariables</code>), because JavaScript can throw <em>anything</em>: an Error, a string, a number, an object. You must narrow before using it:</p>\n<pre><code>try { risky(); }\ncatch (e) {\n  const message = e instanceof Error ? e.message : String(e);\n}</code></pre>\n<p>For your own failures, define <strong>custom error classes</strong> so callers can distinguish them with <code>instanceof</code> and read extra typed fields:</p>\n<pre><code>class HttpError extends Error {\n  constructor(readonly status: number, message: string) {\n    super(message);\n    this.name = \"HttpError\";\n  }\n}</code></pre>\n<p>A small <code>toError(e: unknown): Error</code> helper normalises anything thrown, so the rest of your code can rely on <code>.message</code>. And the <code>cause</code> option (<code>new Error(\"Load failed\", { cause: e })</code>) keeps the original error when you wrap one.</p>",
"ex": "class ValidationError extends Error {\n  constructor(readonly field: string, message: string) {\n    super(message);\n    this.name = \"ValidationError\";\n  }\n}\nfunction toError(e: unknown): Error {\n  return e instanceof Error ? e : new Error(typeof e === \"string\" ? e : JSON.stringify(e));\n}\nfor (const thrower of [() => { throw new ValidationError(\"email\", \"Email is required\"); }, () => { throw \"plain string\"; }, () => { throw { code: 42 }; }]) {\n  try { thrower(); }\n  catch (e) {\n    if (e instanceof ValidationError) console.log(`Field ${e.field}: ${e.message}`);\n    else console.log(\"Other:\", toError(e).message);\n  }\n}",
"task": "<p>Create <code>class OutOfStockError extends Error</code> with a readonly <code>sku: string</code> and <code>name = \"OutOfStockError\"</code>. <code>reserve</code> should throw it when qty exceeds stock. In <code>tryReserve</code>, catch the error: for an OutOfStockError return <code>Out of stock: SKU</code>; for any other error return <code>Failed: MESSAGE</code> (using <code>e instanceof Error ? e.message : String(e)</code>). Run the demo.</p>",
"st": "const stock: Record<string, number> = { \"PB-12\": 3 };\nfunction reserve(sku: string, qty: number): void {\n  if (!(sku in stock)) throw new Error(`Unknown SKU ${sku}`);\n  if (qty > stock[sku]) throw new Error(\"out of stock\");\n  stock[sku] -= qty;\n}\nfunction tryReserve(sku: string, qty: number): string {\n  try {\n    reserve(sku, qty);\n    return \"Reserved\";\n  } catch (e) {\n    return \"Failed: \" + e.message;\n  }\n}\n\n// ---- demo (don't change) ----\nconsole.log(tryReserve(\"PB-12\", 2));\nconsole.log(tryReserve(\"PB-12\", 5));\nconsole.log(tryReserve(\"XX-1\", 1));",
"ck": "assert(/class\\s+OutOfStockError\\s+extends\\s+Error/.test(tsSrc) && /readonly\\s+sku\\s*:\\s*string/.test(tsSrc), \"Declare class OutOfStockError extends Error with readonly sku: string.\");\nassert(/instanceof\\s+OutOfStockError/.test(tsSrc), \"Distinguish it with instanceof OutOfStockError.\");\nassert(out.trim() === \"Reserved\\nOut of stock: PB-12\\nFailed: Unknown SKU XX-1\", \"Check the demo output.\");",
"h": "catch (e) { if (e instanceof OutOfStockError) return `Out of stock: ${e.sku}`; return \"Failed: \" + (e instanceof Error ? e.message : String(e)); }",
"s": "class OutOfStockError extends Error {\n  override name = \"OutOfStockError\";\n  constructor(readonly sku: string) {\n    super(`${sku} is out of stock`);\n  }\n}\nconst stock: Record<string, number> = { \"PB-12\": 3 };\nfunction reserve(sku: string, qty: number): void {\n  if (!(sku in stock)) throw new Error(`Unknown SKU ${sku}`);\n  if (qty > stock[sku]) throw new OutOfStockError(sku);\n  stock[sku] -= qty;\n}\nfunction tryReserve(sku: string, qty: number): string {\n  try {\n    reserve(sku, qty);\n    return \"Reserved\";\n  } catch (e) {\n    if (e instanceof OutOfStockError) return `Out of stock: ${e.sku}`;\n    return \"Failed: \" + (e instanceof Error ? e.message : String(e));\n  }\n}\n\n// ---- demo (don't change) ----\nconsole.log(tryReserve(\"PB-12\", 2));\nconsole.log(tryReserve(\"PB-12\", 5));\nconsole.log(tryReserve(\"XX-1\", 1));",
"deeper": "<p>The solution writes <code>override name = \"OutOfStockError\"</code> because Error already has a <code>name</code> property and this app enables <code>noImplicitOverride</code>.</p>\n<p>Throwing non-Error values (strings, objects) loses the stack trace. Lint rules <code>no-throw-literal</code> and <code>only-throw-error</code> forbid it, but you'll still catch them from third-party code.</p>\n<p>Error handling choices across the course: exceptions for unexpected failures, Result types (Level 3) for expected ones, and custom error classes when exceptions need to carry structured information.</p>",
"terms": [
[
"useUnknownInCatchVariables",
"Strict setting typing catch variables as unknown."
],
[
"custom error class",
"A subclass of Error carrying extra typed data."
],
[
"error normalisation",
"Converting any thrown value into an Error."
],
[
"cause",
"An option linking a wrapping error to the original."
]
],
"mistakes": [
"Reading e.message without narrowing.",
"Throwing strings or plain objects.",
"Catching errors and silently ignoring them."
],
"recap": [
"catch (e) gives unknown.",
"Narrow with instanceof Error.",
"Custom error classes carry typed fields.",
"Keep causes when wrapping."
],
"qs": [
{
"q": "Does this compile?",
"w": "e is unknown.",
"tc": 1,
"c": "try { JSON.parse(\"{\"); } catch (e) { console.log(e.message); }",
"a": "no"
},
{
"q": "What's printed?",
"w": "A string was thrown.",
"p": 1,
"c": "try { throw \"oops\"; } catch (e) { console.log(e instanceof Error ? e.message : `non-error: ${e}`); }",
"a": "non-error: oops"
},
{
"q": "What's printed?",
"w": "Narrowed to AppError.",
"p": 1,
"c": "class AppError extends Error { constructor(readonly code: number) { super(\"app\"); } }\ntry { throw new AppError(404); } catch (e) { if (e instanceof AppError) console.log(e.code, e.message); }",
"a": "404 app"
},
{
"q": "What type is the catch variable in strict mode?",
"w": "Anything can be thrown.",
"o": [
"unknown",
"any",
"Error"
],
"a": 0
},
{
"q": "What's printed?",
"w": "cause keeps the original.",
"p": 1,
"c": "const err = new Error(\"outer\", { cause: new Error(\"inner\") });\nconsole.log(err.cause instanceof Error ? err.cause.message : \"none\");",
"a": "inner"
},
{
"q": "Why avoid throwing strings?",
"w": "Throw Error objects.",
"o": [
"They have no stack trace and complicate handling",
"They're slower",
"TypeScript forbids it"
],
"a": 0
}
]
},
{
"t": "Typing data from APIs",
"m": 16,
"b": "<p>Data from a server, a file or <code>localStorage</code> is outside TypeScript's control. The types you write for it are claims, and the response can change, be malformed, or come from an older app version. The safe pipeline:</p>\n<ol><li>Receive it as <code>unknown</code> (<code>const raw: unknown = await res.json()</code>).</li><li>Validate it with a type guard or schema.</li><li>Only then use it as your domain type.</li></ol>\n<pre><code>async function loadMember(id: string): Promise&lt;Member&gt; {\n  const res = await fetch(`/api/members/${id}`);\n  if (!res.ok) throw new HttpError(res.status, res.statusText);\n  const raw: unknown = await res.json();\n  if (!isMember(raw)) throw new Error(\"Unexpected response shape\");\n  return raw;\n}</code></pre>\n<p>Also convert transport formats at the boundary: JSON has no Date, so a date arrives as a string and should become a <code>Date</code> (or stay a clearly named ISO string) in one place, not all over the app.</p>\n<p>(This app has no network, so lessons use a fake <code>fetchJson</code> that returns JSON text.)</p>",
"ex": "type Workout = { id: string; minutes: number; date: Date };\nfunction fakeFetch(): Promise<string> {\n  return Promise.resolve('[{\"id\":\"w1\",\"minutes\":45,\"date\":\"2026-11-28\"},{\"id\":\"w2\",\"minutes\":\"lots\",\"date\":\"2026-11-29\"}]');\n}\nfunction toWorkout(x: unknown): Workout | null {\n  if (typeof x !== \"object\" || x === null) return null;\n  if (!(\"id\" in x) || typeof x.id !== \"string\") return null;\n  if (!(\"minutes\" in x) || typeof x.minutes !== \"number\") return null;\n  if (!(\"date\" in x) || typeof x.date !== \"string\") return null;\n  return { id: x.id, minutes: x.minutes, date: new Date(x.date) };\n}\nconst raw: unknown = JSON.parse(await fakeFetch());\nconst workouts = (Array.isArray(raw) ? raw : []).map(toWorkout).filter((w) => w !== null);\nconsole.log(workouts.length, workouts[0].date.getUTCDate());",
"task": "<p>Write <code>parseMember(x: unknown): Member | null</code> for <code>type Member = { id: string; name: string; visits: number; joined: Date }</code>, where the JSON has <code>joined</code> as an ISO string (reject invalid dates using <code>isNaN(d.getTime())</code>). Load the fake data, keep valid members, and print <code>2 valid: Ada (2026), Lin (2025)</code> (names with joined year, UTC).</p>",
"st": "type Member = { id: string; name: string; visits: number; joined: Date };\nconst fetchJson = async (): Promise<string> =>\n  '[{\"id\":\"1\",\"name\":\"Ada\",\"visits\":12,\"joined\":\"2026-01-15\"},{\"id\":\"2\",\"name\":\"Bob\",\"visits\":\"7\",\"joined\":\"2025-03-01\"},{\"id\":\"3\",\"name\":\"Lin\",\"visits\":3,\"joined\":\"2025-06-30\"},{\"id\":\"4\",\"name\":\"Cy\",\"visits\":1,\"joined\":\"not a date\"}]';",
"ck": "assert(/parseMember\\s*\\(\\s*x\\s*:\\s*unknown\\s*\\)\\s*:\\s*Member\\s*\\|\\s*null/.test(tsSrc), \"Declare parseMember(x: unknown): Member | null.\");\nassert(!/\\bany\\b|\\bas\\s+Member/.test(tsSrc), \"Don't use any or as Member: validate.\");\nassert(/getTime\\(\\)/.test(tsSrc), \"Reject invalid dates with getTime().\");\nassert(out.trim() === \"2 valid: Ada (2026), Lin (2025)\", \"Print 2 valid: Ada (2026), Lin (2025)\");",
"h": "After checking id, name, visits and joined types: const joined = new Date(x.joined); if (isNaN(joined.getTime())) return null;",
"s": "type Member = { id: string; name: string; visits: number; joined: Date };\nconst fetchJson = async (): Promise<string> =>\n  '[{\"id\":\"1\",\"name\":\"Ada\",\"visits\":12,\"joined\":\"2026-01-15\"},{\"id\":\"2\",\"name\":\"Bob\",\"visits\":\"7\",\"joined\":\"2025-03-01\"},{\"id\":\"3\",\"name\":\"Lin\",\"visits\":3,\"joined\":\"2025-06-30\"},{\"id\":\"4\",\"name\":\"Cy\",\"visits\":1,\"joined\":\"not a date\"}]';\n\nfunction parseMember(x: unknown): Member | null {\n  if (typeof x !== \"object\" || x === null) return null;\n  if (!(\"id\" in x) || typeof x.id !== \"string\") return null;\n  if (!(\"name\" in x) || typeof x.name !== \"string\") return null;\n  if (!(\"visits\" in x) || typeof x.visits !== \"number\") return null;\n  if (!(\"joined\" in x) || typeof x.joined !== \"string\") return null;\n  const joined = new Date(x.joined);\n  if (isNaN(joined.getTime())) return null;\n  return { id: x.id, name: x.name, visits: x.visits, joined };\n}\n\nconst raw: unknown = JSON.parse(await fetchJson());\nconst members = (Array.isArray(raw) ? raw : []).map(parseMember).filter((m) => m !== null);\nconsole.log(`${members.length} valid: ${members.map((m) => `${m.name} (${m.joined.getUTCFullYear()})`).join(\", \")}`);",
"deeper": "<p><code>.filter((m) =&gt; m !== null)</code> narrows to <code>Member[]</code> thanks to inferred type predicates (TypeScript 5.5). In older versions you'd write <code>(m): m is Member =&gt; m !== null</code>.</p>\n<p>Should invalid rows be dropped silently? In production, log or report them: a sudden spike in invalid data usually means the API changed. Observability tools like Sentry make that visible.</p>\n<p>When you control both client and server, share the types (a monorepo package, tRPC, or OpenAPI codegen) so they can't drift. You still validate, because old app versions and other clients exist.</p>",
"terms": [
[
"trust boundary",
"Where data enters from outside your program's control."
],
[
"validation",
"Checking data's shape and values at run time."
],
[
"transport format",
"How data travels (JSON), as opposed to how your app uses it."
],
[
"codegen",
"Generating types from an API schema."
]
],
"mistakes": [
"Typing res.json() as your domain type without checking.",
"Passing date strings around as if they were Dates.",
"Silently dropping invalid data with no logging."
],
"recap": [
"External data starts as unknown.",
"Validate at the boundary, then trust.",
"Convert transport formats once.",
"Share and generate types where possible."
],
"qs": [
{
"q": "What type should await res.json() be assigned to first?",
"w": "Then validate.",
"o": [
"unknown",
"any",
"The domain type"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "Narrowed step by step.",
"tc": 1,
"c": "const raw: unknown = JSON.parse('{\"n\":1}');\nif (typeof raw === \"object\" && raw !== null && \"n\" in raw && typeof raw.n === \"number\") console.log(raw.n + 1);",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What's printed?",
"w": "An invalid Date.",
"p": 1,
"c": "const d = new Date(\"not a date\");\nconsole.log(isNaN(d.getTime()));",
"a": "true"
},
{
"q": "What's printed?",
"w": "JSON has no Date type.",
"p": 1,
"c": "console.log(typeof JSON.parse('{\"when\":\"2026-11-29\"}').when);",
"a": "string"
},
{
"q": "Why still validate when client and server share types?",
"w": "Types are claims.",
"o": [
"Old app versions, other clients and bugs can send different data",
"TypeScript requires it",
"It's faster"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The filter narrows to number[].",
"p": 1,
"c": "const xs = [1, null, 2].filter((x) => x !== null);\nconst total: number = xs.reduce((a, b) => a + b, 0);\nconsole.log(total);",
"a": "3"
}
]
},
{
"t": "Schemas: one definition, type and validator",
"m": 16,
"b": "<p>Hand-written guards duplicate the type: change one and forget the other, and they drift. <strong>Schema libraries</strong> (Zod, Valibot, ArkType) fix this: you write a schema once, and get both a runtime validator and a TypeScript type <em>inferred</em> from it:</p>\n<pre><code>import { z } from \"zod\";\nconst Member = z.object({ id: z.string(), name: z.string(), visits: z.number().int() });\ntype Member = z.infer&lt;typeof Member&gt;;     // { id: string; name: string; visits: number }\nconst m = Member.parse(raw);              // throws on bad data, returns Member</code></pre>\n<p>To understand how they work, this lesson builds a tiny one. A schema is an object with a <code>parse(x: unknown): T</code> method; combinators build bigger schemas from smaller ones; and a helper type extracts T:</p>\n<pre><code>type Schema&lt;T&gt; = { parse(x: unknown): T };\ntype Infer&lt;S&gt; = S extends Schema&lt;infer T&gt; ? T : never;</code></pre>\n<p>The <code>object</code> combinator uses a mapped type over the shape: <code>{ [K in keyof S]: Infer&lt;S[K]&gt; }</code>.</p>",
"ex": "type Schema<T> = { parse(x: unknown): T };\ntype Infer<S> = S extends Schema<infer T> ? T : never;\nconst str: Schema<string> = { parse(x) { if (typeof x !== \"string\") throw new TypeError(\"expected string\"); return x; } };\nconst num: Schema<number> = { parse(x) { if (typeof x !== \"number\") throw new TypeError(\"expected number\"); return x; } };\nfunction array<T>(item: Schema<T>): Schema<T[]> {\n  return { parse(x) { if (!Array.isArray(x)) throw new TypeError(\"expected array\"); return x.map((v) => item.parse(v)); } };\n}\nconst Scores = array(num);\ntype Scores = Infer<typeof Scores>;\nconst s: Scores = Scores.parse(JSON.parse(\"[90, 85]\"));\nconsole.log(s);\ntry { Scores.parse([\"90\"]); } catch (e) { console.log(e instanceof Error ? e.message : e); }",
"task": "<p>Complete the mini schema library with <code>object&lt;S extends Record&lt;string, Schema&lt;unknown&gt;&gt;&gt;(shape: S): Schema&lt;{ [K in keyof S]: Infer&lt;S[K]&gt; }&gt;</code> (check it's a non-null object, parse each field, throw <code>TypeError(\"field KEY: MESSAGE\")</code> on failure) and <code>optional&lt;T&gt;(s: Schema&lt;T&gt;): Schema&lt;T | undefined&gt;</code>. Then the demo compiles and prints its two lines.</p>",
"st": "type Schema<T> = { parse(x: unknown): T };\ntype Infer<S> = S extends Schema<infer T> ? T : never;\nconst str: Schema<string> = { parse(x) { if (typeof x !== \"string\") throw new TypeError(\"expected string\"); return x; } };\nconst num: Schema<number> = { parse(x) { if (typeof x !== \"number\") throw new TypeError(\"expected number\"); return x; } };\n// object, optional\n\n// ---- demo (don't change) ----\nconst Member = object({ id: str, name: str, visits: num, nickname: optional(str) });\ntype Member = Infer<typeof Member>;\nconst m: Member = Member.parse(JSON.parse('{\"id\":\"1\",\"name\":\"Ada\",\"visits\":12}'));\nconsole.log(m.name, m.visits, m.nickname ?? \"(none)\");\ntry { Member.parse({ id: \"2\", name: \"Bo\", visits: \"7\" }); } catch (e) { console.log(e instanceof Error ? e.message : e); }",
"ck": "assert(/function\\s+object\\s*<\\s*S\\s+extends\\s+Record\\s*<\\s*string\\s*,\\s*Schema\\s*<\\s*unknown\\s*>\\s*>\\s*>/.test(tsSrc), \"Declare object<S extends Record<string, Schema<unknown>>>(shape: S).\");\nassert(/\\[\\s*K\\s+in\\s+keyof\\s+S\\s*\\]\\s*:\\s*Infer\\s*<\\s*S\\s*\\[\\s*K\\s*\\]\\s*>/.test(tsSrc), \"Its result type should map { [K in keyof S]: Infer<S[K]> }.\");\nassert(/function\\s+optional\\s*<\\s*T\\s*>\\s*\\(\\s*s\\s*:\\s*Schema\\s*<\\s*T\\s*>\\s*\\)\\s*:\\s*Schema\\s*<\\s*T\\s*\\|\\s*undefined\\s*>/.test(tsSrc), \"Declare optional<T>(s: Schema<T>): Schema<T | undefined>.\");\nassert(out.trim() === \"Ada 12 (none)\\nfield visits: expected number\", \"Check the demo output.\");",
"h": "const out: Record<string, unknown> = {}; for (const key of Object.keys(shape)) { try { out[key] = shape[key].parse(obj[key]); } catch (e) { throw new TypeError(`field ${key}: ${e instanceof Error ? e.message : e}`); } } return out as ...;",
"s": "type Schema<T> = { parse(x: unknown): T };\ntype Infer<S> = S extends Schema<infer T> ? T : never;\nconst str: Schema<string> = { parse(x) { if (typeof x !== \"string\") throw new TypeError(\"expected string\"); return x; } };\nconst num: Schema<number> = { parse(x) { if (typeof x !== \"number\") throw new TypeError(\"expected number\"); return x; } };\n\nfunction object<S extends Record<string, Schema<unknown>>>(shape: S): Schema<{ [K in keyof S]: Infer<S[K]> }> {\n  return {\n    parse(x) {\n      if (typeof x !== \"object\" || x === null || Array.isArray(x)) throw new TypeError(\"expected object\");\n      const input: Record<string, unknown> = { ...x };\n      const out: Record<string, unknown> = {};\n      for (const key of Object.keys(shape)) {\n        try {\n          out[key] = shape[key].parse(input[key]);\n        } catch (e) {\n          throw new TypeError(`field ${key}: ${e instanceof Error ? e.message : String(e)}`);\n        }\n      }\n      return out as { [K in keyof S]: Infer<S[K]> };\n    },\n  };\n}\nfunction optional<T>(s: Schema<T>): Schema<T | undefined> {\n  return { parse: (x) => (x === undefined ? undefined : s.parse(x)) };\n}\n\n// ---- demo (don't change) ----\nconst Member = object({ id: str, name: str, visits: num, nickname: optional(str) });\ntype Member = Infer<typeof Member>;\nconst m: Member = Member.parse(JSON.parse('{\"id\":\"1\",\"name\":\"Ada\",\"visits\":12}'));\nconsole.log(m.name, m.visits, m.nickname ?? \"(none)\");\ntry { Member.parse({ id: \"2\", name: \"Bo\", visits: \"7\" }); } catch (e) { console.log(e instanceof Error ? e.message : e); }",
"deeper": "<p>The single <code>as</code> inside <code>object</code> is the library's internal promise: it checked every field, so the result matches the computed type. Real libraries contain exactly such well-tested assertions so application code needs none.</p>\n<p>In this mini version, <code>nickname</code> is typed <code>string | undefined</code> but still required as a key in the type; Zod's real <code>.optional()</code> also makes the key optional, using a slightly more elaborate mapped type that splits optional and required keys.</p>\n<p>Zod 4 (2025) is the most used; Valibot is modular and tiny (good for bundles); ArkType uses TypeScript-like string syntax. All follow the \"parse, don't validate\" principle from Level 4.</p>",
"terms": [
[
"schema",
"A runtime description of data's expected shape."
],
[
"z.infer",
"Zod's helper that derives a TypeScript type from a schema."
],
[
"combinator",
"A function building complex schemas from simpler ones."
],
[
"parse",
"Validate and return typed data, or throw."
]
],
"mistakes": [
"Maintaining a type and a separate hand-written validator.",
"Using schemas only in some entry points.",
"Catching parse errors and continuing with unvalidated data."
],
"recap": [
"Define once: schema → validator + type.",
"Infer<typeof Schema> derives the type.",
"Parse at every trust boundary.",
"Zod, Valibot, ArkType in practice."
],
"qs": [
{
"q": "Which Zod helper turns a schema into a TypeScript type?",
"w": "type T = z.infer<typeof Schema>.",
"o": [
"z.infer",
"z.type",
"z.typeof"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "Infer gives number.",
"tc": 1,
"c": "type Schema<T> = { parse(x: unknown): T };\ntype Infer<S> = S extends Schema<infer T> ? T : never;\nconst n: Schema<number> = { parse: (x) => Number(x) };\nconst v: Infer<typeof n> = \"1\";",
"a": "no"
},
{
"q": "What's printed?",
"w": "\"true\" is a string.",
"p": 1,
"c": "type Schema<T> = { parse(x: unknown): T };\nconst bool: Schema<boolean> = { parse: (x) => { if (typeof x !== \"boolean\") throw new Error(\"bad\"); return x; } };\ntry { bool.parse(\"true\"); console.log(\"ok\"); } catch { console.log(\"rejected\"); }",
"a": "rejected"
},
{
"q": "What's the main advantage of schemas over hand-written guards?",
"w": "One source of truth.",
"o": [
"The type and the validator can't drift apart",
"They run faster",
"They don't need run-time code"
],
"a": 0
},
{
"q": "Which schema library is known for being modular and tiny?",
"w": "Tree-shakeable functions.",
"o": [
"Valibot",
"Zod",
"Lodash"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Each element is parsed to a number.",
"p": 1,
"c": "type Schema<T> = { parse(x: unknown): T };\nfunction list<T>(s: Schema<T>): Schema<T[]> { return { parse: (x) => (Array.isArray(x) ? x.map(s.parse) : []) }; }\nconst nums = list<number>({ parse: (x) => Number(x) });\nconsole.log(nums.parse([\"1\", \"2\"]).reduce((a, b) => a + b, 0));",
"a": "3"
}
]
},
{
"t": "Generators and iteration",
"m": 12,
"b": "<p>Generator functions (<code>function*</code>) produce values lazily with <code>yield</code>. TypeScript types them as <code>Generator&lt;Yield, Return, Next&gt;</code>, usually inferred:</p>\n<pre><code>function* range(start: number, end: number): Generator&lt;number&gt; {\n  for (let i = start; i &lt; end; i++) yield i;\n}\nfor (const n of range(0, 3)) console.log(n);    // n: number</code></pre>\n<p>Anything iterable can be typed with <code>Iterable&lt;T&gt;</code>: arrays, sets, maps, strings and generators all qualify, so a function taking <code>Iterable&lt;T&gt;</code> accepts them all. <code>async function*</code> produces <code>AsyncGenerator&lt;T&gt;</code>, consumed with <code>for await</code>, the natural shape for paginated APIs and streams.</p>",
"ex": "function* paginate<T>(items: readonly T[], size: number): Generator<T[]> {\n  for (let i = 0; i < items.length; i += size) yield items.slice(i, i + size);\n}\nfor (const page of paginate([\"a\", \"b\", \"c\", \"d\", \"e\"], 2)) console.log(page);\n\nasync function* fakePages(): AsyncGenerator<number[]> {\n  yield [1, 2];\n  yield [3];\n}\nlet total = 0;\nfor await (const page of fakePages()) total += page.length;\nconsole.log(total);",
"task": "<p>Write <code>function sum(values: Iterable&lt;number&gt;): number</code> (use <code>for...of</code>) and a generator <code>function* evens(limit: number): Generator&lt;number&gt;</code> yielding 0, 2, 4, … below limit. Print <code>sum(evens(10))</code>, <code>sum(new Set([1, 2, 2, 3]))</code> and <code>sum([5, 5])</code>: <code>20</code>, <code>6</code>, <code>10</code>.</p>",
"st": "// sum, evens",
"ck": "assert(/sum\\s*\\(\\s*values\\s*:\\s*Iterable\\s*<\\s*number\\s*>\\s*\\)\\s*:\\s*number/.test(tsSrc), \"Declare sum(values: Iterable<number>): number.\");\nassert(/function\\s*\\*\\s*evens\\s*\\(\\s*limit\\s*:\\s*number\\s*\\)\\s*:\\s*Generator\\s*<\\s*number\\s*>/.test(tsSrc), \"Declare function* evens(limit: number): Generator<number>.\");\nassert(out.trim() === \"20\\n6\\n10\", \"Print 20, 6 and 10.\");",
"h": "function* evens(limit: number): Generator<number> { for (let i = 0; i < limit; i += 2) yield i; }",
"s": "function sum(values: Iterable<number>): number {\n  let total = 0;\n  for (const v of values) total += v;\n  return total;\n}\nfunction* evens(limit: number): Generator<number> {\n  for (let i = 0; i < limit; i += 2) yield i;\n}\nconsole.log(sum(evens(10)));\nconsole.log(sum(new Set([1, 2, 2, 3])));\nconsole.log(sum([5, 5]));",
"deeper": "<p>ES2025 adds <strong>iterator helpers</strong>: <code>evens(100).map(n =&gt; n * n).filter(...).take(5).toArray()</code>, lazily, without building intermediate arrays. TypeScript 6's lib includes their types (<code>IteratorObject</code>).</p>\n<p>The third Generator parameter types values passed into <code>next(value)</code>, used by coroutine-style code (redux-saga) but rarely elsewhere.</p>\n<p>Accepting <code>Iterable&lt;T&gt;</code> instead of <code>T[]</code> follows the \"be liberal in what you accept\" principle: callers can pass sets and generators without converting.</p>",
"terms": [
[
"generator",
"A function* that yields values lazily."
],
[
"Generator<Y, R, N>",
"The type of generator objects."
],
[
"Iterable<T>",
"Anything usable with for...of."
],
[
"AsyncGenerator<T>",
"An async generator, consumed with for await."
]
],
"mistakes": [
"Parameters typed T[] that could accept any Iterable<T>.",
"Converting large data to arrays when lazy iteration would do.",
"Forgetting for await with async generators."
],
"recap": [
"function* + yield → Generator<T>.",
"Iterable<T> accepts arrays, sets, maps, generators.",
"async function* + for await for streams.",
"Iterator helpers for lazy pipelines."
],
"qs": [
{
"q": "What's printed?",
"w": "Two yields.",
"p": 1,
"c": "function* g() { yield 1; yield 2; }\nconsole.log([...g()].length);",
"a": "2"
},
{
"q": "Does this compile?",
"w": "A Set of numbers isn't Iterable<string>.",
"tc": 1,
"c": "function first(xs: Iterable<string>) { for (const x of xs) return x; return \"\"; }\nfirst(new Set([1]));",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Strings are iterable over characters.",
"tc": 1,
"c": "function first(xs: Iterable<string>) { for (const x of xs) return x; return \"\"; }\nfirst(\"abc\");",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The third value.",
"p": 1,
"c": "function* count() { let i = 0; while (true) yield i++; }\nconst it = count();\nit.next(); it.next();\nconsole.log(it.next().value);",
"a": "2"
},
{
"q": "How do you consume an AsyncGenerator?",
"w": "for await...of.",
"o": [
"for await (const x of gen)",
"for (const x in gen)",
"gen.forEach"
],
"a": 0
},
{
"q": "Which type accepts arrays, Sets and generators alike?",
"w": "Anything with Symbol.iterator.",
"a": [
"Iterable<T>",
"Iterable"
]
}
]
},
{
"t": "A typed event emitter",
"m": 14,
"b": "<p>Event systems usually lose types: <code>emitter.on(\"orderPlaced\", (data: any) =&gt; ...)</code> allows typos in event names and wrong payloads. A generic emitter keyed by an <strong>event map</strong> fixes both:</p>\n<pre><code>type Events = {\n  orderPlaced: { id: string; total: number };\n  driverAssigned: { orderId: string; driver: string };\n};\nclass Emitter&lt;E extends Record&lt;string, unknown&gt;&gt; {\n  on&lt;K extends keyof E&gt;(event: K, handler: (payload: E[K]) =&gt; void): () =&gt; void { ... }\n  emit&lt;K extends keyof E&gt;(event: K, payload: E[K]): void { ... }\n}</code></pre>\n<p>K ties the event name to its payload type, exactly like <code>getProp</code> in Level 3. The DOM's own <code>addEventListener</code> works the same way (<code>\"click\"</code> gives a <code>MouseEvent</code>) via <code>HTMLElementEventMap</code>.</p>\n<p>Returning an unsubscribe function from <code>on</code> is a common, leak-preventing API design.</p>",
"ex": "function createBus<E extends Record<string, unknown>>() {\n  const handlers: { [K in keyof E]?: ((payload: E[K]) => void)[] } = {};\n  return {\n    on<K extends keyof E>(event: K, h: (payload: E[K]) => void) { (handlers[event] ??= []).push(h); },\n    emit<K extends keyof E>(event: K, payload: E[K]) { handlers[event]?.forEach((h) => h(payload)); },\n  };\n}\nconst bus = createBus<{ tick: number; done: { ms: number } }>();\nbus.on(\"tick\", (n) => console.log(\"tick\", n));\nbus.on(\"done\", ({ ms }) => console.log(\"done in\", ms));\nbus.emit(\"tick\", 1);\nbus.emit(\"done\", { ms: 120 });",
"task": "<p>Implement <code>class Emitter&lt;E extends Record&lt;string, unknown&gt;&gt;</code>. Store handlers in a private field typed <code>{ [K in keyof E]?: Set&lt;(payload: E[K]) =&gt; void&gt; }</code> (this keeps each event's handler type linked to its name). Methods: <code>on</code> (returns an unsubscribe function) and <code>emit</code>, typed as above. Run the demo.</p>",
"st": "type ShopEvents = {\n  orderPlaced: { id: string; total: number };\n  driverAssigned: { orderId: string; driver: string };\n};\n// class Emitter<E extends Record<string, unknown>>\n\n// ---- demo (don't change) ----\nconst bus = new Emitter<ShopEvents>();\nconst off = bus.on(\"orderPlaced\", (o) => console.log(`Order ${o.id}: $${o.total.toFixed(2)}`));\nbus.on(\"driverAssigned\", (d) => console.log(`${d.driver} → ${d.orderId}`));\nbus.emit(\"orderPlaced\", { id: \"A1\", total: 18.5 });\nbus.emit(\"driverAssigned\", { orderId: \"A1\", driver: \"Ana\" });\noff();\nbus.emit(\"orderPlaced\", { id: \"A2\", total: 9 });\nconsole.log(\"done\");",
"ck": "assert(/class\\s+Emitter\\s*<\\s*E\\s+extends\\s+Record\\s*<\\s*string\\s*,\\s*unknown\\s*>\\s*>/.test(tsSrc), \"Declare class Emitter<E extends Record<string, unknown>>.\");\nassert(/on\\s*<\\s*K\\s+extends\\s+keyof\\s+E\\s*>\\s*\\(\\s*event\\s*:\\s*K\\s*,\\s*handler\\s*:\\s*\\(\\s*payload\\s*:\\s*E\\s*\\[\\s*K\\s*\\]\\s*\\)\\s*=>\\s*void\\s*\\)\\s*:\\s*\\(\\s*\\)\\s*=>\\s*void/.test(tsSrc), \"Declare on<K extends keyof E>(event: K, handler: (payload: E[K]) => void): () => void.\");\nassert(/emit\\s*<\\s*K\\s+extends\\s+keyof\\s+E\\s*>\\s*\\(\\s*event\\s*:\\s*K\\s*,\\s*payload\\s*:\\s*E\\s*\\[\\s*K\\s*\\]\\s*\\)/.test(tsSrc), \"Declare emit<K extends keyof E>(event: K, payload: E[K]).\");\nassert(!/\\bany\\b/.test(tsSrc), \"No any.\");\nassert(out.trim() === \"Order A1: $18.50\\nAna → A1\\ndone\", \"Check the demo output (the second order shouldn't print after off()).\");",
"h": "#handlers: { [K in keyof E]?: Set<(payload: E[K]) => void> } = {}; on(...) { const set = (this.#handlers[event] ??= new Set()); set.add(handler); return () => set.delete(handler); }",
"s": "type ShopEvents = {\n  orderPlaced: { id: string; total: number };\n  driverAssigned: { orderId: string; driver: string };\n};\nclass Emitter<E extends Record<string, unknown>> {\n  #handlers: { [K in keyof E]?: Set<(payload: E[K]) => void> } = {};\n  on<K extends keyof E>(event: K, handler: (payload: E[K]) => void): () => void {\n    const set = (this.#handlers[event] ??= new Set());\n    set.add(handler);\n    return () => { set.delete(handler); };\n  }\n  emit<K extends keyof E>(event: K, payload: E[K]): void {\n    this.#handlers[event]?.forEach((h) => h(payload));\n  }\n}\n\n// ---- demo (don't change) ----\nconst bus = new Emitter<ShopEvents>();\nconst off = bus.on(\"orderPlaced\", (o) => console.log(`Order ${o.id}: $${o.total.toFixed(2)}`));\nbus.on(\"driverAssigned\", (d) => console.log(`${d.driver} → ${d.orderId}`));\nbus.emit(\"orderPlaced\", { id: \"A1\", total: 18.5 });\nbus.emit(\"driverAssigned\", { orderId: \"A1\", driver: \"Ana\" });\noff();\nbus.emit(\"orderPlaced\", { id: \"A2\", total: 9 });\nconsole.log(\"done\");",
"deeper": "<p>The <code>{ [K in keyof E]?: Set&lt;...&gt; }</code> storage keeps each event's handler type linked to its key, so no casts are needed. A <code>Map&lt;keyof E, Set&lt;...&gt;&gt;</code> can't express that link (Map's value type is one type for all keys).</p>\n<p>Libraries: mitt (200 bytes, typed exactly like this), EventEmitter3, and Node's own <code>EventEmitter</code>, which accepts a generic event map since @types/node 20.</p>\n<p>The same pattern types Redux-style action maps, WebSocket message handlers and analytics event schemas.</p>",
"terms": [
[
"event map",
"A type mapping event names to payload types."
],
[
"emitter",
"An object that lets code subscribe to and publish events."
],
[
"unsubscribe function",
"A function returned by on() to remove a handler."
]
],
"mistakes": [
"any payloads and string event names.",
"Forgetting to unsubscribe (memory leaks).",
"Storing handlers in a structure that loses the key-payload link."
],
"recap": [
"Event map type: name → payload.",
"on/emit<K extends keyof E> with E[K].",
"Return an unsubscribe function.",
"Same idea as typed DOM events."
],
"qs": [
{
"q": "Does this compile?",
"w": "id must be a number.",
"tc": 1,
"c": "type Ev = { save: { id: number } };\nfunction emit<K extends keyof Ev>(e: K, p: Ev[K]) {}\nemit(\"save\", { id: \"1\" });",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Typo in the event name.",
"tc": 1,
"c": "type Ev = { save: { id: number } };\nfunction emit<K extends keyof Ev>(e: K, p: Ev[K]) {}\nemit(\"sav\", { id: 1 });",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "A Set stores the handler once.",
"p": 1,
"c": "const set = new Set<() => void>();\nconst h = () => console.log(\"hi\");\nset.add(h); set.add(h);\nset.forEach((f) => f());",
"a": "hi"
},
{
"q": "Which tiny library is a typed event emitter like this one?",
"w": "About 200 bytes.",
"a": "mitt"
},
{
"q": "Why does on() return a function?",
"w": "Cleanup.",
"o": [
"To unsubscribe and avoid leaks",
"To chain calls",
"TypeScript requires it"
],
"a": 0
},
{
"q": "How does the DOM type addEventListener payloads?",
"w": "\"click\" → MouseEvent.",
"o": [
"With an event map like HTMLElementEventMap",
"With any",
"With overloads for every element"
],
"a": 0
}
]
},
{
"t": "Modules and type-only imports",
"m": 12,
"b": "<p>Real projects split code into <strong>modules</strong>: each file has its own scope and shares things with <code>export</code> / <code>import</code>:</p>\n<pre><code>// money.ts\nexport type Cents = number;\nexport function format(c: Cents): string { return `$${(c / 100).toFixed(2)}`; }\nexport default class Register { ... }\n\n// main.ts\nimport Register, { format, type Cents } from \"./money.ts\";</code></pre>\n<ul><li><strong>Type-only imports</strong> (<code>import type { User }</code> or inline <code>type User</code>) are removed entirely from the output; with <code>verbatimModuleSyntax</code> (recommended) TypeScript requires them for types, so tools that strip types file-by-file (esbuild, Node, Vite) know what to delete.</li><li>Prefer named exports: they're easier to rename and auto-import.</li><li>Import paths: modern Node ESM and bundlers support <code>.ts</code> extensions with <code>allowImportingTsExtensions</code> / <code>rewriteRelativeImportExtensions</code>, or <code>.js</code> extensions pointing at the compiled output.</li></ul>\n<p>This app runs a single file, so <code>export</code> keywords are accepted and ignored; lessons focus on writing them correctly.</p>",
"ex": "export type Unit = \"kg\" | \"lb\";\nexport const KG_PER_LB = 0.45359237;\nexport function toKg(value: number, unit: Unit): number {\n  return unit === \"kg\" ? value : value * KG_PER_LB;\n}\nconsole.log(toKg(180, \"lb\").toFixed(1));",
"task": "<p>Turn this into a module's public API: <code>export</code> the type <code>Macro</code>, the constant <code>KCAL_PER_GRAM</code> and the function <code>kcal</code>; keep the helper <code>round1</code> private (not exported). Print <code>kcal({ protein: 30, carbs: 50, fat: 10 })</code>: <code>410</code>.</p>",
"st": "type Macro = \"protein\" | \"carbs\" | \"fat\";\nconst KCAL_PER_GRAM: Record<Macro, number> = { protein: 4, carbs: 4, fat: 9 };\nfunction round1(n: number): number { return Math.round(n * 10) / 10; }\nfunction kcal(grams: Record<Macro, number>): number {\n  let total = 0;\n  for (const m of Object.keys(KCAL_PER_GRAM) as Macro[]) total += KCAL_PER_GRAM[m] * grams[m];\n  return round1(total);\n}\nconsole.log(kcal({ protein: 30, carbs: 50, fat: 10 }));",
"ck": "assert(/export\\s+type\\s+Macro/.test(tsSrc) && /export\\s+const\\s+KCAL_PER_GRAM/.test(tsSrc) && /export\\s+function\\s+kcal/.test(tsSrc), \"Export Macro, KCAL_PER_GRAM and kcal.\");\nassert(!/export\\s+function\\s+round1/.test(tsSrc), \"Keep round1 private: don't export it.\");\nassert(out.trim() === \"410\", \"Print 410.\");",
"h": "export type Macro = ...; export const KCAL_PER_GRAM ...; export function kcal(...)",
"s": "export type Macro = \"protein\" | \"carbs\" | \"fat\";\nexport const KCAL_PER_GRAM: Record<Macro, number> = { protein: 4, carbs: 4, fat: 9 };\nfunction round1(n: number): number { return Math.round(n * 10) / 10; }\nexport function kcal(grams: Record<Macro, number>): number {\n  let total = 0;\n  for (const m of Object.keys(KCAL_PER_GRAM) as Macro[]) total += KCAL_PER_GRAM[m] * grams[m];\n  return round1(total);\n}\nconsole.log(kcal({ protein: 30, carbs: 50, fat: 10 }));",
"deeper": "<p>A module's exports are its <strong>public API</strong>: everything else can change freely. Exporting less makes refactoring safer, which is why helpers stay private.</p>\n<p>Barrel files (<code>index.ts</code> re-exporting everything) are convenient but can slow builds and tests in large projects; many teams now import from the specific file.</p>\n<p>CommonJS (<code>require</code>, <code>module.exports</code>) is the older Node module system; TypeScript's <code>module: \"nodenext\"</code> setting models Node's rules for mixing it with ESM.</p>",
"terms": [
[
"module",
"A file with its own scope that shares via export and import."
],
[
"named export",
"export function f; imported with braces."
],
[
"default export",
"One unnamed main export per module."
],
[
"type-only import",
"import type, erased completely from output."
],
[
"verbatimModuleSyntax",
"Requires type-only imports to be marked."
]
],
"mistakes": [
"Exporting everything, making every detail public API.",
"Importing types without type, breaking type-stripping tools.",
"Mixing default and named exports inconsistently."
],
"recap": [
"export what others need; keep helpers private.",
"import type for types.",
"Prefer named exports.",
"Exports are your public API."
],
"qs": [
{
"q": "Which import is erased completely from JavaScript output?",
"w": "Type-only imports.",
"o": [
"import type { User } from \"./user\"",
"import { format } from \"./money\"",
"import Register from \"./money\""
],
"a": 0
},
{
"q": "Does this compile?",
"w": "Exports are fine.",
"tc": 1,
"c": "export const rate = 0.08;\nexport function tax(n: number) { return n * rate; }\nconsole.log(tax(100));",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Exported or not, both exist in the module.",
"p": 1,
"c": "export const x = 2;\nconst y = 3;\nconsole.log(x * y);",
"a": "6"
},
{
"q": "Which setting requires type-only imports to be marked?",
"w": "Recommended for modern tooling.",
"a": "verbatimModuleSyntax"
},
{
"q": "Why keep helpers unexported?",
"w": "Encapsulation.",
"o": [
"Smaller public API is safer to change",
"Exported functions are slower",
"TypeScript forbids it"
],
"a": 0
},
{
"q": "Which module system uses require()?",
"w": "The older Node system.",
"o": [
"CommonJS",
"ES modules",
"AMD only"
],
"a": 0
}
]
},
{
"t": "Declaration files and ambient types",
"m": 12,
"b": "<p>JavaScript libraries without built-in types are described by <strong>declaration files</strong> (<code>.d.ts</code>): types only, no implementation, using <code>declare</code>:</p>\n<pre><code>// analytics.d.ts\ndeclare function track(event: string, props?: Record&lt;string, string | number&gt;): void;\ndeclare const APP_VERSION: string;\ndeclare module \"tiny-csv\" {\n  export function parse(text: string): string[][];\n}</code></pre>\n<ul><li>Most popular packages ship their own types now; for others, the community-maintained <strong>DefinitelyTyped</strong> repository publishes them as <code>@types/package</code> (<code>npm i -D @types/express</code>).</li><li><code>declare global { interface Window { ... } }</code> adds properties to built-in types (module augmentation).</li><li>Libraries generate their .d.ts files from source with <code>tsc --declaration</code>.</li></ul>\n<p>Declarations are promises with no checking behind them; a wrong <code>.d.ts</code> is as bad as an <code>as</code>.</p>",
"ex": "declare function currencyFormat(cents: number, locale?: string): string;\ndeclare const FEATURE_FLAGS: { readonly newCheckout: boolean };\ntype Ok = Parameters<typeof currencyFormat>;\nconst args: Ok = [1999, \"en-US\"];\nconsole.log(args.length, typeof FEATURE_FLAGS === \"undefined\" ? \"(not defined at run time: only declared)\" : \"\");",
"task": "<p>The code uses a global <code>receiptPrinter</code> provided by the POS hardware's JavaScript (it's defined for you in the starter so it runs here). Add a <code>declare const receiptPrinter</code> with an exact type: an object with <code>print(lines: string[]): Promise&lt;boolean&gt;</code> and a readonly <code>model: string</code>. Then the code compiles and prints.</p>",
"st": "// (simulating the global the hardware SDK provides)\n(globalThis as Record<string, unknown>).receiptPrinter = { model: \"TM-T88\", print: async (lines: string[]) => { console.log(lines.join(\"\\n\")); return true; } };\n\n// Your declaration here\n\nconst ok = await receiptPrinter.print([\"Coffee  $3.50\", \"Total   $3.50\"]);\nconsole.log(receiptPrinter.model, ok);",
"ck": "assert(/declare\\s+const\\s+receiptPrinter\\s*:\\s*\\{/.test(tsSrc), \"Add declare const receiptPrinter: { ... }.\");\nassert(/print\\s*\\(\\s*lines\\s*:\\s*string\\[\\]\\s*\\)\\s*:\\s*Promise\\s*<\\s*boolean\\s*>/.test(tsSrc) && /readonly\\s+model\\s*:\\s*string/.test(tsSrc), \"Type print(lines: string[]): Promise<boolean> and readonly model: string.\");\nassert(out.trim() === \"Coffee  $3.50\\nTotal   $3.50\\nTM-T88 true\", \"Check the output.\");",
"h": "declare const receiptPrinter: { readonly model: string; print(lines: string[]): Promise<boolean> };",
"s": "// (simulating the global the hardware SDK provides)\n(globalThis as Record<string, unknown>).receiptPrinter = { model: \"TM-T88\", print: async (lines: string[]) => { console.log(lines.join(\"\\n\")); return true; } };\n\ndeclare const receiptPrinter: { readonly model: string; print(lines: string[]): Promise<boolean> };\n\nconst ok = await receiptPrinter.print([\"Coffee  $3.50\", \"Total   $3.50\"]);\nconsole.log(receiptPrinter.model, ok);",
"deeper": "<p>Search for types before writing your own: the package's own <code>types</code> field in package.json, then <code>@types/</code> on npm. The TypeScript site's \"Type Search\" and the DefinitelyTyped repository are the sources.</p>\n<p>For a quick unblock on an untyped module, <code>declare module \"some-lib\";</code> types everything as any. Treat it as temporary debt.</p>\n<p><code>skipLibCheck: true</code> (common in tsconfig) skips checking .d.ts files for speed; it doesn't affect checking your own code against them.</p>",
"terms": [
[
"declaration file (.d.ts)",
"A file containing only type declarations."
],
[
"declare",
"Tells TypeScript something exists without implementing it."
],
[
"DefinitelyTyped / @types",
"Community-maintained type packages."
],
[
"module augmentation",
"Adding declarations to an existing module or global."
]
],
"mistakes": [
"Writing declarations that don't match the real library.",
"Using declare module \"x\"; (all any) permanently.",
"Forgetting to install @types/ packages."
],
"recap": [
".d.ts files describe JavaScript.",
"declare const/function/module.",
"@types/ for untyped packages.",
"Declarations are unchecked promises."
],
"qs": [
{
"q": "Does this compile?",
"w": "API_URL is declared as a string.",
"tc": 1,
"c": "declare const API_URL: string;\nconst u: number = API_URL;",
"a": "no"
},
{
"q": "Where do community-maintained types for npm packages come from?",
"w": "npm i -D @types/express.",
"o": [
"DefinitelyTyped, published as @types/...",
"The TypeScript compiler",
"npm automatically generates them"
],
"a": 0
},
{
"q": "Does declare create a value at run time?",
"w": "Declarations are erased.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "Types from a declaration.",
"tc": 1,
"c": "declare function beep(times: number): void;\ntype P = Parameters<typeof beep>;\nconst p: P = [3];",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Which compiler option generates .d.ts files from your source?",
"w": "For publishing libraries.",
"a": [
"declaration",
"--declaration",
"\"declaration\": true"
]
},
{
"q": "What does declare module \"lib\"; with no body do?",
"w": "A temporary escape hatch.",
"o": [
"Types the whole module as any",
"Deletes the module",
"Imports its real types"
],
"a": 0
}
]
},
{
"t": "Configuring the compiler: tsconfig.json",
"m": 12,
"b": "<p>A project's <code>tsconfig.json</code> sets how TypeScript checks and compiles it. A solid modern baseline:</p>\n<pre><code>{\n  \"compilerOptions\": {\n    \"target\": \"es2023\",\n    \"module\": \"nodenext\",            // or \"preserve\" with a bundler\n    \"strict\": true,\n    \"noUncheckedIndexedAccess\": true,\n    \"exactOptionalPropertyTypes\": true,\n    \"noImplicitOverride\": true,\n    \"verbatimModuleSyntax\": true,\n    \"isolatedModules\": true,\n    \"skipLibCheck\": true,\n    \"noEmit\": true                   // when a bundler builds the JS\n  },\n  \"include\": [\"src\"]\n}</code></pre>\n<p>Beyond <code>strict</code>, the most valuable extra is <code>noUncheckedIndexedAccess</code>: <code>arr[i]</code> and <code>record[key]</code> become <code>T | undefined</code>, catching out-of-range bugs. TypeScript 6 changed several defaults (strict on, modern targets) to match how people actually configure it.</p>\n<p>Write the code in this lesson as if <code>noUncheckedIndexedAccess</code> were on: handle possibly missing elements explicitly.</p>",
"ex": "const scores = [88, 92];\nconst third = scores.at(2);           // at() is always T | undefined, even without the flag\nconsole.log(third ?? \"no third score\");\nconst totals: Record<string, number> = { ana: 3 };\nconst ben = totals[\"ben\"];             // number here, but number | undefined under noUncheckedIndexedAccess\nconsole.log(ben === undefined ? \"ben has no total\" : ben);",
"task": "<p>Write <code>median(xs: readonly number[]): number | undefined</code> that works correctly under <code>noUncheckedIndexedAccess</code>: return <code>undefined</code> for an empty list, and read elements with <code>.at()</code> (which is typed <code>T | undefined</code>) handling the missing case. Print <code>median([3, 1, 2])</code>, <code>median([4, 1, 3, 2])</code> and <code>median([])</code>: <code>2</code>, <code>2.5</code>, <code>undefined</code>.</p>",
"st": "function median(xs: readonly number[]): number {\n  const s = xs.toSorted((a, b) => a - b);\n  const mid = Math.floor(s.length / 2);\n  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;\n}\nconsole.log(median([3, 1, 2]));\nconsole.log(median([4, 1, 3, 2]));\nconsole.log(median([]));",
"ck": "assert(/median\\s*\\(\\s*xs\\s*:\\s*readonly\\s+number\\[\\]\\s*\\)\\s*:\\s*number\\s*\\|\\s*undefined/.test(tsSrc), \"Return number | undefined.\");\nassert(/\\.at\\(/.test(tsSrc) && !/s\\[\\s*mid/.test(tsSrc), \"Read elements with .at() instead of s[mid].\");\nassert(out.trim() === \"2\\n2.5\\nundefined\", \"Print 2, 2.5, undefined.\");",
"h": "const a = s.at(mid), b = s.at(mid - 1); if (a === undefined) return undefined; if (s.length % 2) return a; return b === undefined ? undefined : (a + b) / 2;",
"s": "function median(xs: readonly number[]): number | undefined {\n  const s = xs.toSorted((a, b) => a - b);\n  const mid = Math.floor(s.length / 2);\n  const upper = s.at(mid);\n  if (upper === undefined) return undefined;\n  if (s.length % 2) return upper;\n  const lower = s.at(mid - 1);\n  return lower === undefined ? undefined : (lower + upper) / 2;\n}\nconsole.log(median([3, 1, 2]));\nconsole.log(median([4, 1, 3, 2]));\nconsole.log(median([]));",
"deeper": "<p>Use <code>tsc --showConfig</code> to see the fully resolved configuration, and <code>extends</code> to share settings (the @tsconfig/bases packages provide recommended configs for Node versions, Vite, etc.).</p>\n<p>Project references (<code>references</code> and <code>composite</code>) split large repos into separately built projects, speeding up checks in monorepos.</p>\n<p>Turning on stricter flags in an existing codebase can produce thousands of errors; teams enable them one directory at a time, or use tools that baseline existing errors and prevent new ones.</p>",
"terms": [
[
"tsconfig.json",
"The project configuration for the TypeScript compiler."
],
[
"noUncheckedIndexedAccess",
"Makes index reads include undefined."
],
[
"target",
"Which JavaScript version to output."
],
[
"noEmit",
"Type-check only, letting another tool build."
],
[
"extends (tsconfig)",
"Inheriting settings from another config."
]
],
"mistakes": [
"Leaving strict off in new projects.",
"Assuming arr[i] always exists.",
"Different settings in editor and build."
],
"recap": [
"strict + noUncheckedIndexedAccess as a baseline.",
"verbatimModuleSyntax + isolatedModules for modern tools.",
"noEmit when a bundler builds.",
"Share configs with extends."
],
"qs": [
{
"q": "What does noUncheckedIndexedAccess add to arr[i]?",
"w": "It's purely a type change.",
"o": [
"| undefined",
"| null",
"A runtime check"
],
"a": 0
},
{
"q": "What type does [1, 2].at(5) have?",
"w": "at() always includes undefined.",
"o": [
"number | undefined",
"number",
"never"
],
"a": 0
},
{
"q": "What's printed?",
"w": "at(-1) is the last element.",
"p": 1,
"c": "const xs = [10, 20];\nconsole.log(xs.at(-1), xs.at(5) ?? \"none\");",
"a": "20 none"
},
{
"q": "Which option type-checks without writing JavaScript?",
"w": "Common with Vite and Next.js.",
"a": [
"noEmit",
"\"noEmit\": true"
]
},
{
"q": "Which command prints the fully resolved config?",
"w": "Useful for debugging settings.",
"o": [
"tsc --showConfig",
"tsc --init",
"tsc --watch"
],
"a": 0
},
{
"q": "Which flag is in strict?",
"w": "The other two are extras.",
"o": [
"strictNullChecks",
"noUncheckedIndexedAccess",
"exactOptionalPropertyTypes"
],
"a": 0
}
]
},
{
"t": "Level project: a validated API client",
"m": 40,
"project": true,
"b": "<p>Build a small typed API client for a fitness app, the kind every front end has. No network is available, so it uses an injected transport. Requirements (no <code>any</code>; <code>as</code> only inside your schema's <code>object</code>):</p>\n<ul><li><code>type Transport = (path: string) =&gt; Promise&lt;{ status: number; body: string }&gt;</code>.</li><li><code>class HttpError extends Error</code> with a readonly <code>status</code>.</li><li>A <code>Schema&lt;T&gt;</code> + <code>Infer</code> mini library with <code>str</code>, <code>num</code>, <code>array</code> and <code>object</code> (reuse your lesson code).</li><li>Schemas <code>Workout</code> (<code>id</code>, <code>name</code>, <code>minutes</code>) and <code>WorkoutList = array(Workout)</code>; types derived with Infer.</li><li><code>class ApiClient</code> taking a Transport, with a private generic <code>get&lt;T&gt;(path: string, schema: Schema&lt;T&gt;): Promise&lt;T&gt;</code> that throws HttpError for status ≥ 400, retries once on status 503, and parses JSON as <code>unknown</code> before validating; and public <code>workouts(): Promise&lt;Workout[]&gt;</code> and <code>workout(id: string): Promise&lt;Workout&gt;</code>.</li></ul>",
"ex": "type Transport = (path: string) => Promise<{ status: number; body: string }>;\nconst fake: Transport = async (p) => ({ status: 200, body: JSON.stringify({ path: p }) });\nconst r = await fake(\"/ping\");\nconsole.log(r.status, JSON.parse(r.body).path);",
"task": "<p>Build the client above the demo. The fake transport returns 503 once for <code>/workouts</code> (so your retry must work), invalid data for <code>/workouts/w2</code>, and 404 for anything else.</p>",
"st": "// Transport, HttpError, Schema library, Workout schemas, ApiClient\n\n\n// ---- demo (don't change) ----\nlet calls = 0;\nconst transport: Transport = async (path) => {\n  calls++;\n  if (path === \"/workouts\") return calls === 1 ? { status: 503, body: \"\" } : { status: 200, body: '[{\"id\":\"w1\",\"name\":\"Legs\",\"minutes\":55},{\"id\":\"w2\",\"name\":\"Push\",\"minutes\":40}]' };\n  if (path === \"/workouts/w1\") return { status: 200, body: '{\"id\":\"w1\",\"name\":\"Legs\",\"minutes\":55}' };\n  if (path === \"/workouts/w2\") return { status: 200, body: '{\"id\":\"w2\",\"name\":\"Push\",\"minutes\":\"forty\"}' };\n  return { status: 404, body: \"\" };\n};\nconst api = new ApiClient(transport);\nconst list = await api.workouts();\nconsole.log(list.map((w) => w.name).join(\", \"), `(after ${calls} calls)`);\nconsole.log((await api.workout(\"w1\")).minutes);\nfor (const id of [\"w2\", \"w9\"]) {\n  try { await api.workout(id); }\n  catch (e) { console.log(e instanceof HttpError ? `HTTP ${e.status}` : e instanceof Error ? `Invalid: ${e.message}` : e); }\n}",
"ck": "assert(!/\\bany\\b/.test(tsSrc), \"No any.\");\nassert(/type\\s+Transport\\s*=/.test(tsSrc) && /class\\s+HttpError\\s+extends\\s+Error/.test(tsSrc), \"Declare Transport and HttpError.\");\nassert(/type\\s+Workout\\s*=\\s*Infer\\s*<\\s*typeof\\s+Workout\\s*>/.test(tsSrc), \"Derive type Workout = Infer<typeof Workout>.\");\nassert(/(#get|private\\s+(async\\s+)?get)\\s*<\\s*T\\s*>\\s*\\(\\s*path\\s*:\\s*string\\s*,\\s*schema\\s*:\\s*Schema\\s*<\\s*T\\s*>\\s*\\)\\s*:\\s*Promise\\s*<\\s*T\\s*>/.test(tsSrc), \"Declare a private #get<T>(path: string, schema: Schema<T>): Promise<T>.\");\nassert(/:\\s*unknown\\s*=\\s*JSON\\.parse/.test(tsSrc), \"Parse JSON into an unknown variable before validating.\");\nassert(out.trim() === \"Legs, Push (after 2 calls)\\n55\\nInvalid: field minutes: expected number\\nHTTP 404\", \"Check the demo output.\");",
"h": "In get: let res = await this.#transport(path); if (res.status === 503) res = await this.#transport(path); if (res.status >= 400) throw new HttpError(res.status, ...); const raw: unknown = JSON.parse(res.body); return schema.parse(raw);",
"s": "type Transport = (path: string) => Promise<{ status: number; body: string }>;\n\nclass HttpError extends Error {\n  override name = \"HttpError\";\n  constructor(readonly status: number, message: string) {\n    super(message);\n  }\n}\n\ntype Schema<T> = { parse(x: unknown): T };\ntype Infer<S> = S extends Schema<infer T> ? T : never;\nconst str: Schema<string> = { parse(x) { if (typeof x !== \"string\") throw new TypeError(\"expected string\"); return x; } };\nconst num: Schema<number> = { parse(x) { if (typeof x !== \"number\") throw new TypeError(\"expected number\"); return x; } };\nfunction array<T>(item: Schema<T>): Schema<T[]> {\n  return { parse(x) { if (!Array.isArray(x)) throw new TypeError(\"expected array\"); return x.map((v) => item.parse(v)); } };\n}\nfunction object<S extends Record<string, Schema<unknown>>>(shape: S): Schema<{ [K in keyof S]: Infer<S[K]> }> {\n  return {\n    parse(x) {\n      if (typeof x !== \"object\" || x === null || Array.isArray(x)) throw new TypeError(\"expected object\");\n      const input: Record<string, unknown> = { ...x };\n      const out: Record<string, unknown> = {};\n      for (const key of Object.keys(shape)) {\n        try { out[key] = shape[key].parse(input[key]); }\n        catch (e) { throw new TypeError(`field ${key}: ${e instanceof Error ? e.message : String(e)}`); }\n      }\n      return out as { [K in keyof S]: Infer<S[K]> };\n    },\n  };\n}\n\nconst Workout = object({ id: str, name: str, minutes: num });\ntype Workout = Infer<typeof Workout>;\nconst WorkoutList = array(Workout);\n\nclass ApiClient {\n  #transport: Transport;\n  constructor(transport: Transport) {\n    this.#transport = transport;\n  }\n  async #get<T>(path: string, schema: Schema<T>): Promise<T> {\n    let res = await this.#transport(path);\n    if (res.status === 503) res = await this.#transport(path);\n    if (res.status >= 400) throw new HttpError(res.status, `GET ${path} failed`);\n    const raw: unknown = JSON.parse(res.body);\n    return schema.parse(raw);\n  }\n  workouts(): Promise<Workout[]> {\n    return this.#get(\"/workouts\", WorkoutList);\n  }\n  workout(id: string): Promise<Workout> {\n    return this.#get(`/workouts/${encodeURIComponent(id)}`, Workout);\n  }\n}\n\n// ---- demo (don't change) ----\nlet calls = 0;\nconst transport: Transport = async (path) => {\n  calls++;\n  if (path === \"/workouts\") return calls === 1 ? { status: 503, body: \"\" } : { status: 200, body: '[{\"id\":\"w1\",\"name\":\"Legs\",\"minutes\":55},{\"id\":\"w2\",\"name\":\"Push\",\"minutes\":40}]' };\n  if (path === \"/workouts/w1\") return { status: 200, body: '{\"id\":\"w1\",\"name\":\"Legs\",\"minutes\":55}' };\n  if (path === \"/workouts/w2\") return { status: 200, body: '{\"id\":\"w2\",\"name\":\"Push\",\"minutes\":\"forty\"}' };\n  return { status: 404, body: \"\" };\n};\nconst api = new ApiClient(transport);\nconst list = await api.workouts();\nconsole.log(list.map((w) => w.name).join(\", \"), `(after ${calls} calls)`);\nconsole.log((await api.workout(\"w1\")).minutes);\nfor (const id of [\"w2\", \"w9\"]) {\n  try { await api.workout(id); }\n  catch (e) { console.log(e instanceof HttpError ? `HTTP ${e.status}` : e instanceof Error ? `Invalid: ${e.message}` : e); }\n}",
"deeper": "<p>Making <code>#get</code> private means the only way to call the API is through the typed methods, so every response is validated against the right schema; nobody can call an endpoint and skip validation.</p>\n<p>Injecting the transport is what made this testable without a network: in production you pass a wrapper around <code>fetch</code>; in tests, a fake. Retrying 503 (service unavailable) but not 404 reflects that only some failures are transient; production clients add exponential backoff and a maximum retry count.</p>\n<p>Tools that generate clients like this from an OpenAPI spec (openapi-fetch, orval) or share them end-to-end (tRPC) are standard in larger teams.</p>",
"terms": [
[
"API client",
"A typed wrapper around HTTP requests to a backend."
],
[
"transport",
"The low-level function that actually performs requests."
],
[
"retry",
"Repeating a request after a transient failure."
],
[
"transient failure",
"A failure likely to succeed if retried, like 503."
]
],
"mistakes": [
"Trusting response bodies without validation.",
"Retrying non-transient errors like 404.",
"Hard-coding fetch so the client can't be tested."
],
"recap": [
"Inject the transport.",
"HttpError for status failures.",
"unknown → schema.parse → typed data.",
"Retry only transient failures."
],
"mac": "<p>Swap the fake transport for a real one: <code>const transport: Transport = async (p) =&gt; { const r = await fetch(\"https://your-api\" + p); return { status: r.status, body: await r.text() }; }</code>. Try it against a public API such as JSONPlaceholder with a matching schema, and watch validation catch any mismatch.</p>",
"qs": [
{
"q": "Which status should the client retry?",
"w": "Service unavailable is transient.",
"o": [
"503",
"404",
"400"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Narrowed by instanceof.",
"p": 1,
"c": "class HttpError extends Error { constructor(readonly status: number) { super(\"http\"); } }\nconst e: unknown = new HttpError(404);\nconsole.log(e instanceof HttpError ? e.status : 0);",
"a": "404"
},
{
"q": "Why inject the transport instead of calling fetch directly?",
"w": "Dependency injection.",
"o": [
"To test without a network and swap implementations",
"fetch isn't typed",
"It's faster"
],
"a": 0
},
{
"q": "What type should JSON.parse(res.body) be stored as?",
"w": "Then validate.",
"a": "unknown"
},
{
"q": "Does this compile?",
"w": "status must be a number.",
"tc": 1,
"c": "type Transport = (path: string) => Promise<{ status: number; body: string }>;\nconst t: Transport = async () => ({ status: \"200\", body: \"\" });",
"a": "no"
},
{
"q": "What does Infer<typeof Workout> give you?",
"w": "One definition, two uses.",
"o": [
"The TypeScript type derived from the schema",
"A runtime validator",
"The JSON string"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "async function f() { return 5; }\nconst v = await f();\nconsole.log(v * 2);",
"o": [
"10",
"NaN"
],
"a": "10",
"why": "await unwraps the promise."
},
{
"c": "try { throw 42; } catch (e) { console.log(typeof e); }",
"o": [
"number",
"object",
"Error"
],
"a": "number",
"why": "Anything can be thrown."
},
{
"c": "async function f(): Promise<string> { return 1; }",
"o": [
"no",
"yes"
],
"a": "no",
"why": "1 isn't a string.",
"tc": 1
},
{
"c": "function* g(): Generator<string> { yield \"a\"; yield \"b\"; }\nconsole.log([...g()].join(\"-\"));",
"o": [
"a-b",
"ab"
],
"a": "a-b",
"why": "Two yields joined."
},
{
"c": "const r = await Promise.allSettled([Promise.resolve(1), Promise.reject(new Error(\"x\"))]);\nconsole.log(r.map((x) => x.status).join(\",\"));",
"o": [
"fulfilled,rejected",
"fulfilled,fulfilled"
],
"a": "fulfilled,rejected",
"why": "One of each."
},
{
"c": "declare const VERSION: string;\nconsole.log(typeof VERSION);",
"o": [
"undefined",
"string"
],
"a": "undefined",
"why": "declare creates nothing at run time."
},
{
"c": "const xs = [1, 2, 3];\nconsole.log(xs.at(-1) ?? 0, xs.at(9) ?? 0);",
"o": [
"3 0",
"3 undefined"
],
"a": "3 0",
"why": "at(9) is undefined."
},
{
"c": "type Ev = { a: number; b: string };\nfunction emit<K extends keyof Ev>(k: K, p: Ev[K]) { console.log(k, p); }\nemit(\"b\", 1);",
"o": [
"no",
"yes"
],
"a": "no",
"why": "b's payload is a string.",
"tc": 1
},
{
"c": "const p = new Promise<number>((resolve) => resolve(3));\np.then((n) => console.log(n + 1));\nawait p;",
"o": [
"4",
"3"
],
"a": "4",
"why": "then runs after resolution."
},
{
"c": "class E1 extends Error {}\nconst e = new E1(\"m\");\nconsole.log(e instanceof Error, e.message);",
"o": [
"true m",
"false m"
],
"a": "true m",
"why": "Subclasses are Errors."
}
],
"bugs": [
{
"c": "async function total(): Promise<number> { return 7; }\nconst t = total();\nconsole.log(t + 1);",
"o": "8",
"tip": "total() returns a promise: await it.",
"fix": "async function total(): Promise<number> { return 7; }\nconst t = await total();\nconsole.log(t + 1);"
},
{
"c": "try {\n  throw new Error(\"Network down\");\n} catch (e) {\n  console.log(\"Error: \" + e.message.slice(0, 5));\n}",
"o": "Error: Netwo",
"tip": "e is unknown: narrow with instanceof Error.",
"fix": "try {\n  throw new Error(\"Network down\");\n} catch (e) {\n  console.log(\"Error: \" + (e instanceof Error ? e.message.slice(0, 5) : String(e)));\n}"
},
{
"c": "type User = { name: string };\nconst raw = JSON.parse('{\"nam\":\"Ada\"}');\nconst u: User = raw;\nconsole.log(u.name.toUpperCase());",
"o": "NO NAME",
"tip": "Validate the data: treat raw as unknown and fall back to \"no name\" when name isn't a string.",
"fix": "type User = { name: string };\nconst raw: unknown = JSON.parse('{\"nam\":\"Ada\"}');\nconst name = typeof raw === \"object\" && raw !== null && \"name\" in raw && typeof raw.name === \"string\" ? raw.name : \"no name\";\nconst u: User = { name };\nconsole.log(u.name.toUpperCase());"
},
{
"c": "function sum(xs: number[]) { let t = 0; for (const x of xs) t += x; return t; }\nconsole.log(sum(new Set([1, 2, 3])));",
"o": "6",
"tip": "Accept any Iterable<number>, not just arrays.",
"fix": "function sum(xs: Iterable<number>) { let t = 0; for (const x of xs) t += x; return t; }\nconsole.log(sum(new Set([1, 2, 3])));"
},
{
"c": "const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));\nasync function load(id: number) { await wait(10); return id * 2; }\nconst results: number[] = [];\nfor (const id of [1, 2, 3]) results.push(load(id));\nconsole.log(results);",
"o": "[ 2, 4, 6 ]",
"tip": "load returns promises: await them (Promise.all keeps them parallel).",
"fix": "const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));\nasync function load(id: number) { await wait(10); return id * 2; }\nconst results: number[] = await Promise.all([1, 2, 3].map(load));\nconsole.log(results);"
},
{
"c": "class NotFound extends Error { constructor(readonly id: string) { super(\"missing \" + id); } }\ntry { throw new NotFound(\"A1\"); }\ncatch (e) { console.log(e.id); }",
"o": "A1",
"tip": "Narrow e with instanceof NotFound first.",
"fix": "class NotFound extends Error { constructor(readonly id: string) { super(\"missing \" + id); } }\ntry { throw new NotFound(\"A1\"); }\ncatch (e) { if (e instanceof NotFound) console.log(e.id); }"
},
{
"c": "const names = [\"Ada\", \"Lin\"];\nconst third: string = names.at(2);\nconsole.log(third ?? \"none\");",
"o": "none",
"tip": "at() returns string | undefined: type it that way.",
"fix": "const names = [\"Ada\", \"Lin\"];\nconst third: string | undefined = names.at(2);\nconsole.log(third ?? \"none\");"
},
{
"c": "declare const config: { apiUrl: string };\n(globalThis as Record<string, unknown>).config = { apiUrl: \"/api\" };\nconsole.log(config.apiURL);",
"o": "/api",
"tip": "The declaration says apiUrl (lowercase rl).",
"fix": "declare const config: { apiUrl: string };\n(globalThis as Record<string, unknown>).config = { apiUrl: \"/api\" };\nconsole.log(config.apiUrl);"
}
]
});
