/* generated from course-src/javascript/l2.txt — edit the source, not this file */
LEVELS.push({
"n": 2,
"title": "Thinking like a programmer",
"blurb": "Array power tools, closures, Map and Set, JSON, dates, regular expressions, recursion, algorithms, Big-O, data structures and testing.",
"lessons": [
{
"t": "Higher-order functions and callbacks",
"m": 14,
"b": "<p>Because functions are values, you can pass them into other functions and return them from functions. A function that takes or returns another function is a <strong>higher-order function</strong>; the function passed in is a <strong>callback</strong>.</p>\n<pre><code>function repeat(times, action) {\n  for (let i = 1; i &lt;= times; i++) action(i);\n}\nrepeat(3, (n) => console.log(`Rep ${n}`));</code></pre>\n<p>This separates <em>what to do</em> from <em>how to loop</em>. <code>repeat</code> handles the counting; the callback decides the action. The same idea is behind array methods (<code>map</code>, <code>filter</code>), event handlers (<code>button.addEventListener(\"click\", fn)</code>) and timers (<code>setTimeout(fn, 1000)</code>).</p>\n<p>Functions can also <em>create</em> functions:</p>\n<pre><code>function multiplier(factor) {\n  return (n) => n * factor;\n}\nconst double = multiplier(2);\ndouble(21); // 42</code></pre>\n<p>When passing a callback, pass the function itself (<code>action</code>), not the result of calling it (<code>action()</code>).</p>",
"ex": "function repeat(times, action) {\n  for (let i = 1; i <= times; i++) action(i);\n}\nrepeat(3, (n) => console.log(`Rep ${n}`));\n\nfunction multiplier(factor) {\n  return (n) => n * factor;\n}\nconst double = multiplier(2);\nconst triple = multiplier(3);\nconsole.log(double(21), triple(5));\n\nconst shout = (s) => s.toUpperCase() + \"!\";\nfunction applyTwice(fn, value) {\n  return fn(fn(value));\n}\nconsole.log(applyTwice(shout, \"hey\"));\nconsole.log(applyTwice(double, 5));",
"task": "<p>Write <code>keepIf(list, test)</code> that returns a <strong>new</strong> array of the items for which <code>test(item)</code> returns true. Don't use the built-in <code>filter</code>; write the loop yourself.</p>",
"st": "function keepIf(list, test) {\n  const result = [];\n  // loop and keep matching items\n  return result;\n}",
"ck": "assert(typeof keepIf === \"function\", \"Keep the function name keepIf.\");\nassert(!/\\.filter\\(/.test(src), \"Write the loop yourself instead of using .filter().\");\nconst r1 = keepIf([1, 2, 3, 4, 5, 6], (n) => n % 2 === 0);\nassert(Array.isArray(r1) && r1.join() === \"2,4,6\", \"keepIf([1..6], isEven) should return [2, 4, 6].\");\nconst src1 = [\"ant\", \"bee\", \"cat\"];\nconst r2 = keepIf(src1, (w) => w.startsWith(\"b\"));\nassert(r2.join() === \"bee\" && src1.length === 3, \"It should return a new array and leave the original unchanged.\");",
"h": "for (const item of list) { if (test(item)) result.push(item); }",
"s": "function keepIf(list, test) {\n  const result = [];\n  for (const item of list) {\n    if (test(item)) result.push(item);\n  }\n  return result;\n}",
"deeper": "<p>This style is called <strong>functional programming</strong>: building programs from small functions combined together, often avoiding mutation. JavaScript isn't purely functional, but it borrows the best ideas, and most modern JavaScript leans on them heavily.</p>\n<p>A function returned by another function remembers the variables from where it was created (<code>factor</code> above). That's a <strong>closure</strong>, and it gets its own lesson shortly.</p>\n<p>Callbacks are also how JavaScript handles things that finish later: a timer, a click, a network response. Deeply nested callbacks (\"callback hell\") led to promises and <code>async</code>/<code>await</code>, which you'll learn in Level 5.</p>",
"terms": [
[
"higher-order function",
"A function that takes or returns a function."
],
[
"callback",
"A function passed in to be called by another function."
],
[
"first-class functions",
"Functions are values: stored, passed and returned like any other."
],
[
"function factory",
"A function that creates and returns new functions."
]
],
"mistakes": [
"Passing the result of a call (fn()) instead of the function (fn).",
"Forgetting to return the new function from a factory.",
"Writing a callback that doesn't return a value when the caller needs one."
],
"recap": [
"Functions can be passed in and returned.",
"Callbacks separate what to do from how and when.",
"Factories create specialised functions.",
"Pass fn, not fn()."
],
"qs": [
{
"q": "What does this print?",
"w": "The callback is called with 9.",
"p": 1,
"c": "const apply = (fn, x) => fn(x);\nconsole.log(apply((n) => n + 1, 9));",
"a": "10"
},
{
"q": "What does this print?",
"w": "add(3) returns a function, which is called with 4.",
"p": 1,
"c": "const add = (a) => (b) => a + b;\nconsole.log(add(3)(4));",
"a": "7"
},
{
"q": "What does this print?",
"w": "Math.max is passed as a value, not called.",
"p": 1,
"c": "function run(fn) { return typeof fn; }\nconsole.log(run(Math.max));",
"a": "function"
},
{
"q": "What does this print?",
"w": "The returned function remembers greeting.",
"p": 1,
"c": "const makeGreeter = (greeting) => (name) => `${greeting}, ${name}`;\nconst hi = makeGreeter(\"Hi\");\nconsole.log(hi(\"Bo\"));",
"o": [
"Hi, Bo",
"greeting, name",
"undefined"
],
"a": 0
},
{
"q": "To pass a function called handle as a callback, which do you write?",
"w": "handle() would call it immediately and pass its result.",
"o": [
"setTimeout(handle, 100)",
"setTimeout(handle(), 100)"
],
"a": 0
},
{
"q": "What's a function that takes or returns another function called?",
"w": "Like map, filter and setTimeout.",
"a": [
"higher-order function",
"a higher-order function",
"higher order function"
]
}
]
},
{
"t": "map, filter and reduce",
"m": 16,
"b": "<p>Three array methods replace most hand-written loops:</p>\n<ul><li><code>map(fn)</code> transforms every item, returning a new array of the same length: <code>[1, 2, 3].map((n) => n * 2)</code> → <code>[2, 4, 6]</code></li><li><code>filter(fn)</code> keeps items where <code>fn</code> returns true: <code>[1, 2, 3, 4].filter((n) => n % 2 === 0)</code> → <code>[2, 4]</code></li><li><code>reduce(fn, start)</code> combines all items into one value: <code>[1, 2, 3].reduce((sum, n) => sum + n, 0)</code> → <code>6</code></li></ul>\n<p>The callback also receives the index (and the whole array) if you need them: <code>map((item, i) => ...)</code>.</p>\n<p>They <strong>chain</strong>, reading like a recipe:</p>\n<pre><code>const total = cart\n  .filter((item) => item.inStock)\n  .map((item) => item.price * item.qty)\n  .reduce((sum, x) => sum + x, 0);</code></pre>\n<p>None of them change the original array. Always give <code>reduce</code> a starting value; without one it uses the first item, and crashes on an empty array.</p>",
"ex": "const cart = [\n  { name: \"tea\", price: 4, qty: 2, inStock: true },\n  { name: \"jam\", price: 6, qty: 1, inStock: false },\n  { name: \"oats\", price: 3, qty: 3, inStock: true },\n];\nconsole.log(cart.map((item) => item.name));\nconsole.log(cart.filter((item) => item.inStock).length);\nconst total = cart\n  .filter((item) => item.inStock)\n  .map((item) => item.price * item.qty)\n  .reduce((sum, x) => sum + x, 0);\nconsole.log(`Total: $${total}`);\nconsole.log([3, 1, 4].map((n, i) => `${i}:${n}`));",
"task": "<p>Given an array of workouts like <code>{ type: \"run\", minutes: 30 }</code>, write <code>runMinutes(workouts)</code> that returns the total minutes of <code>run</code> workouts only, using <code>filter</code> and <code>reduce</code> (no loops).</p>",
"st": "function runMinutes(workouts) {\n  // filter, then reduce\n}",
"ck": "assert(typeof runMinutes === \"function\", \"Keep the function name runMinutes.\");\nassert(/\\.filter\\(/.test(src) && /\\.reduce\\(/.test(src), \"Use filter and reduce.\");\nassert(!/\\bfor\\s*\\(|while\\s*\\(/.test(src), \"Do it without for or while loops.\");\nconst w = [{ type: \"run\", minutes: 30 }, { type: \"lift\", minutes: 50 }, { type: \"run\", minutes: 25 }];\nassert(runMinutes(w) === 55, \"runMinutes should add only the run workouts: 30 + 25 = 55.\");\nassert(runMinutes([]) === 0, \"An empty list should give 0 (give reduce a starting value).\");",
"h": "return workouts.filter((w) => w.type === \"run\").reduce((sum, w) => sum + w.minutes, 0);",
"s": "function runMinutes(workouts) {\n  return workouts\n    .filter((w) => w.type === \"run\")\n    .reduce((sum, w) => sum + w.minutes, 0);\n}",
"deeper": "<p><code>reduce</code> can build any result, not just numbers. Grouping is a classic: <code>items.reduce((groups, x) => { (groups[x.type] ??= []).push(x); return groups; }, {})</code>. Modern JavaScript also has <code>Object.groupBy(items, (x) => x.type)</code> (ES2024) for exactly this.</p>\n<p>Chaining creates an intermediate array at each step. For everyday data that's fine and the clarity is worth it. For millions of items in a hot path, a single loop can be faster; measure before optimizing.</p>\n<p><code>map</code> is for transforming, not for side effects. If you're not using the returned array, you wanted <code>forEach</code> (or <code>for...of</code>).</p>",
"terms": [
[
"map",
"Transform each item into a new array of the same length."
],
[
"filter",
"Keep the items that pass a test."
],
[
"reduce",
"Combine all items into a single value."
],
[
"accumulator",
"The running result passed through reduce."
],
[
"chaining",
"Calling methods one after another on each result."
]
],
"mistakes": [
"Forgetting reduce's starting value.",
"Forgetting to return from a braced callback: map((n) => { n * 2 }) gives undefineds.",
"Using map just to loop (when you ignore its result)."
],
"recap": [
"map transforms, filter selects, reduce combines.",
"They return new arrays (or a value) and leave the original alone.",
"Chain them for readable data pipelines.",
"Always pass reduce a starting value."
],
"qs": [
{
"q": "What does this print?",
"w": "Each item is squared.",
"p": 1,
"c": "console.log([1, 2, 3].map((n) => n * n));",
"a": [
"[ 1, 4, 9 ]",
"[1, 4, 9]",
"[1,4,9]"
]
},
{
"q": "What does this print?",
"w": "12 and 20 pass.",
"p": 1,
"c": "console.log([5, 12, 8, 20].filter((n) => n > 10).length);",
"a": "2"
},
{
"q": "What does this print?",
"w": "Starts at 10, then adds 1 + 2 + 3 + 4.",
"p": 1,
"c": "console.log([1, 2, 3, 4].reduce((acc, n) => acc + n, 10));",
"a": "20"
},
{
"q": "What does this print?",
"w": "The braced callback doesn't return anything.",
"p": 1,
"c": "console.log([1, 2].map((n) => { n * 2; }));",
"o": [
"[ undefined, undefined ]",
"[ 2, 4 ]",
"[]"
],
"a": 0
},
{
"q": "What does this print?",
"w": "reduce can keep a \"best so far\".",
"p": 1,
"c": "const words = [\"hi\", \"hello\", \"hey\"];\nconsole.log(words.reduce((longest, w) => (w.length > longest.length ? w : longest), \"\"));",
"a": "hello"
},
{
"q": "Which method keeps only the items that pass a test?",
"w": "filter selects.",
"o": [
"filter",
"map",
"reduce"
],
"a": 0
}
]
},
{
"t": "Finding and checking items",
"m": 12,
"b": "<p>When you need one item, or a yes/no answer about a list, these methods are clearer than filter or a loop:</p>\n<ul><li><code>find(fn)</code> → the first matching item, or <code>undefined</code>. <code>findLast(fn)</code> searches from the end.</li><li><code>findIndex(fn)</code> → its index, or <code>-1</code>.</li><li><code>some(fn)</code> → <code>true</code> if <strong>any</strong> item matches.</li><li><code>every(fn)</code> → <code>true</code> if <strong>all</strong> items match.</li><li><code>includes(value)</code> → for simple values.</li></ul>\n<p>They all stop as soon as they know the answer: <code>some</code> stops at the first match, <code>every</code> at the first failure.</p>\n<p>For nested arrays: <code>flat()</code> flattens one level (<code>[[1, 2], [3]]</code> → <code>[1, 2, 3]</code>), and <code>flatMap(fn)</code> maps then flattens, handy when each item produces several results.</p>",
"ex": "const users = [\n  { id: 1, name: \"Ana\", admin: false },\n  { id: 2, name: \"Ben\", admin: true },\n  { id: 3, name: \"Cy\", admin: false },\n];\nconsole.log(users.find((u) => u.id === 2).name);\nconsole.log(users.findIndex((u) => u.name === \"Cy\"));\nconsole.log(users.find((u) => u.id === 99));\nconsole.log(users.some((u) => u.admin));\nconsole.log(users.every((u) => u.name.length >= 2));\nconsole.log([[1, 2], [3], [4, 5]].flat());\nconsole.log([\"a b\", \"c\"].flatMap((s) => s.split(\" \")));",
"task": "<p>Write <code>canCheckout(cart)</code> that returns <code>true</code> only if the cart has at least one item <strong>and</strong> every item has <code>qty</code> above 0. Use <code>some</code> or <code>length</code>, and <code>every</code>.</p>",
"st": "function canCheckout(cart) {\n}",
"ck": "assert(typeof canCheckout === \"function\", \"Keep the function name canCheckout.\");\nassert(/\\.every\\(/.test(src), \"Use every().\");\nassert(canCheckout([{ qty: 1 }, { qty: 3 }]) === true, \"All quantities above 0 → true.\");\nassert(canCheckout([{ qty: 1 }, { qty: 0 }]) === false, \"Any quantity of 0 → false.\");\nassert(canCheckout([]) === false, \"An empty cart → false. Note: [].every(...) is true, so check the length too.\");",
"h": "return cart.length > 0 && cart.every((item) => item.qty > 0);",
"s": "function canCheckout(cart) {\n  return cart.length > 0 && cart.every((item) => item.qty > 0);\n}",
"deeper": "<p><code>every</code> on an empty array returns <code>true</code> (there's no item that fails), and <code>some</code> returns <code>false</code>. That's standard logic (\"vacuous truth\"), but it surprises people, as the task shows.</p>\n<p><code>find</code> returns the actual object, so changing it changes the item in the array. If you need the item's position to replace or remove it, use <code>findIndex</code>.</p>\n<p>Searching a list with <code>find</code> checks items one by one. If you look items up by ID many times, build a <code>Map</code> from ID to item once (next lessons) and look up instantly.</p>",
"terms": [
[
"find",
"Returns the first item that matches, or undefined."
],
[
"findIndex",
"Returns the index of the first match, or -1."
],
[
"some",
"True if any item matches."
],
[
"every",
"True if all items match."
],
[
"flat / flatMap",
"Flatten nested arrays (after mapping, for flatMap)."
]
],
"mistakes": [
"Using filter(...)[0] where find is clearer and stops early.",
"Forgetting that every([]) is true.",
"Using indexOf to search objects by a property (it compares references)."
],
"recap": [
"find and findIndex locate one item.",
"some and every answer yes/no questions.",
"They stop early once the answer is known.",
"flat and flatMap handle nested arrays."
],
"qs": [
{
"q": "What does this print?",
"w": "The first item greater than 5.",
"p": 1,
"c": "console.log([4, 9, 16].find((n) => n > 5));",
"a": "9"
},
{
"q": "What does this print?",
"w": "No even numbers.",
"p": 1,
"c": "console.log([1, 3, 5].some((n) => n % 2 === 0));",
"a": "false"
},
{
"q": "What does this print?",
"w": "Nothing fails, so every is true for an empty array.",
"p": 1,
"c": "console.log([].every((n) => n > 100));",
"o": [
"true",
"false",
"undefined"
],
"a": 0
},
{
"q": "What does this print?",
"w": "flat goes one level deep: [1, 2, [3]].",
"p": 1,
"c": "console.log([[1], [2, [3]]].flat().length);",
"a": "3"
},
{
"q": "What does find return when nothing matches?",
"w": "findIndex returns -1; find returns undefined.",
"o": [
"undefined",
"-1",
"null"
],
"a": 0
},
{
"q": "Which method returns true if at least one item matches?",
"w": "some stops at the first match.",
"a": [
"some",
".some"
]
}
]
},
{
"t": "Sorting",
"m": 14,
"b": "<p><code>sort()</code> sorts an array <strong>in place</strong>. With no arguments it converts items to strings and sorts them alphabetically, which breaks numbers: <code>[10, 9, 1].sort()</code> gives <code>[1, 10, 9]</code>.</p>\n<p>Pass a <strong>comparator</strong> function <code>(a, b) => ...</code> that returns a negative number if <code>a</code> should come first, positive if <code>b</code> should, and 0 if they're equal:</p>\n<ul><li>Numbers ascending: <code>nums.sort((a, b) => a - b)</code>; descending: <code>(a, b) => b - a</code>.</li><li>Strings, human-friendly: <code>names.sort((a, b) => a.localeCompare(b))</code></li><li>Objects by a property: <code>people.sort((a, b) => a.age - b.age)</code></li><li>Tie-breakers: <code>(a, b) => a.last.localeCompare(b.last) || a.first.localeCompare(b.first)</code></li></ul>\n<p>Because <code>sort</code> mutates, use <code>toSorted(comparator)</code> (ES2023) to get a sorted copy, or copy first: <code>[...nums].sort(...)</code>.</p>\n<p>JavaScript's sort is <strong>stable</strong>: items that compare equal keep their original order. That's what makes sorting by one key and then another work.</p>",
"ex": "console.log([10, 9, 1, 25].sort());\nconsole.log([10, 9, 1, 25].sort((a, b) => a - b));\nconst people = [\n  { name: \"Cy\", age: 30 },\n  { name: \"ana\", age: 25 },\n  { name: \"Ben\", age: 30 },\n];\nconst byAge = people.toSorted((a, b) => a.age - b.age || a.name.localeCompare(b.name));\nconsole.log(byAge.map((p) => p.name));\nconsole.log(people.map((p) => p.name));\nconsole.log([\"b\", \"a\", \"C\"].sort((a, b) => a.localeCompare(b)));",
"task": "<p>Write <code>leaderboard(players)</code> that returns a <strong>new</strong> array sorted by <code>score</code> highest first; players with equal scores are ordered by <code>name</code> alphabetically. Don't change the original array.</p>",
"st": "function leaderboard(players) {\n}",
"ck": "assert(typeof leaderboard === \"function\", \"Keep the function name leaderboard.\");\nconst p = [{ name: \"Cy\", score: 50 }, { name: \"Ana\", score: 80 }, { name: \"Bo\", score: 50 }, { name: \"Di\", score: 90 }];\nconst before = p.map((x) => x.name).join();\nconst r = leaderboard(p);\nassert(Array.isArray(r) && r.map((x) => x.name).join() === \"Di,Ana,Bo,Cy\", \"Expected order Di, Ana, Bo, Cy (score high to low, then name A to Z).\");\nassert(p.map((x) => x.name).join() === before, \"Don't change the original array: use toSorted or copy first.\");",
"h": "return players.toSorted((a, b) => b.score - a.score || a.name.localeCompare(b.name));",
"s": "function leaderboard(players) {\n  return players.toSorted((a, b) => b.score - a.score || a.name.localeCompare(b.name));\n}",
"deeper": "<p>Engines sort with efficient algorithms (V8 uses TimSort, a hybrid of merge sort and insertion sort), taking O(n log n) time. You'll implement simpler sorts yourself in the algorithms lesson to understand what's happening.</p>\n<p>A comparator must be consistent: if <code>a</code> comes before <code>b</code>, and <code>b</code> before <code>c</code>, then <code>a</code> must come before <code>c</code>. Random comparators (<code>() => Math.random() - 0.5</code>, a common \"shuffle\" trick) are biased and unreliable. To shuffle properly, use the Fisher–Yates algorithm.</p>\n<p><code>localeCompare</code> takes options: <code>{ numeric: true }</code> sorts <code>\"file10\"</code> after <code>\"file9\"</code>, and <code>{ sensitivity: \"base\" }</code> ignores case and accents. <code>Intl.Collator</code> does the same faster when sorting big lists.</p>",
"terms": [
[
"comparator",
"A function (a, b) telling sort how to order two items."
],
[
"in place",
"Changing the original array rather than making a new one."
],
[
"toSorted",
"Returns a sorted copy without mutating."
],
[
"stable sort",
"Equal items keep their original relative order."
],
[
"localeCompare",
"Compares strings the way people expect, with accents and case handled."
]
],
"mistakes": [
"Sorting numbers with plain sort(), which compares them as strings.",
"Returning a boolean from a comparator (a > b) instead of a number.",
"Forgetting that sort changes the original array."
],
"recap": [
"sort mutates; toSorted copies.",
"Numbers: (a, b) => a - b.",
"Strings: a.localeCompare(b).",
"Chain tie-breakers with ||."
],
"qs": [
{
"q": "What does this print?",
"w": "Default sort compares as strings: \"100\" < \"20\" < \"3\".",
"p": 1,
"c": "console.log([3, 20, 100].sort());",
"o": [
"[ 100, 20, 3 ]",
"[ 3, 20, 100 ]",
"[ 100, 3, 20 ]"
],
"a": 0
},
{
"q": "What does this print?",
"w": "b - a sorts highest first.",
"p": 1,
"c": "console.log([3, 20, 100].sort((a, b) => b - a)[0]);",
"a": "100"
},
{
"q": "What does this print?",
"w": "toSorted leaves the original alone.",
"p": 1,
"c": "const a = [3, 1, 2];\nconst b = a.toSorted((x, y) => x - y);\nconsole.log(a[0], b[0]);",
"a": "3 1"
},
{
"q": "What does this print?",
"w": "localeCompare sorts letters as people expect, ignoring case order.",
"p": 1,
"c": "console.log([\"b\", \"A\", \"c\"].sort((x, y) => x.localeCompare(y)).join(\"\"));",
"a": "Abc"
},
{
"q": "What should a comparator return when a should come before b?",
"w": "Negative means a first, positive means b first.",
"o": [
"A negative number",
"true",
"A positive number"
],
"a": 0
},
{
"q": "What's a sort that keeps equal items in their original order called?",
"w": "JavaScript's sort has been stable since ES2019.",
"a": [
"stable",
"stable sort",
"a stable sort"
]
}
]
},
{
"t": "Closures",
"m": 14,
"b": "<p>A <strong>closure</strong> is a function that remembers the variables from the place where it was created, even after that place has finished running.</p>\n<pre><code>function makeCounter() {\n  let count = 0;\n  return () => {\n    count++;\n    return count;\n  };\n}\nconst next = makeCounter();\nnext(); // 1\nnext(); // 2</code></pre>\n<p><code>makeCounter</code> has returned, so normally <code>count</code> would be gone. But the inner function still uses it, so it lives on, <strong>private</strong> to that function. Nothing else can read or change it. Each call to <code>makeCounter</code> creates a separate <code>count</code>.</p>\n<p>Closures are everywhere in JavaScript:</p>\n<ul><li>Private state (counters, caches, IDs).</li><li>Function factories (<code>multiplier(2)</code> from the first lesson).</li><li>Callbacks that remember context: <code>button.addEventListener(\"click\", () => select(item))</code> remembers which <code>item</code>.</li><li>React hooks are built on them.</li></ul>",
"ex": "function makeCounter(start = 0) {\n  let count = start;\n  return {\n    next: () => ++count,\n    reset: () => { count = start; },\n  };\n}\nconst a = makeCounter();\nconst b = makeCounter(100);\na.next(); a.next();\nconsole.log(a.next(), b.next());\na.reset();\nconsole.log(a.next());\n\nfunction once(fn) {\n  let done = false, result;\n  return (...args) => {\n    if (!done) { result = fn(...args); done = true; }\n    return result;\n  };\n}\nconst init = once(() => { console.log(\"setting up\"); return 42; });\nconsole.log(init(), init());",
"task": "<p>Write <code>makeIdGenerator(prefix)</code> that returns a function. Each call to that function returns the next ID: <code>\"user-1\"</code>, <code>\"user-2\"</code>, ... for prefix <code>\"user\"</code>. Separate generators must count independently.</p>",
"st": "function makeIdGenerator(prefix) {\n}",
"ck": "assert(typeof makeIdGenerator === \"function\", \"Keep the function name makeIdGenerator.\");\nconst u = makeIdGenerator(\"user\");\nconst o = makeIdGenerator(\"order\");\nassert(typeof u === \"function\", \"makeIdGenerator should return a function.\");\nassert(u() === \"user-1\" && u() === \"user-2\", \"Calls should return user-1, then user-2.\");\nassert(o() === \"order-1\", \"A separate generator starts its own count at 1.\");\nassert(u() === \"user-3\", \"The first generator keeps counting: user-3.\");",
"h": "let n = 0; return () => { n++; return `${prefix}-${n}`; };",
"s": "function makeIdGenerator(prefix) {\n  let n = 0;\n  return () => {\n    n++;\n    return `${prefix}-${n}`;\n  };\n}",
"deeper": "<p>Technically every function in JavaScript is a closure: each one keeps a link to the scope where it was defined (its <strong>lexical environment</strong>). It only becomes noticeable when the function outlives that scope.</p>\n<p>The classic closure bug used <code>var</code> in a loop: <code>for (var i = 0; i &lt; 3; i++) setTimeout(() => console.log(i))</code> prints <code>3, 3, 3</code>, because there's one shared <code>i</code>. With <code>let</code>, each iteration gets its own <code>i</code> and it prints <code>0, 1, 2</code>.</p>\n<p>Closures keep their variables alive, so a closure holding a large object prevents it from being garbage-collected. That's usually fine, but event listeners that are never removed are a common source of memory leaks in long-running web apps (Level 7).</p>",
"terms": [
[
"closure",
"A function plus the variables it remembers from where it was created."
],
[
"lexical environment",
"The scope a function was defined in."
],
[
"private state",
"Data only a closure can access."
],
[
"once",
"A wrapper that lets a function run only the first time."
]
],
"mistakes": [
"Expecting separate generators to share a count (each call to the factory creates new variables).",
"Using var in loops with callbacks.",
"Recreating the factory on every call, which resets the state."
],
"recap": [
"Inner functions remember outer variables.",
"Closures give functions private state.",
"Each factory call creates independent state.",
"let in loops gives each iteration its own variable."
],
"qs": [
{
"q": "What does this print?",
"w": "n lives on between calls.",
"p": 1,
"c": "function make() {\n  let n = 0;\n  return () => ++n;\n}\nconst f = make();\nf(); f();\nconsole.log(f());",
"a": "3"
},
{
"q": "What does this print?",
"w": "Each make() creates a fresh n.",
"p": 1,
"c": "function make() {\n  let n = 0;\n  return () => ++n;\n}\nmake()();\nmake()();\nconsole.log(make()());",
"o": [
"1",
"3",
"2"
],
"a": 0
},
{
"q": "What does this print?",
"w": "let gives each iteration its own i.",
"p": 1,
"c": "const fns = [];\nfor (let i = 0; i < 3; i++) fns.push(() => i);\nconsole.log(fns.map((f) => f()).join(\"\"));",
"a": "012"
},
{
"q": "What does this print?",
"w": "var has one shared i, which ends at 3.",
"p": 1,
"c": "const fns = [];\nfor (var i = 0; i < 3; i++) fns.push(() => i);\nconsole.log(fns.map((f) => f()).join(\"\"));",
"a": "333"
},
{
"q": "What does a closure let a function keep?",
"w": "Even after the outer function returns.",
"o": [
"The variables from where it was created",
"A copy of the global object",
"Its return value"
],
"a": 0
},
{
"q": "What is a function plus the variables it remembers called?",
"w": "Closures power private state and factories.",
"a": [
"closure",
"a closure"
]
}
]
},
{
"t": "Map and Set",
"m": 14,
"b": "<p>Two built-in collections cover jobs plain objects and arrays do awkwardly.</p>\n<p>A <strong>Set</strong> is a collection of <em>unique</em> values:</p>\n<ul><li><code>new Set([1, 2, 2, 3])</code> holds 1, 2, 3.</li><li><code>add</code>, <code>has</code>, <code>delete</code>, <code>size</code>.</li><li>Remove duplicates from an array: <code>[...new Set(list)]</code>.</li><li><code>has</code> is fast, even with millions of items, much faster than <code>array.includes</code>.</li></ul>\n<p>A <strong>Map</strong> is a collection of key–value pairs, like an object, but better as a dictionary:</p>\n<ul><li><code>map.set(key, value)</code>, <code>map.get(key)</code>, <code>has</code>, <code>delete</code>, <code>size</code>.</li><li>Keys can be <em>any</em> type (numbers, objects), not just strings.</li><li>It remembers insertion order and is directly iterable: <code>for (const [key, value] of map)</code>.</li></ul>\n<p>Use an object for a fixed \"record\" with known fields (a user). Use a Map for a lookup table with dynamic keys (counts per word, users by ID).</p>",
"ex": "const tags = new Set([\"js\", \"web\", \"js\", \"code\"]);\nconsole.log(tags.size, tags.has(\"web\"));\ntags.add(\"node\");\nconsole.log([...tags]);\nconsole.log([...new Set([3, 1, 3, 2, 1])]);\n\nconst stock = new Map();\nstock.set(\"apples\", 12).set(\"pears\", 4);\nstock.set(\"apples\", stock.get(\"apples\") - 2);\nconsole.log(stock.get(\"apples\"), stock.has(\"kiwis\"), stock.size);\nfor (const [fruit, qty] of stock) {\n  console.log(`${fruit}: ${qty}`);\n}\nconsole.log(stock);",
"task": "<p>Write <code>wordCounts(text)</code> that returns a <code>Map</code> from each lowercase word to how many times it appears. Split on single spaces. <code>wordCounts(\"the cat the hat\")</code> → <code>Map { \"the\" → 2, \"cat\" → 1, \"hat\" → 1 }</code>.</p>",
"st": "function wordCounts(text) {\n  const counts = new Map();\n  // count each word\n  return counts;\n}",
"ck": "assert(typeof wordCounts === \"function\", \"Keep the function name wordCounts.\");\nconst m = wordCounts(\"The cat the hat\");\nassert(m instanceof Map, \"Return a Map.\");\nassert(m.get(\"the\") === 2 && m.get(\"cat\") === 1 && m.get(\"hat\") === 1 && m.size === 3, \"Expected the → 2, cat → 1, hat → 1 (lowercase the words).\");",
"h": "for (const w of text.toLowerCase().split(\" \")) counts.set(w, (counts.get(w) ?? 0) + 1);",
"s": "function wordCounts(text) {\n  const counts = new Map();\n  for (const w of text.toLowerCase().split(\" \")) {\n    counts.set(w, (counts.get(w) ?? 0) + 1);\n  }\n  return counts;\n}",
"deeper": "<p>Maps and Sets use hashing internally, so <code>get</code>, <code>set</code>, <code>has</code> and <code>add</code> take about the same time no matter how many items there are: O(1) on average. Searching an array is O(n). That difference is the whole next-but-one lesson.</p>\n<p>Keys are compared with \"SameValueZero\" (like <code>===</code>, except NaN equals NaN). Objects are keys by <em>reference</em>: <code>map.set({ id: 1 }, \"x\")</code> then <code>map.get({ id: 1 })</code> is <code>undefined</code>, because it's a different object.</p>\n<p>ES2025 added set operations: <code>a.union(b)</code>, <code>a.intersection(b)</code>, <code>a.difference(b)</code>, <code>a.isSubsetOf(b)</code>. <code>WeakMap</code> and <code>WeakSet</code> hold object keys without keeping them alive, useful for caches attached to objects.</p>",
"terms": [
[
"Set",
"A collection of unique values."
],
[
"Map",
"A key–value collection with keys of any type, in insertion order."
],
[
"size",
"How many entries a Map or Set has."
],
[
"hashing",
"The technique that makes Map and Set lookups fast."
]
],
"mistakes": [
"Using map[key] instead of map.get(key).",
"Expecting two different objects with the same contents to be the same key.",
"Using .length on a Map or Set; it's .size."
],
"recap": [
"Set: unique values, fast has.",
"[...new Set(arr)] removes duplicates.",
"Map: any keys, get/set/has, iterable, ordered.",
"Objects for records, Maps for dynamic lookups."
],
"qs": [
{
"q": "What does this print?",
"w": "A string is iterable: b, a, n are the unique letters.",
"p": 1,
"c": "console.log(new Set(\"banana\").size);",
"a": "3"
},
{
"q": "What does this print?",
"w": "Setting an existing key replaces its value.",
"p": 1,
"c": "const m = new Map([[\"a\", 1]]);\nm.set(\"a\", 5);\nconsole.log(m.size, m.get(\"a\"));",
"a": "1 5"
},
{
"q": "What does this print?",
"w": "The Set drops duplicates; spread turns it back into an array.",
"p": 1,
"c": "console.log([...new Set([1, 1, 2, 3, 3])]);",
"a": [
"[ 1, 2, 3 ]",
"[1, 2, 3]",
"[1,2,3]"
]
},
{
"q": "What does this print?",
"w": "Object keys are compared by reference.",
"p": 1,
"c": "const m = new Map();\nm.set({ id: 1 }, \"x\");\nconsole.log(m.get({ id: 1 }));",
"o": [
"undefined",
"x"
],
"a": 0
},
{
"q": "Which property gives the number of items in a Map or Set?",
"w": "Maps and Sets use size.",
"o": [
"size",
"length",
"count"
],
"a": 0
},
{
"q": "What's the quickest way to remove duplicates from an array?",
"w": "Wrap it in a Set and spread it back.",
"a": [
"[...new Set(arr)]",
"Array.from(new Set(arr))",
"new Set",
"Set"
]
}
]
},
{
"t": "JSON",
"m": 12,
"b": "<p><strong>JSON</strong> (JavaScript Object Notation) is the text format the internet uses to send data. It looks like JavaScript objects and arrays, with stricter rules:</p>\n<ul><li>Property names must be in <strong>double quotes</strong>.</li><li>Values can be strings (double quotes), numbers, <code>true</code>/<code>false</code>, <code>null</code>, arrays and objects. No functions, <code>undefined</code>, dates or comments.</li><li>No trailing commas.</li></ul>\n<pre><code>{\"name\": \"Ada\", \"skills\": [\"math\", \"code\"], \"active\": true}</code></pre>\n<p>Two functions convert between JSON text and JavaScript values:</p>\n<ul><li><code>JSON.stringify(value)</code> → JSON text. Add <code>null, 2</code> for pretty indentation: <code>JSON.stringify(obj, null, 2)</code>.</li><li><code>JSON.parse(text)</code> → a JavaScript value. Throws a <code>SyntaxError</code> on invalid JSON, so wrap untrusted input in <code>try...catch</code>.</li></ul>\n<p>Web APIs return JSON, config files like <code>package.json</code> are JSON, and <code>localStorage</code> stores strings, so you'll stringify objects to save them and parse them to load them.</p>",
"ex": "const user = { name: \"Ada\", skills: [\"math\", \"code\"], active: true, nickname: undefined };\nconst text = JSON.stringify(user);\nconsole.log(text);\nconsole.log(typeof text);\nconst back = JSON.parse(text);\nconsole.log(back.skills[1]);\nconsole.log(JSON.stringify({ a: 1, b: [1, 2] }, null, 2));\ntry {\n  JSON.parse(\"{name: 'Ada'}\");\n} catch (err) {\n  console.log(\"Invalid JSON:\", err.name);\n}",
"task": "<p>Write <code>loadSettings(text)</code> that parses JSON text and returns the object. If the text isn't valid JSON, return the default <code>{ theme: \"light\" }</code> instead of crashing.</p>",
"st": "function loadSettings(text) {\n}",
"ck": "assert(typeof loadSettings === \"function\", \"Keep the function name loadSettings.\");\nconst s1 = loadSettings('{\"theme\": \"dark\", \"size\": 16}');\nassert(s1 && s1.theme === \"dark\" && s1.size === 16, \"Valid JSON should be parsed and returned.\");\nconst s2 = loadSettings(\"not json\");\nassert(s2 && s2.theme === \"light\", \"Invalid JSON should return { theme: \\\"light\\\" }.\");\nassert(/JSON\\.parse/.test(src) && /catch/.test(src), \"Use JSON.parse with try...catch.\");",
"h": "try { return JSON.parse(text); } catch { return { theme: \"light\" }; }",
"s": "function loadSettings(text) {\n  try {\n    return JSON.parse(text);\n  } catch {\n    return { theme: \"light\" };\n  }\n}",
"deeper": "<p><code>JSON.stringify</code> skips <code>undefined</code> and function values in objects (and turns them into <code>null</code> in arrays), converts dates to ISO strings, and throws on circular references and BigInts. Objects can customise their JSON with a <code>toJSON()</code> method; <code>JSON.parse</code> takes a \"reviver\" function to convert values back, for example ISO strings back into Dates.</p>\n<p>A quick deep copy trick is <code>JSON.parse(JSON.stringify(x))</code>, but it loses dates, Maps, undefined and more. <code>structuredClone(x)</code> is the modern, correct way (Level 3).</p>\n<p>JSON was popularised by Douglas Crockford in the early 2000s as a lighter alternative to XML and is now an official standard (RFC 8259). Nearly every language can read and write it, which is why APIs use it.</p>",
"terms": [
[
"JSON",
"A text format for data, based on JavaScript syntax."
],
[
"JSON.stringify",
"Converts a value to JSON text."
],
[
"JSON.parse",
"Converts JSON text back to a value."
],
[
"serialization",
"Turning data into text (or bytes) to store or send."
]
],
"mistakes": [
"Single quotes or unquoted keys in JSON text (JavaScript allows them; JSON doesn't).",
"Parsing untrusted text without try...catch.",
"Expecting dates to come back as Date objects after parsing."
],
"recap": [
"JSON is the internet's data format: double-quoted keys, no functions or undefined.",
"JSON.stringify turns values into text; JSON.parse turns text into values.",
"Wrap JSON.parse in try...catch for untrusted input.",
"Use JSON.stringify(x, null, 2) to read it easily."
],
"qs": [
{
"q": "What does this print?",
"w": "No spaces by default; keys in double quotes.",
"p": 1,
"c": "console.log(JSON.stringify({ a: 1, b: \"x\" }));",
"a": "{\"a\":1,\"b\":\"x\"}"
},
{
"q": "What does this print?",
"w": "JSON text becomes a real array.",
"p": 1,
"c": "console.log(JSON.parse(\"[1, 2, 3]\").length);",
"a": "3"
},
{
"q": "What does this print?",
"w": "undefined properties are skipped.",
"p": 1,
"c": "console.log(JSON.stringify({ a: undefined, b: 2 }));",
"o": [
"{\"b\":2}",
"{\"a\":undefined,\"b\":2}",
"{\"a\":null,\"b\":2}"
],
"a": 0
},
{
"q": "Is {'name': 'Ada'} valid JSON?",
"w": "Single quotes aren't allowed in JSON.",
"o": [
"Yes",
"No, JSON needs double quotes"
],
"a": 1
},
{
"q": "What does this print?",
"w": "stringify always produces text.",
"p": 1,
"c": "console.log(typeof JSON.stringify(42));",
"a": "string"
},
{
"q": "Which error does JSON.parse throw for invalid text?",
"w": "Catch it when parsing untrusted input.",
"a": "SyntaxError"
}
]
},
{
"t": "Dates and times",
"m": 12,
"b": "<p>JavaScript's <code>Date</code> represents a moment in time, stored as milliseconds since 1 January 1970 UTC (the <strong>Unix epoch</strong>).</p>\n<ul><li><code>new Date()</code> → now. <code>Date.now()</code> → now, as a number of milliseconds.</li><li><code>new Date(\"2026-11-29T12:00:00Z\")</code> parses an ISO 8601 string (the <code>Z</code> means UTC).</li><li><code>getFullYear()</code>, <code>getMonth()</code> (<strong>0 = January</strong>!), <code>getDate()</code> (day of month), <code>getDay()</code> (0 = Sunday), <code>getHours()</code>... and <code>getUTC...</code> versions.</li><li><code>toISOString()</code> → a standard UTC string for storing or sending.</li></ul>\n<p>Subtracting dates gives milliseconds: <code>(end - start) / 86_400_000</code> is days.</p>\n<p>For showing dates to people, use <code>Intl.DateTimeFormat</code> or <code>toLocaleDateString</code>, which handle languages and time zones: <code>date.toLocaleDateString(\"en-US\", { weekday: \"long\", month: \"long\", day: \"numeric\", timeZone: \"UTC\" })</code>.</p>\n<p>Time zones are the hard part. Store and compute in UTC; convert to local time only for display.</p>",
"ex": "const launch = new Date(\"2026-11-29T18:30:00Z\");\nconsole.log(launch.toISOString());\nconsole.log(launch.getUTCFullYear(), launch.getUTCMonth() + 1, launch.getUTCDate());\nconst end = new Date(\"2026-12-25T00:00:00Z\");\nconst days = Math.floor((end - launch) / 86_400_000);\nconsole.log(`${days} days until the 25th`);\nconsole.log(launch.toLocaleDateString(\"en-US\", { weekday: \"long\", month: \"long\", day: \"numeric\", timeZone: \"UTC\" }));\nconst fmt = new Intl.DateTimeFormat(\"en-US\", { hour: \"numeric\", minute: \"2-digit\", timeZone: \"America/Los_Angeles\" });\nconsole.log(fmt.format(launch));",
"task": "<p>Write <code>daysBetween(isoA, isoB)</code> that takes two ISO date strings like <code>\"2026-01-01\"</code> and returns the whole number of days between them (always positive).</p>",
"st": "function daysBetween(isoA, isoB) {\n}",
"ck": "assert(typeof daysBetween === \"function\", \"Keep the function name daysBetween.\");\nassert(daysBetween(\"2026-01-01\", \"2026-01-31\") === 30, \"Jan 1 to Jan 31 is 30 days.\");\nassert(daysBetween(\"2026-03-10\", \"2026-03-01\") === 9, \"The result should be positive whichever date comes first.\");\nassert(daysBetween(\"2024-02-28\", \"2024-03-01\") === 2, \"2024 is a leap year: Feb 28 to Mar 1 is 2 days.\");",
"h": "const ms = Math.abs(new Date(isoB) - new Date(isoA)); return Math.round(ms / 86400000);",
"s": "function daysBetween(isoA, isoB) {\n  const ms = Math.abs(new Date(isoB) - new Date(isoA));\n  return Math.round(ms / 86_400_000);\n}",
"deeper": "<p>Date-only strings like <code>\"2026-01-01\"</code> are parsed as UTC midnight, but date-time strings without a <code>Z</code> or offset (<code>\"2026-01-01T09:00\"</code>) are parsed as <em>local</em> time. That inconsistency causes many bugs; always include <code>Z</code> or an offset when you mean a specific moment.</p>\n<p>Days aren't always 24 hours locally: daylight saving time makes some 23 or 25 hours, which is why the solution rounds. Libraries like date-fns and Luxon handle calendars properly, and the new <strong>Temporal</strong> API (rolling out in browsers) finally gives JavaScript separate types for dates, times, zones and durations.</p>\n<p><code>Date</code> objects are mutable (<code>setDate</code> changes them in place), another reason Temporal was designed with immutable values.</p>",
"terms": [
[
"Unix epoch",
"1 January 1970 00:00 UTC, the zero point for timestamps."
],
[
"timestamp",
"A moment stored as milliseconds since the epoch."
],
[
"ISO 8601",
"The standard date format, like 2026-11-29T18:30:00Z."
],
[
"UTC",
"Coordinated Universal Time, the zone-free reference time."
],
[
"Intl.DateTimeFormat",
"Formats dates for a language and time zone."
]
],
"mistakes": [
"Forgetting getMonth() starts at 0 for January.",
"Parsing date-times without Z or an offset and getting local time.",
"Doing calendar math in local time and getting bitten by daylight saving."
],
"recap": [
"Dates are milliseconds since 1970 UTC.",
"getMonth() is 0-based; getDay() 0 is Sunday.",
"Subtract dates for milliseconds; divide by 86,400,000 for days.",
"Store in UTC; format with Intl for people."
],
"qs": [
{
"q": "What does this print?",
"w": "Months are 0-based, so March is 2.",
"p": 1,
"c": "console.log(new Date(\"2026-03-15T00:00:00Z\").getUTCMonth());",
"a": "2"
},
{
"q": "What does this print?",
"w": "Subtracting gives milliseconds.",
"p": 1,
"c": "const a = new Date(\"2026-01-01T00:00:00Z\");\nconst b = new Date(\"2026-01-08T00:00:00Z\");\nconsole.log((b - a) / 86400000);",
"a": "7"
},
{
"q": "What does this print?",
"w": "Timestamp 0 is the Unix epoch.",
"p": 1,
"c": "console.log(new Date(0).toISOString());",
"a": "1970-01-01T00:00:00.000Z"
},
{
"q": "What does getDay() return for a Sunday?",
"w": "0 is Sunday, 6 is Saturday.",
"o": [
"0",
"7",
"1"
],
"a": 0
},
{
"q": "What does the Z at the end of an ISO date-time mean?",
"w": "Z (\"Zulu\") means UTC.",
"o": [
"UTC",
"Zone unknown",
"Local time"
],
"a": 0
},
{
"q": "What's the new JavaScript API designed to replace Date?",
"w": "Temporal has separate types for dates, times and zones.",
"a": "Temporal"
}
]
},
{
"t": "Regular expressions",
"m": 16,
"b": "<p>A <strong>regular expression</strong> (regex) is a pattern for matching text. In JavaScript you write it between slashes: <code>/cat/</code>.</p>\n<p>Building blocks:</p>\n<ul><li><code>\\d</code> a digit, <code>\\w</code> a word character (letter, digit, _), <code>\\s</code> whitespace, <code>.</code> any character.</li><li><code>[aeiou]</code> one of these; <code>[^0-9]</code> anything but these; <code>[a-z]</code> a range.</li><li>Quantifiers: <code>+</code> one or more, <code>*</code> zero or more, <code>?</code> optional, <code>{3}</code> exactly 3, <code>{2,4}</code> 2 to 4.</li><li>Anchors: <code>^</code> start, <code>$</code> end, <code>\\b</code> word boundary.</li><li>Groups: <code>( )</code> capture parts; <code>(?&lt;name&gt; )</code> names them.</li><li>Flags after the slash: <code>g</code> all matches, <code>i</code> ignore case.</li></ul>\n<p>Using them:</p>\n<ul><li><code>/\\d+/.test(text)</code> → does it match?</li><li><code>text.match(/\\d+/g)</code> → all matches (or <code>null</code>).</li><li><code>text.replace(/\\s+/g, \" \")</code> → collapse whitespace.</li><li><code>text.split(/[,;]\\s*/)</code> → split on several separators.</li><li><code>/(?&lt;h&gt;\\d+):(?&lt;m&gt;\\d+)/.exec(\"9:45\").groups</code> → named parts.</li></ul>",
"ex": "const text = \"Order 66 shipped on 2026-11-29, order 67 pending.\";\nconsole.log(/\\d+/.test(text));\nconsole.log(text.match(/\\d+/g));\nconsole.log(text.replace(/order/gi, \"#\"));\nconst m = /(?<y>\\d{4})-(?<mo>\\d{2})-(?<d>\\d{2})/.exec(text);\nconsole.log(m.groups.y, m.groups.mo, m.groups.d);\nconsole.log(\"a, b;c ,d\".split(/\\s*[,;]\\s*/));\nconsole.log(/^\\d{5}$/.test(\"95814\"), /^\\d{5}$/.test(\"9581\"));",
"task": "<p>Write <code>isValidUsername(name)</code>: valid usernames are 3 to 16 characters, start with a letter, and contain only letters, digits and underscores. Use a regular expression with <code>^</code> and <code>$</code>.</p>",
"st": "function isValidUsername(name) {\n}",
"ck": "assert(typeof isValidUsername === \"function\", \"Keep the function name isValidUsername.\");\nassert(/\\^/.test(src) && /\\$\\//.test(src), \"Anchor the pattern with ^ and $ so the whole string must match.\");\nconst good = [\"ada\", \"Nigel_29\", \"x1y\", \"abcdefghijklmnop\"], bad = [\"ab\", \"1ada\", \"_ada\", \"ada smith\", \"ada-29\", \"abcdefghijklmnopq\", \"\"];\nfor (const g of good) assert(isValidUsername(g) === true, `\"${g}\" should be valid.`);\nfor (const b of bad) assert(isValidUsername(b) === false, `\"${b}\" should be invalid.`);",
"h": "return /^[A-Za-z]\\w{2,15}$/.test(name);",
"s": "function isValidUsername(name) {\n  return /^[A-Za-z]\\w{2,15}$/.test(name);\n}",
"deeper": "<p>Regexes are powerful but easy to make unreadable. Keep them small, test them with many examples (tools like regex101.com explain each part), and prefer string methods when they're enough. A famous joke: \"Some people, when confronted with a problem, think 'I know, I'll use regular expressions.' Now they have two problems.\"</p>\n<p>A regex with the <code>g</code> flag remembers its position (<code>lastIndex</code>) between <code>test</code> or <code>exec</code> calls, which causes alternating true/false results when reused. Use <code>matchAll</code> to loop over matches with their groups.</p>\n<p>Badly written patterns with nested quantifiers like <code>(a+)+</code> can take exponential time on certain inputs (\"catastrophic backtracking\"), which attackers exploit to freeze servers (ReDoS). Don't use regex to parse HTML or validate complex formats like email exactly; use a library or a simple sanity check.</p>",
"terms": [
[
"regular expression",
"A pattern that describes text to match."
],
[
"character class",
"[abc] or \\d: one character from a set."
],
[
"quantifier",
"How many times: +, *, ?, {n,m}."
],
[
"anchor",
"^ start, $ end, \\b word boundary."
],
[
"capture group",
"( ) saves the matched part; (?<name> ) names it."
],
[
"flag",
"Options after the pattern: g global, i case-insensitive."
]
],
"mistakes": [
"Forgetting ^ and $ when validating, so \"abc!!!\" matches /\\w+/.",
"Reusing a /g regex with test() and getting alternating results.",
"Not escaping special characters like . or ? when you mean them literally."
],
"recap": [
"/pattern/flags describes text.",
"test checks, match finds, replace substitutes, split divides.",
"Anchor validation patterns with ^ and $.",
"Keep regexes small and test them well."
],
"qs": [
{
"q": "What does this print?",
"w": "Three runs of digits: 1, 22, 333.",
"p": 1,
"c": "console.log(\"a1b22c333\".match(/\\d+/g).length);",
"a": "3"
},
{
"q": "What does this print?",
"w": "\\s+ matches each run of whitespace.",
"p": 1,
"c": "console.log(\"  lots   of   space \".trim().replace(/\\s+/g, \" \"));",
"a": "lots of space"
},
{
"q": "What does this print?",
"w": "^ requires the match at the start.",
"p": 1,
"c": "console.log(/^cat/.test(\"concat\"));",
"o": [
"false",
"true"
],
"a": 0
},
{
"q": "What does this print?",
"w": "The g flag replaces every match.",
"p": 1,
"c": "console.log(\"Hello World\".replace(/o/g, \"0\"));",
"a": "Hell0 W0rld"
},
{
"q": "What does \\d match?",
"w": "\\d is any digit 0–9.",
"o": [
"One digit",
"One letter",
"The letter d"
],
"a": 0
},
{
"q": "Which flag makes a regex ignore case?",
"w": "/pattern/i.",
"a": "i"
}
]
},
{
"t": "Recursion",
"m": 14,
"b": "<p>A <strong>recursive</strong> function calls itself to solve a smaller version of the same problem. Every recursive function needs two parts:</p>\n<ul><li>A <strong>base case</strong> that answers directly, without recursing (this stops it).</li><li>A <strong>recursive case</strong> that moves toward the base case.</li></ul>\n<pre><code>function factorial(n) {\n  if (n &lt;= 1) return 1;          // base case\n  return n * factorial(n - 1);    // recursive case\n}</code></pre>\n<p>Trace <code>factorial(3)</code>: it's <code>3 * factorial(2)</code> = <code>3 * 2 * factorial(1)</code> = <code>3 * 2 * 1</code> = <code>6</code>. Each call waits on the call stack until the one below it returns.</p>\n<p>Recursion fits problems that are naturally <strong>nested</strong>: folders inside folders, comments with replies, menus with submenus, JSON inside JSON, the web page's tree of elements. A loop is often simpler for flat repetition, so use recursion when the data itself is recursive.</p>\n<p>Without a base case (or if the recursive case doesn't get closer to it), the function calls itself until the stack overflows: <code>RangeError: Maximum call stack size exceeded</code>.</p>",
"ex": "function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}\nconsole.log(factorial(5));\n\nconst folder = {\n  name: \"root\",\n  files: [\"a.txt\"],\n  children: [\n    { name: \"docs\", files: [\"b.txt\", \"c.txt\"], children: [] },\n    { name: \"pics\", files: [], children: [{ name: \"2026\", files: [\"d.jpg\"], children: [] }] },\n  ],\n};\nfunction countFiles(dir) {\n  let total = dir.files.length;\n  for (const child of dir.children) total += countFiles(child);\n  return total;\n}\nconsole.log(countFiles(folder));",
"task": "<p>Write <code>sumNested(list)</code> that adds up all the numbers in an array that may contain other arrays, nested to any depth. <code>sumNested([1, [2, [3, 4]], 5])</code> → <code>15</code>. Use recursion and <code>Array.isArray</code>.</p>",
"st": "function sumNested(list) {\n}",
"ck": "assert(typeof sumNested === \"function\", \"Keep the function name sumNested.\");\nassert(!/\\.flat\\(/.test(src), \"Solve it with recursion instead of .flat().\");\nassert(sumNested([1, 2, 3]) === 6, \"sumNested([1, 2, 3]) should be 6.\");\nassert(sumNested([1, [2, [3, 4]], 5]) === 15, \"sumNested([1, [2, [3, 4]], 5]) should be 15.\");\nassert(sumNested([]) === 0 && sumNested([[], [[]]]) === 0, \"Empty arrays add nothing.\");\nassert(sumNested([[[[[[7]]]]]]) === 7, \"Any depth should work.\");",
"h": "let total = 0; for (const x of list) total += Array.isArray(x) ? sumNested(x) : x; return total;",
"s": "function sumNested(list) {\n  let total = 0;\n  for (const x of list) {\n    total += Array.isArray(x) ? sumNested(x) : x;\n  }\n  return total;\n}",
"deeper": "<p>Any recursive function can be rewritten with a loop and an explicit stack, and vice versa. JavaScript engines (except Safari's) don't optimize \"tail calls\", so very deep recursion (tens of thousands of levels) can overflow; for huge depths, use a loop.</p>\n<p>Naive recursion can repeat work enormously: a simple recursive Fibonacci recomputes the same values exponentially many times. <strong>Memoization</strong> (caching results in a Map) fixes it, turning exponential time into linear. That's the start of <em>dynamic programming</em>, a key algorithms technique.</p>\n<p>Many classic algorithms are naturally recursive: merge sort, quicksort, tree traversals and searching through every combination (backtracking).</p>",
"terms": [
[
"recursion",
"A function calling itself on a smaller problem."
],
[
"base case",
"The case answered directly, which stops the recursion."
],
[
"recursive case",
"The case that calls the function again, closer to the base."
],
[
"stack overflow",
"Running out of call stack from too many nested calls."
],
[
"memoization",
"Caching a function's results to avoid repeat work."
]
],
"mistakes": [
"Forgetting the base case.",
"A recursive case that doesn't get closer to the base case.",
"Forgetting to return the recursive call's result."
],
"recap": [
"Recursion = base case + recursive case.",
"It fits nested data: trees, folders, JSON.",
"Each call waits on the call stack.",
"Memoize to avoid repeated work."
],
"qs": [
{
"q": "What does this print?",
"w": "4 + 3 + 2 + 1 + 0.",
"p": 1,
"c": "function f(n) {\n  if (n === 0) return 0;\n  return n + f(n - 1);\n}\nconsole.log(f(4));",
"a": "10"
},
{
"q": "What does this print?",
"w": "Each call joins its number onto the rest.",
"p": 1,
"c": "function countdown(n) {\n  if (n < 0) return \"\";\n  return n + countdown(n - 1);\n}\nconsole.log(countdown(3));",
"a": "3210"
},
{
"q": "What does this print?",
"w": "Three levels of arrays.",
"p": 1,
"c": "function depth(x) {\n  return Array.isArray(x) ? 1 + Math.max(0, ...x.map(depth)) : 0;\n}\nconsole.log(depth([1, [2, [3]]]));",
"a": "3"
},
{
"q": "What error does infinite recursion cause?",
"w": "The call stack runs out of room.",
"o": [
"RangeError: Maximum call stack size exceeded",
"TypeError",
"SyntaxError"
],
"a": 0
},
{
"q": "What part of a recursive function stops it?",
"w": "Without it, recursion never ends.",
"a": [
"base case",
"the base case"
]
},
{
"q": "What's caching function results to avoid repeated work called?",
"w": "It turns exponential Fibonacci into linear.",
"o": [
"memoization",
"recursion",
"hoisting"
],
"a": 0
}
]
},
{
"t": "Big-O: measuring efficiency",
"m": 14,
"b": "<p>Two programs can give the same answer at wildly different speeds. <strong>Big-O notation</strong> describes how the work grows as the input size <em>n</em> grows:</p>\n<ul><li><strong>O(1)</strong>, constant: the same work whatever the size. Reading <code>arr[5]</code>, <code>map.get(key)</code>, <code>set.has(x)</code>.</li><li><strong>O(log n)</strong>, logarithmic: halving the problem each step. Binary search: a million items in about 20 steps.</li><li><strong>O(n)</strong>, linear: touching each item once. A loop, <code>includes</code>, <code>find</code>, <code>map</code>.</li><li><strong>O(n log n)</strong>: good sorting algorithms, including <code>sort()</code>.</li><li><strong>O(n²)</strong>, quadratic: a loop inside a loop over the same data. Fine for 100 items, painful for 100,000.</li><li><strong>O(2ⁿ)</strong>, exponential: trying every combination. Only works for tiny inputs.</li></ul>\n<p>Big-O ignores constant factors and small inputs; it's about the <em>shape</em> of growth. The classic win is replacing a nested loop that searches an array (O(n²)) with a <code>Set</code> or <code>Map</code> lookup (O(n)).</p>\n<p>Space counts too: building a new array of n items uses O(n) extra memory.</p>",
"ex": "// O(n²): for each item, search the rest\nfunction hasDuplicateSlow(list) {\n  for (let i = 0; i < list.length; i++) {\n    for (let j = i + 1; j < list.length; j++) {\n      if (list[i] === list[j]) return true;\n    }\n  }\n  return false;\n}\n// O(n): remember what we've seen\nfunction hasDuplicateFast(list) {\n  const seen = new Set();\n  for (const x of list) {\n    if (seen.has(x)) return true;\n    seen.add(x);\n  }\n  return false;\n}\nconst big = Array.from({ length: 20000 }, (_, i) => i);\nconsole.log(hasDuplicateSlow([1, 2, 3, 2]), hasDuplicateFast([1, 2, 3, 2]));\nconsole.log(hasDuplicateFast(big));",
"task": "<p>Write <code>commonItems(a, b)</code> that returns an array of the items in <code>a</code> that also appear in <code>b</code>, in <code>a</code>'s order. It must be O(n + m): build a <code>Set</code> from <code>b</code> instead of calling <code>b.includes</code> inside a loop. (The checker times it on 50,000 items.)</p>",
"st": "function commonItems(a, b) {\n  return a.filter((x) => b.includes(x));\n}",
"ck": "assert(typeof commonItems === \"function\", \"Keep the function name commonItems.\");\nassert(commonItems([1, 2, 3, 4], [4, 2, 9]).join() === \"2,4\", \"commonItems([1, 2, 3, 4], [4, 2, 9]) should be [2, 4].\");\nassert(/new Set/.test(src), \"Build a Set from b.\");\nassert(!/b\\.includes/.test(src), \"Don't call b.includes inside the loop; that's O(n × m).\");\nconst A = Array.from({ length: 50000 }, (_, i) => i), B = Array.from({ length: 50000 }, (_, i) => i * 2);\nassert(commonItems(A, B).length === 25000, \"On the big test, half of A should be found in B.\");",
"h": "const inB = new Set(b); return a.filter((x) => inB.has(x));",
"s": "function commonItems(a, b) {\n  const inB = new Set(b);\n  return a.filter((x) => inB.has(x));\n}",
"deeper": "<p>Big-O is usually quoted for the <strong>worst case</strong>. Average case can differ: hash lookups are O(1) on average but O(n) in a pathological worst case, and quicksort is O(n log n) on average but O(n²) in the worst case.</p>\n<p>Hidden costs matter in JavaScript: <code>includes</code>, <code>indexOf</code>, <code>shift</code>, <code>splice</code> and spread are all O(n). Calling one inside a loop silently makes the loop O(n²). That's the single most common performance bug in real code.</p>\n<p>Don't optimize blindly: for 50 items, clarity beats cleverness. Measure first with <code>performance.now()</code> or a profiler, then fix the part that's actually slow.</p>",
"terms": [
[
"Big-O",
"How work grows with input size, ignoring constants."
],
[
"O(1)",
"Constant time, independent of size."
],
[
"O(n)",
"Linear time: work grows in step with size."
],
[
"O(n²)",
"Quadratic time, typical of nested loops."
],
[
"O(log n)",
"Logarithmic time, from halving the problem each step."
]
],
"mistakes": [
"Calling includes, indexOf or find inside a loop over a big list.",
"Optimizing before measuring.",
"Forgetting that sort is O(n log n), not O(n)."
],
"recap": [
"Big-O describes growth, not exact speed.",
"Nested loops over the same data are O(n²).",
"Set and Map lookups are O(1) on average.",
"Measure before optimizing."
],
"qs": [
{
"q": "What's the Big-O of reading arr[i]?",
"w": "Index access doesn't depend on length.",
"o": [
"O(1)",
"O(n)",
"O(log n)"
],
"a": 0
},
{
"q": "What's the Big-O of two nested loops over the same n items?",
"w": "n × n work.",
"o": [
"O(n²)",
"O(2n)",
"O(n)"
],
"a": 0
},
{
"q": "About how many steps does binary search need for 1,000,000 sorted items?",
"w": "2^20 is about a million.",
"o": [
"1,000",
"500,000",
"20"
],
"a": 2
},
{
"q": "What does this print?",
"w": "Halving 1024 to 1 takes log2(1024) = 10 steps.",
"p": 1,
"c": "let steps = 0;\nfor (let n = 1024; n > 1; n = Math.floor(n / 2)) steps++;\nconsole.log(steps);",
"a": "10"
},
{
"q": "What's the Big-O of set.has(x)?",
"w": "Constant time on average.",
"a": [
"O(1)",
"constant"
]
},
{
"q": "What's the usual Big-O of a good comparison sort?",
"w": "Like the built-in sort.",
"a": [
"O(n log n)",
"n log n"
]
}
]
},
{
"t": "Searching and sorting algorithms",
"m": 18,
"b": "<p>Implementing classic algorithms yourself teaches how to reason about steps and efficiency, and they're standard interview questions.</p>\n<p><strong>Linear search</strong> checks each item in turn: O(n), works on any list.</p>\n<p><strong>Binary search</strong> works on a <em>sorted</em> list: compare with the middle item, then throw away the half that can't contain the target. O(log n).</p>\n<pre><code>function binarySearch(sorted, target) {\n  let lo = 0, hi = sorted.length - 1;\n  while (lo &lt;= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (sorted[mid] === target) return mid;\n    if (sorted[mid] &lt; target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}</code></pre>\n<p>Sorting algorithms:</p>\n<ul><li><strong>Selection / bubble / insertion sort</strong>: simple, O(n²). Insertion sort is fast on nearly-sorted data.</li><li><strong>Merge sort</strong>: split in half, sort each half recursively, merge the sorted halves. O(n log n), stable.</li><li><strong>Quicksort</strong>: pick a pivot, partition smaller/larger, recurse. O(n log n) on average.</li></ul>\n<p>In real code use the built-in <code>sort</code>; write these to understand them.</p>",
"ex": "function binarySearch(sorted, target) {\n  let lo = 0, hi = sorted.length - 1, steps = 0;\n  while (lo <= hi) {\n    steps++;\n    const mid = Math.floor((lo + hi) / 2);\n    if (sorted[mid] === target) return { index: mid, steps };\n    if (sorted[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return { index: -1, steps };\n}\nconst nums = Array.from({ length: 1000 }, (_, i) => i * 3);\nconsole.log(binarySearch(nums, 2997));\nconsole.log(binarySearch(nums, 1500));\n\nfunction insertionSort(list) {\n  const a = [...list];\n  for (let i = 1; i < a.length; i++) {\n    const x = a[i];\n    let j = i - 1;\n    while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; j--; }\n    a[j + 1] = x;\n  }\n  return a;\n}\nconsole.log(insertionSort([5, 2, 9, 1, 7]));",
"task": "<p>Implement <strong>merge sort</strong>. First write <code>merge(left, right)</code>, which merges two sorted arrays into one sorted array. Then write <code>mergeSort(list)</code>: arrays of length 0 or 1 are already sorted; otherwise split in half, <code>mergeSort</code> each half, and <code>merge</code> the results. Don't use the built-in <code>sort</code>.</p>",
"st": "function merge(left, right) {\n  const out = [];\n  let i = 0, j = 0;\n  // take the smaller front item each time\n  return out;\n}\n\nfunction mergeSort(list) {\n}",
"ck": "assert(typeof merge === \"function\" && typeof mergeSort === \"function\", \"Define merge and mergeSort.\");\nassert(!/\\.sort\\(|toSorted/.test(src), \"Don't use the built-in sort.\");\nassert(merge([1, 4, 9], [2, 3, 10]).join() === \"1,2,3,4,9,10\", \"merge([1, 4, 9], [2, 3, 10]) should be [1, 2, 3, 4, 9, 10].\");\nassert(merge([], [1, 2]).join() === \"1,2\" && merge([5], []).join() === \"5\", \"merge should handle empty arrays.\");\nassert(mergeSort([5, 2, 9, 1, 7, 3]).join() === \"1,2,3,5,7,9\", \"mergeSort([5, 2, 9, 1, 7, 3]) should be [1, 2, 3, 5, 7, 9].\");\nassert(mergeSort([]).length === 0 && mergeSort([4]).join() === \"4\", \"Arrays of length 0 or 1 come back as they are.\");\nconst big = Array.from({ length: 20000 }, (_, i) => (i * 7919) % 20000);\nconst sorted = mergeSort(big);\nlet ok = sorted.length === 20000;\nfor (let k = 1; k < sorted.length && ok; k++) if (sorted[k - 1] > sorted[k]) ok = false;\nassert(ok, \"mergeSort should correctly sort 20,000 numbers.\");",
"h": "In merge: while (i < left.length && j < right.length) push the smaller; then push the leftovers with ...left.slice(i), ...right.slice(j). In mergeSort: const mid = Math.floor(list.length / 2); return merge(mergeSort(list.slice(0, mid)), mergeSort(list.slice(mid)));",
"s": "function merge(left, right) {\n  const out = [];\n  let i = 0, j = 0;\n  while (i < left.length && j < right.length) {\n    if (left[i] <= right[j]) out.push(left[i++]);\n    else out.push(right[j++]);\n  }\n  return [...out, ...left.slice(i), ...right.slice(j)];\n}\n\nfunction mergeSort(list) {\n  if (list.length <= 1) return list;\n  const mid = Math.floor(list.length / 2);\n  return merge(mergeSort(list.slice(0, mid)), mergeSort(list.slice(mid)));\n}",
"deeper": "<p>Merge sort is \"divide and conquer\": split the problem, solve the halves, combine. The list is halved log n times, and each level of merging touches all n items, so it's O(n log n). It's stable because <code>&lt;=</code> takes from the left half first when items are equal.</p>\n<p>No comparison sort can beat O(n log n) in general; that's a proven lower bound. Special-purpose sorts like counting sort and radix sort reach O(n) by not comparing items, when the values are small integers.</p>\n<p>Binary search is famously easy to get subtly wrong: off-by-one errors with <code>lo</code>, <code>hi</code> and <code>mid</code>. Jon Bentley reported that most professional programmers he tested couldn't write a correct one on the first try. Test with empty lists, one item, the first item, the last item and missing values.</p>",
"terms": [
[
"linear search",
"Checking items one by one: O(n)."
],
[
"binary search",
"Halving a sorted range each step: O(log n)."
],
[
"merge sort",
"Divide-and-conquer sort, O(n log n) and stable."
],
[
"divide and conquer",
"Split a problem, solve the parts, combine the answers."
],
[
"pivot",
"The item quicksort partitions around."
]
],
"mistakes": [
"Using binary search on unsorted data.",
"Off-by-one errors in binary search bounds (lo <= hi, mid ± 1).",
"Forgetting to copy the leftovers in merge."
],
"recap": [
"Linear search is O(n) and works on anything.",
"Binary search is O(log n) but needs sorted data.",
"Simple sorts are O(n²); merge sort is O(n log n).",
"Use the built-in sort in real code."
],
"qs": [
{
"q": "What does this print?",
"w": "Checks index 2, then 4, then 5.",
"p": 1,
"c": "const a = [1, 3, 5, 7, 9, 11];\nlet lo = 0, hi = a.length - 1, steps = 0;\nwhile (lo <= hi) {\n  steps++;\n  const mid = Math.floor((lo + hi) / 2);\n  if (a[mid] === 11) break;\n  if (a[mid] < 11) lo = mid + 1; else hi = mid - 1;\n}\nconsole.log(steps);",
"a": "3"
},
{
"q": "What must be true before you can binary search a list?",
"w": "Halving only works if order tells you which half to keep.",
"o": [
"It must be sorted",
"It must be short",
"It must contain numbers only"
],
"a": 0
},
{
"q": "What's the Big-O of merge sort?",
"w": "log n levels of splitting, n work per level.",
"o": [
"O(n²)",
"O(n log n)",
"O(log n)"
],
"a": 1
},
{
"q": "Which simple sort is very fast on nearly-sorted data?",
"w": "It only shifts items that are out of place.",
"o": [
"insertion sort",
"selection sort",
"merge sort"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Always take the smaller front item.",
"p": 1,
"c": "function merge(a, b) {\n  const out = [];\n  while (a.length && b.length) out.push(a[0] <= b[0] ? a.shift() : b.shift());\n  return out.concat(a, b);\n}\nconsole.log(merge([2, 8], [1, 5, 9]).join(\" \"));",
"a": "1 2 5 8 9"
},
{
"q": "What's the strategy of splitting a problem, solving the parts, and combining called?",
"w": "Merge sort and quicksort both use it.",
"a": "divide and conquer"
}
]
},
{
"t": "Stacks, queues and linked lists",
"m": 16,
"b": "<p>Data structures are ways of organising data so the operations you need are fast.</p>\n<p>A <strong>stack</strong> is last-in, first-out (LIFO), like a pile of plates. In JavaScript, an array with <code>push</code> and <code>pop</code> is a perfect stack. Uses: undo history, the call stack, matching brackets, depth-first search.</p>\n<p>A <strong>queue</strong> is first-in, first-out (FIFO), like a line at a shop. <code>push</code> plus <code>shift</code> works but <code>shift</code> is O(n). For big queues, track a head index instead of shifting. Uses: task queues, breadth-first search, printers, message processing.</p>\n<p>A <strong>linked list</strong> is a chain of nodes, each holding a value and a reference to the next node: <code>{ value: 1, next: { value: 2, next: null } }</code>. Adding at the front is O(1) with no shifting, but reaching the 500th item means walking 500 links. JavaScript arrays are usually faster in practice, but linked structures are the foundation of trees and graphs.</p>\n<p>A <strong>tree</strong> is nodes with children (the DOM, file systems, JSON); a <strong>graph</strong> is nodes with connections (maps, social networks). You've already walked a tree with recursion.</p>",
"ex": "// Stack: check brackets are balanced\nfunction balanced(text) {\n  const pairs = { \")\": \"(\", \"]\": \"[\", \"}\": \"{\" };\n  const stack = [];\n  for (const ch of text) {\n    if (\"([{\".includes(ch)) stack.push(ch);\n    else if (ch in pairs) {\n      if (stack.pop() !== pairs[ch]) return false;\n    }\n  }\n  return stack.length === 0;\n}\nconsole.log(balanced(\"f(a[1], {b: 2})\"), balanced(\"(]\"), balanced(\"((\"));\n\n// Linked list\nlet list = null;\nfor (const v of [3, 2, 1]) list = { value: v, next: list };\nconst values = [];\nfor (let node = list; node; node = node.next) values.push(node.value);\nconsole.log(values);",
"task": "<p>Write a <code>Queue</code> as an object factory: <code>makeQueue()</code> returns an object with <code>enqueue(x)</code>, <code>dequeue()</code> (returns the oldest item, or <code>undefined</code> if empty) and <code>size()</code>. Make <code>dequeue</code> O(1): don't use <code>shift</code>; keep a <code>head</code> index instead.</p>",
"st": "function makeQueue() {\n  const items = [];\n  let head = 0;\n  return {\n    // enqueue(x) { ... },\n    // dequeue() { ... },\n    // size() { ... },\n  };\n}",
"ck": "assert(typeof makeQueue === \"function\", \"Keep the function name makeQueue.\");\nassert(!/\\.shift\\(/.test(src), \"Don't use shift(); track a head index.\");\nconst q = makeQueue();\nq.enqueue(\"a\"); q.enqueue(\"b\"); q.enqueue(\"c\");\nassert(q.size() === 3, \"After three enqueues, size() should be 3.\");\nassert(q.dequeue() === \"a\" && q.dequeue() === \"b\", \"dequeue should return items oldest first.\");\nassert(q.size() === 1, \"After two dequeues, size() should be 1.\");\nq.enqueue(\"d\");\nassert(q.dequeue() === \"c\" && q.dequeue() === \"d\" && q.dequeue() === undefined, \"Then c, d, and undefined when empty.\");\nassert(q.size() === 0, \"An empty queue has size 0.\");\nconst big = makeQueue(); for (let i = 0; i < 100000; i++) big.enqueue(i);\nlet last; for (let i = 0; i < 100000; i++) last = big.dequeue();\nassert(last === 99999, \"It should handle 100,000 items quickly.\");",
"h": "enqueue(x) { items.push(x); }, dequeue() { if (head >= items.length) return undefined; return items[head++]; }, size() { return items.length - head; }",
"s": "function makeQueue() {\n  const items = [];\n  let head = 0;\n  return {\n    enqueue(x) {\n      items.push(x);\n    },\n    dequeue() {\n      if (head >= items.length) return undefined;\n      return items[head++];\n    },\n    size() {\n      return items.length - head;\n    },\n  };\n}",
"deeper": "<p>The queue above never frees the space for dequeued items. Production queues either reset the array when it empties, or use a <strong>circular buffer</strong> (a fixed array where head and tail wrap around) or a linked list.</p>\n<p>Choosing the structure is choosing which operations are cheap. Arrays: fast index access, fast end changes, slow front changes. Linked lists: fast front changes, slow index access. Hash maps (Map, Set): fast lookups by key, no order by value. Heaps: fast \"give me the smallest\", used for priority queues and schedulers.</p>\n<p>Stacks and queues drive two fundamental search strategies: depth-first search (a stack, or recursion) explores one path deeply; breadth-first search (a queue) explores level by level, finding the shortest path in an unweighted graph.</p>",
"terms": [
[
"stack",
"Last-in, first-out: push and pop at one end."
],
[
"queue",
"First-in, first-out: add at the back, remove from the front."
],
[
"linked list",
"Nodes each pointing to the next."
],
[
"node",
"One element of a linked structure, holding a value and links."
],
[
"tree",
"Nodes with children, with a single root."
],
[
"graph",
"Nodes connected by edges, in any pattern."
]
],
"mistakes": [
"Using shift() on large arrays in a loop (O(n) each time).",
"Popping from an empty stack and not checking for undefined.",
"Losing the rest of a linked list by overwriting next too early."
],
"recap": [
"Stack: LIFO, push/pop.",
"Queue: FIFO; avoid shift for big queues.",
"Linked lists trade index access for cheap insertion.",
"Pick the structure whose fast operations you need most."
],
"qs": [
{
"q": "What does this print?",
"w": "Last in, first out: 3 is removed, then 2.",
"p": 1,
"c": "const s = [];\ns.push(1); s.push(2); s.push(3);\ns.pop();\nconsole.log(s.pop());",
"a": "2"
},
{
"q": "Which structure is first-in, first-out?",
"w": "Like a line at a shop.",
"o": [
"stack",
"queue",
"tree"
],
"a": 1
},
{
"q": "What does this print?",
"w": "Walk the links until next is null.",
"p": 1,
"c": "const list = { value: \"a\", next: { value: \"b\", next: { value: \"c\", next: null } } };\nlet n = 0;\nfor (let node = list; node; node = node.next) n++;\nconsole.log(n);",
"a": "3"
},
{
"q": "Which data structure does the JavaScript engine use to track function calls?",
"w": "The call stack.",
"o": [
"a stack",
"a queue",
"a linked list"
],
"a": 0
},
{
"q": "What's the time complexity of shift() on an array?",
"w": "Every other item moves down one place.",
"o": [
"O(n)",
"O(1)",
"O(log n)"
],
"a": 0
},
{
"q": "Which search strategy uses a queue and finds shortest paths in unweighted graphs?",
"w": "It explores level by level.",
"a": [
"breadth-first search",
"BFS",
"breadth first search"
]
}
]
},
{
"t": "Testing your code",
"m": 14,
"b": "<p>A <strong>test</strong> is code that checks other code automatically. Instead of re-checking by hand after every change, you run the tests and know in seconds whether everything still works. Every checker in this course is a set of tests.</p>\n<p>The simplest test is an assertion: a check that throws if something's wrong.</p>\n<pre><code>function assertEqual(actual, expected, name) {\n  if (actual !== expected) {\n    throw new Error(`${name}: expected ${expected}, got ${actual}`);\n  }\n  console.log(`✓ ${name}`);\n}\nassertEqual(add(2, 3), 5, \"adds two numbers\");</code></pre>\n<p>Good tests cover:</p>\n<ul><li>Typical cases (the happy path).</li><li><strong>Edge cases</strong>: empty input, one item, zero, negatives, very large values, duplicates.</li><li>Error cases: does invalid input throw the right error?</li></ul>\n<p><strong>Test-driven development (TDD)</strong> writes the tests first: write a failing test, write just enough code to pass it, then tidy up (red → green → refactor). Professional JavaScript uses test runners like <strong>Vitest</strong>, <strong>Jest</strong> or Node's built-in <code>node:test</code>; you'll set one up in Level 6.</p>",
"ex": "function assertEqual(actual, expected, name) {\n  const same = JSON.stringify(actual) === JSON.stringify(expected);\n  console.log(`${same ? \"✓\" : \"✗\"} ${name}${same ? \"\" : ` (expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)})`}`);\n}\nfunction median(nums) {\n  const s = [...nums].sort((a, b) => a - b);\n  const mid = Math.floor(s.length / 2);\n  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;\n}\nassertEqual(median([3, 1, 2]), 2, \"odd count\");\nassertEqual(median([4, 1, 3, 2]), 2.5, \"even count\");\nassertEqual(median([5]), 5, \"single item\");\nassertEqual(median([-3, -1, -2]), -2, \"negatives\");\nassertEqual(median([10, 9, 100]), 10, \"sorts numerically, not as text\");",
"task": "<p>The function <code>titleCase</code> is written for you. Write a function <code>runTests()</code> that returns an array of at least <strong>5</strong> test results, each <code>true</code> if a check passed. Include an empty string, a single word, extra spaces between words, and already-capitalised input. Each result should compare <code>titleCase(...)</code> to the expected string with <code>===</code>. All 5 should pass.</p>",
"st": "function titleCase(text) {\n  return text\n    .split(\" \")\n    .filter((w) => w)\n    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())\n    .join(\" \");\n}\n\nfunction runTests() {\n  return [\n    // titleCase(\"hello world\") === \"Hello World\",\n  ];\n}",
"ck": "assert(typeof runTests === \"function\", \"Define runTests().\");\nconst results = runTests();\nassert(Array.isArray(results) && results.length >= 5, \"Return an array of at least 5 test results.\");\nassert(results.every((r) => r === true), \"Every test should pass (each entry should be true).\");\nassert(/titleCase\\(\"\"\\)/.test(src), \"Include a test for the empty string: titleCase(\\\"\\\").\");\nassert(/titleCase\\(\"[^\"\\s]+\"\\)/.test(src), \"Include a single-word test.\");\nassert(/titleCase\\(\"[^\"]*  [^\"]*\"\\)/.test(src), \"Include a test with extra spaces between words.\");\nassert(/titleCase\\(\"[^\"]*[A-Z]{2}[^\"]*\"\\)/.test(src), \"Include already-capitalised input, like \\\"HELLO\\\".\");",
"h": "titleCase(\"\") === \"\", titleCase(\"code\") === \"Code\", titleCase(\"big   gap\") === \"Big Gap\", titleCase(\"HELLO THERE\") === \"Hello There\", ...",
"s": "function titleCase(text) {\n  return text\n    .split(\" \")\n    .filter((w) => w)\n    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())\n    .join(\" \");\n}\n\nfunction runTests() {\n  return [\n    titleCase(\"hello world\") === \"Hello World\",\n    titleCase(\"\") === \"\",\n    titleCase(\"code\") === \"Code\",\n    titleCase(\"big   gap\") === \"Big Gap\",\n    titleCase(\"HELLO THERE\") === \"Hello There\",\n  ];\n}",
"deeper": "<p>Tests come in layers: <strong>unit tests</strong> check one function in isolation; <strong>integration tests</strong> check pieces working together (your code plus a database); <strong>end-to-end tests</strong> drive the real app like a user would (tools like Playwright click through your web pages). Many fast unit tests and a few slow end-to-end tests is the classic \"testing pyramid\".</p>\n<p><strong>Regression tests</strong> pin bugs: when you fix a bug, add a test that would have caught it, so it can't come back. <strong>Code coverage</strong> tools show which lines your tests never run, but 100% coverage doesn't mean correct code, only that every line ran.</p>\n<p>Code that's hard to test is usually badly structured: too much in one function, hidden dependencies on time, randomness or the network. Making code testable (passing those in as parameters) improves the design itself.</p>",
"terms": [
[
"test",
"Code that automatically checks other code."
],
[
"assertion",
"A check that fails loudly if a condition is false."
],
[
"edge case",
"An input at the boundaries, like empty or very large."
],
[
"TDD",
"Test-driven development: test first, then code, then refactor."
],
[
"regression test",
"A test added after fixing a bug so it stays fixed."
],
[
"unit test",
"A test of one small piece in isolation."
]
],
"mistakes": [
"Only testing the happy path.",
"Tests that can never fail (comparing a value to itself).",
"Writing tests after the fact that just copy whatever the code currently outputs."
],
"recap": [
"Tests check code automatically and catch regressions.",
"Cover typical, edge and error cases.",
"TDD: red, green, refactor.",
"Testable code is usually better-designed code."
],
"qs": [
{
"q": "What does this print?",
"w": "One check ([].length === 1) fails.",
"p": 1,
"c": "const results = [1 + 1 === 2, \"a\".toUpperCase() === \"A\", [].length === 1];\nconsole.log(results.filter((r) => !r).length);",
"a": "1"
},
{
"q": "Which is an edge case for a function that averages a list?",
"w": "Dividing by zero lurks there.",
"o": [
"An empty list",
"A list of three numbers",
"A list of positive numbers"
],
"a": 0
},
{
"q": "What are TDD's three steps, in order?",
"w": "Failing test, passing code, then tidy.",
"o": [
"red, green, refactor",
"green, red, refactor",
"write, ship, test"
],
"a": 0
},
{
"q": "What's a test added after fixing a bug, to stop it coming back?",
"w": "It pins the bug.",
"a": [
"regression test",
"a regression test"
]
},
{
"q": "What's a test of one small function in isolation called?",
"w": "Integration and end-to-end tests cover bigger pieces.",
"a": [
"unit test",
"a unit test"
]
},
{
"q": "Does 100% code coverage prove your code is correct?",
"w": "Lines can run and still be wrong.",
"o": [
"Yes",
"No, it only shows every line ran during tests"
],
"a": 1
}
]
},
{
"t": "Problem solving: from task to code",
"m": 14,
"b": "<p>Knowing syntax isn't enough; the hard part is turning a problem into steps. A process that works for beginners and experts alike (based on George Pólya's <em>How to Solve It</em>):</p>\n<ol><li><strong>Understand the problem.</strong> Restate it in your own words. What are the inputs and outputs? Their types?</li><li><strong>Work examples by hand.</strong> Write 3–5 input → output pairs, including edge cases. If you can't do it by hand, you can't code it.</li><li><strong>Break it down.</strong> Notice what you did by hand. Write it as pseudocode steps.</li><li><strong>Solve a simpler version first.</strong> Ignore the hard part, get something working, then add it.</li><li><strong>Code, then test</strong> against your examples.</li><li><strong>Look back.</strong> Can it be clearer? Faster? What did you learn for next time?</li></ol>\n<p>Common patterns recur across problems: <em>accumulate</em> (sum, count, build), <em>find the best</em> (max, min, longest), <em>count with a Map</em>, <em>two pointers</em> (from both ends of a sorted list), <em>use a Set for \"have I seen this?\"</em>, and <em>sort first</em>. Recognising the pattern is half the solution.</p>",
"ex": "// Problem: is a string a palindrome, ignoring case, spaces and punctuation?\n// Examples: \"Racecar\" -> true, \"A man, a plan, a canal: Panama\" -> true, \"hello\" -> false, \"\" -> true\n// Steps: 1) keep only letters/digits, lowercased  2) compare from both ends inward\nfunction isPalindrome(text) {\n  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, \"\");\n  let i = 0, j = clean.length - 1;\n  while (i < j) {\n    if (clean[i] !== clean[j]) return false;\n    i++; j--;\n  }\n  return true;\n}\nfor (const t of [\"Racecar\", \"A man, a plan, a canal: Panama\", \"hello\", \"\"]) {\n  console.log(JSON.stringify(t), isPalindrome(t));\n}",
"task": "<p><strong>Two-sum:</strong> write <code>twoSum(nums, target)</code> that returns the indexes <code>[i, j]</code> (with <code>i &lt; j</code>) of the first pair of numbers that add up to <code>target</code>, or <code>null</code> if none exists. Aim for O(n) with a <code>Map</code> of \"value → index seen so far\". <code>twoSum([2, 7, 11, 15], 9)</code> → <code>[0, 1]</code>.</p>",
"st": "function twoSum(nums, target) {\n  // For each number, is (target - number) already in the Map?\n}",
"ck": "assert(typeof twoSum === \"function\", \"Keep the function name twoSum.\");\nconst r1 = twoSum([2, 7, 11, 15], 9);\nassert(Array.isArray(r1) && r1.join() === \"0,1\", \"twoSum([2, 7, 11, 15], 9) should be [0, 1].\");\nassert(twoSum([3, 2, 4], 6).join() === \"1,2\", \"twoSum([3, 2, 4], 6) should be [1, 2] (don't use the same item twice).\");\nassert(twoSum([3, 3], 6).join() === \"0,1\", \"twoSum([3, 3], 6) should be [0, 1].\");\nassert(twoSum([1, 2, 3], 100) === null, \"No pair should return null.\");\nassert(/new Map/.test(src), \"Use a Map for O(n).\");\nconst big = Array.from({ length: 200000 }, (_, i) => i * 2);\nassert(twoSum(big, 399994 + 399996).join() === \"199997,199998\", \"It should handle 200,000 numbers quickly.\");",
"h": "const seen = new Map(); for (let j = 0; j < nums.length; j++) { const need = target - nums[j]; if (seen.has(need)) return [seen.get(need), j]; if (!seen.has(nums[j])) seen.set(nums[j], j); } return null;",
"s": "function twoSum(nums, target) {\n  const seen = new Map();\n  for (let j = 0; j < nums.length; j++) {\n    const need = target - nums[j];\n    if (seen.has(need)) return [seen.get(need), j];\n    if (!seen.has(nums[j])) seen.set(nums[j], j);\n  }\n  return null;\n}",
"deeper": "<p>Two-sum is the most famous interview question on LeetCode, and it shows the key trade: the obvious nested loop is O(n²); spending O(n) memory on a Map makes it O(n). \"Trade memory for speed with a hash map\" solves a huge family of problems.</p>\n<p>When stuck, change the problem: solve it for 2 items, then 3; sort the input; work backwards from the output; or draw it. Time-box being stuck (say 20 minutes), then look at a hint, then <em>re-solve it yourself later</em> without the hint. That last step is where the learning happens.</p>\n<p>Practice sites (LeetCode, Exercism, Advent of Code, Codewars) build pattern recognition. Exercism's JavaScript track gives human mentoring for free, a great next step alongside this course.</p>",
"terms": [
[
"pseudocode",
"Plain-language steps written before code."
],
[
"decomposition",
"Breaking a problem into smaller ones."
],
[
"pattern",
"A reusable solution shape: accumulate, best-so-far, seen-set, two pointers..."
],
[
"two pointers",
"Indexes moving through a list (often from both ends) to avoid nested loops."
],
[
"trade-off",
"Giving up one resource (like memory) to gain another (like speed)."
]
],
"mistakes": [
"Coding before working examples by hand.",
"Trying to solve the whole problem at once instead of a simpler version first.",
"Never revisiting a solution after it passes."
],
"recap": [
"Understand, work examples, break down, simplify, code, test, look back.",
"Write edge cases as examples before coding.",
"Recognise common patterns.",
"Trade memory for speed with Maps and Sets."
],
"qs": [
{
"q": "What should you do before writing any code for a new problem?",
"w": "If you can't do it by hand, you can't code it.",
"o": [
"Work a few examples by hand, including edge cases",
"Pick the fastest algorithm",
"Write the tests for every possible input"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Reversed, it's the same: a palindrome.",
"p": 1,
"c": "const s = \"level\";\nconsole.log(s === [...s].reverse().join(\"\"));",
"a": "true"
},
{
"q": "What does this print?",
"w": "Two pointers on a sorted list.",
"p": 1,
"c": "const nums = [1, 4, 6, 9];\nlet i = 0, j = nums.length - 1, found = null;\nwhile (i < j) {\n  const sum = nums[i] + nums[j];\n  if (sum === 10) { found = [nums[i], nums[j]]; break; }\n  if (sum < 10) i++; else j--;\n}\nconsole.log(found.join(\"+\"));",
"a": "1+9"
},
{
"q": "What's the O(n) trick for two-sum?",
"w": "Trade memory for speed.",
"o": [
"Store values you've seen in a Map",
"Sort the array twice",
"Use two nested loops"
],
"a": 0
},
{
"q": "What's breaking a big problem into smaller ones called?",
"w": "Solve the small pieces, then combine.",
"a": [
"decomposition",
"problem decomposition"
]
},
{
"q": "Who wrote the classic problem-solving book How to Solve It?",
"w": "Understand, plan, carry out, look back.",
"a": [
"Pólya",
"Polya",
"George Polya",
"George Pólya"
]
}
]
},
{
"t": "Level project: text analyzer",
"m": 25,
"project": true,
"b": "<p>Build a text analyzer that uses most of Level 2: regex, Maps, sorting, higher-order functions and careful edge-case handling.</p>\n<p>Write <code>analyze(text)</code> returning an object:</p>\n<ul><li><code>words</code>: the number of words. A word is a run of letters, digits or apostrophes: use <code>text.toLowerCase().match(/[a-z0-9']+/g) ?? []</code>.</li><li><code>sentences</code>: the number of sentences, counted as runs of <code>.</code>, <code>!</code> or <code>?</code> (<code>/[.!?]+/g</code>), but at least 1 if there are any words.</li><li><code>avgWordLength</code>: average letters per word, rounded to 2 decimals (0 for no words).</li><li><code>top</code>: an array of the 3 most common words as <code>[word, count]</code> pairs, highest count first; ties broken alphabetically. Ignore these stop words: <code>the, a, an, and, of, to, is, in, it</code>.</li></ul>\n<p>Work examples by hand first, then build one property at a time and test each before moving on.</p>",
"ex": "const sample = \"The cat sat. The cat ran! Did the dog sit?\";\nconst words = sample.toLowerCase().match(/[a-z0-9']+/g) ?? [];\nconsole.log(words);\nconsole.log(sample.match(/[.!?]+/g)?.length ?? 0);\nconst counts = new Map();\nfor (const w of words) counts.set(w, (counts.get(w) ?? 0) + 1);\nconsole.log([...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 2));",
"task": "<p>Implement <code>analyze(text)</code> as described.</p>",
"st": "const STOP = new Set([\"the\", \"a\", \"an\", \"and\", \"of\", \"to\", \"is\", \"in\", \"it\"]);\n\nfunction analyze(text) {\n  return { words: 0, sentences: 0, avgWordLength: 0, top: [] };\n}",
"ck": "assert(typeof analyze === \"function\", \"Keep the function name analyze.\");\nconst r = analyze(\"The cat sat on the mat. The cat is fat! Is it? It is.\");\nassert(r.words === 14, \"words should be 14 for the sample text (got \" + r.words + \").\");\nassert(r.sentences === 4, \"sentences should be 4: . ! ? . (got \" + r.sentences + \").\");\nassert(r.avgWordLength === 2.57, \"avgWordLength should be 2.57 (36 letters / 14 words), got \" + r.avgWordLength + \".\");\nassert(Array.isArray(r.top) && JSON.stringify(r.top) === JSON.stringify([[\"cat\", 2], [\"fat\", 1], [\"mat\", 1]]), \"top should be [[\\\"cat\\\", 2], [\\\"fat\\\", 1], [\\\"mat\\\", 1]] (stop words removed, ties A to Z). Got \" + JSON.stringify(r.top));\nconst e = analyze(\"\");\nassert(e.words === 0 && e.sentences === 0 && e.avgWordLength === 0 && e.top.length === 0, \"Empty text should give 0, 0, 0 and [].\");\nconst n = analyze(\"no punctuation here\");\nassert(n.sentences === 1, \"Text with words but no punctuation is 1 sentence.\");\nassert(analyze(\"Don't stop, don't!\").top[0].join() === \"don't,2\", \"Apostrophes are part of words: don't appears twice.\");",
"h": "Build words first. sentences = Math.max(words.length ? 1 : 0, (text.match(/[.!?]+/g) ?? []).length). For top: count non-stop words in a Map, then [...counts].sort(...).slice(0, 3).",
"s": "const STOP = new Set([\"the\", \"a\", \"an\", \"and\", \"of\", \"to\", \"is\", \"in\", \"it\"]);\n\nfunction analyze(text) {\n  const words = text.toLowerCase().match(/[a-z0-9']+/g) ?? [];\n  const marks = (text.match(/[.!?]+/g) ?? []).length;\n  const sentences = words.length ? Math.max(1, marks) : 0;\n  const letters = words.reduce((sum, w) => sum + w.length, 0);\n  const avgWordLength = words.length ? Math.round((letters / words.length) * 100) / 100 : 0;\n  const counts = new Map();\n  for (const w of words) {\n    if (!STOP.has(w)) counts.set(w, (counts.get(w) ?? 0) + 1);\n  }\n  const top = [...counts]\n    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))\n    .slice(0, 3);\n  return { words: words.length, sentences, avgWordLength, top };\n}",
"deeper": "<p>Real text analysis (search engines, spell checkers, AI) starts exactly like this: <strong>tokenize</strong> (split into words), <strong>normalize</strong> (lowercase, strip punctuation), remove stop words, count. Scores like TF-IDF then weigh words that are frequent in one document but rare overall, which is how search engines rank pages.</p>\n<p>The regex <code>[a-z0-9']+</code> only handles English letters. For other languages, use Unicode property escapes: <code>/[\\p{L}\\p{N}']+/gu</code> matches letters and numbers in every script.</p>\n<p>Readability formulas like Flesch–Kincaid combine average sentence length and syllables per word to estimate reading level. You have most of the pieces; try it on your Mac.</p>",
"terms": [
[
"tokenize",
"Split text into words or symbols."
],
[
"normalize",
"Convert to a standard form (lowercase, no punctuation)."
],
[
"stop words",
"Very common words ignored in analysis."
],
[
"frequency count",
"How often each item occurs."
]
],
"mistakes": [
"Forgetting ?? [] after match, which returns null when nothing matches.",
"Sorting counts without a tie-breaker, giving unpredictable order.",
"Counting sentences as zero for text without punctuation."
],
"recap": [
"Tokenize with a regex, normalize, filter stop words.",
"Count with a Map; rank with sort and slice.",
"Handle empty input and missing punctuation.",
"Build and test one property at a time."
],
"mac": "<p>Point your analyzer at a real file: <code>import fs from \"node:fs\"; const text = fs.readFileSync(\"book.txt\", \"utf8\");</code>. Project Gutenberg has free classic books as plain text. Which words does <em>Frankenstein</em> use most?</p>",
"qs": [
{
"q": "What does this print?",
"w": "Two sentence-ending marks.",
"p": 1,
"c": "console.log((\"Hi there. Bye!\".match(/[.!?]+/g) ?? []).length);",
"a": "2"
},
{
"q": "What does this print?",
"w": "match returns null when nothing matches, so ?? supplies the default.",
"p": 1,
"c": "console.log(\"x\".match(/\\d/g) ?? \"none\");",
"a": "none"
},
{
"q": "What does this print?",
"w": "c has the highest count; a and b tie, so alphabetical.",
"p": 1,
"c": "const pairs = [[\"b\", 2], [\"a\", 2], [\"c\", 5]];\npairs.sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]));\nconsole.log(pairs.map((p) => p[0]).join(\"\"));",
"a": "cab"
},
{
"q": "What are very common words ignored in analysis called?",
"w": "the, a, of...",
"a": [
"stop words",
"stopwords"
]
},
{
"q": "What does tokenize mean?",
"w": "The first step of text processing.",
"o": [
"Split text into words or symbols",
"Encrypt text",
"Count characters"
],
"a": 0
},
{
"q": "Which regex flag is needed for Unicode property escapes like \\p{L}?",
"w": "/[\\p{L}]+/u.",
"o": [
"u",
"g",
"i"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "console.log([1, 2, 3, 4].filter((n) => n % 2).map((n) => n * 10));",
"o": [
"[ 10, 30 ]",
"[ 20, 40 ]",
"[ 10, 20, 30, 40 ]"
],
"a": "[ 10, 30 ]",
"why": "filter keeps odd numbers (n % 2 is truthy), then map multiplies."
},
{
"c": "console.log([3, 1, 2].reduce((a, b) => a * b, 1));",
"o": [
"6",
"0",
"7"
],
"a": "6",
"why": "1 × 3 × 1 × 2."
},
{
"c": "console.log([5, 25, 100].sort().join(\",\"));",
"o": [
"100,25,5",
"5,25,100",
"5,100,25"
],
"a": "100,25,5",
"why": "Default sort compares as strings."
},
{
"c": "const s = new Set([1, 2]);\ns.add(2); s.add(3);\nconsole.log(s.size);",
"o": [
"3",
"4",
"2"
],
"a": "3",
"why": "2 was already there."
},
{
"c": "console.log(JSON.parse('{\"a\":[1,2]}').a[1]);",
"o": [
"2",
"1",
"[1,2]"
],
"a": "2",
"why": "Parsed into a real object and array."
},
{
"c": "function f(n) { return n < 2 ? n : f(n - 1) + f(n - 2); }\nconsole.log(f(7));",
"o": [
"13",
"8",
"21"
],
"a": "13",
"why": "Fibonacci: 0 1 1 2 3 5 8 13."
},
{
"c": "const add = (a) => (b) => a + b;\nconst add5 = add(5);\nconsole.log(add5(add5(1)));",
"o": [
"11",
"6",
"10"
],
"a": "11",
"why": "1 + 5 + 5."
},
{
"c": "console.log(\"2026-11-29\".replace(/(\\d+)-(\\d+)-(\\d+)/, \"$3/$2/$1\"));",
"o": [
"29/11/2026",
"2026/11/29",
"$3/$2/$1"
],
"a": "29/11/2026",
"why": "$1, $2, $3 insert the captured groups."
},
{
"c": "console.log([[1, 2], [3]].flatMap((x) => x).length);",
"o": [
"3",
"2",
"5"
],
"a": "3",
"why": "flatMap flattens one level."
},
{
"c": "const m = new Map([[\"x\", 1]]);\nconsole.log(m.get(\"y\") ?? 0);",
"o": [
"0",
"undefined",
"1"
],
"a": "0",
"why": "get returns undefined for missing keys."
}
],
"bugs": [
{
"c": "const nums = [10, 9, 100];\nnums.sort();\nconsole.log(nums.join(\" \"));",
"o": "9 10 100",
"tip": "The default sort compares numbers as text.",
"fix": "const nums = [10, 9, 100];\nnums.sort((a, b) => a - b);\nconsole.log(nums.join(\" \"));"
},
{
"c": "const prices = [3, 4, 5];\nconst total = prices.reduce((sum, p) => { sum + p; }, 0);\nconsole.log(total);",
"o": "12",
"tip": "A braced callback needs to say what it gives back.",
"fix": "const prices = [3, 4, 5];\nconst total = prices.reduce((sum, p) => sum + p, 0);\nconsole.log(total);"
},
{
"c": "function fact(n) {\n  return n * fact(n - 1);\n}\nconsole.log(fact(5));",
"o": "120",
"tip": "Every recursive function needs a way to stop.",
"fix": "function fact(n) {\n  if (n <= 1) return 1;\n  return n * fact(n - 1);\n}\nconsole.log(fact(5));"
},
{
"c": "const users = [{ id: 1, name: \"Ana\" }, { id: 2, name: \"Ben\" }];\nconst ben = users.filter((u) => u.id === 2);\nconsole.log(ben.name);",
"o": "Ben",
"tip": "One method returns an array; another returns the item itself.",
"fix": "const users = [{ id: 1, name: \"Ana\" }, { id: 2, name: \"Ben\" }];\nconst ben = users.find((u) => u.id === 2);\nconsole.log(ben.name);"
},
{
"c": "const counts = new Map();\nfor (const w of [\"a\", \"b\", \"a\"]) counts[w] = (counts[w] ?? 0) + 1;\nconsole.log(counts.get(\"a\"));",
"o": "2",
"tip": "Maps have their own methods for reading and writing.",
"fix": "const counts = new Map();\nfor (const w of [\"a\", \"b\", \"a\"]) counts.set(w, (counts.get(w) ?? 0) + 1);\nconsole.log(counts.get(\"a\"));"
},
{
"c": "const text = \"cats and cats\";\nconsole.log(text.replace(\"cats\", \"dogs\"));",
"o": "dogs and dogs",
"tip": "Replace every match, not just the first.",
"fix": "const text = \"cats and cats\";\nconsole.log(text.replaceAll(\"cats\", \"dogs\"));"
},
{
"c": "const json = \"{'name': 'Ada'}\";\nconsole.log(JSON.parse(json).name);",
"o": "Ada",
"tip": "JSON is stricter about quotes than JavaScript.",
"fix": "const json = '{\"name\": \"Ada\"}';\nconsole.log(JSON.parse(json).name);"
},
{
"c": "const d = new Date(\"2026-03-15T00:00:00Z\");\nconsole.log(`Month: ${d.getUTCMonth()}`);",
"o": "Month: 3",
"tip": "Months are counted from 0.",
"fix": "const d = new Date(\"2026-03-15T00:00:00Z\");\nconsole.log(`Month: ${d.getUTCMonth() + 1}`);"
}
]
});
