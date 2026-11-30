/* generated from course-src/typescript/l0.txt — edit the source, not this file */
LEVELS.push({
"n": 0,
"title": "Getting started with types",
"blurb": "What TypeScript adds to JavaScript and why teams use it: annotations, inference, reading type errors, arrays, tuples, object types, typed functions, any versus unknown, null safety and type erasure. Assumes you know basic JavaScript (the JavaScript course's Levels 0–1).",
"lessons": [
{
"t": "What TypeScript is",
"m": 12,
"b": "<p><strong>TypeScript</strong> is JavaScript with <strong>types</strong>. You write JavaScript as usual, plus notes about what kind of value each variable, parameter and return value holds. Before your code runs, the TypeScript <strong>compiler</strong> (<code>tsc</code>) checks that every use of every value matches those notes, then removes the notes and outputs plain JavaScript.</p>\n<pre><code>let age: number = 30;\nage = \"thirty\";   // error TS2322: Type 'string' is not assignable to type 'number'.</code></pre>\n<p>Why it's become the default for professional JavaScript (it overtook every other language on GitHub in 2025):</p>\n<ul><li><strong>Bugs caught before running</strong>: typos in property names, calling something that might be <code>undefined</code>, passing the wrong argument.</li><li><strong>Editor superpowers</strong>: autocomplete, inline documentation and safe renaming across a whole project, all powered by types.</li><li><strong>Code that documents itself</strong>: a function's signature tells you what it needs and returns.</li></ul>\n<p>Every JavaScript program is almost a TypeScript program already: TypeScript is a <em>superset</em>. In this app, Run first type-checks your code in <strong>strict mode</strong> (the professional default), and only runs it if there are no type errors.</p>",
"ex": "const name: string = \"Nigel\";\nconst sessionsThisWeek: number = 4;\nconsole.log(`${name} trained ${sessionsThisWeek} times this week.`);",
"task": "<p>Declare a constant <code>language</code> with the type annotation <code>string</code> and the value <code>\"TypeScript\"</code>, then print exactly: <code>I am learning TypeScript</code> using it.</p>",
"st": "// Declare language with a type annotation, then print the sentence.",
"ck": "assert(/const\\s+language\\s*:\\s*string\\s*=/.test(tsSrc), \"Declare it with an annotation: const language: string = \\\"TypeScript\\\";\");\nassert(out.trim() === \"I am learning TypeScript\", \"Print exactly: I am learning TypeScript\");\nassert(/language/.test(tsSrc.split(\"\\n\").filter((l) => /console\\.log/.test(l)).join(\"\")), \"Use the language constant in the printed sentence.\");",
"h": "const language: string = \"TypeScript\"; then console.log(`I am learning ${language}`);",
"s": "const language: string = \"TypeScript\";\nconsole.log(`I am learning ${language}`);",
"deeper": "<p>TypeScript was created at Microsoft by Anders Hejlsberg (who also designed C# and Turbo Pascal) and released in 2012. It's open source, and its compiler is written in TypeScript. TypeScript 7 is a rewrite of the compiler in Go, roughly ten times faster, with the same language.</p>\n<p>The browser never sees TypeScript: build tools (tsc, Vite, esbuild) turn it into JavaScript. Node.js can now run <code>.ts</code> files directly by stripping types, but stripping is not checking: you still run <code>tsc</code> to find errors.</p>\n<p>Static typing is a trade-off: a little more to write in exchange for errors found at your desk instead of by users. Large studies of open-source bugs (Gao, Bird and Barr, 2017) estimated about 15% of public JavaScript bugs would have been caught by a type checker.</p>",
"terms": [
[
"TypeScript",
"JavaScript plus a static type system, compiled to JavaScript."
],
[
"type annotation",
"A note like : number saying what type a value has."
],
[
"compiler (tsc)",
"The tool that type-checks TypeScript and outputs JavaScript."
],
[
"superset",
"A language that includes all of another language and adds more."
],
[
"strict mode",
"The compiler setting that enables TypeScript's full safety checks."
]
],
"mistakes": [
"Thinking TypeScript runs in the browser directly (it's compiled to JavaScript first).",
"Assuming code that runs is type-correct: running tools often only strip types.",
"Treating TypeScript as a different language: it's JavaScript with types on top."
],
"recap": [
"TypeScript = JavaScript + types, checked before running.",
"Annotations use a colon: let x: number.",
"The compiler removes the types and outputs JavaScript.",
"Strict mode is the professional default."
],
"qs": [
{
"q": "What does the TypeScript compiler output?",
"w": "Types are removed; browsers and Node run the JavaScript.",
"o": [
"JavaScript",
"Machine code",
"Python"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "A string can't go into a number variable.",
"tc": 1,
"c": "let score: number = 10;\nscore = \"ten\";",
"a": "no"
},
{
"q": "Does this compile?",
"w": "All numbers, whole or decimal, are number.",
"tc": 1,
"c": "let score: number = 10;\nscore = 12.5;",
"a": "yes"
},
{
"q": "Which character introduces a type annotation?",
"w": "let age: number.",
"a": [
":",
"colon"
]
},
{
"q": "Who created TypeScript?",
"w": "Released in 2012.",
"o": [
"Microsoft (Anders Hejlsberg)",
"Google",
"Mozilla"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Types don't change how JavaScript runs.",
"p": 1,
"c": "const city: string = \"Oakland\";\nconsole.log(city.length);",
"a": "7"
}
]
},
{
"t": "Basic types and annotations",
"m": 14,
"b": "<p>The everyday <strong>primitive types</strong> match JavaScript's values:</p>\n<table><tr><th>Type</th><th>Values</th></tr>\n<tr><td><code>string</code></td><td><code>\"hi\"</code>, <code>'x'</code>, <code>`template`</code></td></tr>\n<tr><td><code>number</code></td><td><code>42</code>, <code>3.14</code>, <code>-1</code>, <code>NaN</code> (integers and decimals are the same type)</td></tr>\n<tr><td><code>boolean</code></td><td><code>true</code>, <code>false</code></td></tr>\n<tr><td><code>bigint</code></td><td><code>100n</code></td></tr>\n<tr><td><code>null</code>, <code>undefined</code></td><td>the \"no value\" values</td></tr></table>\n<p>Type names are lowercase. (<code>String</code> and <code>Number</code> with capitals are JavaScript's wrapper objects; don't use them as types.)</p>\n<p>An annotation goes after the name: <code>let count: number = 0;</code>. The compiler then checks every assignment and every use: you can't call <code>.toUpperCase()</code> on a number, or add a property that doesn't exist.</p>",
"ex": "let reps: number = 8;\nconst exercise: string = \"Bench press\";\nlet completed: boolean = false;\n\nreps = reps + 2;\ncompleted = true;\nconsole.log(exercise.toUpperCase(), reps, completed);",
"task": "<p>Declare three annotated variables: <code>product</code> (a <code>string</code>, <code>\"Protein bar\"</code>), <code>price</code> (a <code>number</code>, <code>2.49</code>) and <code>inStock</code> (a <code>boolean</code>, <code>true</code>). Then print <code>Protein bar: $2.49 (in stock: true)</code> using them.</p>",
"st": "// Declare product, price and inStock with annotations.",
"ck": "assert(/\\bproduct\\s*:\\s*string\\b/.test(tsSrc) && /\\bprice\\s*:\\s*number\\b/.test(tsSrc) && /\\binStock\\s*:\\s*boolean\\b/.test(tsSrc), \"Annotate product: string, price: number and inStock: boolean.\");\nassert(types.product === \"string\" && types.price === \"number\" && types.inStock === \"boolean\", \"Check the types of the three variables.\");\nassert(out.trim() === \"Protein bar: $2.49 (in stock: true)\", \"Print exactly: Protein bar: $2.49 (in stock: true)\");",
"h": "const product: string = \"Protein bar\"; const price: number = 2.49; const inStock: boolean = true; then a template literal.",
"s": "const product: string = \"Protein bar\";\nconst price: number = 2.49;\nconst inStock: boolean = true;\nconsole.log(`${product}: $${price} (in stock: ${inStock})`);",
"deeper": "<p>Why one <code>number</code> type? JavaScript stores all numbers as 64-bit floating point, so TypeScript mirrors that. Whole numbers are exact up to 2<sup>53</sup> − 1 (<code>Number.MAX_SAFE_INTEGER</code>); beyond that, use <code>bigint</code>.</p>\n<p>There's also <code>symbol</code> (unique identifiers) and, more rarely used at this stage, <code>object</code> (any non-primitive).</p>\n<p>Prices in real apps are usually stored as whole cents (<code>249</code>) to avoid floating-point surprises like <code>0.1 + 0.2</code> giving <code>0.30000000000000004</code>.</p>",
"terms": [
[
"primitive type",
"A basic type: string, number, boolean, bigint, symbol, null or undefined."
],
[
"string",
"The type of text values."
],
[
"number",
"The type of all numbers, whole or decimal."
],
[
"boolean",
"The type of true and false."
]
],
"mistakes": [
"Writing String or Number (capitalised) as types.",
"Expecting separate int and float types.",
"Annotating with the wrong type and fighting the errors instead of fixing the annotation."
],
"recap": [
"string, number, boolean, bigint, null, undefined.",
"Annotate with name: type.",
"Lowercase type names.",
"The compiler checks every use."
],
"qs": [
{
"q": "What's the type of 3.5 in TypeScript?",
"w": "No separate float type.",
"a": "number"
},
{
"q": "Does this compile?",
"w": "Numbers don't have toUpperCase.",
"tc": 1,
"c": "const n: number = 5;\nconsole.log(n.toUpperCase());",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "1 is a number, not a boolean.",
"tc": 1,
"c": "let flag: boolean = true;\nflag = 1;",
"a": "no"
},
{
"q": "Which type annotation is correct?",
"w": "Lowercase, after a colon.",
"o": [
"let title: string = \"Hi\";",
"let title: String = \"Hi\";",
"let title = string \"Hi\";"
],
"a": 0
},
{
"q": "What's printed?",
"w": "bigint is its own primitive.",
"p": 1,
"c": "const big: bigint = 9007199254740993n;\nconsole.log(typeof big);",
"a": "bigint"
},
{
"q": "What's the type error code for \"Type 'string' is not assignable to type 'number'\"?",
"w": "TS2322 is the most common error you'll see.",
"tc": 1,
"c": "const n: number = \"1\";",
"a": "TS2322"
}
]
},
{
"t": "Type inference",
"m": 14,
"b": "<p>You don't have to annotate everything. When a variable has an initial value, TypeScript <strong>infers</strong> its type:</p>\n<pre><code>let count = 0;        // number\ncount = \"five\";       // error: still a number</code></pre>\n<p><code>let</code> and <code>const</code> infer differently. A <code>const</code> can never change, so it gets the most precise type, a <strong>literal type</strong>:</p>\n<pre><code>let mood = \"happy\";    // string\nconst day = \"Monday\";  // \"Monday\" (only that exact string)</code></pre>\n<p>Inference also works for expressions, arrays and return values. The professional style: let inference do the work for local variables, and write annotations where they add clarity or safety, especially function parameters (which can't be inferred) and the boundaries of your code.</p>\n<p>A variable declared with no value and no annotation becomes <code>any</code> in loose code; in strict mode TypeScript tracks its assignments, but annotating is clearer: <code>let total: number;</code>.</p>",
"ex": "let steps = 8000;\nconst goal = 10000;\nconst ratio = steps / goal;\nconst label = ratio >= 1 ? \"Goal met\" : \"Keep going\";\nconst days = [\"Mon\", \"Tue\", \"Wed\"];\nconsole.log(label, ratio, days.length);",
"task": "<p>Write code where inference gives these exact types (don't write any annotations): <code>total</code> is <code>number</code> (start at <code>0</code> and add <code>250</code> to it), <code>unit</code> is the literal type <code>\"kcal\"</code>, and <code>meals</code> is <code>string[]</code> (an array of three meal names). Print <code>250 kcal over 3 meals</code>.</p>",
"st": "// No type annotations in this task: let TypeScript infer.",
"ck": "assert(!/:\\s*(number|string|\"kcal\")\\b/.test(tsSrc.replace(/`[^`]*`/g, \"\")), \"Don't write any annotations here: let TypeScript infer.\");\nassert(types.total === \"number\", \"total should be inferred as number (use let total = 0; then total += 250;). It's \" + types.total + \".\");\nassert(types.unit === '\"kcal\"', \"unit should have the literal type \\\"kcal\\\": use const. It's \" + types.unit + \".\");\nassert(types.meals === \"string[]\", \"meals should be inferred as string[]. It's \" + types.meals + \".\");\nassert(out.trim() === \"250 kcal over 3 meals\", \"Print exactly: 250 kcal over 3 meals\");",
"h": "let total = 0; total += 250; const unit = \"kcal\"; const meals = [\"oats\", \"chicken bowl\", \"salmon\"];",
"s": "let total = 0;\ntotal += 250;\nconst unit = \"kcal\";\nconst meals = [\"oats\", \"chicken bowl\", \"salmon\"];\nconsole.log(`${total} ${unit} over ${meals.length} meals`);",
"deeper": "<p>Arrays declared with <code>const</code> still infer <code>string[]</code>, not a fixed list, because the array's <em>contents</em> can change (push, pop). To freeze the exact values, add <code>as const</code>: <code>const days = [\"Mon\", \"Tue\"] as const</code> gives <code>readonly [\"Mon\", \"Tue\"]</code> (Level 3).</p>\n<p>Inference flows in two directions: from values to variables (above), and <em>contextually</em> from where a value is used to the value itself: in <code>[1, 2].map(n =&gt; n * 2)</code>, <code>n</code> is inferred as number from the array.</p>\n<p>In VS Code, hover over any name to see its inferred type: the fastest way to learn what TypeScript thinks.</p>",
"terms": [
[
"type inference",
"TypeScript working out a type from a value."
],
[
"literal type",
"A type of exactly one value, like \"Monday\" or 42."
],
[
"widening",
"let turning a literal into its general type (string)."
],
[
"contextual typing",
"Inferring a type from where a value is used."
]
],
"mistakes": [
"Annotating every variable, adding noise.",
"Expecting let to keep a literal type.",
"Leaving parameters unannotated (they become implicit any errors in strict mode)."
],
"recap": [
"Values infer their types.",
"const keeps literal types; let widens.",
"Annotate parameters and boundaries.",
"Hover to see inferred types."
],
"qs": [
{
"q": "What type is inferred for x?",
"w": "let widens to number.",
"c": "let x = 3;",
"a": "number"
},
{
"q": "What type is inferred for y?",
"w": "const keeps the literal type.",
"c": "const y = 3;",
"a": "3"
},
{
"q": "Does this compile?",
"w": "level was inferred as number.",
"tc": 1,
"c": "let level = 1;\nlevel = \"two\";",
"a": "no"
},
{
"q": "What type is inferred for list?",
"w": "The array can still change.",
"c": "const list = [1, 2, 3];",
"o": [
"number[]",
"[1, 2, 3]",
"readonly number[]"
],
"a": 0
},
{
"q": "What's printed?",
"w": "best is inferred as number.",
"p": 1,
"c": "const scores = [7, 9, 10];\nconst best = Math.max(...scores);\nconsole.log(best);",
"a": "10"
},
{
"q": "Which needs an annotation in strict mode?",
"w": "Parameters can't be inferred from nothing.",
"o": [
"A function parameter",
"A const with a value",
"A let with a value"
],
"a": 0
}
]
},
{
"t": "Reading type errors",
"m": 14,
"exErr": true,
"b": "<p>Type errors are the compiler <em>helping</em> you. Each has a code and a message describing the mismatch:</p>\n<pre><code>main.ts(3,7): error TS2322: Type 'string' is not assignable to type 'number'.</code></pre>\n<ul><li>The location: file, line, column.</li><li>The code (<code>TS2322</code>), searchable online.</li><li>The message: usually \"Type A is not assignable to type B\": you gave an A where a B was expected.</li></ul>\n<p>The ones you'll meet most:</p>\n<table><tr><td><code>TS2322</code></td><td>Type X is not assignable to type Y</td></tr><tr><td><code>TS2345</code></td><td>Argument of type X is not assignable to parameter of type Y</td></tr><tr><td><code>TS2339</code></td><td>Property 'p' does not exist on type T (often a typo)</td></tr><tr><td><code>TS2304</code></td><td>Cannot find name 'x'</td></tr><tr><td><code>TS7006</code></td><td>Parameter 'x' implicitly has an 'any' type</td></tr><tr><td><code>TS18047</code>/<code>TS18048</code></td><td>'x' is possibly 'null' / 'undefined'</td></tr><tr><td><code>TS2554</code></td><td>Expected N arguments, but got M</td></tr></table>\n<p>Fix the first error first; later ones are often consequences of it. And fix the <em>cause</em>, not the symptom: changing a type to <code>any</code> to silence an error just hides the bug.</p>",
"ex": "const user = { name: \"Ada\", email: \"ada@example.com\" };\nconsole.log(user.emial);",
"task": "<p>This program has three type errors (run it to see the first). Fix them all so it prints <code>Ada has 3 workouts, 135 minutes total</code>. Don't use <code>any</code>.</p>",
"st": "const athlete = { name: \"Ada\", workouts: [45, 50, 40] };\nconst total: string = athlete.workouts.reduce((sum, m) => sum + m, 0);\nconst count: number = athlete.workout.length;\nconsole.log(`${athlete.nam} has ${count} workouts, ${total} minutes total`);",
"ck": "assert(!/\\bany\\b/.test(tsSrc), \"Don't use any: fix the real problems.\");\nassert(out.trim() === \"Ada has 3 workouts, 135 minutes total\", \"Print: Ada has 3 workouts, 135 minutes total\");",
"h": "total is a number, not a string; the property is workouts (with an s); and nam should be name.",
"s": "const athlete = { name: \"Ada\", workouts: [45, 50, 40] };\nconst total: number = athlete.workouts.reduce((sum, m) => sum + m, 0);\nconst count: number = athlete.workouts.length;\nconsole.log(`${athlete.name} has ${count} workouts, ${total} minutes total`);",
"deeper": "<p>Long messages are nested: TypeScript explains the outer mismatch, then indents the reason (\"Types of property 'age' are incompatible. Type 'string' is not assignable to type 'number'\"). Read the <em>last</em> indented line first: it's usually the real cause.</p>\n<p>VS Code shows errors as red squiggles and lists them in the Problems panel (⇧⌘M). The \"Pretty TypeScript Errors\" extension formats long messages readably.</p>\n<p><code>// @ts-expect-error</code> on the line above an expected error suppresses it and itself errors if the line becomes valid, useful in tests. <code>// @ts-ignore</code> silences anything forever: avoid it.</p>",
"terms": [
[
"type error",
"A mismatch the compiler finds between a value and its expected type."
],
[
"TS2322",
"\"Type X is not assignable to type Y\"."
],
[
"TS2339",
"\"Property does not exist on type\": often a typo."
],
[
"assignable",
"Acceptable where a given type is expected."
]
],
"mistakes": [
"Silencing errors with any or @ts-ignore instead of fixing them.",
"Fixing later errors before the first one.",
"Ignoring property-name typos (TypeScript is telling you the truth)."
],
"recap": [
"Errors have a location, a code and a message.",
"\"A is not assignable to B\": you gave A, B was expected.",
"Fix the first error first.",
"Fix causes, don't silence symptoms."
],
"qs": [
{
"q": "What does TS2339 usually mean?",
"w": "Property 'x' does not exist on type T.",
"o": [
"A property name doesn't exist on that type (often a typo)",
"A missing semicolon",
"An infinite loop"
],
"a": 0
},
{
"q": "What's the first error code here?",
"w": "TS2551 is TS2339 with a \"Did you mean 'first'?\" suggestion.",
"tc": 1,
"c": "const p = { first: \"Ada\" };\nconsole.log(p.frist);",
"a": "TS2551"
},
{
"q": "What's the error code?",
"w": "Argument of type 'string' is not assignable to parameter of type 'number'.",
"tc": 1,
"c": "function double(n: number) { return n * 2; }\ndouble(\"4\");",
"a": "TS2345"
},
{
"q": "What's the error code?",
"w": "Expected 1 arguments, but got 0.",
"tc": 1,
"c": "function greet(name: string) { return \"Hi \" + name; }\ngreet();",
"a": "TS2554"
},
{
"q": "In \"Type 'string' is not assignable to type 'number'\", which type did you provide?",
"w": "You gave a string where a number was expected.",
"o": [
"string",
"number"
],
"a": 0
},
{
"q": "Which suppression comment errors if the line no longer has an error?",
"w": "Safer than @ts-ignore.",
"a": [
"// @ts-expect-error",
"@ts-expect-error"
]
}
]
},
{
"t": "Arrays and tuples",
"m": 14,
"b": "<p>An array type is written <code>T[]</code> (or <code>Array&lt;T&gt;</code>): every element has type T.</p>\n<pre><code>const weights: number[] = [135, 155, 185];\nconst names: Array&lt;string&gt; = [\"Ada\", \"Linus\"];\nweights.push(\"200\");   // error: string isn't number</code></pre>\n<p>Arrays of mixed types use a union (next level): <code>(string | number)[]</code>.</p>\n<p>A <strong>tuple</strong> is a fixed-length array where each position has its own type, great for pairs and small records:</p>\n<pre><code>const set: [string, number] = [\"Squat\", 5];   // exercise, reps\nconst [move, reps] = set;                     // move: string, reps: number</code></pre>\n<p>Tuple elements can be <em>labelled</em> for readability (<code>[exercise: string, reps: number]</code>) or optional (<code>[number, number?]</code>). Methods like <code>map</code>, <code>filter</code> and <code>reduce</code> are fully typed: the callback's parameter types come from the array.</p>",
"ex": "const lifts: [exercise: string, weight: number][] = [[\"Squat\", 185], [\"Bench\", 135], [\"Deadlift\", 225]];\nconst heavy = lifts.filter(([, w]) => w >= 150).map(([name]) => name);\nconst total = lifts.reduce((sum, [, w]) => sum + w, 0);\nconsole.log(heavy, total);",
"task": "<p>Declare <code>pantry</code> with the explicit type <code>[item: string, grams: number][]</code> containing <code>[\"rice\", 900]</code>, <code>[\"oats\", 450]</code> and <code>[\"lentils\", 0]</code>. Then compute <code>outOfStock</code> (a <code>string[]</code> of items with 0 grams) and print it, so the output is <code>[ 'lentils' ]</code>.</p>",
"st": "// pantry: a list of [item, grams] tuples",
"ck": "assert(/pantry\\s*:\\s*\\[\\s*item\\s*:\\s*string\\s*,\\s*grams\\s*:\\s*number\\s*\\]\\s*\\[\\]/.test(tsSrc), \"Annotate pantry as [item: string, grams: number][].\");\nassert(types.outOfStock === \"string[]\", \"outOfStock should be a string[]. It's \" + types.outOfStock + \".\");\nassert(out.trim() === \"[ 'lentils' ]\", \"Print the out-of-stock array: [ 'lentils' ]\");",
"h": "const outOfStock = pantry.filter(([, g]) => g === 0).map(([item]) => item);",
"s": "const pantry: [item: string, grams: number][] = [[\"rice\", 900], [\"oats\", 450], [\"lentils\", 0]];\nconst outOfStock = pantry.filter(([, grams]) => grams === 0).map(([item]) => item);\nconsole.log(outOfStock);",
"deeper": "<p>By default, reading <code>arr[10]</code> on a <code>number[]</code> gives type <code>number</code>, even though at run time it may be <code>undefined</code>. The stricter flag <code>noUncheckedIndexedAccess</code> makes index reads <code>T | undefined</code>, forcing you to handle missing elements (Level 7).</p>\n<p>Tuples are how React's <code>useState</code> returns <code>[value, setValue]</code> with two different types, and how functions return several values without an object.</p>\n<p><code>readonly string[]</code> (or <code>ReadonlyArray&lt;string&gt;</code>) forbids push, pop and index assignment, useful for parameters you promise not to change.</p>",
"terms": [
[
"array type",
"T[] or Array<T>: any number of elements of type T."
],
[
"tuple",
"A fixed-length array type with a type per position."
],
[
"labelled tuple",
"A tuple whose positions have names, for readability."
],
[
"readonly array",
"An array type without mutating methods."
]
],
"mistakes": [
"Using a tuple where an object with named properties would be clearer.",
"Assuming arr[i] can't be undefined.",
"Pushing values of the wrong type into a typed array."
],
"recap": [
"T[] or Array<T>.",
"Tuples: [string, number], optionally labelled.",
"Array methods are fully typed.",
"readonly arrays prevent mutation."
],
"qs": [
{
"q": "Does this compile?",
"w": "\"3\" is a string.",
"tc": 1,
"c": "const ids: number[] = [1, 2];\nids.push(\"3\");",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "A two-element tuple can't hold three.",
"tc": 1,
"c": "const pair: [string, number] = [\"a\", 1, 2];",
"a": "no"
},
{
"q": "What's printed?",
"w": "3-4-5 triangle.",
"p": 1,
"c": "const point: [number, number] = [3, 4];\nconst [x, y] = point;\nconsole.log(Math.hypot(x, y));",
"a": "5"
},
{
"q": "Which is another way to write string[]?",
"w": "The generic form.",
"o": [
"Array<string>",
"Array(string)",
"string{}"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "readonly arrays have no push.",
"tc": 1,
"c": "const days: readonly string[] = [\"Mon\"];\ndays.push(\"Tue\");",
"a": "no"
},
{
"q": "What's printed?",
"w": "r is inferred as number.",
"p": 1,
"c": "const reps: number[] = [5, 5, 3];\nconsole.log(reps.map((r) => r * 2).join(\",\"));",
"a": "10,10,6"
}
]
},
{
"t": "Object types",
"m": 16,
"b": "<p>Object types list properties and their types:</p>\n<pre><code>const meal: { name: string; calories: number; vegetarian: boolean } = {\n  name: \"Burrito bowl\", calories: 650, vegetarian: false,\n};</code></pre>\n<p>TypeScript checks objects in both directions:</p>\n<ul><li>Missing required properties are errors.</li><li>Reading a property that doesn't exist is an error (TS2339).</li><li>An object <em>literal</em> with extra properties is an error (\"excess property check\"), which catches typos like <code>calroies</code>.</li></ul>\n<p><strong>Optional</strong> properties use <code>?</code>: <code>{ name: string; notes?: string }</code>. Their type includes <code>undefined</code>, so you must check before using them. <strong>readonly</strong> properties can't be reassigned.</p>\n<p>Writing the same object type repeatedly is tedious; next level you'll name them with <code>type</code> and <code>interface</code>.</p>",
"ex": "const workout: { name: string; minutes: number; notes?: string; readonly date: string } = {\n  name: \"Leg day\",\n  minutes: 55,\n  date: \"2026-11-29\",\n};\nconsole.log(workout.name, workout.minutes, workout.notes ?? \"(no notes)\");\nworkout.minutes += 5;\nconsole.log(workout.minutes);",
"task": "<p>Declare <code>item</code> with the inline type <code>{ sku: string; name: string; qty: number; price: number; discount?: number }</code> and values <code>sku: \"PB-12\"</code>, <code>name: \"Peanut butter\"</code>, <code>qty: 3</code>, <code>price: 4.5</code> (no discount). Print the line total, applying the discount only if present: <code>Peanut butter x3 = 13.5</code>.</p>",
"st": "// Declare item with an inline object type.",
"ck": "assert(/item\\s*:\\s*\\{[^}]*sku\\s*:\\s*string[^}]*discount\\s*\\?\\s*:\\s*number[^}]*\\}/.test(tsSrc), \"Annotate item with the inline type, including discount?: number.\");\nassert(out.trim() === \"Peanut butter x3 = 13.5\", \"Print exactly: Peanut butter x3 = 13.5\");\nassert(/item\\.discount/.test(tsSrc), \"Use item.discount in the calculation (it's optional, so handle undefined).\");",
"h": "const total = item.qty * item.price * (1 - (item.discount ?? 0));",
"s": "const item: { sku: string; name: string; qty: number; price: number; discount?: number } = {\n  sku: \"PB-12\",\n  name: \"Peanut butter\",\n  qty: 3,\n  price: 4.5,\n};\nconst total = item.qty * item.price * (1 - (item.discount ?? 0));\nconsole.log(`${item.name} x${item.qty} = ${total}`);",
"deeper": "<p>TypeScript's object types are <strong>structural</strong>: any object with the right shape fits, whatever it's called or where it came from. That matches how JavaScript code actually works (duck typing) and differs from Java or C#, where a class must explicitly declare it implements an interface.</p>\n<p>The excess-property check only applies to fresh object literals. Assigning a variable that has extra properties is allowed, because the shape is still compatible; that's a deliberate trade-off.</p>\n<p>Property separators can be <code>;</code> or <code>,</code>; semicolons are the convention.</p>",
"terms": [
[
"object type",
"A type listing property names and their types."
],
[
"optional property",
"A property marked ? that may be missing."
],
[
"readonly property",
"A property that can't be reassigned."
],
[
"excess property check",
"An error for unknown properties in an object literal."
],
[
"structural typing",
"Compatibility based on shape, not names."
]
],
"mistakes": [
"Using an optional property without checking for undefined.",
"Typos in property names inside object literals.",
"Expecting readonly to make nested objects immutable (it's shallow)."
],
"recap": [
"{ name: string; age: number }.",
"? for optional; readonly for fixed.",
"Missing, unknown and misspelled properties are errors.",
"Shapes matter, not names."
],
"qs": [
{
"q": "Does this compile?",
"w": "age is required.",
"tc": 1,
"c": "const u: { name: string; age: number } = { name: \"Ada\" };",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "Excess property check on an object literal.",
"tc": 1,
"c": "const u: { name: string } = { name: \"Ada\", agee: 3 };",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Not a fresh literal: the shape is compatible.",
"tc": 1,
"c": "const extra = { name: \"Ada\", age: 3 };\nconst u: { name: string } = extra;",
"a": "yes"
},
{
"q": "What's printed?",
"w": "nick is undefined.",
"p": 1,
"c": "const p: { name: string; nick?: string } = { name: \"Grace\" };\nconsole.log(p.nick ?? p.name);",
"a": "Grace"
},
{
"q": "Does this compile?",
"w": "readonly properties can't be reassigned.",
"tc": 1,
"c": "const c: { readonly id: number } = { id: 1 };\nc.id = 2;",
"a": "no"
},
{
"q": "What kind of typing compares objects by their shape?",
"w": "TypeScript is structural.",
"o": [
"Structural typing",
"Nominal typing",
"Dynamic typing"
],
"a": 0
}
]
},
{
"t": "Typed functions",
"m": 16,
"b": "<p>Functions are where types pay off most. Annotate each <strong>parameter</strong>, and optionally the <strong>return type</strong> after the parameter list:</p>\n<pre><code>function calories(protein: number, carbs: number, fat: number): number {\n  return protein * 4 + carbs * 4 + fat * 9;\n}\nconst shout = (text: string): string =&gt; text.toUpperCase() + \"!\";</code></pre>\n<ul><li>Callers must pass the right number and types of arguments (TS2554, TS2345).</li><li>Return types are inferred, but writing them documents intent and catches mistakes inside the function (for example a branch that forgets to return).</li><li>Optional parameters use <code>?</code> and must come last: <code>(name: string, title?: string)</code>. Default values infer the type: <code>(reps = 10)</code>.</li><li><code>void</code> means \"returns nothing useful\": <code>function log(msg: string): void</code>.</li></ul>",
"ex": "function pace(distanceKm: number, minutes: number): string {\n  const perKm = minutes / distanceKm;\n  const m = Math.floor(perKm);\n  const s = Math.round((perKm - m) * 60);\n  return `${m}:${String(s).padStart(2, \"0\")} per km`;\n}\nfunction greet(name: string, title?: string): void {\n  console.log(`Hi ${title ? title + \" \" : \"\"}${name}`);\n}\nconsole.log(pace(5, 27.5));\ngreet(\"Ada\");\ngreet(\"Hopper\", \"Admiral\");",
"task": "<p>Write a function <code>proteinTarget(weightLb: number, gramsPerLb: number = 0.8): number</code> that returns the daily protein target rounded to the nearest gram (use <code>Math.round</code>). Annotate the parameter and return types. Print <code>proteinTarget(180)</code> and <code>proteinTarget(180, 1)</code>, giving <code>144</code> and <code>180</code>.</p>",
"st": "// function proteinTarget(...)",
"ck": "assert(/function\\s+proteinTarget\\s*\\(\\s*weightLb\\s*:\\s*number\\s*,\\s*gramsPerLb\\s*(:\\s*number\\s*)?=\\s*0\\.8\\s*\\)\\s*:\\s*number/.test(tsSrc), \"Declare function proteinTarget(weightLb: number, gramsPerLb: number = 0.8): number\");\nassert(types.proteinTarget === \"(weightLb: number, gramsPerLb?: number) => number\", \"Check the signature: \" + types.proteinTarget);\nassert(out.trim() === \"144\\n180\", \"Print proteinTarget(180) and proteinTarget(180, 1): 144 then 180.\");",
"h": "return Math.round(weightLb * gramsPerLb);",
"s": "function proteinTarget(weightLb: number, gramsPerLb: number = 0.8): number {\n  return Math.round(weightLb * gramsPerLb);\n}\nconsole.log(proteinTarget(180));\nconsole.log(proteinTarget(180, 1));",
"deeper": "<p>Notice how a default value makes the parameter optional in the function's type: <code>(weightLb: number, gramsPerLb?: number) =&gt; number</code>. That arrow-like notation is a <strong>function type</strong>, which you'll use to type callbacks.</p>\n<p>Should you write return types? Many teams annotate exported functions (public API, faster compile in big projects, clearer errors) and let small internal helpers infer. The <code>@typescript-eslint/explicit-module-boundary-types</code> lint rule enforces the first half.</p>\n<p>A function that never returns (always throws, or loops forever) has return type <code>never</code>.</p>",
"terms": [
[
"parameter annotation",
"A type on a function parameter."
],
[
"return type",
"The type a function returns, written after the parameters."
],
[
"optional parameter",
"A parameter marked ? that may be omitted."
],
[
"void",
"A return type meaning nothing useful is returned."
],
[
"function type",
"A type like (a: number) => string."
]
],
"mistakes": [
"Leaving parameters unannotated (implicit any, error TS7006 in strict mode).",
"Putting optional parameters before required ones.",
"Forgetting a return in one branch of a function that promises a value."
],
"recap": [
"Annotate every parameter.",
"Return types: inferred, but worth writing on public functions.",
"? and defaults make parameters optional.",
"void for functions that return nothing."
],
"qs": [
{
"q": "Does this compile?",
"w": "Implicit any parameters are errors in strict mode.",
"tc": 1,
"c": "function add(a, b) { return a + b; }",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "What's the error code?",
"w": "Parameter 'a' implicitly has an 'any' type.",
"tc": 1,
"c": "function add(a, b) { return a + b; }",
"a": "TS7006"
},
{
"q": "Does this compile?",
"w": "Zero falls through without returning a string.",
"tc": 1,
"c": "function sign(n: number): string {\n  if (n > 0) return \"positive\";\n  if (n < 0) return \"negative\";\n}",
"a": "no"
},
{
"q": "What's printed?",
"w": "h defaults to w.",
"p": 1,
"c": "const area = (w: number, h: number = w): number => w * h;\nconsole.log(area(4));",
"a": "16"
},
{
"q": "Which return type fits a function that only logs?",
"w": "Nothing useful is returned.",
"o": [
"void",
"null",
"undefined[]"
],
"a": 0
},
{
"q": "What's printed?",
"w": "last is undefined.",
"p": 1,
"c": "function initials(first: string, last?: string): string {\n  return first[0] + (last ? last[0] : \"\");\n}\nconsole.log(initials(\"Nigel\"));",
"a": "N"
}
]
},
{
"t": "any, unknown and strict mode",
"m": 14,
"b": "<p><code>any</code> switches type checking off for a value: anything goes, nothing is checked, and errors spread silently to everything it touches.</p>\n<pre><code>let data: any = JSON.parse('{\"n\": 1}');\ndata.foo.bar();   // compiles, crashes at run time</code></pre>\n<p><code>unknown</code> is the safe alternative: it can hold anything, but you can't use it until you <strong>narrow</strong> it (check what it is):</p>\n<pre><code>let input: unknown = JSON.parse(text);\nif (typeof input === \"number\") console.log(input.toFixed(2));  // OK inside the check</code></pre>\n<p>Use <code>unknown</code> for values from outside your program (JSON, user input, network, <code>catch</code> errors). Avoid <code>any</code>; when you meet it in other people's code, treat it as a hole in the type system.</p>\n<p><strong>Strict mode</strong> (<code>\"strict\": true</code> in tsconfig, on by default in TypeScript 6) bundles the important checks: <code>noImplicitAny</code>, <code>strictNullChecks</code>, <code>strictFunctionTypes</code>, <code>useUnknownInCatchVariables</code> and more. Every lesson here uses it.</p>",
"ex": "function describe(value: unknown): string {\n  if (typeof value === \"string\") return `text of length ${value.length}`;\n  if (typeof value === \"number\") return `number ${value.toFixed(1)}`;\n  if (Array.isArray(value)) return `list of ${value.length}`;\n  return \"something else\";\n}\nconsole.log(describe(\"hello\"));\nconsole.log(describe(3));\nconsole.log(describe([1, 2]));\nconsole.log(describe(null));",
"task": "<p>The parsed JSON is typed <code>unknown</code>. Without changing that type or using <code>any</code> or <code>as</code>, print the number doubled if it is a number, otherwise print <code>not a number</code>. With the given input, the output is <code>84</code>.</p>",
"st": "const parsed: unknown = JSON.parse(\"42\");\nconsole.log(parsed * 2);",
"ck": "assert(/parsed\\s*:\\s*unknown/.test(tsSrc), \"Keep parsed typed as unknown.\");\nassert(!/\\bany\\b/.test(tsSrc) && !/\\bas\\s+number\\b/.test(tsSrc), \"Don't use any or a type assertion: narrow with typeof.\");\nassert(/typeof\\s+parsed\\s*===?\\s*\"number\"/.test(tsSrc), \"Narrow with typeof parsed === \\\"number\\\".\");\nassert(out.trim() === \"84\", \"Print 84.\");",
"h": "if (typeof parsed === \"number\") console.log(parsed * 2); else console.log(\"not a number\");",
"s": "const parsed: unknown = JSON.parse(\"42\");\nif (typeof parsed === \"number\") {\n  console.log(parsed * 2);\n} else {\n  console.log(\"not a number\");\n}",
"deeper": "<p><code>JSON.parse</code> actually returns <code>any</code> in TypeScript's built-in types (a historical choice). Annotating the result as <code>unknown</code> immediately is a good habit; in Level 6 you'll validate parsed data properly.</p>\n<p><code>any</code> is \"bivariant chaos\": it's assignable to everything and everything is assignable to it. <code>unknown</code> accepts everything but is assignable only to <code>unknown</code> and <code>any</code>. <code>never</code> is the opposite of unknown: nothing is assignable to it, and it's assignable to everything.</p>\n<p>The ESLint rules <code>no-explicit-any</code> and <code>no-unsafe-*</code> from typescript-eslint flag every any in a codebase.</p>",
"terms": [
[
"any",
"A type that disables checking for a value."
],
[
"unknown",
"A safe top type: holds anything, usable only after narrowing."
],
[
"narrowing",
"Checking a value so TypeScript knows a more specific type."
],
[
"strict mode",
"The bundle of strict compiler checks."
],
[
"noImplicitAny",
"Errors when a type would silently become any."
]
],
"mistakes": [
"Reaching for any to silence errors.",
"Using unknown values without narrowing.",
"Turning strict mode off to make errors go away."
],
"recap": [
"any = no checking; avoid it.",
"unknown = safe; narrow before use.",
"Outside data starts as unknown.",
"Strict mode on, always."
],
"qs": [
{
"q": "Does this compile?",
"w": "unknown must be narrowed first.",
"tc": 1,
"c": "const v: unknown = 5;\nconsole.log(v + 1);",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "any disables checks (it would crash at run time).",
"tc": 1,
"c": "const v: any = 5;\nv.notAMethod();",
"a": "yes"
},
{
"q": "Does this compile?",
"w": "Narrowed to string inside the if.",
"tc": 1,
"c": "const v: unknown = \"hi\";\nif (typeof v === \"string\") console.log(v.length);",
"a": "yes"
},
{
"q": "Which type is the safe choice for data from JSON.parse?",
"w": "Forces you to check it.",
"o": [
"unknown",
"any",
"object"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Array.isArray narrows.",
"p": 1,
"c": "const v: unknown = [1, 2, 3];\nconsole.log(Array.isArray(v) ? v.length : -1);",
"a": "3"
},
{
"q": "Which compiler setting turns on all the important checks?",
"w": "In tsconfig.json.",
"a": [
"strict",
"\"strict\": true",
"strict: true"
]
}
]
},
{
"t": "null, undefined and strict null checks",
"m": 14,
"b": "<p>Tony Hoare called null references his \"billion-dollar mistake\". TypeScript's <code>strictNullChecks</code> fixes it: <code>null</code> and <code>undefined</code> are <em>not</em> part of other types unless you say so.</p>\n<pre><code>let nickname: string = null;            // error\nlet nickname2: string | null = null;    // OK: explicitly allowed</code></pre>\n<p>Many built-in functions return \"maybe\" values: <code>array.find()</code> returns <code>T | undefined</code>, <code>map.get()</code> too, and <code>prompt()</code> returns <code>string | null</code>. TypeScript makes you handle the missing case before use:</p>\n<ul><li>An <code>if</code> check: <code>if (user) { user.name }</code> or <code>if (user !== undefined)</code>.</li><li>Optional chaining: <code>user?.name</code> (undefined if user is missing).</li><li>Nullish coalescing: <code>user?.name ?? \"Guest\"</code>.</li><li>The non-null assertion <code>user!.name</code> tells TypeScript \"trust me, it's there\"; avoid it unless you truly know better than the compiler.</li></ul>",
"ex": "const members = [{ name: \"Ada\", plan: \"Plus\" }, { name: \"Linus\", plan: \"Basic\" }];\nconst found = members.find((m) => m.name === \"Grace\");\nconsole.log(found?.plan ?? \"No such member\");\nconst ada = members.find((m) => m.name === \"Ada\");\nif (ada) console.log(ada.plan.toUpperCase());",
"task": "<p><code>find</code> may return <code>undefined</code>, so this code doesn't compile. Fix it without <code>!</code>, <code>any</code> or <code>as</code>: print the product's price if found, or <code>Not found</code> otherwise. With the given search, the output is <code>Not found</code>.</p>",
"st": "const products = [{ sku: \"A1\", price: 3.5 }, { sku: \"B2\", price: 9 }];\nconst match = products.find((p) => p.sku === \"C3\");\nconsole.log(match.price);",
"ck": "assert(!/!\\s*\\.|\\bany\\b|\\bas\\s/.test(tsSrc), \"Handle undefined properly: no !, any or as.\");\nassert(out.trim() === \"Not found\", \"Print Not found for the missing SKU.\");",
"h": "console.log(match?.price ?? \"Not found\");",
"s": "const products = [{ sku: \"A1\", price: 3.5 }, { sku: \"B2\", price: 9 }];\nconst match = products.find((p) => p.sku === \"C3\");\nconsole.log(match?.price ?? \"Not found\");",
"deeper": "<p>Use <code>??</code> rather than <code>||</code> for defaults: <code>||</code> also replaces <code>0</code>, <code>\"\"</code> and <code>false</code>, which are often valid values (a price of 0, an empty note).</p>\n<p>TypeScript distinguishes an optional property (<code>notes?: string</code>, may be absent) from a property whose value may be undefined (<code>notes: string | undefined</code>, must be present). The flag <code>exactOptionalPropertyTypes</code> enforces the difference.</p>\n<p>The <code>!</code> assertion is erased at run time: if you're wrong, the program crashes exactly as plain JavaScript would.</p>",
"terms": [
[
"strictNullChecks",
"Keeps null and undefined out of other types."
],
[
"optional chaining (?.)",
"Stops and returns undefined if the left side is null or undefined."
],
[
"nullish coalescing (??)",
"Uses the right side only if the left is null or undefined."
],
[
"non-null assertion (!)",
"Tells the compiler a value isn't null; unchecked."
]
],
"mistakes": [
"Using ! to make errors disappear.",
"Using || for defaults and losing valid zeros.",
"Forgetting find() and get() can return undefined."
],
"recap": [
"null/undefined must be declared: string | null.",
"Handle \"maybe\" values: if, ?., ??.",
"Avoid ! unless you're certain.",
"?? over || for defaults."
],
"qs": [
{
"q": "Does this compile?",
"w": "undefined isn't a string under strict null checks.",
"tc": 1,
"c": "let title: string = undefined;",
"a": "no"
},
{
"q": "Does this compile?",
"w": "big is number | undefined.",
"tc": 1,
"c": "const nums = [1, 2, 3];\nconst big = nums.find((n) => n > 5);\nconsole.log(big + 1);",
"a": "no"
},
{
"q": "What's printed?",
"w": "|| replaces 0; ?? doesn't.",
"p": 1,
"c": "const price = 0;\nconsole.log(price || 9.99, price ?? 9.99);",
"a": "9.99 0"
},
{
"q": "What type does prompt() return?",
"w": "null if cancelled.",
"o": [
"string | null",
"string",
"string | undefined"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Optional chaining stops at the missing profile.",
"p": 1,
"c": "const user: { profile?: { city?: string } } = {};\nconsole.log(user.profile?.city ?? \"unknown\");",
"a": "unknown"
},
{
"q": "What does the ! in user!.name do at run time?",
"w": "It only silences the compiler.",
"o": [
"Nothing: it's erased",
"Throws if user is null",
"Converts user to boolean"
],
"a": 0
}
]
},
{
"t": "Type erasure: compile time versus run time",
"m": 12,
"b": "<p>TypeScript's types exist only at <strong>compile time</strong>. The compiler checks them, then <strong>erases</strong> them; the JavaScript that runs has no idea what types you wrote. Consequences:</p>\n<ul><li>You can't check a TypeScript type at run time: <code>if (x instanceof User)</code> works only for classes (which are real JavaScript), never for <code>type</code> or <code>interface</code>.</li><li>Runtime checks use JavaScript: <code>typeof</code>, <code>Array.isArray</code>, <code>instanceof</code>, <code>\"key\" in obj</code>.</li><li>Types can't validate data arriving from outside (JSON, forms, APIs): a type annotation on parsed JSON is a <em>promise</em>, not a check. Real validation needs runtime code (Level 6).</li><li>Type errors don't change behaviour: the same JavaScript runs whether or not you fixed them (in this app, code with type errors doesn't run at all, to keep you honest).</li></ul>\n<p>So TypeScript's types describe what your code <em>assumes</em>; they're as true as the data entering your program.</p>",
"ex": "type Member = { name: string; visits: number };\nconst raw = '{\"name\": \"Ada\", \"visits\": \"12\"}';\nconst member: Member = JSON.parse(raw);   // compiles: JSON.parse returns any\nconsole.log(typeof member.visits);          // but at run time it's a string!\nconsole.log(member.visits + 1);",
"task": "<p>The JSON says <code>visits</code> is the string <code>\"12\"</code>, but the type claims number. Add a runtime check: if <code>typeof data.visits === \"number\"</code> print <code>visits + 1</code>; otherwise print <code>Bad data: visits is string</code> (using <code>typeof</code> to fill in the type name).</p>",
"st": "type Member = { name: string; visits: number };\nconst data: Member = JSON.parse('{\"name\": \"Ada\", \"visits\": \"12\"}');\nconsole.log(data.visits + 1);",
"ck": "assert(/typeof\\s+data\\.visits/.test(tsSrc), \"Check typeof data.visits at run time.\");\nassert(out.trim() === \"Bad data: visits is string\", \"Print: Bad data: visits is string\");",
"h": "if (typeof data.visits === \"number\") console.log(data.visits + 1); else console.log(`Bad data: visits is ${typeof data.visits}`);",
"s": "type Member = { name: string; visits: number };\nconst data: Member = JSON.parse('{\"name\": \"Ada\", \"visits\": \"12\"}');\nif (typeof data.visits === \"number\") {\n  console.log(data.visits + 1);\n} else {\n  console.log(`Bad data: visits is ${typeof data.visits}`);\n}",
"deeper": "<p>Interesting detail: inside the else branch, TypeScript thinks <code>data.visits</code> has type <code>never</code> (it \"can't\" be anything but a number), yet at run time it's a string. That's the gap between static types and reality that runtime validation closes.</p>\n<p>Libraries like Zod, Valibot and ArkType let you write a schema once and get both a runtime validator and a TypeScript type from it, the standard answer to \"types don't exist at run time\".</p>\n<p>A few TypeScript features <em>do</em> emit JavaScript: enums, parameter properties and namespaces. Node's type stripping and the <code>erasableSyntaxOnly</code> flag reject them for that reason; modern style prefers erasable features (Level 4).</p>",
"terms": [
[
"type erasure",
"Removal of all type information when compiling."
],
[
"compile time",
"When the compiler checks the code, before running."
],
[
"run time",
"When the JavaScript actually executes."
],
[
"runtime validation",
"Checking real data with JavaScript code."
]
],
"mistakes": [
"Trusting type annotations on JSON or API data.",
"Trying to use instanceof with a type or interface.",
"Thinking types change program behaviour."
],
"recap": [
"Types exist only at compile time.",
"Runtime checks use JavaScript: typeof, in, instanceof.",
"Annotations on outside data are assumptions.",
"Validate data at the boundaries."
],
"qs": [
{
"q": "Can you write if (x instanceof SomeInterface)?",
"w": "Only classes exist at run time.",
"o": [
"No: interfaces don't exist at run time",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "typeof reports the JavaScript type.",
"p": 1,
"c": "type Id = number;\nconst id: Id = 7;\nconsole.log(typeof id);",
"a": "number"
},
{
"q": "Does an annotation on JSON.parse's result check the data?",
"w": "JSON.parse returns any.",
"o": [
"No, it's an unchecked assumption",
"Yes, at run time"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The annotation lied; JavaScript doesn't know.",
"p": 1,
"c": "const v: string = JSON.parse(\"5\");\nconsole.log(typeof v);",
"a": "number"
},
{
"q": "Which runtime check tells whether an object has a key?",
"w": "The in operator.",
"o": [
"\"key\" in obj",
"obj is Key",
"typeof obj.key === \"key\""
],
"a": 0
},
{
"q": "Which library generates types from runtime schemas?",
"w": "Also Valibot and ArkType.",
"a": [
"Zod",
"zod"
]
}
]
},
{
"t": "Level project: a typed grade book",
"m": 30,
"project": true,
"b": "<p>Build a small, fully typed grade book for a class. Requirements (no <code>any</code>, no <code>as</code>, no <code>!</code>):</p>\n<ul><li>A constant <code>students</code> with the explicit type <code>{ name: string; scores: number[]; extraCredit?: number }[]</code> holding: Ada <code>[92, 88, 95]</code> with extraCredit <code>2</code>; Linus <code>[75, 80, 68]</code>; Grace <code>[]</code> (no scores yet).</li><li><code>average(scores: number[]): number | null</code>: the mean, or <code>null</code> for an empty list.</li><li><code>letter(avg: number): string</code>: A for 90+, B for 80+, C for 70+, D for 60+, else F.</li><li>For each student print <code>name: average (letter)</code> with the average plus extra credit rounded to one decimal (<code>toFixed(1)</code>), or <code>name: no scores yet</code>.</li></ul>\n<p>Expected output:</p>\n<pre><code>Ada: 93.7 (A)\nLinus: 74.3 (C)\nGrace: no scores yet</code></pre>",
"ex": "function mean(xs: number[]): number | null {\n  return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;\n}\nconsole.log(mean([1, 2, 3]), mean([]));",
"task": "<p>Build the grade book.</p>",
"st": "// students, average, letter, then print the report.",
"ck": "assert(!/\\bany\\b|\\bas\\s|!\\./.test(tsSrc), \"No any, as or ! in this project.\");\nassert(/students\\s*:\\s*\\{[^}]*name\\s*:\\s*string[^}]*scores\\s*:\\s*number\\[\\][^}]*extraCredit\\s*\\?\\s*:\\s*number[^}]*\\}\\s*\\[\\]/.test(tsSrc), \"Give students the explicit type { name: string; scores: number[]; extraCredit?: number }[].\");\nassert(types.average === \"(scores: number[]) => number | null\", \"average should be (scores: number[]) => number | null. It's \" + types.average + \".\");\nassert(types.letter === \"(avg: number) => string\", \"letter should be (avg: number) => string.\");\nassert(out.trim() === \"Ada: 93.7 (A)\\nLinus: 74.3 (C)\\nGrace: no scores yet\", \"Check the report lines against the expected output.\");",
"h": "Loop with for (const s of students) { const avg = average(s.scores); if (avg === null) ...; else { const total = avg + (s.extraCredit ?? 0); ... } }",
"s": "const students: { name: string; scores: number[]; extraCredit?: number }[] = [\n  { name: \"Ada\", scores: [92, 88, 95], extraCredit: 2 },\n  { name: \"Linus\", scores: [75, 80, 68] },\n  { name: \"Grace\", scores: [] },\n];\n\nfunction average(scores: number[]): number | null {\n  if (scores.length === 0) return null;\n  return scores.reduce((sum, s) => sum + s, 0) / scores.length;\n}\n\nfunction letter(avg: number): string {\n  if (avg >= 90) return \"A\";\n  if (avg >= 80) return \"B\";\n  if (avg >= 70) return \"C\";\n  if (avg >= 60) return \"D\";\n  return \"F\";\n}\n\nfor (const s of students) {\n  const avg = average(s.scores);\n  if (avg === null) {\n    console.log(`${s.name}: no scores yet`);\n  } else {\n    const total = avg + (s.extraCredit ?? 0);\n    console.log(`${s.name}: ${total.toFixed(1)} (${letter(total)})`);\n  }\n}",
"deeper": "<p>Returning <code>number | null</code> instead of <code>0</code> or <code>NaN</code> for \"no scores\" forces every caller to handle the case; with strict null checks, forgetting is a compile error, not a wrong grade in production.</p>\n<p>Next level you'll replace the long inline type with a named <code>type Student</code>, and turn the letter grades into a union type <code>\"A\" | \"B\" | \"C\" | \"D\" | \"F\"</code> so misspelled grades can't exist.</p>",
"terms": [
[
"union with null",
"A type like number | null for \"a value or nothing\"."
],
[
"explicit return type",
"A function's declared output type."
],
[
"type-driven design",
"Designing data types first, then the code around them."
]
],
"mistakes": [
"Returning 0 or NaN where \"no value\" is meant.",
"Forgetting optional extra credit may be missing.",
"Using ! to skip the null check."
],
"recap": [
"Annotate data and function boundaries.",
"number | null models \"maybe\".",
"Handle every case the types allow.",
"No any, as or ! needed."
],
"mac": "<p>Create <code>grades.ts</code> in a folder with TypeScript installed (see On your Mac), run <code>npx tsc --noEmit grades.ts --strict</code> to check it, and <code>node grades.ts</code> to run it. Then deliberately break something (misspell <code>scores</code>) and watch VS Code underline it before you even save.</p>",
"qs": [
{
"q": "What should average return for an empty list here?",
"w": "The return type says number | null.",
"a": "null"
},
{
"q": "Which operator applies extra credit only when present?",
"w": "s.extraCredit ?? 0.",
"a": [
"??",
"nullish coalescing"
]
},
{
"q": "Does this compile?",
"w": "a may be null.",
"tc": 1,
"c": "function average(xs: number[]): number | null { return xs.length ? 1 : null; }\nconst a = average([]);\nconsole.log(a.toFixed(1));",
"a": "no"
},
{
"q": "What's printed?",
"w": "Rounded to one decimal.",
"p": 1,
"c": "console.log((93.666).toFixed(1));",
"a": "93.7"
},
{
"q": "Why is number | null better than returning 0 here?",
"w": "0 would be a wrong grade.",
"o": [
"Callers are forced to handle the missing case",
"It's faster",
"0 isn't a number"
],
"a": 0
},
{
"q": "What type is inferred for x?",
"w": "A union of the two literals.",
"c": "const x = [92, 88].length > 0 ? \"A\" : \"F\";",
"o": [
"\"A\" | \"F\"",
"string",
"\"A\""
],
"a": 0
}
]
}
],
"predict": [
{
"c": "let n = 5;\nn += 2.5;\nconsole.log(n);",
"o": [
"7.5",
"7",
"error"
],
"a": "7.5",
"why": "One number type."
},
{
"c": "const xs: number[] = [];\nconsole.log(xs.length === 0 ? \"empty\" : xs[0]);",
"o": [
"empty",
"undefined",
"error"
],
"a": "empty",
"why": "Empty array."
},
{
"c": "let s = \"5\";\ns = s + 1;",
"o": [
"yes",
"no"
],
"a": "yes",
"why": "string + number is a string, so s stays a string.",
"tc": 1
},
{
"c": "let s = 5;\ns = s + \"1\";",
"o": [
"no",
"yes"
],
"a": "no",
"why": "number + string is a string, which can't go back into s.",
"tc": 1
},
{
"c": "const u: { name: string; age?: number } = { name: \"Ada\" };\nconsole.log(u.age === undefined);",
"o": [
"true",
"false"
],
"a": "true",
"why": "The optional property is missing."
},
{
"c": "function f(x?: number) { return x ?? -1; }\nconsole.log(f(), f(0));",
"o": [
"-1 0",
"-1 -1",
"0 0"
],
"a": "-1 0",
"why": "?? keeps 0."
},
{
"c": "const a: unknown = \"hi\";\nconst b: string = a;",
"o": [
"no",
"yes"
],
"a": "no",
"why": "unknown isn't assignable to string.",
"tc": 1
},
{
"c": "const pair: [string, number] = [\"x\", 1];\nconsole.log(typeof pair[0], typeof pair[1]);",
"o": [
"string number",
"string string"
],
"a": "string number",
"why": "Each position has its type."
},
{
"c": "const nums = [3, 1, 2];\nconst first = nums.find((n) => n > 2);\nconsole.log(first ?? 0);",
"o": [
"3",
"0"
],
"a": "3",
"why": "3 is found."
},
{
"c": "const total: number = [1, 2, 3].join(\"+\");",
"o": [
"no",
"yes"
],
"a": "no",
"why": "join returns a string.",
"tc": 1
}
],
"bugs": [
{
"c": "function bmi(weightKg: number, heightM: number): number {\n  return weightKg / heightM * heightM;\n}\nconsole.log(bmi(81, 1.8).toFixed(1));",
"o": "25.0",
"tip": "Types can't catch every bug: BMI is weight divided by height squared. Add parentheses.",
"fix": "function bmi(weightKg: number, heightM: number): number {\n  return weightKg / (heightM * heightM);\n}\nconsole.log(bmi(81, 1.8).toFixed(1));"
},
{
"c": "const prices: number[] = [3, \"4.5\", 2];\nconsole.log(prices.reduce((a, b) => a + b, 0));",
"o": "9.5",
"tip": "One price is a string; make it a number.",
"fix": "const prices: number[] = [3, 4.5, 2];\nconsole.log(prices.reduce((a, b) => a + b, 0));"
},
{
"c": "const user = { name: \"Ada\", city: \"London\" };\nconsole.log(user.City);",
"o": "London",
"tip": "Property names are case-sensitive.",
"fix": "const user = { name: \"Ada\", city: \"London\" };\nconsole.log(user.city);"
},
{
"c": "function greet(name: string, greeting?: string): string {\n  return `${greeting.toUpperCase()}, ${name}`;\n}\nconsole.log(greet(\"Ada\"));",
"o": "HELLO, Ada",
"tip": "greeting may be undefined: give it a default of \"hello\".",
"fix": "function greet(name: string, greeting: string = \"hello\"): string {\n  return `${greeting.toUpperCase()}, ${name}`;\n}\nconsole.log(greet(\"Ada\"));"
},
{
"c": "const scores = [90, 85];\nconst top = scores.find((s) => s > 95);\nconsole.log(top.toString());",
"o": "none",
"tip": "find may return undefined: print \"none\" in that case.",
"fix": "const scores = [90, 85];\nconst top = scores.find((s) => s > 95);\nconsole.log(top?.toString() ?? \"none\");"
},
{
"c": "const point: [number, number] = [3, 4];\nconst [x, y, z] = point;\nconsole.log(x + y);",
"o": "7",
"tip": "The tuple has two elements; don't destructure a third.",
"fix": "const point: [number, number] = [3, 4];\nconst [x, y] = point;\nconsole.log(x + y);"
},
{
"c": "function half(n) {\n  return n / 2;\n}\nconsole.log(half(9));",
"o": "4.5",
"tip": "Strict mode needs a parameter type.",
"fix": "function half(n: number) {\n  return n / 2;\n}\nconsole.log(half(9));"
},
{
"c": "const raw: unknown = JSON.parse(\"[1, 2, 3]\");\nconsole.log(raw.length);",
"o": "3",
"tip": "Narrow the unknown value with Array.isArray before using it.",
"fix": "const raw: unknown = JSON.parse(\"[1, 2, 3]\");\nconsole.log(Array.isArray(raw) ? raw.length : 0);"
}
]
});
