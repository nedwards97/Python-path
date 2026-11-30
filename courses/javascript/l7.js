/* generated from course-src/javascript/l7.txt — edit the source, not this file */
LEVELS.push({
"n": 7,
"title": "Expert JavaScript",
"blurb": "How engines and the spec work, memory and garbage collection, metaprogramming with Proxy and symbols, concurrency control, design patterns, state machines, performance, binary data and WebAssembly, security, open source, and a final project: your own programming language interpreter.",
"lessons": [
{
"t": "Inside the engine",
"m": 18,
"b": "<p>When you run JavaScript, an <strong>engine</strong> turns text into machine work. Chrome and Node use <strong>V8</strong>; Safari uses <strong>JavaScriptCore</strong>; Firefox uses <strong>SpiderMonkey</strong>. All follow roughly the same pipeline:</p>\n<ol><li><strong>Tokenize</strong> (lex): characters become tokens like <code>let</code>, <code>total</code>, <code>=</code>, <code>42</code>.</li><li><strong>Parse</strong>: tokens become an <strong>abstract syntax tree</strong> (AST), a tree of nodes like <em>VariableDeclaration → BinaryExpression</em>. Syntax errors are found here, before anything runs.</li><li><strong>Interpret</strong>: the AST is compiled to compact <strong>bytecode</strong> that an interpreter (V8's Ignition) starts running immediately.</li><li><strong>Optimize</strong>: functions that run often (\"hot\") are compiled by a <strong>JIT</strong> (just-in-time) compiler (V8's Maglev and TurboFan) into fast machine code, using what the engine observed: \"this <code>x</code> has always been a number\".</li><li><strong>Deoptimize</strong>: if an assumption breaks (suddenly <code>x</code> is a string), the engine throws away the optimized code and falls back to bytecode.</li></ol>\n<p>Engines also give objects <strong>hidden classes</strong> (shapes): objects created the same way, with properties added in the same order, share a shape, so property lookups become fast fixed offsets. Practical upshots: initialise all properties in the constructor, keep types consistent, and don't add or delete properties on hot objects at random. Most of the time, though, clear code is fast enough; measure before micro-optimising.</p>\n<p>Tools like Babel, ESLint, Prettier and TypeScript all start with the same first two steps: tokenize and parse into an AST. You'll write a tokenizer now and a full interpreter in the final project.</p>",
"ex": "function tokenizeWords(src) {\n  return src.match(/\\d+(\\.\\d+)?|[A-Za-z_]\\w*|==?|[+\\-*/();]/g);\n}\nconsole.log(tokenizeWords(\"let total = price * 3;\"));\nconsole.log(tokenizeWords(\"if (x == 10) y = (x + 2) / 4;\"));\nconst shapeA = { x: 1, y: 2 }, shapeB = { x: 5, y: 9 }, shapeC = { y: 2, x: 1 };\nconsole.log(Object.keys(shapeA).join() === Object.keys(shapeB).join(), Object.keys(shapeA).join() === Object.keys(shapeC).join());",
"task": "<p>Write <code>tokenize(src)</code> for a small arithmetic language. Return an array of tokens <code>{ type, value }</code>: numbers (<code>type: \"number\"</code>, value a <strong>number</strong>; allow decimals like <code>3.5</code>), names (<code>\"name\"</code>: letters, digits and underscores, not starting with a digit), and operators/punctuation <code>+ - * / % ^ ( ) = , ;</code> (<code>type: \"op\"</code>, value the character). Skip whitespace. Throw a <code>SyntaxError</code> whose message includes the position for any other character: <code>Unexpected character \"#\" at 4</code>.</p>",
"st": "function tokenize(src) {\n  const tokens = [];\n  let i = 0;\n  while (i < src.length) {\n    i++;\n  }\n  return tokens;\n}",
"ck": "assert(typeof tokenize === \"function\", \"Keep the function name tokenize.\");\nconst t1 = tokenize(\"x = 3.5 * (y + 2)\");\nassert(eq(t1, [{ type: \"name\", value: \"x\" }, { type: \"op\", value: \"=\" }, { type: \"number\", value: 3.5 }, { type: \"op\", value: \"*\" }, { type: \"op\", value: \"(\" }, { type: \"name\", value: \"y\" }, { type: \"op\", value: \"+\" }, { type: \"number\", value: 2 }, { type: \"op\", value: \")\" }]), \"tokenize(\\\"x = 3.5 * (y + 2)\\\") gave \" + JSON.stringify(t1));\nconst t2 = tokenize(\"max(a_1,10)^2;\");\nassert(eq(t2.map((t) => t.value), [\"max\", \"(\", \"a_1\", \",\", 10, \")\", \"^\", 2, \";\"]), \"Names may contain digits and underscores. Got \" + JSON.stringify(t2.map((t) => t.value)));\nassert(typeof tokenize(\"42\")[0].value === \"number\", \"Number tokens should hold numbers, not strings.\");\nassert(eq(tokenize(\"   \"), []), \"Whitespace only → [].\");\nlet e = null; try { tokenize(\"1 + # 2\"); } catch (err) { e = err; }\nassert(e instanceof SyntaxError && e.message.includes(\"#\") && e.message.includes(\"4\"), \"Throw a SyntaxError mentioning the character and position 4. Got \" + (e && e.message));",
"h": "Use sticky regexes or character tests: if /\\s/ skip; if /\\d/ read while /[\\d.]/ then Number(text); if /[A-Za-z_]/ read while /\\w/; if \"+-*/%^()=,;\".includes(ch) push op; else throw.",
"s": "function tokenize(src) {\n  const tokens = [];\n  let i = 0;\n  while (i < src.length) {\n    const ch = src[i];\n    if (/\\s/.test(ch)) { i++; continue; }\n    if (/\\d/.test(ch)) {\n      let j = i;\n      while (j < src.length && /[\\d.]/.test(src[j])) j++;\n      tokens.push({ type: \"number\", value: Number(src.slice(i, j)) });\n      i = j;\n      continue;\n    }\n    if (/[A-Za-z_]/.test(ch)) {\n      let j = i;\n      while (j < src.length && /\\w/.test(src[j])) j++;\n      tokens.push({ type: \"name\", value: src.slice(i, j) });\n      i = j;\n      continue;\n    }\n    if (\"+-*/%^()=,;\".includes(ch)) {\n      tokens.push({ type: \"op\", value: ch });\n      i++;\n      continue;\n    }\n    throw new SyntaxError(`Unexpected character \"${ch}\" at ${i}`);\n  }\n  return tokens;\n}",
"deeper": "<p>V8 has had several pipelines: Full-codegen and Crankshaft (until 2017), then Ignition + TurboFan, then Sparkplug (a fast baseline compiler, 2021) and Maglev (a mid-tier optimizer, 2023). The trend is more tiers, so code gets faster gradually instead of waiting for one expensive optimization.</p>\n<p><strong>Inline caches</strong> remember the shape seen at each property access. A site that always sees one shape is <em>monomorphic</em> (fastest); a few shapes is <em>polymorphic</em>; many is <em>megamorphic</em> (slow generic lookup). That's the mechanism behind \"keep object shapes consistent\".</p>\n<p>Explore ASTs at <strong>astexplorer.net</strong>: paste code and see the tree that Babel, ESLint or TypeScript sees. Writing an ESLint rule or Babel plugin is \"visit nodes of this type in the AST and report or rewrite them\".</p>",
"terms": [
[
"engine",
"The program that runs JavaScript (V8, JavaScriptCore, SpiderMonkey)."
],
[
"tokenizer (lexer)",
"Splits source text into tokens."
],
[
"AST",
"Abstract syntax tree: the parsed structure of code."
],
[
"bytecode",
"Compact instructions run by the engine's interpreter."
],
[
"JIT compiler",
"Compiles hot code to machine code while the program runs."
],
[
"hidden class (shape)",
"The engine's internal layout for objects with the same properties."
]
],
"mistakes": [
"Micro-optimising without measuring.",
"Adding properties to objects in different orders in hot code.",
"Thinking JavaScript is interpreted line by line from text (it's parsed first)."
],
"recap": [
"Tokenize → parse → bytecode → JIT-optimized machine code.",
"Syntax errors are found at parse time, before anything runs.",
"Consistent object shapes and types help the JIT.",
"Tooling (Babel, ESLint, TypeScript) works on ASTs."
],
"qs": [
{
"q": "What does this print?",
"w": "let, x, =, 10, ;",
"p": 1,
"c": "console.log(\"let x = 10;\".match(/\\w+|[=;]/g).length);",
"a": "5"
},
{
"q": "What does this print?",
"w": "The code is parsed before anything runs.",
"p": 1,
"c": "try {\n  new Function(\"return 1 +\");\n} catch (e) {\n  console.log(e.name);\n}",
"a": "SyntaxError"
},
{
"q": "What does AST stand for?",
"w": "The tree produced by the parser.",
"a": "abstract syntax tree"
},
{
"q": "What does a JIT compiler do?",
"w": "Just in time.",
"o": [
"Compiles frequently-run code to machine code while the program runs",
"Checks types before running",
"Minifies code"
],
"a": 0
},
{
"q": "Which engine do Chrome and Node.js use?",
"w": "SpiderMonkey is Firefox's; JavaScriptCore is Safari's.",
"o": [
"V8",
"SpiderMonkey",
"JavaScriptCore"
],
"a": 0
},
{
"q": "What happens when an optimized function's assumptions break?",
"w": "Correctness is never sacrificed.",
"o": [
"The engine deoptimizes and falls back to bytecode",
"The program crashes",
"It keeps using wrong machine code"
],
"a": 0
}
]
},
{
"t": "Reading the specification",
"m": 16,
"b": "<p>JavaScript is defined by <strong>ECMAScript</strong> (ECMA-262), a specification maintained by <strong>TC39</strong>, a committee of browser makers, companies and invited experts. A new edition comes out every June (ES2024, ES2025, ...).</p>\n<p>New features go through a public <strong>proposal process</strong>:</p>\n<ul><li><strong>Stage 0–1</strong>: an idea, then a problem worth solving with a champion.</li><li><strong>Stage 2</strong>: a draft design. <strong>Stage 2.7</strong>: the spec text is approved, awaiting tests.</li><li><strong>Stage 3</strong>: tests written; engines implement it.</li><li><strong>Stage 4</strong>: two shipping implementations; it's in the next edition.</li></ul>\n<p>The spec describes behaviour with <strong>abstract operations</strong>, pseudo-code algorithms such as <code>ToPrimitive</code>, <code>ToNumber</code>, <code>IsLooselyEqual</code> (<code>==</code>), <code>IsStrictlyEqual</code> (<code>===</code>), <code>SameValue</code> (<code>Object.is</code>) and <code>SameValueZero</code> (used by <code>includes</code>, <code>Map</code> and <code>Set</code>). When a result surprises you, the spec says exactly why.</p>\n<table><tr><th></th><th>NaN equals NaN?</th><th>+0 equals -0?</th></tr>\n<tr><td>=== (IsStrictlyEqual)</td><td>no</td><td>yes</td></tr>\n<tr><td>Object.is (SameValue)</td><td>yes</td><td>no</td></tr>\n<tr><td>includes, Map, Set (SameValueZero)</td><td>yes</td><td>yes</td></tr></table>",
"ex": "console.log(NaN === NaN, Object.is(NaN, NaN), [NaN].includes(NaN), [NaN].indexOf(NaN));\nconsole.log(0 === -0, Object.is(0, -0), new Set([0, -0]).size);\nconsole.log(1 / 0, 1 / -0);\nconsole.log(typeof null, Array.isArray([]), [] + [], [] + {});",
"task": "<p>Implement three of the spec's equality algorithms for primitives (no objects needed), <strong>without</strong> using <code>Object.is</code>, <code>includes</code>, <code>Set</code> or <code>Map</code>: <code>strictEquals(a, b)</code> (like <code>===</code>, but write it by checking <code>typeof</code> and then comparing), <code>sameValue(a, b)</code> (like <code>Object.is</code>) and <code>sameValueZero(a, b)</code>. Hint: NaN is the only value not equal to itself, and you can tell -0 from +0 with <code>1 / x</code>.</p>",
"st": "function strictEquals(a, b) {\n}\n\nfunction sameValue(a, b) {\n}\n\nfunction sameValueZero(a, b) {\n}",
"ck": "for (const f of [strictEquals, sameValue, sameValueZero]) assert(typeof f === \"function\", \"Define strictEquals, sameValue and sameValueZero.\");\nconst body = src.replace(/\\/\\/.*$/gm, \"\");\nassert(!/Object\\.is\\b|\\.includes\\(|new Set|new Map/.test(body), \"Don't use Object.is, includes, Set or Map.\");\nconst cases = [[1, 1], [1, \"1\"], [NaN, NaN], [0, -0], [-0, -0], [\"a\", \"a\"], [null, undefined], [null, null], [undefined, undefined], [true, 1], [NaN, 0], [Infinity, Infinity], [-Infinity, Infinity]];\nfor (const [x, y] of cases) {\n  const label = `(${Object.is(x, -0) ? \"-0\" : String(x)}, ${Object.is(y, -0) ? \"-0\" : String(y)})`;\n  assert(strictEquals(x, y) === (x === y), \"strictEquals\" + label + \" should be \" + (x === y));\n  assert(sameValue(x, y) === Object.is(x, y), \"sameValue\" + label + \" should be \" + Object.is(x, y));\n  assert(sameValueZero(x, y) === [x].includes(y), \"sameValueZero\" + label + \" should be \" + [x].includes(y));\n}",
"h": "sameValue: if (typeof a === \"number\" && typeof b === \"number\") { if (a !== a && b !== b) return true; if (a === 0 && b === 0) return 1 / a === 1 / b; } return strictEquals(a, b);",
"s": "function strictEquals(a, b) {\n  if (typeof a !== typeof b) return false;\n  return a === b;\n}\n\nfunction sameValue(a, b) {\n  if (typeof a === \"number\" && typeof b === \"number\") {\n    if (a !== a && b !== b) return true;          // both NaN\n    if (a === 0 && b === 0) return 1 / a === 1 / b; // tells +0 from -0\n  }\n  return strictEquals(a, b);\n}\n\nfunction sameValueZero(a, b) {\n  if (typeof a === \"number\" && typeof b === \"number\" && a !== a && b !== b) return true;\n  return strictEquals(a, b);\n}",
"deeper": "<p>The spec is at <strong>tc39.es/ecma262</strong>; proposals live at <strong>github.com/tc39/proposals</strong>, and discussions happen openly in GitHub issues. Anyone can follow along or comment. <strong>Test262</strong> is the official conformance suite (over 50,000 tests) that engines run to prove they follow the spec.</p>\n<p>Recent and in-progress features worth knowing: <code>Temporal</code> (a modern date/time API replacing <code>Date</code>, shipping in browsers through 2025–2026), iterator helpers (<code>iter.map().filter().take()</code>), <code>Set</code> methods (<code>union</code>, <code>intersection</code>), <code>Promise.withResolvers</code>, explicit resource management (<code>using</code> declarations), decorators, and the signals proposal.</p>\n<p>The web platform APIs (DOM, <code>fetch</code>, URL) aren't in ECMAScript; they're specified by <strong>WHATWG</strong> and the <strong>W3C</strong> as \"living standards\". MDN documents both and links each page to its spec.</p>",
"terms": [
[
"ECMAScript",
"The language specification JavaScript implements."
],
[
"TC39",
"The committee that evolves ECMAScript."
],
[
"proposal stages",
"0 to 4: from idea to standard."
],
[
"abstract operation",
"A spec algorithm like ToNumber or SameValue."
],
[
"SameValueZero",
"Equality used by includes, Map and Set: NaN equals NaN, +0 equals -0."
],
[
"Test262",
"The official ECMAScript conformance test suite."
]
],
"mistakes": [
"Using indexOf to search for NaN.",
"Assuming Stage 2 proposals are safe to use in production.",
"Confusing ECMAScript features with browser APIs."
],
"recap": [
"TC39 evolves ECMAScript through public stages 0–4.",
"=== , Object.is and SameValueZero differ on NaN and -0.",
"The spec's abstract operations explain surprising results.",
"Web APIs come from WHATWG/W3C, not ECMAScript."
],
"qs": [
{
"q": "What does this print?",
"w": "indexOf uses ===; includes uses SameValueZero.",
"p": 1,
"c": "console.log([NaN].indexOf(NaN), [NaN].includes(NaN));",
"a": "-1 true"
},
{
"q": "What does this print?",
"w": "SameValue distinguishes the zeros.",
"p": 1,
"c": "console.log(Object.is(-0, 0), -0 === 0);",
"a": "false true"
},
{
"q": "At which stage does a proposal become part of the standard?",
"w": "Stage 4 needs two shipping implementations.",
"o": [
"Stage 4",
"Stage 3",
"Stage 2"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Map keys use SameValueZero.",
"p": 1,
"c": "const m = new Map([[NaN, \"found\"]]);\nconsole.log(m.get(NaN));",
"a": "found"
},
{
"q": "What's the committee that evolves JavaScript called?",
"w": "Technical Committee 39 at Ecma International.",
"a": "TC39"
},
{
"q": "Is fetch part of the ECMAScript specification?",
"w": "Node implements it too, but it isn't ECMAScript.",
"o": [
"Yes",
"No, it's a web platform API (WHATWG)"
],
"a": 1
}
]
},
{
"t": "Memory and garbage collection",
"m": 18,
"b": "<p>JavaScript manages memory for you. A <strong>garbage collector</strong> (GC) frees objects that are no longer <strong>reachable</strong>: if nothing can get to an object by following references from the roots (globals, the current call stack, closures still in use), it's garbage. Modern engines use <strong>generational</strong> collection: most objects die young, so new objects are collected often and cheaply, and long-lived ones rarely.</p>\n<p>A <strong>memory leak</strong> in JavaScript means keeping references you no longer need, so the GC can't free them. Classic leaks:</p>\n<ul><li>Caches and maps that grow forever.</li><li>Event listeners and intervals never removed (they keep their closures and everything those reference alive).</li><li>Detached DOM nodes still referenced from JavaScript.</li><li>Closures capturing large objects longer than needed.</li></ul>\n<p>Tools: bound caches with an eviction policy like <strong>LRU</strong> (least recently used); remove listeners (or use <code>AbortSignal</code> with <code>addEventListener</code>); and use <strong>WeakMap</strong>/<strong>WeakSet</strong> to attach data to objects without keeping them alive. <code>WeakRef</code> and <code>FinalizationRegistry</code> exist for rare advanced cases.</p>\n<p>Find leaks with Chrome DevTools' Memory panel: take heap snapshots before and after an action and compare what's growing.</p>",
"ex": "class LRU {\n  #max; #map = new Map();\n  constructor(max) { this.#max = max; }\n  get(key) {\n    if (!this.#map.has(key)) return undefined;\n    const value = this.#map.get(key);\n    this.#map.delete(key);\n    this.#map.set(key, value);\n    return value;\n  }\n  set(key, value) {\n    this.#map.delete(key);\n    this.#map.set(key, value);\n    if (this.#map.size > this.#max) this.#map.delete(this.#map.keys().next().value);\n  }\n  keys() { return [...this.#map.keys()]; }\n}\nconst cache = new LRU(3);\ncache.set(\"a\", 1); cache.set(\"b\", 2); cache.set(\"c\", 3);\ncache.get(\"a\");\ncache.set(\"d\", 4);\nconsole.log(cache.keys());\n\nconst meta = new WeakMap();\nlet el = { id: \"button\" };\nmeta.set(el, { clicks: 3 });\nconsole.log(meta.get(el).clicks, meta.has({ id: \"button\" }));",
"task": "<p>Write a class <code>TTLCache</code> with <code>constructor(maxSize, ttlMs)</code>, <code>set(key, value)</code>, <code>get(key)</code> and a <code>size</code> getter. Entries expire <code>ttlMs</code> after they were set (use <code>Date.now()</code>); <code>get</code> returns <code>undefined</code> for expired or missing keys (and removes expired ones). When adding would exceed <code>maxSize</code>, evict the <strong>least recently used</strong> entry (a <code>get</code> counts as use). <code>size</code> counts only unexpired entries.</p>",
"st": "class TTLCache {\n  constructor(maxSize, ttlMs) {\n  }\n  set(key, value) {\n  }\n  get(key) {\n  }\n  get size() {\n    return 0;\n  }\n}",
"ck": "assert(typeof TTLCache === \"function\", \"Keep the class name TTLCache.\");\nconst wait = (ms) => new Promise((r) => setTimeout(r, ms));\nconst c = new TTLCache(2, 1000);\nc.set(\"a\", 1); c.set(\"b\", 2);\nassert(c.get(\"a\") === 1 && c.size === 2, \"get should return stored values; size 2.\");\nc.set(\"c\", 3);\nassert(c.get(\"b\") === undefined && c.get(\"a\") === 1 && c.get(\"c\") === 3, \"Adding a 3rd entry should evict the least recently used one (b, since a was just read).\");\nassert(c.size === 2, \"Size stays at the maximum, 2.\");\nawait wait(600);\nc.set(\"a\", 10);\nawait wait(500);\nassert(c.get(\"c\") === undefined, \"c was set 1100 ms ago: expired.\");\nassert(c.get(\"a\") === 10, \"a was re-set 500 ms ago: still valid, with the new value.\");\nassert(c.size === 1, \"Only unexpired entries count toward size. Got \" + c.size);\nc.set(\"a\", 11);\nassert(c.size === 1 && c.get(\"a\") === 11, \"Setting an existing key replaces it without growing.\");",
"h": "Store { value, expires: Date.now() + ttl } in a Map. In get: check expiry; to mark as recently used, delete and re-set. In set: delete first, set, then while (map.size > max) delete map.keys().next().value. size: purge expired entries first.",
"s": "class TTLCache {\n  #map = new Map();\n  constructor(maxSize, ttlMs) {\n    this.maxSize = maxSize;\n    this.ttlMs = ttlMs;\n  }\n  set(key, value) {\n    this.#map.delete(key);\n    this.#map.set(key, { value, expires: Date.now() + this.ttlMs });\n    while (this.#map.size > this.maxSize) this.#map.delete(this.#map.keys().next().value);\n  }\n  get(key) {\n    const entry = this.#map.get(key);\n    if (!entry) return undefined;\n    this.#map.delete(key);\n    if (Date.now() >= entry.expires) return undefined;\n    this.#map.set(key, entry);\n    return entry.value;\n  }\n  get size() {\n    const now = Date.now();\n    for (const [key, entry] of this.#map) if (now >= entry.expires) this.#map.delete(key);\n    return this.#map.size;\n  }\n}",
"deeper": "<p>V8's collector, Orinoco, splits the heap into a young generation (collected by fast \"scavenges\" that copy survivors) and an old generation (mark-and-sweep with compaction). Much of the work happens concurrently on other threads so pauses stay short, typically a few milliseconds.</p>\n<p>Weak references are why <code>WeakMap</code> keys must be objects (or non-registered symbols): primitives like strings aren't \"owned\" anywhere, so there's nothing to be weakly attached to. You also can't iterate a WeakMap, because its contents depend on when the GC runs.</p>\n<p>In long-running Node servers, a slow leak shows up as memory creeping up until the process restarts. Watch <code>process.memoryUsage()</code>, use <code>node --inspect</code> to take heap snapshots, and suspect module-level Maps, arrays and listeners first.</p>",
"terms": [
[
"garbage collector",
"Frees memory for objects no longer reachable."
],
[
"reachability",
"Whether an object can be reached from roots via references."
],
[
"memory leak",
"Memory that stays allocated because references were kept unintentionally."
],
[
"LRU",
"Least recently used: an eviction policy for bounded caches."
],
[
"WeakMap",
"A map that doesn't keep its keys alive."
],
[
"heap snapshot",
"A record of all objects in memory, for finding leaks."
]
],
"mistakes": [
"Unbounded caches keyed by user input.",
"Adding listeners or intervals without removing them.",
"Using WeakMap when you need to iterate entries."
],
"recap": [
"Unreachable objects are collected automatically.",
"Leaks = references you forgot to drop.",
"Bound caches (LRU, TTL); remove listeners and timers.",
"WeakMap attaches data without keeping objects alive."
],
"qs": [
{
"q": "When can the garbage collector free an object?",
"w": "Reachability is what matters.",
"o": [
"When it's no longer reachable from any root",
"When it hasn't been used for a minute",
"When you set it to null once"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Re-inserting moves a key to the end: the basis of LRU in a Map.",
"p": 1,
"c": "const m = new Map([[\"a\", 1], [\"b\", 2]]);\nm.delete(\"a\"); m.set(\"a\", 1);\nconsole.log([...m.keys()].join(\"\"));",
"a": "ba"
},
{
"q": "What does this print?",
"w": "The first key is the oldest insertion.",
"p": 1,
"c": "const m = new Map([[\"x\", 1], [\"y\", 2], [\"z\", 3]]);\nconsole.log(m.keys().next().value);",
"a": "x"
},
{
"q": "Which structure attaches data to objects without keeping them alive?",
"w": "Keys are held weakly.",
"a": "WeakMap"
},
{
"q": "Which of these is a common memory leak?",
"w": "The interval keeps its closure alive forever.",
"o": [
"A setInterval that's never cleared",
"A local variable inside a function",
"A string constant"
],
"a": 0
},
{
"q": "What does LRU stand for?",
"w": "Evict whatever was used longest ago.",
"a": "least recently used"
}
]
},
{
"t": "Proxy and Reflect",
"m": 16,
"b": "<p>A <strong>Proxy</strong> wraps an object and lets you intercept fundamental operations, such as reading, writing, deleting and checking properties, with <strong>traps</strong>:</p>\n<pre><code>const target = { name: \"Ada\" };\nconst proxy = new Proxy(target, {\n  get(obj, prop, receiver) {\n    console.log(\"reading\", prop);\n    return Reflect.get(obj, prop, receiver);\n  },\n  set(obj, prop, value, receiver) {\n    if (prop === \"age\" &amp;&amp; !Number.isInteger(value)) throw new TypeError(\"age must be an integer\");\n    return Reflect.set(obj, prop, value, receiver);\n  },\n});</code></pre>\n<p><strong>Reflect</strong> has a method for each trap that performs the default behaviour, so traps can do something extra and then forward. Traps include <code>get</code>, <code>set</code>, <code>has</code> (the <code>in</code> operator), <code>deleteProperty</code>, <code>ownKeys</code>, <code>apply</code> (calling a function) and <code>construct</code> (<code>new</code>).</p>\n<p>Uses: validation, logging and debugging, default values, read-only views, and <strong>reactivity</strong>: Vue 3's reactivity system is built on Proxies that notice when state is read and written. The cost: proxies are slower than plain objects and can be confusing, so reserve them for infrastructure.</p>",
"ex": "function withDefault(obj, fallback) {\n  return new Proxy(obj, {\n    get: (target, prop, receiver) => (prop in target ? Reflect.get(target, prop, receiver) : fallback),\n  });\n}\nconst scores = withDefault({ ada: 9 }, 0);\nconsole.log(scores.ada, scores.grace, \"grace\" in scores);\n\nconst readOnly = (obj) => new Proxy(obj, {\n  set() { throw new TypeError(\"This object is read-only\"); },\n  deleteProperty() { throw new TypeError(\"This object is read-only\"); },\n});\nconst config = readOnly({ theme: \"dark\" });\ntry { config.theme = \"light\"; } catch (e) { console.log(e.message); }\nconsole.log(config.theme);",
"task": "<p>Write <code>observable(target, onChange)</code> returning a Proxy that calls <code>onChange({ type, key, value, old })</code> whenever a property is set to a <em>different</em> value (<code>type: \"set\"</code>) or deleted (<code>type: \"delete\"</code>, <code>value: undefined</code>). Setting the same value must not notify. Nested objects should be observable too: reading a property whose value is an object returns an observable proxy of it, and its changes report the full dotted path as <code>key</code> (like <code>\"profile.name\"</code>).</p>",
"st": "function observable(target, onChange, path = \"\") {\n}",
"ck": "assert(typeof observable === \"function\", \"Keep the function name observable.\");\nconst log = [];\nconst state = observable({ count: 0, profile: { name: \"Ada\" }, tags: [\"a\"] }, (c) => log.push(c));\nstate.count = 1;\nstate.count = 1;\nassert(log.length === 1 && eq(log[0], { type: \"set\", key: \"count\", value: 1, old: 0 }), \"Setting count to 1 should notify once with { type: \\\"set\\\", key: \\\"count\\\", value: 1, old: 0 }. Got \" + JSON.stringify(log));\nstate.profile.name = \"Grace\";\nassert(log.length === 2 && log[1].key === \"profile.name\" && log[1].value === \"Grace\" && log[1].old === \"Ada\", \"Nested changes should report key \\\"profile.name\\\". Got \" + JSON.stringify(log[1]));\ndelete state.count;\nassert(log.length === 3 && log[2].type === \"delete\" && log[2].key === \"count\" && log[2].old === 1, \"Deleting should notify { type: \\\"delete\\\", key: \\\"count\\\", old: 1 }.\");\nstate.tags.push(\"b\");\nassert(log.some((c) => c.key === \"tags.1\" && c.value === \"b\"), \"Arrays are objects too: pushing should report tags.1. Got \" + JSON.stringify(log.slice(3)));\nassert(state.profile.name === \"Grace\" && !(\"count\" in state), \"Reads should reflect the changes.\");",
"h": "get(t, k, r) { const v = Reflect.get(t, k, r); return v && typeof v === \"object\" ? observable(v, onChange, path + String(k) + \".\") : v; } set(t, k, v, r) { const old = t[k]; const ok = Reflect.set(t, k, v, r); if (!Object.is(old, v)) onChange({ type: \"set\", key: path + String(k), value: v, old }); return ok; }",
"s": "function observable(target, onChange, path = \"\") {\n  return new Proxy(target, {\n    get(t, key, receiver) {\n      const value = Reflect.get(t, key, receiver);\n      return value !== null && typeof value === \"object\" ? observable(value, onChange, path + String(key) + \".\") : value;\n    },\n    set(t, key, value, receiver) {\n      const old = t[key];\n      const ok = Reflect.set(t, key, value, receiver);\n      if (!Object.is(old, value)) onChange({ type: \"set\", key: path + String(key), value, old });\n      return ok;\n    },\n    deleteProperty(t, key) {\n      const had = Object.hasOwn(t, key), old = t[key];\n      const ok = Reflect.deleteProperty(t, key);\n      if (had) onChange({ type: \"delete\", key: path + String(key), value: undefined, old });\n      return ok;\n    },\n  });\n}",
"deeper": "<p>Proxies have <strong>invariants</strong> the engine enforces: for example, a <code>get</code> trap can't report a different value for a non-configurable, non-writable property. These keep proxies from breaking fundamental guarantees like <code>Object.freeze</code>.</p>\n<p>Creating a new proxy on every nested read (as here) is simple but allocates a lot; Vue caches proxies in a <code>WeakMap</code> keyed by the raw object, so the same object always gets the same proxy. Note that <code>state.tags.push(\"b\")</code> triggered two sets: index 1 and then <code>length</code>.</p>\n<p>Before Proxy (ES2015), Vue 2 used <code>Object.defineProperty</code> getters and setters, which couldn't detect new properties or array index assignment, a long-standing pain point Proxy solved.</p>",
"terms": [
[
"Proxy",
"A wrapper that intercepts operations on an object."
],
[
"trap",
"A handler method like get, set or deleteProperty."
],
[
"Reflect",
"Methods performing the default behaviour of each operation."
],
[
"metaprogramming",
"Code that changes how other code's operations behave."
],
[
"reactivity",
"Automatically reacting when state changes."
]
],
"mistakes": [
"Forgetting to return true from a set trap (strict mode then throws).",
"Not forwarding with Reflect, breaking getters and inheritance.",
"Using proxies in hot paths where plain objects would do."
],
"recap": [
"new Proxy(target, handler) intercepts operations via traps.",
"Reflect.* performs the default behaviour.",
"Great for validation, defaults, read-only views and reactivity.",
"Powerful but slower and more surprising: use sparingly."
],
"qs": [
{
"q": "What does this print?",
"w": "The get trap handles every read.",
"p": 1,
"c": "const p = new Proxy({}, { get: (t, k) => `you asked for ${String(k)}` });\nconsole.log(p.anything);",
"a": "you asked for anything"
},
{
"q": "What does this print?",
"w": "The has trap controls the in operator.",
"p": 1,
"c": "const p = new Proxy({ a: 1 }, { has: () => false });\nconsole.log(\"a\" in p);",
"a": "false"
},
{
"q": "What does this print?",
"w": "Every assignment goes through set.",
"p": 1,
"c": "const seen = [];\nconst p = new Proxy({}, { set(t, k, v) { seen.push(k); t[k] = v; return true; } });\np.x = 1; p.y = 2;\nconsole.log(seen.join(\",\"));",
"a": "x,y"
},
{
"q": "Which object provides the default behaviour for every proxy trap?",
"w": "Reflect.get, Reflect.set, and so on.",
"a": "Reflect"
},
{
"q": "Which trap intercepts the delete operator?",
"w": "deleteProperty(target, key).",
"o": [
"deleteProperty",
"delete",
"remove"
],
"a": 0
},
{
"q": "Which framework's reactivity system is built on Proxies?",
"w": "Vue 2 used getters and setters instead.",
"o": [
"Vue 3",
"jQuery",
"Express"
],
"a": 0
}
]
},
{
"t": "Symbols and protocols",
"m": 16,
"b": "<p>A <strong>symbol</strong> is a unique, unforgeable value, often used as a property key that can't collide with any string key: <code>const id = Symbol(\"id\")</code>. Symbol-keyed properties are skipped by <code>for...in</code>, <code>Object.keys</code> and <code>JSON.stringify</code>.</p>\n<p>More importantly, <strong>well-known symbols</strong> let your objects plug into the language's own <strong>protocols</strong>:</p>\n<ul><li><code>Symbol.iterator</code>: makes an object work with <code>for...of</code>, spread and destructuring (Level 3).</li><li><code>Symbol.asyncIterator</code>: makes it work with <code>for await</code>.</li><li><code>Symbol.toPrimitive</code>: controls conversion to a number or string, with a <em>hint</em> of <code>\"number\"</code>, <code>\"string\"</code> or <code>\"default\"</code>.</li><li><code>Symbol.toStringTag</code>: changes <code>Object.prototype.toString</code>'s output, <code>[object Name]</code>.</li><li><code>Symbol.hasInstance</code>: customises <code>instanceof</code>.</li></ul>\n<p>This is how built-ins work too: arrays, Maps and strings are iterable because they have <code>Symbol.iterator</code> methods; <code>Date</code> uses <code>Symbol.toPrimitive</code> so that <code>date1 - date2</code> gives milliseconds but <code>\"\" + date</code> gives text.</p>",
"ex": "const secret = Symbol(\"secret\");\nconst user = { name: \"Ada\", [secret]: \"hidden\" };\nconsole.log(Object.keys(user), JSON.stringify(user), user[secret]);\n\nclass Temperature {\n  constructor(celsius) { this.celsius = celsius; }\n  [Symbol.toPrimitive](hint) {\n    return hint === \"string\" ? `${this.celsius}°C` : this.celsius;\n  }\n  get [Symbol.toStringTag]() { return \"Temperature\"; }\n}\nconst t = new Temperature(21);\nconsole.log(`${t}`, t + 1, t > 20, Object.prototype.toString.call(t));",
"task": "<p>Write a class <code>Money</code> holding an integer number of <code>cents</code> and a <code>currency</code> code (default <code>\"USD\"</code>). Implement: <code>[Symbol.toPrimitive](hint)</code> returning the amount in dollars as a number for <code>\"number\"</code> and <code>\"default\"</code> hints, and a string like <code>\"$12.50\"</code> (USD) or <code>\"12.50 EUR\"</code> (others) for <code>\"string\"</code>; <code>add(other)</code> returning a new <code>Money</code> and throwing a <code>TypeError</code> if currencies differ; and <code>static [Symbol.hasInstance]</code> so that <code>{ cents: 5, currency: \"USD\" } instanceof Money</code> is true for any object with an integer <code>cents</code> and a string <code>currency</code>.</p>",
"st": "class Money {\n  constructor(cents, currency = \"USD\") {\n    this.cents = cents;\n    this.currency = currency;\n  }\n}",
"ck": "assert(typeof Money === \"function\", \"Keep the class name Money.\");\nconst a = new Money(1250), b = new Money(375);\nassert(`${a}` === \"$12.50\", \"`${new Money(1250)}` should be \\\"$12.50\\\". Got \" + `${a}`);\nassert(`${new Money(999, \"EUR\")}` === \"9.99 EUR\", \"Other currencies: \\\"9.99 EUR\\\". Got \" + `${new Money(999, \"EUR\")}`);\nassert(+a === 12.5 && a * 2 === 25 && a > b, \"Numeric hints should give dollars: +a === 12.5.\");\nconst s = a.add(b);\nassert(s instanceof Money && s.cents === 1625 && s !== a && a.cents === 1250, \"add should return a new Money (1625 cents) without changing the original.\");\nlet e = null; try { a.add(new Money(1, \"EUR\")); } catch (err) { e = err; }\nassert(e instanceof TypeError, \"Adding different currencies should throw a TypeError.\");\nassert(({ cents: 5, currency: \"USD\" }) instanceof Money, \"Plain objects shaped like Money should pass instanceof.\");\nassert(!(({ cents: 5.5, currency: \"USD\" }) instanceof Money) && !(({ cents: 5 }) instanceof Money) && !(null instanceof Money), \"Non-integer cents, missing currency or null should fail instanceof.\");",
"h": "static [Symbol.hasInstance](obj) { return obj != null && Number.isInteger(obj.cents) && typeof obj.currency === \"string\"; }",
"s": "class Money {\n  constructor(cents, currency = \"USD\") {\n    this.cents = cents;\n    this.currency = currency;\n  }\n  [Symbol.toPrimitive](hint) {\n    const amount = (this.cents / 100).toFixed(2);\n    if (hint === \"string\") return this.currency === \"USD\" ? `$${amount}` : `${amount} ${this.currency}`;\n    return this.cents / 100;\n  }\n  add(other) {\n    if (other.currency !== this.currency) throw new TypeError(`Can't add ${other.currency} to ${this.currency}`);\n    return new Money(this.cents + other.cents, this.currency);\n  }\n  static [Symbol.hasInstance](obj) {\n    return obj != null && Number.isInteger(obj.cents) && typeof obj.currency === \"string\";\n  }\n}",
"deeper": "<p><code>Symbol.for(\"key\")</code> uses a global registry: the same string gives the same symbol across files and even iframes, useful for cross-library protocols. Plain <code>Symbol()</code> values are always unique.</p>\n<p>Symbols aren't private: <code>Object.getOwnPropertySymbols</code> and <code>Reflect.ownKeys</code> reveal them. For true privacy, use <code>#private</code> fields (Level 3) or closures.</p>\n<p>A protocol is an agreement: \"if you have a method under this key, the language will call it in these situations\". Python's dunder methods (<code>__iter__</code>, <code>__add__</code>) are the same idea, and newer proposals add more (<code>Symbol.dispose</code> for <code>using</code> declarations, which close resources automatically).</p>",
"terms": [
[
"symbol",
"A unique primitive value, often used as a property key."
],
[
"well-known symbol",
"A built-in symbol the language uses for protocols."
],
[
"protocol",
"A convention where the language calls a method under a known key."
],
[
"Symbol.toPrimitive",
"Controls how an object converts to a primitive."
],
[
"hint",
"\"number\", \"string\" or \"default\": what conversion is wanted."
],
[
"Symbol.for",
"Gets a symbol from the global registry by name."
]
],
"mistakes": [
"Thinking symbol keys are private.",
"Expecting JSON.stringify to include symbol-keyed properties.",
"Overriding hasInstance in surprising ways that confuse readers."
],
"recap": [
"Symbols are unique keys that never collide.",
"Well-known symbols plug objects into language protocols.",
"toPrimitive controls conversions; iterator enables for...of.",
"Symbol.for shares symbols globally."
],
"qs": [
{
"q": "What does this print?",
"w": "Symbol.for uses a global registry.",
"p": 1,
"c": "console.log(Symbol(\"a\") === Symbol(\"a\"), Symbol.for(\"a\") === Symbol.for(\"a\"));",
"a": "false true"
},
{
"q": "What does this print?",
"w": "Symbol keys are skipped.",
"p": 1,
"c": "const k = Symbol(\"k\");\nconsole.log(JSON.stringify({ a: 1, [k]: 2 }));",
"a": "{\"a\":1}"
},
{
"q": "What does this print?",
"w": "Template literals ask for \"string\"; + asks for \"default\".",
"p": 1,
"c": "const obj = { [Symbol.toPrimitive]: (hint) => hint };\nconsole.log(`${obj}`, obj + \"\");",
"a": "string default"
},
{
"q": "Which well-known symbol makes an object usable in for...of?",
"w": "Arrays, strings, Maps and Sets all have one.",
"o": [
"Symbol.iterator",
"Symbol.toPrimitive",
"Symbol.hasInstance"
],
"a": 0
},
{
"q": "Are symbol-keyed properties private?",
"w": "Use #private fields for privacy.",
"o": [
"Yes",
"No, Object.getOwnPropertySymbols reveals them"
],
"a": 1
},
{
"q": "What does this print?",
"w": "Date's toPrimitive gives milliseconds for subtraction.",
"p": 1,
"c": "const d1 = new Date(2026, 0, 2), d2 = new Date(2026, 0, 1);\nconsole.log((d1 - d2) / 86400000);",
"a": "1"
}
]
},
{
"t": "Concurrency control",
"m": 16,
"b": "<p>Async code makes it easy to start too much at once or to let operations interleave badly. Three tools solve most problems:</p>\n<ul><li><strong>Concurrency limit</strong> (a semaphore): at most N tasks run at once; the rest wait in a queue. Protects APIs, databases and memory.</li><li><strong>Mutex</strong> (a lock, N = 1): only one task at a time touches a resource, preventing interleaving bugs like two \"read balance, add, save\" operations overwriting each other.</li><li><strong>Deferred</strong>: a promise you resolve from outside, the building block for both. <code>Promise.withResolvers()</code> (ES2024) creates one: <code>const { promise, resolve, reject } = Promise.withResolvers()</code>.</li></ul>\n<p>The classic async bug, a <strong>lost update</strong>:</p>\n<pre><code>async function addPoints(n) {\n  const current = await db.get(\"points\");  // two calls both read 10\n  await db.set(\"points\", current + n);     // both write 10 + n: one update lost\n}</code></pre>\n<p>Even single-threaded JavaScript has race conditions, because every <code>await</code> is a point where other code can run. Fix with a lock, or better, an atomic operation in the database (<code>UPDATE ... SET points = points + $1</code>).</p>",
"ex": "const wait = (ms) => new Promise((r) => setTimeout(r, ms));\nlet balance = 100;\nasync function withdrawUnsafe(amount) {\n  const current = balance;\n  await wait(10);\n  balance = current - amount;\n}\nawait Promise.all([withdrawUnsafe(30), withdrawUnsafe(50)]);\nconsole.log(\"unsafe balance:\", balance);\n\nlet tail = Promise.resolve();\nfunction locked(fn) {\n  const run = tail.then(fn);\n  tail = run.catch(() => {});\n  return run;\n}\nbalance = 100;\nawait Promise.all([locked(() => withdrawUnsafe(30)), locked(() => withdrawUnsafe(50))]);\nconsole.log(\"locked balance:\", balance);",
"task": "<p>Write <code>pLimit(n)</code> returning a function <code>limit(fn)</code>: it runs <code>fn()</code> (which returns a promise) when fewer than <code>n</code> tasks are active, otherwise queues it, and returns a promise for <code>fn</code>'s result (or rejection). When a task finishes, successfully or not, the next queued task starts, in first-in-first-out order. Also expose <code>limit.activeCount</code> and <code>limit.pendingCount</code> as properties kept up to date.</p>",
"st": "function pLimit(n) {\n  const queue = [];\n  let active = 0;\n  function limit(fn) {\n  }\n  return limit;\n}",
"ck": "assert(typeof pLimit === \"function\", \"Keep the function name pLimit.\");\nconst wait = (ms) => new Promise((r) => setTimeout(r, ms));\nconst limit = pLimit(2);\nlet running = 0, peak = 0;\nconst order = [];\nconst task = (id, ms, fail) => limit(async () => { running++; peak = Math.max(peak, running); order.push(id); await wait(ms); running--; if (fail) throw new Error(\"task \" + id + \" failed\"); return id * 10; });\nconst ps = [task(1, 50), task(2, 30, true), task(3, 10), task(4, 10), task(5, 10)];\nassert(limit.activeCount === 2 && limit.pendingCount === 3, \"Right after queuing 5 tasks with n = 2: activeCount 2, pendingCount 3. Got \" + limit.activeCount + \"/\" + limit.pendingCount);\nconst results = await Promise.allSettled(ps);\nassert(peak === 2, \"At most 2 tasks should run at once (peak was \" + peak + \").\");\nassert(order.join(\"\") === \"12345\", \"Tasks should start in FIFO order. Got \" + order.join(\"\"));\nassert(results[0].value === 10 && results[1].status === \"rejected\" && results[1].reason.message === \"task 2 failed\" && results[4].value === 50, \"Each call should resolve or reject with its own task's outcome.\");\nassert(limit.activeCount === 0 && limit.pendingCount === 0, \"Counts should return to 0 at the end.\");",
"h": "function limit(fn) { return new Promise((resolve, reject) => { queue.push({ fn, resolve, reject }); next(); }); } and next(): while (active < n && queue.length) { const job = queue.shift(); active++; Promise.resolve().then(job.fn).then(job.resolve, job.reject).finally(() => { active--; next(); }); } and update the counts.",
"s": "function pLimit(n) {\n  const queue = [];\n  let active = 0;\n  function update() {\n    limit.activeCount = active;\n    limit.pendingCount = queue.length;\n  }\n  function next() {\n    while (active < n && queue.length) {\n      const job = queue.shift();\n      active++;\n      Promise.resolve()\n        .then(job.fn)\n        .then(job.resolve, job.reject)\n        .finally(() => { active--; next(); update(); });\n    }\n    update();\n  }\n  function limit(fn) {\n    return new Promise((resolve, reject) => {\n      queue.push({ fn, resolve, reject });\n      next();\n    });\n  }\n  limit.activeCount = 0;\n  limit.pendingCount = 0;\n  return limit;\n}",
"deeper": "<p>The npm package <code>p-limit</code> (tens of millions of weekly downloads) is essentially this function. Related tools: <code>p-queue</code> adds priorities and rate limits; Node streams and async iterators provide <strong>backpressure</strong>, where a slow consumer automatically slows the producer.</p>\n<p>True shared-memory concurrency (Web Workers with <code>SharedArrayBuffer</code>) needs <code>Atomics</code> for locks; <code>Atomics.wait</code> and <code>Atomics.notify</code> are real blocking primitives. The Web Locks API (<code>navigator.locks.request</code>) coordinates between tabs and workers of the same site.</p>\n<p>Distributed systems face the same problems across machines: idempotency keys, optimistic concurrency (version numbers that make a stale write fail), and database transactions with the right isolation level.</p>",
"terms": [
[
"semaphore",
"A counter limiting how many tasks run at once."
],
[
"mutex",
"A lock allowing one task at a time."
],
[
"deferred",
"A promise plus its resolve/reject, controlled from outside."
],
[
"lost update",
"Two read-modify-write operations overwriting each other."
],
[
"backpressure",
"Slowing producers when consumers fall behind."
]
],
"mistakes": [
"Assuming single-threaded means no race conditions.",
"Read-modify-write across an await without a lock or atomic update.",
"Unbounded Promise.all over thousands of items."
],
"recap": [
"Limit concurrency with a semaphore (pLimit).",
"Use a lock or atomic operations for read-modify-write.",
"Every await is a point where other code can run.",
"Promise.withResolvers creates deferreds."
],
"qs": [
{
"q": "What does this print?",
"w": "Resolved from outside: a deferred.",
"p": 1,
"c": "const { promise, resolve } = Promise.withResolvers();\nsetTimeout(() => resolve(\"later\"), 10);\nconsole.log(await promise);",
"a": "later"
},
{
"q": "What does this print?",
"w": "All three read 0 before any write: lost updates.",
"p": 1,
"c": "let n = 0;\nconst wait = () => new Promise((r) => setTimeout(r, 5));\nasync function inc() { const v = n; await wait(); n = v + 1; }\nawait Promise.all([inc(), inc(), inc()]);\nconsole.log(n);",
"a": "1"
},
{
"q": "What's a lock that allows only one task at a time called?",
"w": "Short for mutual exclusion.",
"a": [
"mutex",
"a mutex",
"lock"
]
},
{
"q": "Can single-threaded JavaScript have race conditions?",
"w": "Interleaving happens between awaits.",
"o": [
"Yes, at every await other code can run",
"No, only multi-threaded languages can"
],
"a": 0
},
{
"q": "What's the best fix for a lost update on a database counter?",
"w": "Let the database do it in one step.",
"o": [
"An atomic update like SET points = points + 1",
"Adding a setTimeout",
"Reading the value twice"
],
"a": 0
},
{
"q": "What's a slow consumer automatically slowing a producer called?",
"w": "Streams and async iterators provide it.",
"a": "backpressure"
}
]
},
{
"t": "Design patterns",
"m": 18,
"b": "<p><strong>Design patterns</strong> are named, reusable solutions to recurring design problems, catalogued in the 1994 \"Gang of Four\" book. In JavaScript, first-class functions make many of them lightweight:</p>\n<ul><li><strong>Observer / pub-sub</strong>: objects subscribe to events and get notified (DOM events, Node's <code>EventEmitter</code>, stores).</li><li><strong>Strategy</strong>: swap an algorithm by passing a function or object (<code>sort(compareFn)</code>, pricing rules).</li><li><strong>Factory</strong>: a function that creates and configures objects, hiding which class is used.</li><li><strong>Decorator</strong>: wrap a function or object to add behaviour without changing it (logging, caching, retry).</li><li><strong>Adapter</strong>: make one interface look like another (wrapping a callback API in promises).</li><li><strong>Command</strong>: represent actions as objects, enabling undo/redo and queues.</li><li><strong>Singleton</strong>: one shared instance; in JavaScript, a module's exports already are one.</li></ul>\n<p>Patterns are vocabulary, not goals. Use one when it simplifies the code you have, and say its name in code review so others recognise it instantly.</p>",
"ex": "const withLogging = (fn, name) => (...args) => {\n  const result = fn(...args);\n  console.log(`${name}(${args.join(\", \")}) → ${result}`);\n  return result;\n};\nconst area = withLogging((w, h) => w * h, \"area\");\narea(3, 4);\n\nconst shipping = {\n  standard: (kg) => 5 + kg * 1,\n  express: (kg) => 15 + kg * 2,\n  pickup: () => 0,\n};\nfor (const [name, cost] of Object.entries(shipping)) console.log(name, cost(4));",
"task": "<p>Write a class <code>Emitter</code> (the observer pattern, like Node's <code>EventEmitter</code>) with: <code>on(event, fn)</code>, which returns a function that unsubscribes; <code>once(event, fn)</code>, which runs at most once; <code>off(event, fn)</code>; and <code>emit(event, ...args)</code>, which calls listeners in the order they were added and returns how many were called. Removing listeners during an emit must not skip or break other listeners in that emit.</p>",
"st": "class Emitter {\n  #listeners = new Map();\n  on(event, fn) {\n  }\n  once(event, fn) {\n  }\n  off(event, fn) {\n  }\n  emit(event, ...args) {\n  }\n}",
"ck": "assert(typeof Emitter === \"function\", \"Keep the class name Emitter.\");\nconst em = new Emitter();\nconst got = [];\nconst unsub = em.on(\"score\", (n) => got.push(\"a\" + n));\nem.on(\"score\", (n) => got.push(\"b\" + n));\nassert(em.emit(\"score\", 1) === 2 && got.join() === \"a1,b1\", \"emit should call listeners in order and return 2. Got \" + got.join());\nunsub();\nem.emit(\"score\", 2);\nassert(got.join() === \"a1,b1,b2\", \"The function returned by on should unsubscribe.\");\nem.once(\"win\", (who) => got.push(\"win:\" + who));\nassert(em.emit(\"win\", \"nigel\") === 1 && em.emit(\"win\", \"pip\") === 0 && got.at(-1) === \"win:nigel\", \"once listeners run only once.\");\nassert(em.emit(\"nothing\") === 0, \"Emitting an event with no listeners returns 0.\");\nconst seq = [];\nconst first = () => { seq.push(1); em.off(\"x\", first); };\nem.on(\"x\", first); em.on(\"x\", () => seq.push(2)); em.on(\"x\", () => seq.push(3));\nem.emit(\"x\");\nassert(seq.join(\"\") === \"123\", \"Removing a listener during emit must not skip others. Got \" + seq.join(\"\"));\nem.emit(\"x\");\nassert(seq.join(\"\") === \"12323\", \"...and it stays removed afterwards.\");\nconst em2 = new Emitter(); const f = () => {};\nem2.on(\"e\", f); em2.off(\"e\", f);\nassert(em2.emit(\"e\") === 0, \"off should remove the listener.\");",
"h": "emit: const list = [...(this.#listeners.get(event) ?? [])]; list.forEach((fn) => fn(...args)); return list.length. once: const wrapper = (...a) => { this.off(event, wrapper); fn(...a); }; return this.on(event, wrapper);",
"s": "class Emitter {\n  #listeners = new Map();\n  on(event, fn) {\n    if (!this.#listeners.has(event)) this.#listeners.set(event, []);\n    this.#listeners.get(event).push(fn);\n    return () => this.off(event, fn);\n  }\n  once(event, fn) {\n    const wrapper = (...args) => {\n      this.off(event, wrapper);\n      fn(...args);\n    };\n    return this.on(event, wrapper);\n  }\n  off(event, fn) {\n    const list = this.#listeners.get(event);\n    if (!list) return;\n    const i = list.indexOf(fn);\n    if (i >= 0) list.splice(i, 1);\n  }\n  emit(event, ...args) {\n    const list = [...(this.#listeners.get(event) ?? [])];\n    for (const fn of list) fn(...args);\n    return list.length;\n  }\n}",
"deeper": "<p>Copying the listener array before emitting (a \"snapshot\") is exactly what Node's <code>EventEmitter</code> and the DOM do, so changes during dispatch apply from the next emit. It's a small example of a general rule: never mutate a collection while iterating it.</p>\n<p>Some patterns are less useful in JavaScript than in Java or C++: Singleton is a module; Iterator is built in; Strategy is usually just a function. Others matter more: Observer underlies every UI framework, and Middleware (chain of responsibility) underlies every server framework.</p>\n<p>Beyond the Gang of Four, front-end architecture has its own patterns: unidirectional data flow (Flux/Redux), container/presentational components, and state machines (next lesson). \"Patterns.dev\" by Lydia Hallie and Addy Osmani covers JavaScript-specific ones well.</p>",
"terms": [
[
"design pattern",
"A named, reusable solution to a common design problem."
],
[
"observer",
"Subscribers notified when something happens."
],
[
"strategy",
"Swappable algorithms behind a common interface."
],
[
"decorator",
"A wrapper adding behaviour without changing the original."
],
[
"factory",
"A function that creates configured objects."
],
[
"command",
"An action represented as an object, enabling undo."
]
],
"mistakes": [
"Forcing patterns where a plain function would do.",
"Mutating a listener list while iterating it.",
"Forgetting to unsubscribe, causing leaks."
],
"recap": [
"Patterns are shared vocabulary for common solutions.",
"Functions make Strategy, Decorator and Factory lightweight.",
"Observer powers events and UI frameworks.",
"Snapshot collections before iterating if they can change."
],
"qs": [
{
"q": "Which pattern is DOM addEventListener an example of?",
"w": "Listeners subscribe and get notified.",
"o": [
"Observer",
"Factory",
"Singleton"
],
"a": 0
},
{
"q": "What does this print?",
"w": "A decorator wrapping a function.",
"p": 1,
"c": "const twice = (fn) => (x) => fn(fn(x));\nconst inc = (x) => x + 1;\nconsole.log(twice(inc)(5));",
"a": "7"
},
{
"q": "What does this print?",
"w": "Strategy: choose the algorithm at runtime.",
"p": 1,
"c": "const pricing = { member: (p) => p * 0.9, regular: (p) => p };\nconst pay = (kind, price) => pricing[kind](price);\nconsole.log(pay(\"member\", 50), pay(\"regular\", 50));",
"a": "45 50"
},
{
"q": "Which pattern represents actions as objects to support undo/redo?",
"w": "Each command knows how to do and undo itself.",
"a": [
"command",
"the command pattern"
]
},
{
"q": "In JavaScript, what naturally acts as a singleton?",
"w": "Modules are evaluated once and cached.",
"o": [
"A module's exports",
"Every class",
"Arrow functions"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Iterating a copy is safe while the original changes.",
"p": 1,
"c": "const list = [1, 2, 3];\nfor (const x of [...list]) if (x === 1) list.splice(0, 1);\nconsole.log(list.join(\"\"));",
"a": "23"
}
]
},
{
"t": "State machines and architecture",
"m": 18,
"b": "<p>Many bugs come from impossible states: a form that's both \"submitting\" and \"showing an error\", or a player that's \"paused\" while \"loading\". A <strong>finite state machine</strong> makes the possible states explicit, and the only ways to move between them:</p>\n<pre><code>const checkout = {\n  initial: \"cart\",\n  states: {\n    cart:       { on: { CHECKOUT: \"address\" } },\n    address:    { on: { BACK: \"cart\", NEXT: \"payment\" } },\n    payment:    { on: { BACK: \"address\", PAY: \"processing\" } },\n    processing: { on: { SUCCESS: \"done\", FAILURE: \"payment\" } },\n    done:       {},\n  },\n};</code></pre>\n<p>Events that don't apply in the current state are simply ignored (or reported), so \"pay twice\" can't happen. Libraries like XState add guards, actions, nested and parallel states, and visualisers.</p>\n<p>This is one piece of <strong>software architecture</strong>: structuring code so it's easy to change. Durable principles:</p>\n<ul><li><strong>Separation of concerns</strong>: UI, business logic and data access in different layers. Business rules shouldn't know about HTTP or the DOM.</li><li><strong>Single source of truth</strong>: each piece of state lives in one place; everything else derives from it.</li><li><strong>Dependencies point inward</strong>: core logic doesn't import frameworks; adapters connect it to the outside (the \"functional core, imperative shell\" from Level 6).</li><li><strong>Make illegal states unrepresentable</strong> with state machines and types.</li></ul>",
"ex": "const light = {\n  initial: \"green\",\n  states: {\n    green: { on: { TIMER: \"yellow\" } },\n    yellow: { on: { TIMER: \"red\" } },\n    red: { on: { TIMER: \"green\", EMERGENCY: \"red\" } },\n  },\n};\nfunction transition(machine, state, event) {\n  return machine.states[state]?.on?.[event] ?? state;\n}\nlet s = light.initial;\nfor (const e of [\"TIMER\", \"TIMER\", \"EMERGENCY\", \"PARTY\", \"TIMER\"]) {\n  const next = transition(light, s, e);\n  console.log(`${s} --${e}--> ${next}`);\n  s = next;\n}",
"task": "<p>Write <code>createMachine(config)</code> returning a service with: <code>state</code> (current state name), <code>context</code> (an object, from <code>config.context</code>, default <code>{}</code>), <code>send(event)</code> and <code>can(event)</code>. A transition target can be a string, or an object <code>{ target, guard, action }</code>: if <code>guard(context, event)</code> returns false the transition doesn't happen; <code>action(context, event)</code> returns a <em>new</em> context. <code>event</code> may be a string or an object with a <code>type</code>. <code>send</code> returns <code>true</code> if a transition happened, else <code>false</code>. <code>can(event)</code> reports whether <code>send</code> would transition, without changing anything.</p>",
"st": "function createMachine(config) {\n  const service = {\n    state: config.initial,\n    context: config.context ?? {},\n    send(event) {\n    },\n    can(event) {\n    },\n  };\n  return service;\n}",
"ck": "assert(typeof createMachine === \"function\", \"Keep the function name createMachine.\");\nconst m = createMachine({\n  initial: \"idle\",\n  context: { attempts: 0, data: null },\n  states: {\n    idle: { on: { FETCH: \"loading\" } },\n    loading: { on: { RESOLVE: { target: \"success\", action: (ctx, e) => ({ ...ctx, data: e.data }) }, REJECT: { target: \"failure\", action: (ctx) => ({ ...ctx, attempts: ctx.attempts + 1 }) } } },\n    failure: { on: { RETRY: { target: \"loading\", guard: (ctx) => ctx.attempts < 2 } } },\n    success: {},\n  },\n});\nassert(m.state === \"idle\" && m.send(\"RESOLVE\") === false && m.state === \"idle\", \"Events that don't apply should be ignored (send returns false).\");\nassert(m.send(\"FETCH\") === true && m.state === \"loading\", \"FETCH should move idle → loading.\");\nconst before = m.context;\nm.send({ type: \"REJECT\" });\nassert(m.state === \"failure\" && m.context.attempts === 1 && before.attempts === 0, \"REJECT should run its action, producing a new context (attempts 1) without mutating the old one.\");\nassert(m.can(\"RETRY\") === true && m.state === \"failure\", \"can(\\\"RETRY\\\") should be true and not change state.\");\nm.send(\"RETRY\"); m.send(\"REJECT\");\nassert(m.context.attempts === 2 && m.can(\"RETRY\") === false && m.send(\"RETRY\") === false && m.state === \"failure\", \"The guard should block a third attempt.\");\nconst m2 = createMachine({ initial: \"a\", states: { a: { on: { GO: { target: \"b\", action: (c, e) => ({ got: e.payload }) } } }, b: {} } });\nm2.send({ type: \"GO\", payload: 42 });\nassert(m2.state === \"b\" && m2.context.got === 42, \"Actions receive the event object.\");",
"h": "function resolve(event) { const e = typeof event === \"string\" ? { type: event } : event; let t = config.states[service.state]?.on?.[e.type]; if (t === undefined) return null; if (typeof t === \"string\") t = { target: t }; if (t.guard && !t.guard(service.context, e)) return null; return { t, e }; }",
"s": "function createMachine(config) {\n  function resolve(event) {\n    const e = typeof event === \"string\" ? { type: event } : event;\n    let t = config.states[service.state]?.on?.[e.type];\n    if (t === undefined) return null;\n    if (typeof t === \"string\") t = { target: t };\n    if (t.guard && !t.guard(service.context, e)) return null;\n    return { t, e };\n  }\n  const service = {\n    state: config.initial,\n    context: config.context ?? {},\n    send(event) {\n      const r = resolve(event);\n      if (!r) return false;\n      if (r.t.action) service.context = r.t.action(service.context, r.e);\n      service.state = r.t.target;\n      return true;\n    },\n    can(event) {\n      return resolve(event) !== null;\n    },\n  };\n  return service;\n}",
"deeper": "<p>State machines date back to 1950s automata theory; <strong>statecharts</strong> (David Harel, 1987) added nesting and parallelism and are what XState implements. They're standard in embedded systems, games, protocol implementations (TCP is a state machine) and, increasingly, UI.</p>\n<p>Architectural styles you'll hear about: <strong>layered</strong> (presentation, domain, data), <strong>hexagonal / ports and adapters</strong> (core logic with adapters for each external system), <strong>event-driven</strong> (components communicate by events), <strong>monolith vs microservices</strong> (most teams should start with a well-structured monolith).</p>\n<p>Architecture decisions are trade-offs; teams record them in short <strong>Architecture Decision Records</strong> (ADRs): context, decision, consequences. Future you will want to know <em>why</em>.</p>",
"terms": [
[
"finite state machine",
"A model with explicit states and allowed transitions."
],
[
"transition",
"Moving from one state to another on an event."
],
[
"guard",
"A condition that must hold for a transition to happen."
],
[
"context",
"Extended data carried alongside a machine's state."
],
[
"separation of concerns",
"Keeping UI, logic and data access apart."
],
[
"single source of truth",
"Each piece of state lives in exactly one place."
]
],
"mistakes": [
"Modelling state with many booleans (isLoading, isError, isDone) that can contradict each other.",
"Mixing business rules into UI event handlers.",
"Duplicating state that should be derived."
],
"recap": [
"State machines make possible states and transitions explicit.",
"Irrelevant events are ignored: impossible states can't happen.",
"Separate concerns; keep one source of truth.",
"Core logic shouldn't depend on frameworks."
],
"qs": [
{
"q": "What does this print?",
"w": "Events that don't apply leave the state unchanged.",
"p": 1,
"c": "const states = { idle: { on: { START: \"running\" } }, running: { on: { STOP: \"idle\" } } };\nconst next = (s, e) => states[s].on[e] ?? s;\nconsole.log(next(\"idle\", \"STOP\"), next(\"idle\", \"START\"));",
"a": "idle running"
},
{
"q": "Why prefer one state value over several booleans like isLoading and isError?",
"w": "One value = exactly one state at a time.",
"o": [
"Booleans can combine into impossible states",
"Booleans use more memory",
"State machines run faster"
],
"a": 0
},
{
"q": "What's a condition that must be true for a transition to happen called?",
"w": "Like \"attempts < 3\".",
"a": [
"guard",
"a guard"
]
},
{
"q": "Which principle says each piece of state should live in one place?",
"w": "Everything else derives from it.",
"o": [
"Single source of truth",
"Separation of concerns",
"Open/closed principle"
],
"a": 0
},
{
"q": "What's the extended data stored alongside a machine's state called?",
"w": "Like a retry count or loaded data.",
"a": "context"
},
{
"q": "What does this print?",
"w": "Actions return new context instead of mutating.",
"p": 1,
"c": "let ctx = { n: 0 };\nconst action = (c) => ({ ...c, n: c.n + 1 });\nconst old = ctx;\nctx = action(ctx);\nconsole.log(old.n, ctx.n);",
"a": "0 1"
}
]
},
{
"t": "Performance and profiling",
"m": 18,
"b": "<p>The first rule of performance: <strong>measure</strong>. Intuition about what's slow is usually wrong. The workflow:</p>\n<ol><li>Define what \"fast enough\" means with a metric: page load (Largest Contentful Paint), responsiveness (Interaction to Next Paint), server latency (p95 response time).</li><li><strong>Profile</strong> to find where time goes: Chrome DevTools' Performance panel, Lighthouse, <code>node --cpu-prof</code>, or simple <code>performance.now()</code> timing.</li><li>Fix the biggest cost first, then measure again.</li></ol>\n<p>Where the big wins usually are:</p>\n<ul><li><strong>Algorithms</strong>: replacing an O(n²) nested search with a <code>Set</code> or <code>Map</code> lookup turns minutes into milliseconds. Nothing else comes close.</li><li><strong>Doing less work</strong>: caching/memoization, debouncing, pagination, lazy loading, not re-rendering unchanged UI.</li><li><strong>Network</strong>: fewer and smaller requests, compression, CDN caching, shipping less JavaScript (code splitting).</li><li><strong>The DOM</strong>: batch reads and writes to avoid layout thrashing; animate <code>transform</code> and <code>opacity</code>.</li></ul>\n<p>Micro-optimisations (loop styles, <code>for</code> vs <code>forEach</code>) almost never matter compared with these.</p>",
"ex": "function slowCommon(a, b) {\n  let comparisons = 0;\n  const out = [];\n  for (const x of a) for (const y of b) { comparisons++; if (x === y) out.push(x); }\n  return { found: out.length, comparisons };\n}\nfunction fastCommon(a, b) {\n  const set = new Set(b);\n  const found = a.filter((x) => set.has(x)).length;\n  return { found, comparisons: a.length + b.length };\n}\nconst a = Array.from({ length: 2000 }, (_, i) => i * 2);\nconst b = Array.from({ length: 2000 }, (_, i) => i * 3);\nconsole.log(slowCommon(a, b));\nconsole.log(fastCommon(a, b));",
"task": "<p><code>findDuplicateEmails(users)</code> below is O(n²). Rewrite it to run in O(n) using a <code>Map</code> or <code>Set</code>, with the same behaviour: emails compared case-insensitively and trimmed, each duplicate reported once (lowercased), in the order its <em>second</em> occurrence appears. Keep <code>users</code> unchanged.</p>",
"st": "function findDuplicateEmails(users) {\n  const dupes = [];\n  for (let i = 0; i < users.length; i++) {\n    for (let j = 0; j < i; j++) {\n      const a = users[i].email.trim().toLowerCase();\n      const b = users[j].email.trim().toLowerCase();\n      if (a === b && !dupes.includes(a)) dupes.push(a);\n    }\n  }\n  return dupes;\n}",
"ck": "assert(typeof findDuplicateEmails === \"function\", \"Keep the function name findDuplicateEmails.\");\nconst fnSrc = src.slice(src.indexOf(\"function findDuplicateEmails\"));\nassert(/new (Set|Map)\\b/.test(fnSrc), \"Use a Set or Map for O(1) lookups.\");\nassert((fnSrc.match(/\\bfor\\b|\\.forEach\\(|\\.map\\(|\\.filter\\(|\\.reduce\\(/g) || []).length <= 2 && !/\\.includes\\(|\\.indexOf\\(/.test(fnSrc), \"Avoid nested loops and includes/indexOf searches: one pass with a Set or Map.\");\nconst users = [{ email: \"Ada@x.com\" }, { email: \"bob@x.com\" }, { email: \" ada@x.com\" }, { email: \"cy@x.com\" }, { email: \"BOB@x.com \" }, { email: \"ada@X.com\" }];\nconst copy = JSON.stringify(users);\nassert(eq(findDuplicateEmails(users), [\"ada@x.com\", \"bob@x.com\"]), \"Expected [\\\"ada@x.com\\\", \\\"bob@x.com\\\"]. Got \" + JSON.stringify(findDuplicateEmails(users)));\nassert(JSON.stringify(users) === copy, \"Don't modify the input.\");\nassert(eq(findDuplicateEmails([]), []), \"No users → [].\");\nconst big = Array.from({ length: 20000 }, (_, i) => ({ email: `user${i % 15000}@x.com` }));\nassert(findDuplicateEmails(big).length === 5000, \"A 20,000-user list with 5,000 repeats should report 5,000 duplicates.\");",
"h": "const seen = new Set(), reported = new Set(), dupes = []; for (const u of users) { const e = u.email.trim().toLowerCase(); if (seen.has(e) && !reported.has(e)) { reported.add(e); dupes.push(e); } seen.add(e); }",
"s": "function findDuplicateEmails(users) {\n  const seen = new Set();\n  const reported = new Set();\n  const dupes = [];\n  for (const user of users) {\n    const email = user.email.trim().toLowerCase();\n    if (seen.has(email) && !reported.has(email)) {\n      reported.add(email);\n      dupes.push(email);\n    }\n    seen.add(email);\n  }\n  return dupes;\n}",
"deeper": "<p>Google's <strong>Core Web Vitals</strong> measure real user experience: LCP (main content visible, aim under 2.5 s), INP (response to interactions, under 200 ms) and CLS (layout shift, under 0.1). They're collected from real Chrome users and affect search ranking.</p>\n<p>Benchmarks lie easily: JIT warm-up, dead-code elimination (the engine skips work whose result is unused), and garbage collection pauses all distort small timings. Use tools like <code>tinybench</code> or <code>mitata</code>, run many iterations, and compare distributions rather than single numbers.</p>\n<p>Percentiles matter more than averages for latency: a p99 of 2 seconds means 1 in 100 requests is painfully slow, and a single page load may make dozens of requests, so most users hit the tail.</p>",
"terms": [
[
"profiling",
"Measuring where a program spends its time or memory."
],
[
"Core Web Vitals",
"Google's user-experience metrics: LCP, INP, CLS."
],
[
"memoization",
"Caching a function's results for repeated inputs."
],
[
"p95 / p99",
"The latency below which 95% / 99% of requests fall."
],
[
"code splitting",
"Loading JavaScript only when it's needed."
],
[
"layout thrashing",
"Alternating DOM reads and writes, forcing repeated layout."
]
],
"mistakes": [
"Optimising without measuring first.",
"Micro-optimising loops while an O(n²) algorithm dominates.",
"Trusting a single benchmark run."
],
"recap": [
"Measure, find the biggest cost, fix, measure again.",
"Algorithms first: Sets and Maps beat nested searches.",
"Do less work: cache, debounce, paginate, lazy-load.",
"Watch real-user metrics and tail latency."
],
"qs": [
{
"q": "What's the first rule of performance work?",
"w": "Intuition about slowness is often wrong.",
"o": [
"Measure before optimising",
"Always use for loops",
"Minify everything"
],
"a": 0
},
{
"q": "What does this print?",
"w": "O(n²) vs O(n) work for 1,000 items.",
"p": 1,
"c": "const n = 1000;\nconsole.log(n * n, n + n);",
"a": "1000000 2000"
},
{
"q": "What does this print?",
"w": "Set lookups are O(1) on average.",
"p": 1,
"c": "const set = new Set([\"a\", \"b\"]);\nconsole.log(set.has(\"b\"), set.has(\"c\"));",
"a": "true false"
},
{
"q": "Which Core Web Vital measures responsiveness to interactions?",
"w": "Interaction to Next Paint.",
"o": [
"INP",
"LCP",
"CLS"
],
"a": 0
},
{
"q": "What's caching a function's results for repeated inputs called?",
"w": "Trade memory for speed.",
"a": [
"memoization",
"memoisation"
]
},
{
"q": "What does p95 latency mean?",
"w": "Tail latency affects many users.",
"o": [
"95% of requests are faster than this",
"The average of 95 requests",
"95 milliseconds"
],
"a": 0
}
]
},
{
"t": "Binary data and WebAssembly",
"m": 18,
"b": "<p>Files, images, audio, network protocols and compiled code are bytes, not text. JavaScript handles them with:</p>\n<ul><li><strong>ArrayBuffer</strong>: a fixed-size block of raw bytes.</li><li><strong>Typed arrays</strong> (<code>Uint8Array</code>, <code>Int16Array</code>, <code>Float32Array</code>, ...): views that read the buffer as numbers of a given size. Fast and compact; used by canvas pixels, Web Audio and WebGL.</li><li><strong>DataView</strong>: reads and writes mixed types at any byte offset, with explicit <strong>endianness</strong> (byte order: little-endian stores the least significant byte first, as x86 and Apple Silicon do; network protocols often use big-endian).</li><li><code>TextEncoder</code>/<code>TextDecoder</code> convert strings to and from UTF-8 bytes.</li></ul>\n<p><strong>WebAssembly</strong> (Wasm) is a compact binary instruction format that browsers and Node run at near-native speed, in the same sandbox as JavaScript. You compile C, C++, Rust or Go to it, then call its exported functions from JavaScript. It powers Figma, Photoshop on the web, Google Earth, game engines, and Pyodide (the Python runtime in this app). Every Wasm file starts with the bytes <code>00 61 73 6D</code> (\"\\0asm\") then a version.</p>\n<p>JavaScript stays the language of the web; Wasm is for heavy computation and bringing existing code from other languages.</p>",
"ex": "const bytes = new Uint8Array([\n  0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00,\n  0x01, 0x07, 0x01, 0x60, 0x02, 0x7f, 0x7f, 0x01, 0x7f,\n  0x03, 0x02, 0x01, 0x00,\n  0x07, 0x07, 0x01, 0x03, 0x61, 0x64, 0x64, 0x00, 0x00,\n  0x0a, 0x09, 0x01, 0x07, 0x00, 0x20, 0x00, 0x20, 0x01, 0x6a, 0x0b,\n]);\nconsole.log(new TextDecoder().decode(bytes.slice(1, 4)), new DataView(bytes.buffer).getUint32(4, true));\nconst { instance } = await WebAssembly.instantiate(bytes);\nconsole.log(\"add(2, 40) =\", instance.exports.add(2, 40));\n\nconst buf = new ArrayBuffer(4);\nnew DataView(buf).setUint32(0, 0x12345678, true);\nconsole.log([...new Uint8Array(buf)].map((b) => b.toString(16)));",
"task": "<p>Write <code>parseHeader(bytes)</code> for a made-up image format. <code>bytes</code> is a <code>Uint8Array</code>. Layout: bytes 0–3 are the ASCII magic <code>\"PIMG\"</code>; byte 4 is the version (unsigned 8-bit); bytes 5–6 the width and 7–8 the height (unsigned 16-bit, <strong>little-endian</strong>); bytes 9–12 a <code>Float32</code> scale (little-endian). Return <code>{ version, width, height, scale }</code>. Throw an <code>Error(\"Not a PIMG file\")</code> if the magic is wrong, and <code>Error(\"File too short\")</code> if there are fewer than 13 bytes. Also write <code>makeHeader({ version, width, height, scale })</code> that builds such bytes, so the two round-trip.</p>",
"st": "function parseHeader(bytes) {\n}\n\nfunction makeHeader({ version, width, height, scale }) {\n}",
"ck": "assert(typeof parseHeader === \"function\" && typeof makeHeader === \"function\", \"Define parseHeader and makeHeader.\");\nconst raw = new Uint8Array([0x50, 0x49, 0x4d, 0x47, 2, 0x80, 0x07, 0x38, 0x04, 0x00, 0x00, 0xc0, 0x3f, 99, 99]);\nconst h = parseHeader(raw);\nassert(h && h.version === 2 && h.width === 1920 && h.height === 1080 && h.scale === 1.5, \"Expected { version: 2, width: 1920, height: 1080, scale: 1.5 }. Got \" + JSON.stringify(h));\nconst made = makeHeader({ version: 3, width: 640, height: 480, scale: 0.5 });\nassert(made instanceof Uint8Array && made.length === 13, \"makeHeader should return a 13-byte Uint8Array.\");\nassert(eq(parseHeader(made), { version: 3, width: 640, height: 480, scale: 0.5 }), \"makeHeader and parseHeader should round-trip. Got \" + JSON.stringify(parseHeader(made)));\nassert(made[5] === 0x80 && made[6] === 0x02, \"Width 640 should be stored little-endian: 0x80 0x02.\");\nlet e1 = null; try { parseHeader(new Uint8Array([0x50, 0x4e, 0x47, 0x00, 1, 0, 0, 0, 0, 0, 0, 0, 0])); } catch (err) { e1 = err; }\nassert(e1 && e1.message === \"Not a PIMG file\", \"Wrong magic should throw \\\"Not a PIMG file\\\".\");\nlet e2 = null; try { parseHeader(new Uint8Array([0x50, 0x49, 0x4d, 0x47, 1])); } catch (err) { e2 = err; }\nassert(e2 && e2.message === \"File too short\", \"Fewer than 13 bytes should throw \\\"File too short\\\".\");",
"h": "const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength); new TextDecoder().decode(bytes.subarray(0, 4)); view.getUint16(5, true); view.getFloat32(9, true). For makeHeader: new Uint8Array(13), set the magic with TextEncoder, then DataView setters.",
"s": "function parseHeader(bytes) {\n  if (bytes.length < 13) throw new Error(\"File too short\");\n  if (new TextDecoder().decode(bytes.subarray(0, 4)) !== \"PIMG\") throw new Error(\"Not a PIMG file\");\n  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);\n  return {\n    version: view.getUint8(4),\n    width: view.getUint16(5, true),\n    height: view.getUint16(7, true),\n    scale: view.getFloat32(9, true),\n  };\n}\n\nfunction makeHeader({ version, width, height, scale }) {\n  const bytes = new Uint8Array(13);\n  bytes.set(new TextEncoder().encode(\"PIMG\"), 0);\n  const view = new DataView(bytes.buffer);\n  view.setUint8(4, version);\n  view.setUint16(5, width, true);\n  view.setUint16(7, height, true);\n  view.setFloat32(9, scale, true);\n  return bytes;\n}",
"deeper": "<p>Typed arrays wrap around silently: <code>new Uint8Array([300])[0]</code> is 44 (300 − 256), and <code>Uint8ClampedArray</code> (used for canvas pixels) clamps to 255 instead. Float32 can't represent most decimals exactly; 0.1 becomes 0.10000000149011612. Choose types deliberately.</p>\n<p>The WebAssembly text format (WAT) shows what those example bytes mean: <code>(func (export \"add\") (param i32 i32) (result i32) local.get 0 local.get 1 i32.add)</code>. Wasm is a stack machine with four number types (i32, i64, f32, f64) and linear memory, an ArrayBuffer that JavaScript can read directly.</p>\n<p>WASI (the WebAssembly System Interface) runs Wasm outside browsers with controlled access to files and networks, and the Component Model lets Wasm modules from different languages talk to each other. Docker's co-founder once said that if Wasm and WASI had existed in 2008, Docker wouldn't have been needed.</p>",
"terms": [
[
"ArrayBuffer",
"A fixed-length block of raw bytes."
],
[
"typed array",
"A view reading a buffer as numbers of one type, like Uint8Array."
],
[
"DataView",
"Reads and writes mixed types at byte offsets with chosen endianness."
],
[
"endianness",
"The order bytes of a multi-byte number are stored in."
],
[
"WebAssembly",
"A portable binary instruction format running at near-native speed."
],
[
"magic number",
"Fixed bytes at the start of a file identifying its format."
]
],
"mistakes": [
"Forgetting endianness when reading multi-byte numbers.",
"Ignoring byteOffset when making a DataView of a subarray.",
"Reaching for WebAssembly when plain JavaScript is fast enough."
],
"recap": [
"ArrayBuffer holds bytes; typed arrays and DataView read them.",
"Specify endianness for multi-byte values.",
"TextEncoder/TextDecoder convert UTF-8.",
"Wasm runs compiled code from other languages at near-native speed."
],
"qs": [
{
"q": "What does this print?",
"w": "Values wrap around modulo 256.",
"p": 1,
"c": "console.log(new Uint8Array([300, -1])[0], new Uint8Array([300, -1])[1]);",
"a": "44 255"
},
{
"q": "What does this print?",
"w": "é takes two bytes in UTF-8.",
"p": 1,
"c": "console.log(new TextEncoder().encode(\"héllo\").length);",
"a": "6"
},
{
"q": "What does this print?",
"w": "Little-endian: 258 = 0x0102 is stored as 02 01.",
"p": 1,
"c": "const v = new DataView(new ArrayBuffer(2));\nv.setUint16(0, 258, true);\nconsole.log(v.getUint8(0), v.getUint8(1));",
"a": "2 1"
},
{
"q": "Which object reads mixed types at any offset with chosen byte order?",
"w": "Typed arrays use the platform's byte order.",
"a": "DataView"
},
{
"q": "Which languages commonly compile to WebAssembly?",
"w": "Go, C#, Kotlin and others too.",
"o": [
"C, C++ and Rust",
"HTML and CSS",
"Only JavaScript"
],
"a": 0
},
{
"q": "What do the first four bytes of every Wasm file spell?",
"w": "00 61 73 6D.",
"o": [
"\\0asm",
"WASM",
"PK"
],
"a": 0
}
]
},
{
"t": "Security deep dive",
"m": 18,
"b": "<p>Level 4 covered XSS and Level 6 covered SQL injection and authentication. JavaScript has a few vulnerabilities of its own:</p>\n<ul><li><strong>Prototype pollution</strong>: merging untrusted JSON into objects can set <code>__proto__</code> properties, adding properties to <em>every</em> object in the program (<code>{}.isAdmin === true</code>). Block <code>__proto__</code>, <code>constructor</code> and <code>prototype</code> keys; use <code>Object.create(null)</code> or <code>Map</code> for dictionaries; validate input shapes.</li><li><strong>ReDoS</strong>: regular expressions with nested quantifiers like <code>/^(a+)+$/</code> can take exponential time on crafted input, freezing a server. Keep patterns simple, limit input length, test with long strings.</li><li><strong>eval and friends</strong>: <code>eval</code>, <code>new Function</code>, <code>setTimeout(\"string\")</code> and <code>innerHTML</code> turn data into code. Avoid them with untrusted input.</li><li><strong>Supply chain</strong>: dependencies run with your permissions. Pin versions with a lockfile, audit, prefer fewer dependencies, and watch for typosquatted names.</li><li><strong>Content Security Policy</strong> (CSP): a response header telling browsers which scripts may run, a strong second line of defence against XSS.</li></ul>\n<p>Mindset: treat all input (forms, URLs, JSON, files, headers) as hostile; validate at boundaries; give each part of the system the least privilege it needs; and keep secrets out of code.</p>",
"ex": "function naiveMerge(target, source) {\n  for (const key in source) {\n    if (typeof source[key] === \"object\" && source[key] !== null) {\n      target[key] ??= {};\n      naiveMerge(target[key], source[key]);\n    } else target[key] = source[key];\n  }\n  return target;\n}\nconst evil = JSON.parse('{\"__proto__\": {\"isAdmin\": true}}');\nnaiveMerge({}, evil);\nconst stranger = {};\nconsole.log(\"stranger.isAdmin:\", stranger.isAdmin);\ndelete Object.prototype.isAdmin;\nconsole.log(\"after cleanup:\", ({}).isAdmin);",
"task": "<p>Write <code>safeMerge(target, source)</code>: a recursive deep merge of plain objects that <strong>ignores</strong> the keys <code>__proto__</code>, <code>constructor</code> and <code>prototype</code> at every depth, only copies the source's <em>own</em> properties, merges nested plain objects, and copies arrays (as shallow copies, not shared references) and other values directly. Return <code>target</code>.</p>",
"st": "const BLOCKED = new Set([\"__proto__\", \"constructor\", \"prototype\"]);\n\nfunction safeMerge(target, source) {\n}",
"ck": "assert(typeof safeMerge === \"function\", \"Keep the function name safeMerge.\");\nconst r = safeMerge({ a: 1, nested: { x: 1 } }, { b: 2, nested: { y: 2 } });\nassert(eq(r, { a: 1, nested: { x: 1, y: 2 }, b: 2 }), \"Deep merge failed: got \" + JSON.stringify(r));\nsafeMerge({}, JSON.parse('{\"__proto__\": {\"polluted\": true}}'));\nsafeMerge({}, JSON.parse('{\"a\": {\"__proto__\": {\"polluted\": true}}}'));\nsafeMerge({}, JSON.parse('{\"constructor\": {\"prototype\": {\"polluted\": true}}}'));\nconst victim = {};\nconst polluted = victim.polluted === true;\ndelete Object.prototype.polluted;\nassert(!polluted, \"Object.prototype was polluted: block __proto__, constructor and prototype at every depth.\");\nconst src2 = { list: [1, 2] };\nconst t2 = safeMerge({}, src2);\nassert(Array.isArray(t2.list) && t2.list !== src2.list && eq(t2.list, [1, 2]), \"Arrays should be copied, not shared.\");\nconst proto = { inherited: true };\nconst child = Object.create(proto); child.own = 1;\nassert(eq(safeMerge({}, child), { own: 1 }), \"Only own properties should be copied.\");",
"h": "for (const key of Object.keys(source)) { if (BLOCKED.has(key)) continue; const v = source[key]; if (Array.isArray(v)) target[key] = [...v]; else if (isPlain(v)) { if (!isPlain(target[key])) target[key] = {}; safeMerge(target[key], v); } else target[key] = v; }",
"s": "const BLOCKED = new Set([\"__proto__\", \"constructor\", \"prototype\"]);\n\nconst isPlainObject = (v) => v !== null && typeof v === \"object\" && !Array.isArray(v);\n\nfunction safeMerge(target, source) {\n  for (const key of Object.keys(source)) {\n    if (BLOCKED.has(key)) continue;\n    const value = source[key];\n    if (Array.isArray(value)) {\n      target[key] = [...value];\n    } else if (isPlainObject(value)) {\n      if (!isPlainObject(target[key]) || !Object.hasOwn(target, key)) target[key] = {};\n      safeMerge(target[key], value);\n    } else {\n      target[key] = value;\n    }\n  }\n  return target;\n}",
"deeper": "<p>Prototype pollution has hit major libraries including lodash, jQuery and minimist, and can escalate to remote code execution when polluted properties reach templating engines or <code>child_process</code> options. Node's <code>--disable-proto=delete</code> flag and <code>Object.freeze(Object.prototype)</code> are hardening options.</p>\n<p>Notable supply-chain incidents: event-stream (2018, a new maintainer added code targeting a Bitcoin wallet), ua-parser-js (2021, hijacked to install crypto miners), and the 2025 \"Shai-Hulud\" worm that spread through stolen npm tokens. npm now supports provenance attestations and trusted publishing to make tampering harder.</p>\n<p>Keep learning from OWASP (Top 10, Cheat Sheet Series), and consider the \"security.txt\" convention and responsible disclosure: if you find a vulnerability in someone's site, report it privately.</p>",
"terms": [
[
"prototype pollution",
"Injecting properties into Object.prototype through unsafe merges."
],
[
"ReDoS",
"Regular-expression denial of service via catastrophic backtracking."
],
[
"CSP",
"Content Security Policy: a header restricting what a page may load and run."
],
[
"least privilege",
"Giving each component only the access it needs."
],
[
"supply-chain attack",
"Compromising software through its dependencies."
]
],
"mistakes": [
"Deep-merging untrusted JSON without blocking __proto__.",
"Using objects as dictionaries for user-chosen keys (use Map).",
"Running eval or new Function on user input."
],
"recap": [
"Block __proto__/constructor/prototype; use Map for dictionaries.",
"Keep regexes simple and inputs bounded.",
"Never turn data into code.",
"Lock, audit and minimise dependencies; add CSP."
],
"qs": [
{
"q": "What does this print?",
"w": "JSON.parse creates an own key; pollution happens only when a merge assigns through it.",
"p": 1,
"c": "const o = JSON.parse('{\"__proto__\": {\"x\": 1}}');\nconsole.log(Object.keys(o).join(), ({}).x);",
"a": "__proto__ undefined"
},
{
"q": "What does this print?",
"w": "Objects without a prototype treat __proto__ as an ordinary key.",
"p": 1,
"c": "const dict = Object.create(null);\ndict.__proto__ = \"just a key\";\nconsole.log(Object.keys(dict).length, typeof ({}).__proto__);",
"a": "1 object"
},
{
"q": "What's a regex that takes exponential time on crafted input an example of?",
"w": "Nested quantifiers like (a+)+ are the culprit.",
"a": [
"ReDoS",
"regular expression denial of service"
]
},
{
"q": "Which header restricts which scripts a page may run?",
"w": "CSP is a second line of defence against XSS.",
"o": [
"Content-Security-Policy",
"X-Powered-By",
"Cache-Control"
],
"a": 0
},
{
"q": "Which is the safest structure for user-chosen keys?",
"w": "Maps have no prototype keys to pollute.",
"o": [
"Map",
"A plain object {}",
"An array"
],
"a": 0
},
{
"q": "What's giving each component only the access it needs called?",
"w": "Limits the damage of any compromise.",
"a": [
"least privilege",
"the principle of least privilege"
]
}
]
},
{
"t": "Open source and growing as a developer",
"m": 16,
"b": "<p>You now know JavaScript at a professional level. The next stage is working with other people's code and with other people:</p>\n<ul><li><strong>Reading code</strong> is a skill: start from the README and tests, follow one feature end to end, use \"Go to definition\" and search, and run the code with a debugger.</li><li><strong>Contributing to open source</strong>: find projects you use, look for issues labelled \"good first issue\" or \"help wanted\", read <code>CONTRIBUTING.md</code>, discuss before big changes, keep pull requests small with tests, and respond kindly to review. Documentation fixes are real contributions.</li><li><strong>Licenses</strong>: MIT and Apache-2.0 are permissive (use almost freely, keep the notice); GPL is copyleft (derivative works must be GPL too). No license means no permission to reuse.</li><li><strong>Changelogs and releases</strong>: semantic versioning (Level 5) plus Conventional Commits lets tools generate changelogs and choose the next version automatically.</li><li><strong>Keep learning deliberately</strong>: build real projects (your apps count), read MDN and the spec when confused, write about what you learn, and pick up TypeScript, testing and a framework next.</li></ul>\n<p>Employers look for evidence: a GitHub profile with finished projects, readable code with tests, and clear communication in issues and pull requests.</p>",
"ex": "const commits = [\"feat: add dark mode\", \"fix(sync): retry on 503\", \"docs: update README\", \"feat!: drop Node 16 support\", \"chore: bump deps\"];\nconst counts = {};\nfor (const c of commits) {\n  const type = c.match(/^(\\w+)/)[1];\n  counts[type] = (counts[type] ?? 0) + 1;\n}\nconsole.log(counts);\nconsole.log(\"breaking:\", commits.filter((c) => /^\\w+(\\(.+\\))?!:/.test(c)));",
"task": "<p>Write <code>release(version, commits)</code> that reads Conventional Commit messages and returns <code>{ next, changelog }</code>. The bump is <strong>major</strong> if any commit has <code>!</code> before the colon (like <code>feat!:</code> or <code>fix(api)!:</code>) or contains <code>BREAKING CHANGE</code>; otherwise <strong>minor</strong> if any is <code>feat</code>; otherwise <strong>patch</strong> if any is <code>fix</code>; otherwise no release (<code>next</code> equals <code>version</code>). The changelog is markdown: <code>## &lt;next&gt;</code>, then sections in this order, only if non-empty: <code>### Breaking changes</code>, <code>### Features</code>, <code>### Fixes</code>, each with <code>- summary</code> lines (the text after <code>\": \"</code>), separated by blank lines. Other types are left out.</p>",
"st": "function release(version, commits) {\n}",
"ck": "assert(typeof release === \"function\", \"Keep the function name release.\");\nconst r1 = release(\"1.4.2\", [\"fix(sync): retry on 503\", \"docs: typo\", \"feat: add dark mode\", \"fix: crash on empty cart\"]);\nassert(r1 && r1.next === \"1.5.0\", \"A feat means a minor bump: 1.5.0. Got \" + (r1 && r1.next));\nassert(r1.changelog === \"## 1.5.0\\n\\n### Features\\n- add dark mode\\n\\n### Fixes\\n- retry on 503\\n- crash on empty cart\", \"Changelog format is off. Got:\\n\" + (r1 && r1.changelog));\nconst r2 = release(\"2.9.9\", [\"feat(api)!: remove v1 endpoints\", \"fix: x\"]);\nassert(r2.next === \"3.0.0\" && r2.changelog.startsWith(\"## 3.0.0\\n\\n### Breaking changes\\n- remove v1 endpoints\"), \"A ! means a major bump to 3.0.0 with a Breaking changes section. Got \" + JSON.stringify(r2));\nassert(release(\"0.1.0\", [\"fix: y\", \"refactor: z\\n\\nBREAKING CHANGE: config renamed\"]).next === \"1.0.0\", \"BREAKING CHANGE in a message also means major.\");\nassert(release(\"1.0.0\", [\"fix: only a fix\"]).next === \"1.0.1\", \"Only fixes → patch.\");\nassert(release(\"1.0.0\", [\"docs: readme\", \"chore: deps\"]).next === \"1.0.0\", \"No feat or fix → no release.\");",
"h": "Parse each with /^(\\w+)(\\([^)]*\\))?(!)?: (.+)/. Breaking if m[3] or /BREAKING CHANGE/. Build sections arrays, then const parts = [`## ${next}`]; for each non-empty section push `### Title\\n` + items.map(s => \"- \" + s).join(\"\\n\"); return parts.join(\"\\n\\n\").",
"s": "function release(version, commits) {\n  const breaking = [], features = [], fixes = [];\n  for (const message of commits) {\n    const m = message.match(/^(\\w+)(\\([^)]*\\))?(!)?: ([^\\n]+)/);\n    if (!m) continue;\n    const [, type, , bang, summary] = m;\n    if (bang || /BREAKING CHANGE/.test(message)) breaking.push(summary);\n    else if (type === \"feat\") features.push(summary);\n    else if (type === \"fix\") fixes.push(summary);\n  }\n  const [major, minor, patch] = version.split(\".\").map(Number);\n  let next = version;\n  if (breaking.length) next = `${major + 1}.0.0`;\n  else if (features.length) next = `${major}.${minor + 1}.0`;\n  else if (fixes.length) next = `${major}.${minor}.${patch + 1}`;\n  const parts = [`## ${next}`];\n  for (const [title, items] of [[\"Breaking changes\", breaking], [\"Features\", features], [\"Fixes\", fixes]]) {\n    if (items.length) parts.push(`### ${title}\\n` + items.map((s) => `- ${s}`).join(\"\\n\"));\n  }\n  return { next, changelog: parts.join(\"\\n\\n\") };\n}",
"deeper": "<p>This is what tools like semantic-release, Changesets and release-please do in CI: read commits since the last tag, compute the version, write the changelog, tag, and publish. Automating releases makes them boring, which is exactly what you want.</p>\n<p>Open source is sustained by a surprisingly small number of maintainers, many unpaid; the 2024 xz-utils backdoor (a patient attacker who became a trusted maintainer) showed the risk. Kind, careful contributions, sponsoring maintainers, and taking on maintenance tasks all help.</p>\n<p>Good next steps from here: the TypeScript course in this app, a framework (React or Svelte), testing with Vitest and Playwright, and building one complete full-stack project, such as your Recomp Tracker with a real API and database, deployed and used by real people.</p>",
"terms": [
[
"open source",
"Software whose source is public under a license allowing reuse."
],
[
"good first issue",
"A label marking issues suitable for new contributors."
],
[
"permissive license",
"MIT, Apache: reuse freely with attribution."
],
[
"copyleft",
"GPL: derivative works must use the same license."
],
[
"changelog",
"A human-readable list of changes per release."
]
],
"mistakes": [
"Opening a huge pull request without discussing it first.",
"Copying code from a repository with no license.",
"Ignoring a project's contribution guidelines and code style."
],
"recap": [
"Read code from the README, tests and one feature end to end.",
"Contribute small, discussed, tested changes.",
"Know MIT vs GPL; no license means no permission.",
"Automate versions and changelogs from commits."
],
"qs": [
{
"q": "What does this print?",
"w": "Type, breaking marker and summary.",
"p": 1,
"c": "const m = \"fix(api)!: drop v1\".match(/^(\\w+)(\\([^)]*\\))?(!)?: (.+)/);\nconsole.log(m[1], m[3], m[4]);",
"a": "fix ! drop v1"
},
{
"q": "Which license requires derivative works to use the same license?",
"w": "That's copyleft.",
"o": [
"GPL",
"MIT",
"Apache-2.0"
],
"a": 0
},
{
"q": "Can you legally reuse code from a public repository with no license?",
"w": "Ask the author or find a licensed alternative.",
"o": [
"Yes, it's public",
"No, without a license all rights are reserved"
],
"a": 1
},
{
"q": "What does this print?",
"w": "A minor bump resets the patch number.",
"p": 1,
"c": "const [maj, min] = \"1.9.3\".split(\".\").map(Number);\nconsole.log(`${maj}.${min + 1}.0`);",
"a": "1.10.0"
},
{
"q": "Which label marks issues meant for newcomers?",
"w": "Also \"help wanted\".",
"a": "good first issue"
},
{
"q": "Which file explains how to contribute to a project?",
"w": "Read it before opening a pull request.",
"a": [
"CONTRIBUTING.md",
"CONTRIBUTING"
]
}
]
},
{
"t": "Final project: build an interpreter",
"m": 50,
"project": true,
"b": "<p>Your capstone: implement a small programming language, end to end, the way real language tools work. It's called <strong>Calc</strong>:</p>\n<pre><code>let r = 3;\nlet area = pi * r ^ 2;\nround(area, 2);\nmax(1, -r, 2 * r) + 1;</code></pre>\n<ul><li>Statements end with <code>;</code> (the final one may omit it). A statement is either <code>let name = expression</code> or an expression.</li><li>Numbers, names (variables), parentheses, unary <code>-</code>, and binary <code>+ - * / % ^</code>. Precedence from low to high: <code>+ -</code>, then <code>* / %</code>, then unary minus, then <code>^</code> (right-associative: <code>2 ^ 3 ^ 2</code> is 512). <code>-2 ^ 2</code> is -4.</li><li>Function calls: <code>name(arg, arg, ...)</code> using built-ins <code>max</code>, <code>min</code>, <code>sqrt</code>, <code>abs</code> and <code>round(x, places)</code>. <code>pi</code> is a predefined variable.</li><li><code>run(source)</code> returns an array with the value of each statement (a <code>let</code> gives the assigned value).</li><li>Errors throw with useful messages: <code>SyntaxError</code> for bad syntax (like <code>Expected \")\"</code>), <code>ReferenceError</code> for unknown variables (<code>Unknown variable \"x\"</code>) and functions, and <code>RangeError(\"Division by zero\")</code>.</li></ul>\n<p>Structure it like a real interpreter: <strong>tokenize</strong> (from the first lesson), <strong>parse</strong> into an AST with recursive descent (one function per precedence level), then <strong>evaluate</strong> the AST with an environment of variables.</p>",
"ex": "function parseSum(tokens) {\n  let pos = 0;\n  const peek = () => tokens[pos];\n  function number() { return { type: \"num\", value: Number(tokens[pos++]) }; }\n  function term() {\n    let left = number();\n    while (peek() === \"*\") { pos++; left = { type: \"bin\", op: \"*\", left, right: number() }; }\n    return left;\n  }\n  function sum() {\n    let left = term();\n    while (peek() === \"+\") { pos++; left = { type: \"bin\", op: \"+\", left, right: term() }; }\n    return left;\n  }\n  return sum();\n}\nconst ast = parseSum([\"1\", \"+\", \"2\", \"*\", \"3\"]);\nconsole.log(JSON.stringify(ast));\nconst evaluate = (n) => (n.type === \"num\" ? n.value : n.op === \"+\" ? evaluate(n.left) + evaluate(n.right) : evaluate(n.left) * evaluate(n.right));\nconsole.log(evaluate(ast));",
"task": "<p>Implement <code>run(source)</code> for Calc. Your tokenizer from the first lesson is a good start.</p>",
"st": "function tokenize(src) {\n  // from the \"Inside the engine\" lesson\n  return [];\n}\n\nfunction parse(tokens) {\n  // recursive descent: program → statement (\";\" statement)*\n  // statement → \"let\" name \"=\" expr | expr\n  // expr → term ((\"+\" | \"-\") term)*\n  // term → unary ((\"*\" | \"/\" | \"%\") unary)*\n  // unary → \"-\" unary | power\n  // power → primary (\"^\" unary)?\n  // primary → number | name | name \"(\" args \")\" | \"(\" expr \")\"\n}\n\nfunction evaluate(node, env) {\n}\n\nfunction run(source) {\n  return [];\n}",
"ck": "assert(typeof run === \"function\", \"Keep the function name run.\");\nconst show = (s) => { try { return JSON.stringify(run(s)); } catch (e) { return e.name + \": \" + e.message; } };\nassert(eq(run(\"1 + 2 * 3\"), [7]), \"1 + 2 * 3 → [7]. Got \" + show(\"1 + 2 * 3\"));\nassert(eq(run(\"(1 + 2) * 3; 10 - 4 - 3; 2 ^ 3 ^ 2; -2 ^ 2; 7 % 4\"), [9, 3, 512, -4, 3]), \"Precedence and associativity. Expected [9, 3, 512, -4, 3]. Got \" + show(\"(1 + 2) * 3; 10 - 4 - 3; 2 ^ 3 ^ 2; -2 ^ 2; 7 % 4\"));\nassert(eq(run(\"let r = 3; let area = pi * r ^ 2; round(area, 2); max(1, -r, 2 * r) + 1;\"), [3, Math.PI * 9, 28.27, 7]), \"Variables, pi and functions. Got \" + show(\"let r = 3; let area = pi * r ^ 2; round(area, 2); max(1, -r, 2 * r) + 1;\"));\nassert(eq(run(\"sqrt(16) + abs(-2) + min(4, 2, 8); --3; 1.5 * 2\"), [8, 3, 3]), \"sqrt, abs, min, double negation, decimals. Got \" + show(\"sqrt(16) + abs(-2) + min(4, 2, 8); --3; 1.5 * 2\"));\nassert(eq(run(\"\"), []) && eq(run(\"5;\"), [5]), \"Empty programs give []; a trailing semicolon is fine.\");\nconst err = (s) => { try { run(s); return null; } catch (e) { return e; } };\nlet e = err(\"1 + * 2\");\nassert(e instanceof SyntaxError, \"\\\"1 + * 2\\\" should throw a SyntaxError. Got \" + (e ? e.name : \"no error\"));\ne = err(\"(1 + 2\");\nassert(e instanceof SyntaxError && e.message.includes(\")\"), \"A missing ) should throw a SyntaxError mentioning \\\")\\\". Got \" + (e ? e.message : \"no error\"));\ne = err(\"x + 1\");\nassert(e instanceof ReferenceError && e.message.includes(\"x\"), \"Unknown variables should throw a ReferenceError naming them.\");\ne = err(\"nope(1)\");\nassert(e instanceof ReferenceError && e.message.includes(\"nope\"), \"Unknown functions should throw a ReferenceError naming them.\");\ne = err(\"1 / (2 - 2)\");\nassert(e instanceof RangeError && e.message === \"Division by zero\", \"Dividing by zero should throw RangeError(\\\"Division by zero\\\").\");\nassert(err(\"1 2\") instanceof SyntaxError && err(\"let = 4\") instanceof SyntaxError && err(\"1 # 2\") instanceof SyntaxError, \"Other malformed programs should throw SyntaxErrors.\");\nassert(eq(run(\"let a = 2; let a = a * 10; a\"), [2, 20, 20]), \"Variables can be reassigned with let.\");",
"h": "Keep a position index in parse with helpers peek(), next(), and expect(value) that throws SyntaxError(`Expected \"${value}\"`). AST nodes: { type: \"num\", value }, { type: \"var\", name }, { type: \"neg\", arg }, { type: \"bin\", op, left, right }, { type: \"call\", name, args }, { type: \"let\", name, value }. Evaluate with a switch on node.type.",
"s": "function tokenize(src) {\n  const tokens = [];\n  let i = 0;\n  while (i < src.length) {\n    const ch = src[i];\n    if (/\\s/.test(ch)) { i++; continue; }\n    if (/\\d/.test(ch)) {\n      let j = i;\n      while (j < src.length && /[\\d.]/.test(src[j])) j++;\n      tokens.push({ type: \"number\", value: Number(src.slice(i, j)) });\n      i = j;\n      continue;\n    }\n    if (/[A-Za-z_]/.test(ch)) {\n      let j = i;\n      while (j < src.length && /\\w/.test(src[j])) j++;\n      tokens.push({ type: \"name\", value: src.slice(i, j) });\n      i = j;\n      continue;\n    }\n    if (\"+-*/%^()=,;\".includes(ch)) { tokens.push({ type: \"op\", value: ch }); i++; continue; }\n    throw new SyntaxError(`Unexpected character \"${ch}\" at ${i}`);\n  }\n  return tokens;\n}\n\nfunction parse(tokens) {\n  let pos = 0;\n  const peek = () => tokens[pos];\n  const isOp = (v) => peek()?.type === \"op\" && peek().value === v;\n  const next = () => tokens[pos++];\n  function expect(v) {\n    if (!isOp(v)) throw new SyntaxError(`Expected \"${v}\" but found ${peek() ? `\"${peek().value}\"` : \"end of input\"}`);\n    return next();\n  }\n\n  function program() {\n    const statements = [];\n    while (pos < tokens.length) {\n      if (isOp(\";\")) { next(); continue; }\n      statements.push(statement());\n      if (pos < tokens.length) expect(\";\");\n    }\n    return statements;\n  }\n  function statement() {\n    if (peek().type === \"name\" && peek().value === \"let\") {\n      next();\n      const name = next();\n      if (!name || name.type !== \"name\") throw new SyntaxError(\"Expected a variable name after let\");\n      expect(\"=\");\n      return { type: \"let\", name: name.value, value: expr() };\n    }\n    return expr();\n  }\n  function expr() {\n    let left = term();\n    while (isOp(\"+\") || isOp(\"-\")) left = { type: \"bin\", op: next().value, left, right: term() };\n    return left;\n  }\n  function term() {\n    let left = unary();\n    while (isOp(\"*\") || isOp(\"/\") || isOp(\"%\")) left = { type: \"bin\", op: next().value, left, right: unary() };\n    return left;\n  }\n  function unary() {\n    if (isOp(\"-\")) { next(); return { type: \"neg\", arg: unary() }; }\n    return power();\n  }\n  function power() {\n    const base = primary();\n    if (isOp(\"^\")) { next(); return { type: \"bin\", op: \"^\", left: base, right: unary() }; }\n    return base;\n  }\n  function primary() {\n    const t = next();\n    if (!t) throw new SyntaxError(\"Unexpected end of input\");\n    if (t.type === \"number\") return { type: \"num\", value: t.value };\n    if (t.type === \"name\") {\n      if (isOp(\"(\")) {\n        next();\n        const args = [];\n        if (!isOp(\")\")) {\n          args.push(expr());\n          while (isOp(\",\")) { next(); args.push(expr()); }\n        }\n        expect(\")\");\n        return { type: \"call\", name: t.value, args };\n      }\n      return { type: \"var\", name: t.value };\n    }\n    if (t.value === \"(\") {\n      const inner = expr();\n      expect(\")\");\n      return inner;\n    }\n    throw new SyntaxError(`Unexpected \"${t.value}\"`);\n  }\n  return program();\n}\n\nconst BUILTINS = {\n  max: Math.max,\n  min: Math.min,\n  sqrt: Math.sqrt,\n  abs: Math.abs,\n  round: (x, places = 0) => Math.round(x * 10 ** places) / 10 ** places,\n};\n\nfunction evaluate(node, env) {\n  switch (node.type) {\n    case \"num\": return node.value;\n    case \"var\":\n      if (!env.has(node.name)) throw new ReferenceError(`Unknown variable \"${node.name}\"`);\n      return env.get(node.name);\n    case \"neg\": return -evaluate(node.arg, env);\n    case \"let\": {\n      const value = evaluate(node.value, env);\n      env.set(node.name, value);\n      return value;\n    }\n    case \"call\": {\n      const fn = BUILTINS[node.name];\n      if (!fn) throw new ReferenceError(`Unknown function \"${node.name}\"`);\n      return fn(...node.args.map((a) => evaluate(a, env)));\n    }\n    case \"bin\": {\n      const a = evaluate(node.left, env), b = evaluate(node.right, env);\n      switch (node.op) {\n        case \"+\": return a + b;\n        case \"-\": return a - b;\n        case \"*\": return a * b;\n        case \"/\": if (b === 0) throw new RangeError(\"Division by zero\"); return a / b;\n        case \"%\": if (b === 0) throw new RangeError(\"Division by zero\"); return a % b;\n        case \"^\": return a ** b;\n      }\n    }\n  }\n  throw new Error(`Unknown node type ${node.type}`);\n}\n\nfunction run(source) {\n  const env = new Map([[\"pi\", Math.PI]]);\n  return parse(tokenize(source)).map((statement) => evaluate(statement, env));\n}",
"deeper": "<p>You've built the front half of every language tool. Real interpreters add more of the same ideas: user-defined functions (closures are an environment captured with the function, exactly as in JavaScript), control flow, and better error messages with line and column numbers. Compilers add a back end: instead of evaluating the AST, they generate bytecode or machine code.</p>\n<p>Recursive descent with one function per precedence level is how V8, TypeScript, Babel and most hand-written parsers work. An alternative, Pratt parsing (\"top-down operator precedence\"), handles many operators elegantly with a table of binding powers.</p>\n<p>Recommended next reading: <em>Crafting Interpreters</em> by Robert Nystrom (free online), which builds a full language twice, once as a tree-walking interpreter like yours and once as a bytecode virtual machine. Congratulations: you've finished the JavaScript course.</p>",
"terms": [
[
"interpreter",
"A program that executes code directly from its AST or bytecode."
],
[
"recursive descent",
"Parsing with one function per grammar rule."
],
[
"grammar",
"The rules describing a language's valid programs."
],
[
"precedence",
"Which operators bind tighter."
],
[
"associativity",
"How operators of equal precedence group: left or right."
],
[
"environment",
"The mapping from variable names to values during evaluation."
]
],
"mistakes": [
"Making ^ left-associative (2 ^ 3 ^ 2 should be 512, not 64).",
"Letting -2 ^ 2 evaluate to 4.",
"Swallowing parse errors instead of reporting what was expected."
],
"recap": [
"Tokenize → parse to an AST → evaluate.",
"One parsing function per precedence level.",
"Environments map names to values.",
"Clear error types and messages are part of the language."
],
"mac": "<p>Turn Calc into a REPL (read-eval-print loop) in Terminal: use <code>node:readline/promises</code> to read a line, run it with a shared environment, print the result or the error message, and loop until the user types <code>exit</code>. Then extend the language: add comparison operators, or <code>fn square(x) = x * x;</code> user-defined functions.</p>",
"qs": [
{
"q": "What does this print?",
"w": "Exponentiation is right-associative.",
"p": 1,
"c": "console.log(2 ** 3 ** 2, (2 ** 3) ** 2);",
"a": "512 64"
},
{
"q": "What does this print?",
"w": "An environment maps names to values.",
"p": 1,
"c": "const env = new Map([[\"pi\", 3.14]]);\nenv.set(\"r\", 2);\nconsole.log(env.get(\"pi\") * env.get(\"r\") ** 2);",
"a": "12.56"
},
{
"q": "What's parsing with one function per grammar rule called?",
"w": "Each function calls the next-higher precedence level.",
"a": [
"recursive descent",
"recursive descent parsing"
]
},
{
"q": "In 1 + 2 * 3, why is 2 * 3 evaluated first?",
"w": "Precedence decides grouping.",
"o": [
"* has higher precedence than +",
"It appears later",
"Multiplication is always left-associative"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Evaluating an AST is a recursive walk.",
"p": 1,
"c": "const ast = { op: \"+\", left: 1, right: { op: \"*\", left: 2, right: 3 } };\nconst ev = (n) => (typeof n === \"number\" ? n : n.op === \"+\" ? ev(n.left) + ev(n.right) : ev(n.left) * ev(n.right));\nconsole.log(ev(ast));",
"a": "7"
},
{
"q": "What does REPL stand for?",
"w": "Node and Python both have one.",
"o": [
"Read-eval-print loop",
"Run, execute, parse, lex",
"Recursive evaluation of parsed lines"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "console.log(\"x=1+2\".match(/\\w+|[=+]/g).length);",
"o": [
"5",
"3",
"6"
],
"a": "5",
"why": "x, =, 1, +, 2."
},
{
"c": "console.log([NaN].includes(NaN), [NaN].indexOf(NaN));",
"o": [
"true -1",
"true 0",
"false -1"
],
"a": "true -1",
"why": "includes uses SameValueZero."
},
{
"c": "const m = new Map([[\"a\", 1], [\"b\", 2], [\"c\", 3]]);\nm.get(\"a\"); m.delete(\"a\"); m.set(\"a\", 1);\nconsole.log([...m.keys()].join(\"\"));",
"o": [
"bca",
"abc",
"cab"
],
"a": "bca",
"why": "Re-inserting moves a key to the end."
},
{
"c": "const p = new Proxy({}, { get: () => 42 });\nconsole.log(p.anything + p.else);",
"o": [
"84",
"NaN",
"undefined"
],
"a": "84",
"why": "Every read returns 42."
},
{
"c": "const o = { [Symbol.toPrimitive]: (h) => (h === \"number\" ? 10 : \"ten\") };\nconsole.log(+o, `${o}`);",
"o": [
"10 ten",
"ten ten",
"10 10"
],
"a": "10 ten",
"why": "Unary + asks for the \"number\" hint."
},
{
"c": "let count = 0;\nconst once = (fn) => { let done = false; return () => { if (!done) { done = true; fn(); } }; };\nconst f = once(() => count++);\nf(); f(); f();\nconsole.log(count);",
"o": [
"1",
"3",
"0"
],
"a": "1",
"why": "A decorator limiting calls."
},
{
"c": "const states = { a: { on: { GO: \"b\" } }, b: {} };\nconst step = (s, e) => states[s].on?.[e] ?? s;\nconsole.log(step(step(\"a\", \"GO\"), \"GO\"));",
"o": [
"b",
"a",
"undefined"
],
"a": "b",
"why": "b has no transitions, so it stays."
},
{
"c": "console.log(new Uint8Array([256, 257])[1]);",
"o": [
"1",
"257",
"255"
],
"a": "1",
"why": "257 wraps to 1."
},
{
"c": "const safe = Object.create(null);\nconsole.log(\"toString\" in safe, \"toString\" in {});",
"o": [
"false true",
"true true",
"false false"
],
"a": "false true",
"why": "No prototype, no inherited keys."
},
{
"c": "console.log(-(2 ** 2), (-2) ** 2);",
"o": [
"-4 4",
"4 4",
"-4 -4"
],
"a": "-4 4",
"why": "JavaScript requires parentheses around a negative base."
}
],
"bugs": [
{
"c": "console.log([NaN, 1].indexOf(NaN) >= 0 ? \"has NaN\" : \"no NaN\");",
"o": "has NaN",
"tip": "indexOf uses ===, and NaN !== NaN.",
"fix": "console.log([NaN, 1].includes(NaN) ? \"has NaN\" : \"no NaN\");"
},
{
"c": "const cache = new Map();\nconst MAX = 2;\nfor (const k of [\"a\", \"b\", \"c\", \"d\"]) cache.set(k, true);\nconsole.log(cache.size);",
"o": "2",
"tip": "The cache never evicts anything.",
"fix": "const cache = new Map();\nconst MAX = 2;\nfor (const k of [\"a\", \"b\", \"c\", \"d\"]) {\n  cache.set(k, true);\n  if (cache.size > MAX) cache.delete(cache.keys().next().value);\n}\nconsole.log(cache.size);"
},
{
"c": "const log = [];\nconst p = new Proxy({}, { set(t, k, v) { log.push(k); t[k] = v; } });\ntry { (function () { \"use strict\"; p.a = 1; })(); console.log(log.join()); } catch (e) { console.log(e.name); }",
"o": "a",
"tip": "A set trap must report success.",
"fix": "const log = [];\nconst p = new Proxy({}, { set(t, k, v) { log.push(k); t[k] = v; return true; } });\ntry { (function () { \"use strict\"; p.a = 1; })(); console.log(log.join()); } catch (e) { console.log(e.name); }"
},
{
"c": "const listeners = [() => console.log(\"A\"), () => listeners.shift(), () => console.log(\"C\")];\nfor (const fn of listeners) fn();\nconsole.log(listeners.length);",
"o": "A\nC\n2",
"tip": "Removing a listener while iterating the array skips the next one.",
"fix": "const listeners = [() => console.log(\"A\"), () => listeners.shift(), () => console.log(\"C\")];\nfor (const fn of [...listeners]) fn();\nconsole.log(listeners.length);"
},
{
"c": "const wait = () => new Promise((r) => setTimeout(r, 5));\nlet stock = 1;\nasync function buy() { const s = stock; await wait(); if (s > 0) stock = s - 1; return s > 0; }\nconst results = await Promise.all([buy(), buy()]);\nconsole.log(results.filter(Boolean).length);",
"o": "1",
"tip": "Two buyers both read stock before either writes it. Serialise them.",
"fix": "const wait = () => new Promise((r) => setTimeout(r, 5));\nlet stock = 1;\nasync function buy() { const s = stock; await wait(); if (s > 0) stock = s - 1; return s > 0; }\nconst results = [await buy(), await buy()];\nconsole.log(results.filter(Boolean).length);"
},
{
"c": "const v = new DataView(new Uint8Array([0x80, 0x02]).buffer);\nconsole.log(v.getUint16(0));",
"o": "640",
"tip": "The format stores numbers little-endian.",
"fix": "const v = new DataView(new Uint8Array([0x80, 0x02]).buffer);\nconsole.log(v.getUint16(0, true));"
},
{
"c": "const merge = (t, s) => { for (const k in s) t[k] = s[k]; return t; };\nconst settings = merge(Object.create({ admin: true }), {});\nconsole.log(settings.admin === true ? \"leaked\" : \"clean\");",
"o": "clean",
"tip": "Start from an object with no inherited properties.",
"fix": "const merge = (t, s) => { for (const k in s) t[k] = s[k]; return t; };\nconst settings = merge({}, {});\nconsole.log(settings.admin === true ? \"leaked\" : \"clean\");"
},
{
"c": "const pow = (a, b) => a ** b;\nconst ops = [2, 3, 2];\nconsole.log(ops.reduce(pow));",
"o": "512",
"tip": "reduce groups from the left; exponentiation groups from the right.",
"fix": "const pow = (a, b) => a ** b;\nconst ops = [2, 3, 2];\nconsole.log(ops.reduceRight((acc, x) => x ** acc));"
}
]
});
