/* generated from course-src/javascript/l1.txt — edit the source, not this file */
LEVELS.push({
"n": 1,
"title": "Core JavaScript",
"blurb": "Functions, arrays, objects, destructuring, string and number tools, errors and debugging: the everyday core of the language.",
"lessons": [
{
"t": "Functions",
"m": 14,
"b": "<p>A <strong>function</strong> is a named, reusable block of code. You <em>define</em> it once and <em>call</em> it as often as you like:</p>\n<pre><code>function greet() {\n  console.log(\"Hello!\");\n}\ngreet();\ngreet();</code></pre>\n<p>Functions are how programmers stop repeating themselves (the DRY principle: <em>Don't Repeat Yourself</em>). If you find yourself copying the same lines, that's a function waiting to be written.</p>\n<ul><li><code>function</code> starts the definition, then the name, then <code>( )</code>, then the body in <code>{ }</code>.</li><li>Defining a function doesn't run it. Calling it with <code>greet()</code> does.</li><li>Function names are verbs in camelCase: <code>calculateTotal</code>, <code>showMenu</code>.</li></ul>\n<p>Most functions take <strong>inputs</strong> (parameters) and hand back an <strong>output</strong> (a return value). That's the next lesson; here you'll get comfortable defining and calling.</p>",
"ex": "function drawLine() {\n  console.log(\"----------\");\n}\nfunction header() {\n  drawLine();\n  console.log(\" WEEKLY PLAN\");\n  drawLine();\n}\nheader();\nconsole.log(\"Mon: upper body\");\ndrawLine();",
"task": "<p>Write a function named <code>cheer</code> that prints <code>Go team!</code>, then call it three times.</p>",
"st": "// define cheer, then call it three times",
"ck": "assert(typeof cheer === \"function\", \"Define a function named cheer.\");\nassert(lines.length === 3 && lines.every(l => l === \"Go team!\"), \"Calling cheer three times should print Go team! three times.\");\nassert((src.match(/cheer\\(\\)/g) || []).length >= 3, \"Call cheer() three times rather than printing three times inside it.\");",
"h": "function cheer() { console.log(\"Go team!\"); } then cheer(); cheer(); cheer();",
"s": "function cheer() {\n  console.log(\"Go team!\");\n}\ncheer();\ncheer();\ncheer();",
"deeper": "<p>Functions declared with the <code>function</code> keyword are <strong>hoisted</strong>: JavaScript sets them up before running any code, so you can call one above the line where it's defined. That's why big files often put the main code at the top and helper functions below.</p>\n<p>In JavaScript, functions are <strong>values</strong>, just like numbers and strings. You can store them in variables, put them in arrays, and pass them to other functions. This \"first-class functions\" idea powers everything from event handlers to array methods like <code>map</code>, and you'll use it constantly from Level 2 on.</p>\n<p>Calling a function creates a fresh <strong>execution context</strong> (its own workspace for variables), pushed onto the <strong>call stack</strong>. When the function finishes, it's popped off and JavaScript returns to where the call happened. Error messages list this stack, which is how you trace where a bug came from.</p>",
"terms": [
[
"function",
"A named, reusable block of code."
],
[
"define",
"Write a function's code (it doesn't run yet)."
],
[
"call",
"Run a function by writing its name with ()."
],
[
"DRY",
"Don't Repeat Yourself: put repeated code in one place."
],
[
"hoisting",
"function declarations are set up before the code runs."
],
[
"call stack",
"The list of functions currently running, newest on top."
]
],
"mistakes": [
"Defining a function but never calling it.",
"Writing greet instead of greet(): without brackets you refer to the function but don't run it.",
"Giving functions vague names like doStuff."
],
"recap": [
"function name() { ... } defines; name() calls.",
"Functions remove repetition.",
"Function declarations are hoisted.",
"Functions are values you can store and pass around."
],
"qs": [
{
"q": "How many lines does this print?",
"w": "Each call runs the body once.",
"c": "function hi() {\n  console.log(\"hi\");\n}\nhi();\nhi();",
"o": [
"2",
"1",
"0"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Functions are values with type \"function\".",
"p": 1,
"c": "function shout() {\n  console.log(\"HEY\");\n}\nconsole.log(typeof shout);",
"a": "function"
},
{
"q": "What does this print?",
"w": "Function declarations are hoisted.",
"p": 1,
"c": "sayHi();\nfunction sayHi() {\n  console.log(\"hi\");\n}",
"o": [
"ReferenceError",
"hi",
"Nothing"
],
"a": 1
},
{
"q": "What does writing a function's name without () do?",
"w": "You need () to call it.",
"o": [
"Calls it",
"Refers to the function without running it",
"Deletes it"
],
"a": 1
},
{
"q": "What does DRY stand for?",
"w": "Put repeated code in one function.",
"a": [
"Don't Repeat Yourself",
"dont repeat yourself",
"do not repeat yourself"
]
},
{
"q": "What's the list of currently running functions called?",
"w": "Each call is pushed on; each return pops it off.",
"a": [
"call stack",
"the call stack",
"stack"
]
}
]
},
{
"t": "Parameters, defaults and return",
"m": 16,
"b": "<p><strong>Parameters</strong> are a function's inputs. List them in the brackets; when you call the function, the values you pass (<strong>arguments</strong>) fill them in order:</p>\n<pre><code>function area(width, height) {\n  return width * height;\n}\nconst room = area(4, 5); // 20</code></pre>\n<p><code>return</code> sends a value back to whoever called the function, and <strong>ends the function immediately</strong>. A function with no <code>return</code> gives back <code>undefined</code>.</p>\n<p>Printing and returning are different. <code>console.log</code> shows a value to a human; <code>return</code> hands it to the rest of your program so it can be stored, combined or tested. Good functions usually <em>return</em>, and let the caller decide whether to print.</p>\n<p><strong>Default parameters</strong> fill in when an argument is missing: <code>function greet(name = \"friend\") { ... }</code>. Without a default, a missing argument is <code>undefined</code>.</p>",
"ex": "function area(width, height) {\n  return width * height;\n}\nfunction greet(name = \"friend\") {\n  return `Hello, ${name}!`;\n}\nconsole.log(area(4, 5));\nconsole.log(area(2, 3) + area(1, 1));\nconsole.log(greet(\"Nigel\"));\nconsole.log(greet());",
"task": "<p>Write <code>tip(bill, percent = 18)</code> that <strong>returns</strong> the tip amount rounded to 2 decimal places as a number. <code>tip(50)</code> → <code>9</code>, <code>tip(80, 20)</code> → <code>16</code>, <code>tip(23.5, 15)</code> → <code>3.53</code>. Use <code>Math.round(x * 100) / 100</code> to round.</p>",
"st": "function tip(bill, percent = 18) {\n  // return the tip\n}",
"ck": "assert(typeof tip === \"function\", \"Keep the function named tip.\");\nassert(tip(50) === 9, \"tip(50) should return 9 (18% default). Did you return the value?\");\nassert(tip(80, 20) === 16, \"tip(80, 20) should return 16.\");\nassert(tip(23.5, 15) === 3.53, \"tip(23.5, 15) should return 3.53 (rounded to 2 decimals).\");",
"h": "return Math.round(bill * percent / 100 * 100) / 100;",
"s": "function tip(bill, percent = 18) {\n  return Math.round(bill * percent / 100 * 100) / 100;\n}",
"deeper": "<p>Arguments are matched by <strong>position</strong>. Pass too few and the rest are <code>undefined</code> (or their defaults); pass too many and the extras are ignored. When a function has many options, pass a single object instead (<code>createUser({ name, age, admin: true })</code>), which you'll do once you've met objects and destructuring.</p>\n<p>A <strong>pure function</strong> depends only on its parameters and has no side effects (no printing, no changing outside variables). <code>area</code> is pure: same inputs, same output, every time. Pure functions are easy to test and reason about, so aim for them wherever you can.</p>\n<p>Primitive arguments (numbers, strings) are copied in: changing a parameter inside the function doesn't affect the caller's variable. Objects and arrays behave differently, because the function receives a reference to the same object. Level 1's objects lesson explains why.</p>",
"terms": [
[
"parameter",
"A named input listed in a function's definition."
],
[
"argument",
"The actual value passed in when calling."
],
[
"return",
"Sends a value back and ends the function."
],
[
"default parameter",
"A value used when an argument is missing."
],
[
"pure function",
"Output depends only on inputs, with no side effects."
]
],
"mistakes": [
"Printing inside the function instead of returning, so the caller can't use the result.",
"Writing code after return and expecting it to run.",
"Forgetting that a function without return gives undefined."
],
"recap": [
"Parameters are inputs; arguments are the values passed.",
"return hands back a value and stops the function.",
"No return means undefined.",
"Defaults cover missing arguments."
],
"qs": [
{
"q": "What does this print?",
"w": "double(3) is 6, and double(6) is 12.",
"p": 1,
"c": "function double(n) {\n  return n * 2;\n}\nconsole.log(double(double(3)));",
"a": "12"
},
{
"q": "What does this print?",
"w": "f prints A, then returns undefined, which is printed.",
"c": "function f() {\n  console.log(\"A\");\n}\nconsole.log(f());",
"o": [
"A",
"A, then undefined (two lines)",
"undefined"
],
"a": 1
},
{
"q": "What does this print?",
"w": "The default fills in the missing argument.",
"p": 1,
"c": "function greet(name = \"you\") {\n  return \"Hi \" + name;\n}\nconsole.log(greet());",
"a": "Hi you"
},
{
"q": "What does this print?",
"w": "return ends the function; the console.log never runs.",
"p": 1,
"c": "function check(n) {\n  if (n > 0) return \"positive\";\n  return \"not positive\";\n  console.log(\"done\");\n}\nconsole.log(check(5));",
"o": [
"positive",
"positive then done",
"done"
],
"a": 0
},
{
"q": "What does this print?",
"w": "b is undefined, and 1 + undefined is NaN.",
"p": 1,
"c": "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(1));",
"a": "NaN"
},
{
"q": "In function area(w, h), what are w and h called?",
"w": "They're filled by the arguments you pass.",
"a": [
"parameters",
"parameter"
]
}
]
},
{
"t": "Arrow functions",
"m": 12,
"b": "<p>JavaScript has a shorter way to write functions, the <strong>arrow function</strong>:</p>\n<pre><code>const square = (n) => n * n;\nconst add = (a, b) => a + b;\nconst sayHi = () => console.log(\"hi\");</code></pre>\n<ul><li>Parameters go in brackets, then <code>=></code>, then the body.</li><li>If the body is a single expression, its value is returned automatically: no braces, no <code>return</code>.</li><li>With one parameter you can drop the brackets: <code>n => n * n</code> (this course keeps them for clarity).</li><li>For several statements, use braces and an explicit <code>return</code>: <code>(n) => { const sq = n * n; return sq + 1; }</code></li></ul>\n<p>Arrow functions shine when you pass a small function to another function, which happens constantly with arrays: <code>prices.map((p) => p * 1.1)</code>. You'll write dozens of these in Level 2.</p>\n<p>They also behave differently with <code>this</code> (they don't get their own), which matters for objects and classes. Rule of thumb: arrow functions for short callbacks, <code>function</code> declarations or methods for named, standalone or object behaviour.</p>",
"ex": "const square = (n) => n * n;\nconst add = (a, b) => a + b;\nconst describe = (name, age) => {\n  const next = age + 1;\n  return `${name} turns ${next} next year`;\n};\nconsole.log(square(7));\nconsole.log(add(2, 3));\nconsole.log(describe(\"Ada\", 36));",
"task": "<p>Write two arrow functions: <code>isEven</code> returns <code>true</code> if a number is even, and <code>fullName</code> takes <code>first</code> and <code>last</code> and returns them joined with a space.</p>",
"st": "// const isEven = ...\n// const fullName = ...",
"ck": "assert(typeof isEven === \"function\" && typeof fullName === \"function\", \"Define isEven and fullName.\");\nassert(/=>/.test(src), \"Use arrow functions (=>).\");\nassert(isEven(4) === true && isEven(7) === false && isEven(0) === true, \"isEven should return true for even numbers and false for odd.\");\nassert(fullName(\"Grace\", \"Hopper\") === \"Grace Hopper\", \"fullName(\\\"Grace\\\", \\\"Hopper\\\") should return \\\"Grace Hopper\\\".\");",
"h": "const isEven = (n) => n % 2 === 0;",
"s": "const isEven = (n) => n % 2 === 0;\nconst fullName = (first, last) => `${first} ${last}`;",
"deeper": "<p>Arrow functions (ES2015) differ from <code>function</code> in four ways: no own <code>this</code> (they use the surrounding one), no <code>arguments</code> object, they can't be called with <code>new</code>, and they aren't hoisted (they're values stored in a <code>const</code>, which exists only after its line runs).</p>\n<p>Returning an object literal needs brackets, or the braces are read as a function body: <code>() => ({ ok: true })</code>.</p>\n<p>A <strong>function expression</strong> (<code>const f = function () { ... }</code>) and an arrow function are both values assigned to a variable; a <strong>function declaration</strong> (<code>function f() { ... }</code>) is a statement. All three are common in real code, so get comfortable reading each.</p>",
"terms": [
[
"arrow function",
"A compact function written (params) => body."
],
[
"implicit return",
"An arrow function with no braces returns its expression automatically."
],
[
"callback",
"A function passed to another function to be called later."
],
[
"function expression",
"A function created as a value, often stored in a const."
]
],
"mistakes": [
"Adding braces but forgetting return: (n) => { n * 2 } returns undefined.",
"Returning an object without brackets: () => { a: 1 } returns undefined.",
"Using an arrow function as an object method that needs this."
],
"recap": [
"(a, b) => a + b returns a + b automatically.",
"Use braces and return for longer bodies.",
"Great for short callbacks.",
"Arrow functions have no own this and aren't hoisted."
],
"qs": [
{
"q": "What does this print?",
"w": "The single expression is returned automatically.",
"p": 1,
"c": "const triple = (n) => n * 3;\nconsole.log(triple(4));",
"a": "12"
},
{
"q": "What does this print?",
"w": "With braces you must write return.",
"p": 1,
"c": "const f = (n) => { n * 2; };\nconsole.log(f(5));",
"o": [
"10",
"undefined",
"Error"
],
"a": 1
},
{
"q": "What does this print?",
"w": "The brackets make the braces an object, not a body.",
"p": 1,
"c": "const make = () => ({ ok: true });\nconsole.log(make().ok);",
"a": "true"
},
{
"q": "Which correctly returns the sum?",
"w": "No braces means implicit return.",
"o": [
"(a, b) => { a + b }",
"(a, b) => a + b",
"(a, b) => return a + b"
],
"a": 1
},
{
"q": "What's a function passed into another function called?",
"w": "Array methods and event handlers take callbacks.",
"a": [
"callback",
"a callback",
"callback function"
]
},
{
"q": "Can you call an arrow function stored in a const before the line that defines it?",
"w": "Only function declarations are hoisted.",
"o": [
"Yes, it's hoisted",
"No, the const doesn't exist yet"
],
"a": 1
}
]
},
{
"t": "Scope: where variables live",
"m": 14,
"b": "<p><strong>Scope</strong> is the region of code where a variable can be used. <code>let</code> and <code>const</code> are <strong>block-scoped</strong>: they exist only inside the nearest <code>{ }</code>.</p>\n<pre><code>const app = \"Code Path\";     // global: visible everywhere\nfunction lesson() {\n  const topic = \"scope\";      // only inside lesson()\n  if (true) {\n    const detail = \"blocks\";  // only inside this if-block\n  }\n  // detail doesn't exist here\n}</code></pre>\n<ul><li>Inner code can see outer variables; outer code can't see inner ones.</li><li>A variable inside a function is a <strong>local</strong> variable: created on each call and gone when the call ends.</li><li>If an inner scope declares the same name, it <strong>shadows</strong> the outer one inside that block.</li></ul>\n<p>The old <code>var</code> keyword is <strong>function-scoped</strong>, not block-scoped, and is <em>hoisted</em> with the value <code>undefined</code>. So a <code>var</code> inside an <code>if</code> leaks out, and you can read it before its line without an error. These surprises are why modern code uses <code>let</code> and <code>const</code>.</p>\n<p>Keep variables in the smallest scope that works. Fewer globals means fewer places a bug can come from.</p>",
"ex": "const app = \"Code Path\";\nfunction show() {\n  const msg = \"inside\";\n  console.log(app, msg);\n}\nshow();\n\nconst x = \"outer\";\n{\n  const x = \"inner\";\n  console.log(x);\n}\nconsole.log(x);\n\nif (true) {\n  var leaky = \"var ignores blocks\";\n}\nconsole.log(leaky);",
"task": "<p>This counter function is broken: <code>count</code> resets every call. Move <code>let count = 0;</code> to the right scope so three calls print <code>1</code>, <code>2</code>, <code>3</code>.</p>",
"st": "function clickCounter() {\n  let count = 0;\n  count++;\n  console.log(count);\n}\nclickCounter();\nclickCounter();\nclickCounter();",
"ck": "assert(lines.join(\",\") === \"1,2,3\", \"Three calls should print 1, 2, 3. count must live outside the function so it survives between calls.\");\nassert(!/\\bvar\\b/.test(src), \"Use let, not var.\");",
"h": "Declare let count = 0; above the function, and only do count++ inside.",
"s": "let count = 0;\nfunction clickCounter() {\n  count++;\n  console.log(count);\n}\nclickCounter();\nclickCounter();\nclickCounter();",
"deeper": "<p>JavaScript uses <strong>lexical scope</strong>: what a function can see is decided by where it's <em>written</em>, not where it's called. Scopes nest like boxes, and looking up a name walks outward through the boxes (the <strong>scope chain</strong>) until it finds it, or throws a <code>ReferenceError</code>.</p>\n<p><code>let</code> and <code>const</code> are hoisted too, but into a <strong>temporal dead zone</strong>: using them before their line throws an error instead of giving <code>undefined</code>. That error is a feature: it catches use-before-definition bugs immediately.</p>\n<p>Keeping state in a global variable, like the counter above, works but is fragile: any code can change it. In Level 2 you'll use <strong>closures</strong> to give a function private state that nothing else can touch.</p>",
"terms": [
[
"scope",
"The region of code where a variable exists."
],
[
"block scope",
"let and const exist only inside their { } block."
],
[
"global variable",
"Declared outside every function and block; visible everywhere."
],
[
"local variable",
"Declared inside a function; exists only during a call."
],
[
"shadowing",
"An inner variable with the same name hiding an outer one."
],
[
"temporal dead zone",
"The period before a let/const line runs, when using it is an error."
]
],
"mistakes": [
"Declaring a variable inside a function and expecting it to keep its value between calls.",
"Using a variable outside the block it was declared in.",
"Using var and being surprised that it leaks out of blocks."
],
"recap": [
"let and const are block-scoped; var is function-scoped.",
"Inner code sees outer variables, not the other way round.",
"Local variables are recreated on every call.",
"Prefer the smallest scope that works."
],
"qs": [
{
"q": "What does this print?",
"w": "The inner n shadows the outer one only inside f.",
"p": 1,
"c": "const n = 1;\nfunction f() {\n  const n = 2;\n  return n;\n}\nconsole.log(f(), n);",
"a": "2 1"
},
{
"q": "What happens?",
"w": "const is block-scoped, so secret doesn't exist outside the braces.",
"c": "if (true) {\n  const secret = 42;\n}\nconsole.log(secret);",
"o": [
"42",
"undefined",
"ReferenceError"
],
"a": 2
},
{
"q": "What does this print?",
"w": "var ignores block scope.",
"p": 1,
"c": "if (true) {\n  var old = \"here\";\n}\nconsole.log(old);",
"o": [
"here",
"undefined",
"ReferenceError"
],
"a": 0
},
{
"q": "What does this print?",
"w": "var is hoisted with the value undefined.",
"p": 1,
"c": "console.log(typeof later);\nvar later = 1;",
"a": "undefined"
},
{
"q": "Which keyword is function-scoped rather than block-scoped?",
"w": "That's one reason to avoid it.",
"a": "var"
},
{
"q": "What's it called when an inner variable hides an outer one with the same name?",
"w": "The outer one is untouched; it's just hidden inside that block.",
"a": "shadowing"
}
]
},
{
"t": "Arrays",
"m": 14,
"b": "<p>An <strong>array</strong> is an ordered list of values, written in square brackets:</p>\n<pre><code>const lifts = [\"squat\", \"bench\", \"deadlift\"];</code></pre>\n<ul><li>Items are numbered from <strong>0</strong>: <code>lifts[0]</code> is <code>\"squat\"</code>, <code>lifts[2]</code> is <code>\"deadlift\"</code>.</li><li><code>.length</code> is how many items: <code>lifts.length</code> → <code>3</code>. The last index is always <code>length - 1</code>.</li><li><code>.at(-1)</code> gets the last item; negative numbers count from the end.</li><li>Reading an index that doesn't exist gives <code>undefined</code>, not an error.</li><li>Change an item by assigning: <code>lifts[1] = \"press\";</code></li></ul>\n<p>Arrays can hold any mix of values, including other arrays: <code>const grid = [[1, 2], [3, 4]]; grid[1][0]</code> → <code>3</code>.</p>\n<p>Node.js (and this app) prints arrays with spaces inside the brackets: <code>[ 1, 2, 3 ]</code>. Browsers show them a little differently in their consoles. It's the same array either way.</p>\n<p>A <code>const</code> array can still change its contents. <code>const</code> only stops you pointing the name at a <em>different</em> array.</p>",
"ex": "const lifts = [\"squat\", \"bench\", \"deadlift\"];\nconsole.log(lifts[0]);\nconsole.log(lifts.length);\nconsole.log(lifts.at(-1));\nlifts[1] = \"press\";\nconsole.log(lifts);\nconsole.log(lifts[10]);\nconst grid = [[1, 2], [3, 4]];\nconsole.log(grid[1][0]);",
"task": "<p>Given <code>const temps = [61, 67, 72, 70, 64];</code>, print the first temperature, the last temperature (using <code>.at(-1)</code>), and how many there are, each on its own line.</p>",
"st": "const temps = [61, 67, 72, 70, 64];",
"ck": "assert(lines.join(\",\") === \"61,64,5\", \"Print 61, then 64, then 5 on separate lines.\");\nassert(src.includes(\".at(-1)\") && src.includes(\".length\"), \"Use .at(-1) and .length rather than typing the numbers.\");",
"h": "console.log(temps[0]); console.log(temps.at(-1)); console.log(temps.length);",
"s": "const temps = [61, 67, 72, 70, 64];\nconsole.log(temps[0]);\nconsole.log(temps.at(-1));\nconsole.log(temps.length);",
"deeper": "<p>Arrays are objects under the hood: the indexes are property names, and <code>length</code> is one more than the highest index. Assigning <code>a[10] = \"x\"</code> on a 3-item array creates \"holes\" (empty slots) and makes length 11. Avoid this; use methods like <code>push</code> to add items.</p>\n<p>Variables hold <strong>references</strong> to arrays, not copies. <code>const b = a;</code> makes <code>b</code> point to the <em>same</em> array, so changing <code>b</code> changes what <code>a</code> sees. To copy, use <code>[...a]</code> (spread, later this level) or <code>a.slice()</code>.</p>\n<p><code>Array.isArray(x)</code> is the reliable way to check for an array, since <code>typeof []</code> is <code>\"object\"</code>.</p>",
"terms": [
[
"array",
"An ordered list of values in [ ]."
],
[
"index",
"An item's position, starting from 0."
],
[
"element",
"One item in an array."
],
[
"length",
"The number of elements."
],
[
"reference",
"A variable pointing to an array or object rather than holding a copy."
]
],
"mistakes": [
"Starting to count from 1: the first item is [0].",
"Using array[array.length] for the last item; it's undefined. Use length - 1 or .at(-1).",
"Thinking const makes the array's contents unchangeable."
],
"recap": [
"Arrays are ordered lists, indexed from 0.",
".length counts items; .at(-1) is the last.",
"Missing indexes give undefined.",
"const arrays can still change their contents."
],
"qs": [
{
"q": "What does this print?",
"w": "Index 1 is the second item.",
"p": 1,
"c": "const a = [\"x\", \"y\", \"z\"];\nconsole.log(a[1]);",
"a": "y"
},
{
"q": "What does this print?",
"w": "The last index is length - 1.",
"p": 1,
"c": "const a = [10, 20, 30];\nconsole.log(a[a.length - 1]);",
"a": "30"
},
{
"q": "What does this print?",
"w": "const arrays can still change their items.",
"p": 1,
"c": "const a = [1, 2, 3];\na[0] = 9;\nconsole.log(a);",
"a": [
"[ 9, 2, 3 ]",
"[9, 2, 3]",
"[9,2,3]"
]
},
{
"q": "What does this print?",
"w": "a and b refer to the same array.",
"p": 1,
"c": "const a = [1, 2];\nconst b = a;\nb.push(3);\nconsole.log(a.length);",
"o": [
"3",
"2"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Arrays are objects; use Array.isArray() to test for one.",
"p": 1,
"c": "console.log(typeof [1, 2]);",
"o": [
"array",
"object",
"list"
],
"a": 1
},
{
"q": "Which method gets the last item using a negative index?",
"w": ".at(-1) counts from the end.",
"a": [
"at",
".at",
".at(-1)",
"at(-1)"
]
}
]
},
{
"t": "Changing arrays",
"m": 14,
"b": "<p>Arrays come with methods for adding, removing and finding items:</p>\n<ul><li><code>push(x)</code> adds to the end; <code>pop()</code> removes and returns the last item.</li><li><code>unshift(x)</code> adds to the start; <code>shift()</code> removes and returns the first.</li><li><code>includes(x)</code> → <code>true</code>/<code>false</code>; <code>indexOf(x)</code> → its index, or <code>-1</code> if missing.</li><li><code>slice(start, end)</code> returns a <em>copy</em> of part of the array (end not included). It doesn't change the original.</li><li><code>splice(start, deleteCount, ...items)</code> removes and/or inserts items <em>in place</em>.</li><li><code>join(\", \")</code> turns an array into a string; <code>concat</code> joins arrays; <code>reverse()</code> reverses in place.</li></ul>\n<p>Watch which methods <strong>mutate</strong> (change) the array and which return something new. <code>push, pop, shift, unshift, splice, reverse, sort</code> mutate; <code>slice, concat, join, includes, indexOf</code> don't. Modern JavaScript adds non-mutating versions too: <code>toReversed()</code>, <code>toSorted()</code>, <code>toSpliced()</code>, <code>with(index, value)</code>.</p>",
"ex": "const queue = [\"Ana\", \"Ben\"];\nqueue.push(\"Cy\");\nqueue.unshift(\"Dee\");\nconsole.log(queue);\nconst first = queue.shift();\nconsole.log(first, queue);\nconsole.log(queue.includes(\"Ben\"), queue.indexOf(\"Zed\"));\nconsole.log(queue.slice(0, 2));\nqueue.splice(1, 1, \"Bo\", \"Bea\");\nconsole.log(queue);\nconsole.log(queue.join(\" -> \"));",
"task": "<p>Write <code>addUnique(list, item)</code> that adds <code>item</code> to the end of <code>list</code> only if it isn't already there, then returns the list. It should change the original array.</p>",
"st": "function addUnique(list, item) {\n  // add item only if it's missing\n  return list;\n}",
"ck": "assert(typeof addUnique === \"function\", \"Keep the function name addUnique.\");\nconst a = [\"milk\"];\nconst r = addUnique(a, \"eggs\");\nassert(r === a, \"Return the same list you were given (change it in place).\");\nassert(a.join() === \"milk,eggs\", \"addUnique([\\\"milk\\\"], \\\"eggs\\\") should give [\\\"milk\\\", \\\"eggs\\\"].\");\naddUnique(a, \"milk\");\nassert(a.length === 2, \"Adding an item that's already there shouldn't add it again.\");",
"h": "if (!list.includes(item)) list.push(item);",
"s": "function addUnique(list, item) {\n  if (!list.includes(item)) {\n    list.push(item);\n  }\n  return list;\n}",
"deeper": "<p><code>push</code> and <code>pop</code> work at the end of the array and are fast. <code>shift</code> and <code>unshift</code> work at the start and must move every other item, so they get slower as arrays grow. For a big queue, you'd use a different structure (Level 2).</p>\n<p><code>includes</code> finds <code>NaN</code>, but <code>indexOf</code> doesn't, because <code>indexOf</code> uses <code>===</code>. Both compare objects by reference, so <code>[{ id: 1 }].includes({ id: 1 })</code> is <code>false</code>: they're two different objects that look alike. To search by a property, use <code>find</code> or <code>some</code> (Level 2).</p>\n<p>Mutation surprises are a major source of bugs, especially in front-end frameworks like React, which detect changes by checking whether an array is a <em>new</em> array. That's why non-mutating methods like <code>toSorted</code> (ES2023) were added.</p>",
"terms": [
[
"push / pop",
"Add to / remove from the end."
],
[
"unshift / shift",
"Add to / remove from the start."
],
[
"slice",
"Copy part of an array without changing it."
],
[
"splice",
"Remove and insert items in place."
],
[
"mutate",
"Change an existing value rather than making a new one."
]
],
"mistakes": [
"Confusing slice (copies) with splice (changes in place).",
"Expecting indexOf to return false; it returns -1 when missing.",
"Using the return value of push as the array; push returns the new length."
],
"recap": [
"push/pop at the end, unshift/shift at the start.",
"includes and indexOf search.",
"slice copies; splice changes in place.",
"Know which methods mutate."
],
"qs": [
{
"q": "What does this print?",
"w": "push adds one item to the end.",
"p": 1,
"c": "const a = [1, 2, 3];\na.push(4);\nconsole.log(a.length);",
"a": "4"
},
{
"q": "What does this print?",
"w": "pop returns the removed item and shortens the array.",
"p": 1,
"c": "const a = [1, 2, 3];\nconsole.log(a.pop(), a.length);",
"a": "3 2"
},
{
"q": "What does this print?",
"w": "slice includes the start index and excludes the end.",
"p": 1,
"c": "const a = [\"a\", \"b\", \"c\", \"d\"];\nconsole.log(a.slice(1, 3));",
"o": [
"[ 'b', 'c' ]",
"[ 'b', 'c', 'd' ]",
"[ 'a', 'b', 'c' ]"
],
"a": 0
},
{
"q": "What does this print?",
"w": "-1 means not found.",
"p": 1,
"c": "console.log([\"x\", \"y\"].indexOf(\"z\"));",
"a": "-1"
},
{
"q": "What does this print?",
"w": "push returns the new length.",
"p": 1,
"c": "const a = [1, 2, 3];\nconst n = a.push(9);\nconsole.log(n);",
"o": [
"[ 1, 2, 3, 9 ]",
"4",
"9"
],
"a": 1
},
{
"q": "Which method removes items from the middle of an array, in place?",
"w": "splice(start, deleteCount).",
"a": [
"splice",
".splice"
]
}
]
},
{
"t": "Looping over arrays",
"m": 12,
"b": "<p>You'll loop over arrays constantly. JavaScript gives you several ways:</p>\n<ul><li><code>for (const item of items)</code>: the clearest way to visit each item.</li><li><code>for (let i = 0; i &lt; items.length; i++)</code>: when you need the index, or want to step differently.</li><li><code>for (const [i, item] of items.entries())</code>: index and item together.</li><li><code>items.forEach((item, i) => { ... })</code>: calls a function for each item.</li></ul>\n<p>A very common pattern is the <strong>accumulator</strong>: start a variable before the loop and update it inside.</p>\n<pre><code>let total = 0;\nfor (const price of prices) {\n  total += price;\n}</code></pre>\n<p>Use <code>for...of</code> by default. Don't use <code>for...in</code> on arrays: it loops over property <em>names</em> (as strings) and can include unexpected ones. <code>for...in</code> is for objects.</p>",
"ex": "const prices = [4.5, 3, 7.25];\nlet total = 0;\nfor (const price of prices) {\n  total += price;\n}\nconsole.log(`Total: ${total}`);\n\nconst names = [\"Ana\", \"Ben\", \"Cy\"];\nfor (const [i, name] of names.entries()) {\n  console.log(`${i + 1}. ${name}`);\n}\nnames.forEach((name) => console.log(name.toUpperCase()));",
"task": "<p>Write <code>countAbove(numbers, limit)</code> that returns how many numbers are greater than <code>limit</code>. Use a loop and a counter.</p>",
"st": "function countAbove(numbers, limit) {\n  let count = 0;\n  // loop here\n  return count;\n}",
"ck": "assert(typeof countAbove === \"function\", \"Keep the function name countAbove.\");\nassert(countAbove([5, 12, 8, 20], 10) === 2, \"countAbove([5, 12, 8, 20], 10) should be 2.\");\nassert(countAbove([], 3) === 0, \"An empty list should give 0.\");\nassert(countAbove([1, 2, 3], 3) === 0, \"Equal to the limit doesn't count: greater than only.\");\nassert(/for\\s*\\(|forEach/.test(src), \"Use a loop.\");",
"h": "for (const n of numbers) { if (n > limit) count++; }",
"s": "function countAbove(numbers, limit) {\n  let count = 0;\n  for (const n of numbers) {\n    if (n > limit) count++;\n  }\n  return count;\n}",
"deeper": "<p><code>forEach</code> can't be stopped early with <code>break</code>, and <code>return</code> inside it only ends that one callback. When you might stop early, use <code>for...of</code> with <code>break</code>, or a method like <code>find</code> or <code>some</code> that stops by itself (Level 2).</p>\n<p><code>for...of</code> works on any <strong>iterable</strong>: arrays, strings, Maps, Sets, and more. You'll learn how iteration works under the hood (and make your own iterables) in Level 3.</p>\n<p>Changing an array's length while looping over it (adding or removing items) leads to skipped or repeated items. Build a new array instead, which is exactly what <code>filter</code> and <code>map</code> do.</p>",
"terms": [
[
"for...of",
"Loops over each value of an iterable."
],
[
"forEach",
"An array method that calls a function for each item."
],
[
"entries()",
"Gives [index, item] pairs to loop over."
],
[
"accumulator",
"A variable updated inside a loop to build a result."
],
[
"iterable",
"Anything for...of can loop over."
]
],
"mistakes": [
"Using for...in on arrays (it gives index strings, not items).",
"Trying to break out of forEach.",
"Removing items from the array you're looping over."
],
"recap": [
"for...of is the default way to visit each item.",
"entries() gives index and item together.",
"Accumulators build totals, counts and results.",
"Use for...in only for objects."
],
"qs": [
{
"q": "What does this print?",
"w": "The accumulator adds each item.",
"p": 1,
"c": "let sum = 0;\nfor (const n of [2, 4, 6]) {\n  sum += n;\n}\nconsole.log(sum);",
"a": "12"
},
{
"q": "What does this print?",
"w": "for...in gives property names, which are strings.",
"c": "for (const i in [\"a\", \"b\"]) {\n  console.log(typeof i);\n}",
"o": [
"string, string (two lines)",
"number, number",
"a, b"
],
"a": 0
},
{
"q": "What does this print?",
"w": "forEach passes the item and its index.",
"p": 1,
"c": "let out = \"\";\n[\"x\", \"y\", \"z\"].forEach((ch, i) => { out += i + ch; });\nconsole.log(out);",
"a": "0x1y2z"
},
{
"q": "What does this print?",
"w": "A running \"best so far\" is another accumulator.",
"p": 1,
"c": "let longest = \"\";\nfor (const w of [\"fig\", \"banana\", \"kiwi\"]) {\n  if (w.length > longest.length) longest = w;\n}\nconsole.log(longest);",
"a": "banana"
},
{
"q": "Can you use break inside forEach?",
"w": "forEach always visits every item.",
"o": [
"Yes",
"No, use for...of if you need to stop early"
],
"a": 1
},
{
"q": "Which method gives [index, item] pairs?",
"w": "for (const [i, x] of arr.entries()).",
"a": [
"entries",
".entries()",
"entries()"
]
}
]
},
{
"t": "Objects",
"m": 14,
"b": "<p>An <strong>object</strong> groups related values under names. Each name–value pair is a <strong>property</strong>:</p>\n<pre><code>const workout = {\n  name: \"Push day\",\n  minutes: 55,\n  done: false,\n};</code></pre>\n<ul><li>Read with a dot: <code>workout.name</code>, or with brackets and a string: <code>workout[\"name\"]</code>.</li><li>Brackets let you use a property name stored in a variable: <code>const key = \"minutes\"; workout[key]</code>.</li><li>Change or add properties by assigning: <code>workout.done = true; workout.rating = 9;</code></li><li>Missing properties give <code>undefined</code>.</li></ul>\n<p>Objects model things: a user, a product, a lesson. Arrays of objects model collections: a list of users, an order's items. Most real-world JavaScript data looks like this, and it's exactly the shape of JSON data from web APIs.</p>\n<p>Shorthand: if a variable has the same name as the property, write it once: <code>const name = \"Ada\"; const user = { name };</code> is <code>{ name: \"Ada\" }</code>.</p>",
"ex": "const workout = {\n  name: \"Push day\",\n  minutes: 55,\n  done: false,\n};\nconsole.log(workout.name);\nworkout.done = true;\nworkout.rating = 9;\nconst key = \"minutes\";\nconsole.log(workout[key]);\nconsole.log(workout);\nconsole.log(workout.calories);\n\nconst items = [\n  { name: \"oats\", kcal: 150 },\n  { name: \"eggs\", kcal: 140 },\n];\nconsole.log(items[1].name);",
"task": "<p>Create an object <code>book</code> with properties <code>title</code> (<code>\"Dune\"</code>), <code>author</code> (<code>\"Frank Herbert\"</code>) and <code>pages</code> (<code>412</code>). Then set <code>read</code> to <code>true</code> and print <code>Dune by Frank Herbert (412 pages)</code> using the properties.</p>",
"st": "// const book = { ... };",
"ck": "assert(typeof book === \"object\" && book !== null, \"Create an object named book.\");\nassert(book.title === \"Dune\" && book.author === \"Frank Herbert\" && book.pages === 412, \"book needs title, author and pages with the given values.\");\nassert(book.read === true, \"Set book.read to true.\");\nassert(out.trim() === \"Dune by Frank Herbert (412 pages)\", \"Print: Dune by Frank Herbert (412 pages)\");\nassert(/book\\.title|book\\[\"title\"\\]/.test(src), \"Build the sentence from the object's properties.\");",
"h": "console.log(`${book.title} by ${book.author} (${book.pages} pages)`);",
"s": "const book = {\n  title: \"Dune\",\n  author: \"Frank Herbert\",\n  pages: 412,\n};\nbook.read = true;\nconsole.log(`${book.title} by ${book.author} (${book.pages} pages)`);",
"deeper": "<p>Like arrays, objects are held by <strong>reference</strong>. Passing an object to a function lets that function change the caller's object. That's useful sometimes and a source of bugs other times; Level 3 covers copying and immutability properly.</p>\n<p>Property names are strings (or symbols). Names that aren't valid identifiers need quotes and bracket access: <code>{ \"first-name\": \"Ada\" }</code> then <code>obj[\"first-name\"]</code>. Computed names use brackets in the literal: <code>{ [key]: value }</code>.</p>\n<p>The trailing comma after the last property is allowed and recommended: adding a property later changes one line instead of two, which keeps version-control diffs clean.</p>",
"terms": [
[
"object",
"A collection of named properties."
],
[
"property",
"A name–value pair in an object."
],
[
"dot notation",
"Reading a property as obj.name."
],
[
"bracket notation",
"Reading a property as obj[\"name\"] or obj[variable]."
],
[
"shorthand property",
"{ name } meaning { name: name }."
]
],
"mistakes": [
"Using obj.key when key is a variable holding the property name; use obj[key].",
"Forgetting commas between properties.",
"Expecting a missing property to throw an error; it's undefined."
],
"recap": [
"Objects group values under property names.",
"Dot for fixed names, brackets for names in variables.",
"Assign to add or change properties.",
"Arrays of objects model collections."
],
"qs": [
{
"q": "What does this print?",
"w": "Read each property with a dot.",
"p": 1,
"c": "const p = { x: 3, y: 4 };\nconsole.log(p.x + p.y);",
"a": "7"
},
{
"q": "What does this print?",
"w": "Brackets use the value of k as the property name.",
"p": 1,
"c": "const user = { name: \"Ana\" };\nconst k = \"name\";\nconsole.log(user[k]);",
"a": "Ana"
},
{
"q": "What does this print?",
"w": "user.k looks for a property literally named \"k\".",
"p": 1,
"c": "const user = { name: \"Ana\" };\nconsole.log(user.k);",
"o": [
"undefined",
"Ana",
"Error"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Shorthand properties take the variable names.",
"p": 1,
"c": "const name = \"Bo\";\nconst age = 3;\nconst pet = { name, age };\nconsole.log(pet);",
"a": [
"{ name: 'Bo', age: 3 }",
"{name: 'Bo', age: 3}",
"{ name: \"Bo\", age: 3 }"
]
},
{
"q": "What does this print?",
"w": "Index into the array, then read the property.",
"p": 1,
"c": "const cart = [{ item: \"tea\", qty: 2 }, { item: \"jam\", qty: 1 }];\nconsole.log(cart[0].qty + cart[1].qty);",
"a": "3"
},
{
"q": "Which notation must you use when the property name is stored in a variable?",
"w": "obj[variable].",
"o": [
"bracket notation",
"dot notation"
],
"a": 0
}
]
},
{
"t": "Working with objects",
"m": 14,
"b": "<p>Built-in tools for inspecting and looping over objects:</p>\n<ul><li><code>Object.keys(obj)</code> → array of property names.</li><li><code>Object.values(obj)</code> → array of values.</li><li><code>Object.entries(obj)</code> → array of <code>[key, value]</code> pairs, perfect for <code>for...of</code>.</li><li><code>\"key\" in obj</code> → is the property there? (<code>Object.hasOwn(obj, \"key\")</code> checks only the object's own properties.)</li><li><code>delete obj.key</code> removes a property.</li></ul>\n<pre><code>for (const [food, kcal] of Object.entries(menu)) {\n  console.log(`${food}: ${kcal}`);\n}</code></pre>\n<p>Objects nest: <code>user.address.city</code>. Use optional chaining (<code>user.address?.city</code>) when a level might be missing.</p>\n<p>An object is also a handy <strong>lookup table</strong> (a dictionary): <code>const prices = { small: 3, medium: 4, large: 5 };</code> then <code>prices[size]</code>. Counting things is a classic use: <code>counts[word] = (counts[word] ?? 0) + 1</code>.</p>",
"ex": "const menu = { oats: 150, eggs: 140, toast: 90 };\nconsole.log(Object.keys(menu));\nconsole.log(Object.values(menu));\nfor (const [food, kcal] of Object.entries(menu)) {\n  console.log(`${food}: ${kcal} kcal`);\n}\nconsole.log(\"eggs\" in menu, \"bacon\" in menu);\ndelete menu.toast;\nconsole.log(menu);\n\nconst counts = {};\nfor (const w of [\"a\", \"b\", \"a\", \"c\", \"a\"]) {\n  counts[w] = (counts[w] ?? 0) + 1;\n}\nconsole.log(counts);",
"task": "<p>Write <code>totalCalories(meal)</code> that takes an object like <code>{ oats: 150, eggs: 140 }</code> and returns the sum of its values.</p>",
"st": "function totalCalories(meal) {\n  // add up the values\n}",
"ck": "assert(typeof totalCalories === \"function\", \"Keep the function name totalCalories.\");\nassert(totalCalories({ oats: 150, eggs: 140 }) === 290, \"totalCalories({ oats: 150, eggs: 140 }) should be 290.\");\nassert(totalCalories({}) === 0, \"An empty meal should give 0.\");\nassert(totalCalories({ a: 1, b: 2, c: 3 }) === 6, \"It should work for any keys.\");",
"h": "let total = 0; for (const kcal of Object.values(meal)) total += kcal; return total;",
"s": "function totalCalories(meal) {\n  let total = 0;\n  for (const kcal of Object.values(meal)) {\n    total += kcal;\n  }\n  return total;\n}",
"deeper": "<p>Property order: integer-like keys come first in ascending order, then string keys in the order they were added. Don't rely on order for logic; if order matters, use an array (or a Map, Level 2).</p>\n<p><code>in</code> also finds properties inherited from the object's <strong>prototype</strong> (Level 3), such as <code>\"toString\" in {}</code> being <code>true</code>. <code>Object.hasOwn</code> avoids that. When an object is used as a dictionary of arbitrary keys (like user input), a <code>Map</code> is safer, because a key like <code>\"__proto__\"</code> can do strange things to plain objects.</p>\n<p><code>Object.assign(target, source)</code> and the spread syntax <code>{ ...a, ...b }</code> merge objects; later properties win. You'll use spread in two lessons.</p>",
"terms": [
[
"Object.keys / values / entries",
"Arrays of an object's names, values, or [name, value] pairs."
],
[
"in",
"Checks whether a property exists (including inherited ones)."
],
[
"Object.hasOwn",
"Checks only the object's own properties."
],
[
"delete",
"Removes a property."
],
[
"lookup table",
"An object used to look values up by key."
]
],
"mistakes": [
"Looping over an object with for...of directly (objects aren't iterable); use Object.entries.",
"Using obj[key]++ when the key doesn't exist yet (undefined + 1 is NaN).",
"Relying on property order."
],
"recap": [
"Object.keys/values/entries turn objects into arrays you can loop over.",
"in and Object.hasOwn check for properties.",
"Objects work as lookup tables and counters.",
"Use ?. for nested data that might be missing."
],
"qs": [
{
"q": "What does this print?",
"w": "Two property names.",
"p": 1,
"c": "console.log(Object.keys({ a: 1, b: 2 }).length);",
"a": "2"
},
{
"q": "What does this print?",
"w": "in checks whether the property exists.",
"p": 1,
"c": "const o = { x: 1 };\nconsole.log(\"x\" in o, \"y\" in o);",
"a": "true false"
},
{
"q": "What does this print?",
"w": "undefined + 1 is NaN. Start counts with ?? 0.",
"p": 1,
"c": "const c = {};\nc.n++;\nconsole.log(c.n);",
"o": [
"NaN",
"1",
"undefined"
],
"a": 0
},
{
"q": "What does this print?",
"w": "entries gives [key, value] pairs.",
"p": 1,
"c": "let s = \"\";\nfor (const [k, v] of Object.entries({ a: 1, b: 2 })) {\n  s += k + v;\n}\nconsole.log(s);",
"a": "a1b2"
},
{
"q": "What happens with for (const x of { a: 1 })?",
"w": "Plain objects aren't iterable; use Object.entries.",
"o": [
"It loops over the values",
"TypeError: the object is not iterable",
"It loops over the keys"
],
"a": 1
},
{
"q": "Which keyword removes a property from an object?",
"w": "delete obj.prop.",
"a": "delete"
}
]
},
{
"t": "Methods and this",
"m": 12,
"b": "<p>A function stored in an object is a <strong>method</strong>. Inside a method, <code>this</code> refers to the object the method was called on:</p>\n<pre><code>const account = {\n  owner: \"Nigel\",\n  balance: 100,\n  deposit(amount) {\n    this.balance += amount;\n    return this.balance;\n  },\n};\naccount.deposit(50); // 150</code></pre>\n<p><code>deposit(amount) { ... }</code> is shorthand for <code>deposit: function (amount) { ... }</code>. Methods let an object carry both its <strong>data</strong> and the <strong>behaviour</strong> that works on that data, the core idea of object-oriented programming.</p>\n<p><code>this</code> is decided by <em>how</em> a function is called: in <code>account.deposit(50)</code>, it's whatever is before the dot. That has consequences:</p>\n<ul><li>Arrow functions don't have their own <code>this</code>, so don't use them as methods that need it.</li><li>Pulling a method off its object (<code>const d = account.deposit; d(5)</code>) loses <code>this</code>.</li></ul>\n<p>Level 3 covers <code>this</code> in depth (and <code>bind</code>, <code>call</code>, classes). For now: write methods with the shorthand and call them with the dot.</p>",
"ex": "const account = {\n  owner: \"Nigel\",\n  balance: 100,\n  deposit(amount) {\n    this.balance += amount;\n    return this.balance;\n  },\n  describe() {\n    return `${this.owner} has $${this.balance}`;\n  },\n};\naccount.deposit(50);\nconsole.log(account.describe());",
"task": "<p>Add two methods to <code>counter</code>: <code>increment()</code> adds 1 to <code>count</code>, and <code>reset()</code> sets it back to 0. Both should use <code>this</code>.</p>",
"st": "const counter = {\n  count: 0,\n  // increment() { ... },\n  // reset() { ... },\n};",
"ck": "assert(typeof counter.increment === \"function\" && typeof counter.reset === \"function\", \"Add increment and reset methods.\");\ncounter.count = 0; counter.increment(); counter.increment();\nassert(counter.count === 2, \"Two increments should make count 2. Use this.count.\");\ncounter.reset();\nassert(counter.count === 0, \"reset() should set count back to 0.\");\nassert(src.includes(\"this.count\"), \"Use this.count inside the methods.\");",
"h": "increment() { this.count++; },",
"s": "const counter = {\n  count: 0,\n  increment() {\n    this.count++;\n  },\n  reset() {\n    this.count = 0;\n  },\n};",
"deeper": "<p>In strict mode (which this app uses, and which modules and classes always use), calling a function without an object gives <code>this</code> the value <code>undefined</code>. So the detached method <code>d(5)</code> throws a <code>TypeError</code> trying to read <code>undefined.balance</code>, which is easier to debug than the old sloppy-mode behaviour of silently using the global object.</p>\n<p>Returning <code>this</code> from methods allows <strong>method chaining</strong>: <code>counter.increment().increment()</code>. Many libraries (jQuery, query builders) are designed around it.</p>\n<p>Objects that bundle data and methods are the starting point for classes (Level 3), which are a cleaner way to create many objects of the same shape.</p>",
"terms": [
[
"method",
"A function stored as an object's property."
],
[
"this",
"The object a method was called on."
],
[
"method shorthand",
"name() { ... } inside an object literal."
],
[
"method chaining",
"Calling methods one after another, each returning the object."
]
],
"mistakes": [
"Using an arrow function for a method that needs this.",
"Forgetting this and writing count instead of this.count.",
"Calling a method without its object, which loses this."
],
"recap": [
"Methods are functions stored on objects.",
"this is the object before the dot when calling.",
"Use method shorthand, not arrows, when you need this.",
"Objects bundle data with behaviour."
],
"qs": [
{
"q": "What does this print?",
"w": "this is dog, because dog is before the dot.",
"p": 1,
"c": "const dog = {\n  name: \"Rex\",\n  speak() {\n    return this.name + \" says woof\";\n  },\n};\nconsole.log(dog.speak());",
"a": "Rex says woof"
},
{
"q": "What does this print?",
"w": "Each add returns this, so they chain.",
"p": 1,
"c": "const c = {\n  n: 1,\n  add() { this.n += 1; return this; },\n};\nc.add().add();\nconsole.log(c.n);",
"a": "3"
},
{
"q": "What does this print?",
"w": "Arrow functions don't get their own this; at the top of a module it's undefined.",
"p": 1,
"c": "const o = {\n  v: 5,\n  get: () => typeof this,\n};\nconsole.log(o.get());",
"o": [
"undefined",
"object",
"number"
],
"a": 0
},
{
"q": "In obj.run(), what is this inside run?",
"w": "The object before the dot.",
"o": [
"obj",
"run",
"the global object"
],
"a": 0
},
{
"q": "What's a function stored on an object called?",
"w": "Methods give objects behaviour.",
"a": [
"method",
"a method"
]
},
{
"q": "What does returning this from each method allow?",
"w": "obj.a().b().c().",
"a": [
"method chaining",
"chaining"
]
}
]
},
{
"t": "Destructuring",
"m": 12,
"b": "<p><strong>Destructuring</strong> unpacks values from arrays and objects into variables in one line.</p>\n<p>From objects, by property name:</p>\n<pre><code>const user = { name: \"Ada\", age: 36, city: \"London\" };\nconst { name, age } = user;          // name = \"Ada\", age = 36\nconst { city: town } = user;         // rename: town = \"London\"\nconst { country = \"UK\" } = user;     // default if missing</code></pre>\n<p>From arrays, by position:</p>\n<pre><code>const [first, second] = [\"gold\", \"silver\", \"bronze\"];\nconst [, , third] = [\"gold\", \"silver\", \"bronze\"]; // skip with commas</code></pre>\n<p>It's especially useful in <strong>function parameters</strong>, which turn an options object into named inputs:</p>\n<pre><code>function createUser({ name, admin = false }) { ... }\ncreateUser({ name: \"Ada\" });</code></pre>\n<p>Swap two variables without a temporary: <code>[a, b] = [b, a];</code></p>",
"ex": "const user = { name: \"Ada\", age: 36, city: \"London\" };\nconst { name, age } = user;\nconsole.log(name, age);\nconst { city: town, country = \"UK\" } = user;\nconsole.log(town, country);\n\nconst [gold, silver] = [\"Ana\", \"Ben\", \"Cy\"];\nconsole.log(gold, silver);\n\nlet a = 1, b = 2;\n[a, b] = [b, a];\nconsole.log(a, b);\n\nfunction label({ title, price = 0 }) {\n  return `${title}: $${price}`;\n}\nconsole.log(label({ title: \"Tea\", price: 3 }));\nconsole.log(label({ title: \"Water\" }));",
"task": "<p>Write <code>describeLift({ name, weight, reps = 5 })</code> using destructuring in the parameter, returning a string like <code>Squat: 5 x 225</code> (reps x weight).</p>",
"st": "function describeLift(lift) {\n  return `${lift.name}: ${lift.reps} x ${lift.weight}`;\n}",
"ck": "assert(typeof describeLift === \"function\", \"Keep the function name describeLift.\");\nassert(/describeLift\\s*\\(\\s*\\{/.test(src), \"Destructure in the parameter list: describeLift({ name, weight, reps = 5 }).\");\nassert(describeLift({ name: \"Squat\", weight: 225 }) === \"Squat: 5 x 225\", \"describeLift({ name: \\\"Squat\\\", weight: 225 }) should use 5 reps by default.\");\nassert(describeLift({ name: \"Bench\", weight: 185, reps: 3 }) === \"Bench: 3 x 185\", \"Passing reps should override the default.\");",
"h": "function describeLift({ name, weight, reps = 5 }) { return `${name}: ${reps} x ${weight}`; }",
"s": "function describeLift({ name, weight, reps = 5 }) {\n  return `${name}: ${reps} x ${weight}`;\n}",
"deeper": "<p>Destructuring works on anything iterable (array patterns) and anything with properties (object patterns), and it nests: <code>const { address: { city } } = user;</code>. Deep nesting gets hard to read; destructure one level at a time when in doubt.</p>\n<p>Destructuring <code>null</code> or <code>undefined</code> throws a <code>TypeError</code>. For an optional options object, give the whole parameter a default: <code>function f({ a = 1 } = {}) { ... }</code>.</p>\n<p>React code is full of destructuring: <code>const [count, setCount] = useState(0);</code> unpacks an array, and components destructure their props: <code>function Card({ title, children })</code>.</p>",
"terms": [
[
"destructuring",
"Unpacking values from arrays or objects into variables."
],
[
"object pattern",
"{ a, b } = obj, matching by property name."
],
[
"array pattern",
"[x, y] = arr, matching by position."
],
[
"default value",
"A fallback used when the unpacked value is undefined."
]
],
"mistakes": [
"Using array brackets for an object (or the reverse).",
"Destructuring undefined, for example a missing options argument, without a default.",
"Forgetting that object destructuring matches names, not positions."
],
"recap": [
"{ a, b } = obj unpacks by name; [x, y] = arr by position.",
"Rename with { a: newName }; add defaults with =.",
"Destructure options objects in parameters.",
"[a, b] = [b, a] swaps."
],
"qs": [
{
"q": "What does this print?",
"w": "Object destructuring matches by name, not order.",
"p": 1,
"c": "const { x, y } = { y: 2, x: 1 };\nconsole.log(x, y);",
"a": "1 2"
},
{
"q": "What does this print?",
"w": "The comma skips the first item.",
"p": 1,
"c": "const [, second] = [10, 20, 30];\nconsole.log(second);",
"a": "20"
},
{
"q": "What does this print?",
"w": "The default is used because size is missing.",
"p": 1,
"c": "const { size = \"M\" } = { color: \"red\" };\nconsole.log(size);",
"a": "M"
},
{
"q": "What does this print?",
"w": "Array destructuring swaps the values.",
"p": 1,
"c": "let a = 1, b = 2;\n[a, b] = [b, a];\nconsole.log(a + \"-\" + b);",
"a": "2-1"
},
{
"q": "What does this print?",
"w": "name: who renames the variable.",
"p": 1,
"c": "const { name: who } = { name: \"Bo\" };\nconsole.log(who);",
"o": [
"Bo",
"name",
"undefined"
],
"a": 0
},
{
"q": "Which correctly unpacks the first two items of an array?",
"w": "Square brackets for arrays.",
"o": [
"const { a, b } = arr;",
"const [a, b] = arr;",
"const (a, b) = arr;"
],
"a": 1
}
]
},
{
"t": "Spread and rest",
"m": 12,
"b": "<p>The three dots <code>...</code> do two opposite jobs depending on where they appear.</p>\n<p><strong>Spread</strong> expands an array or object into its parts:</p>\n<ul><li>Copy an array: <code>const copy = [...nums];</code></li><li>Combine arrays: <code>[...a, ...b, 99]</code></li><li>Copy and update an object: <code>const updated = { ...user, age: 37 };</code> (later properties win)</li><li>Pass array items as arguments: <code>Math.max(...nums)</code></li></ul>\n<p><strong>Rest</strong> gathers many values into one array or object:</p>\n<ul><li>Any number of arguments: <code>function sum(...nums) { ... }</code></li><li>The remaining items: <code>const [first, ...others] = list;</code></li><li>The remaining properties: <code>const { password, ...safeUser } = user;</code></li></ul>\n<p>Spread copies are <strong>shallow</strong>: the top level is new, but nested arrays and objects are still shared. Level 3 shows how to deep-copy with <code>structuredClone</code>.</p>",
"ex": "const a = [1, 2], b = [3, 4];\nconst both = [...a, ...b, 5];\nconsole.log(both);\nconsole.log(Math.max(...both));\n\nconst user = { name: \"Ada\", age: 36 };\nconst older = { ...user, age: 37 };\nconsole.log(user.age, older.age);\n\nfunction sum(...nums) {\n  let total = 0;\n  for (const n of nums) total += n;\n  return total;\n}\nconsole.log(sum(1, 2, 3, 4));\n\nconst [leader, ...pack] = [\"Ana\", \"Ben\", \"Cy\"];\nconsole.log(leader, pack);\nconst { age, ...rest } = user;\nconsole.log(rest);",
"task": "<p>Write <code>average(...nums)</code> that takes any number of arguments and returns their average. If called with no arguments, return <code>0</code>.</p>",
"st": "function average() {\n  // use a rest parameter\n}",
"ck": "assert(typeof average === \"function\", \"Keep the function name average.\");\nassert(/average\\s*\\(\\s*\\.\\.\\./.test(src), \"Use a rest parameter: average(...nums).\");\nassert(average(2, 4, 6) === 4, \"average(2, 4, 6) should be 4.\");\nassert(average(5) === 5, \"average(5) should be 5.\");\nassert(average() === 0, \"average() with no arguments should return 0.\");",
"h": "if (nums.length === 0) return 0; then add them up and divide by nums.length.",
"s": "function average(...nums) {\n  if (nums.length === 0) return 0;\n  let total = 0;\n  for (const n of nums) total += n;\n  return total / nums.length;\n}",
"deeper": "<p>Spread works on any iterable: <code>[...\"hey\"]</code> gives <code>[\"h\", \"e\", \"y\"]</code>, and <code>[...new Set(list)]</code> removes duplicates (Sets in Level 2). Object spread copies only an object's own enumerable properties.</p>\n<p>The rest parameter replaced the old <code>arguments</code> object, which looked like an array but wasn't one and doesn't exist in arrow functions. A rest parameter must be last: <code>function f(a, ...more)</code>.</p>\n<p>\"Copy, then change the copy\" (<code>{ ...state, count: state.count + 1 }</code>) is the core pattern of immutable updates used by React and Redux. Because it creates a new object, frameworks can tell something changed just by comparing references.</p>",
"terms": [
[
"spread",
"... expanding an array, object or iterable into individual parts."
],
[
"rest",
"... gathering the remaining values into an array or object."
],
[
"rest parameter",
"function f(...args) collects any number of arguments."
],
[
"shallow copy",
"A copy whose nested objects are still shared with the original."
]
],
"mistakes": [
"Expecting a spread copy to also copy nested objects.",
"Putting a rest parameter anywhere but last.",
"Using spread on huge arrays as function arguments (Math.max(...millions)), which can overflow the call stack."
],
"recap": [
"Spread expands: [...a, ...b], { ...obj, key: value }, f(...args).",
"Rest gathers: f(...args), [first, ...rest], { a, ...others }.",
"Spread makes shallow copies.",
"Copy-then-change is the immutable update pattern."
],
"qs": [
{
"q": "What does this print?",
"w": "Both arrays are spread into a new one.",
"p": 1,
"c": "console.log([...[1, 2], ...[3]]);",
"a": [
"[ 1, 2, 3 ]",
"[1, 2, 3]",
"[1,2,3]"
]
},
{
"q": "What does this print?",
"w": "The copy changes; the original doesn't.",
"p": 1,
"c": "const o = { a: 1, b: 2 };\nconst p = { ...o, b: 9 };\nconsole.log(o.b, p.b);",
"a": "2 9"
},
{
"q": "What does this print?",
"w": "ys gathers everything after the first item.",
"p": 1,
"c": "const [x, ...ys] = [1, 2, 3, 4];\nconsole.log(ys.length);",
"a": "3"
},
{
"q": "What does this print?",
"w": "The rest parameter collects all the arguments.",
"p": 1,
"c": "function count(...args) {\n  return args.length;\n}\nconsole.log(count(\"a\", \"b\", \"c\"));",
"a": "3"
},
{
"q": "What does this print?",
"w": "Spread is shallow: inner is shared.",
"p": 1,
"c": "const orig = { inner: { n: 1 } };\nconst copy = { ...orig };\ncopy.inner.n = 2;\nconsole.log(orig.inner.n);",
"o": [
"2",
"1"
],
"a": 0
},
{
"q": "What is ... called when it gathers values into an array, as in function f(...args)?",
"w": "Spread expands; rest gathers.",
"o": [
"rest",
"spread",
"splat"
],
"a": 0
}
]
},
{
"t": "String methods",
"m": 14,
"b": "<p>Strings have dozens of methods. These are the ones you'll use weekly:</p>\n<ul><li><code>trim()</code> removes spaces from both ends (also <code>trimStart</code>, <code>trimEnd</code>).</li><li><code>includes(\"x\")</code>, <code>startsWith(\"x\")</code>, <code>endsWith(\"x\")</code> → booleans.</li><li><code>indexOf(\"x\")</code> → position of the first match, or <code>-1</code>.</li><li><code>slice(start, end)</code> → part of the string (negative numbers count from the end).</li><li><code>split(\",\")</code> → an array of pieces; arrays' <code>join(\",\")</code> goes back.</li><li><code>replace(\"a\", \"b\")</code> replaces the first match; <code>replaceAll</code> replaces every one.</li><li><code>padStart(5, \"0\")</code> → <code>\"00042\"</code> style padding; <code>padEnd</code> pads the right.</li><li><code>toUpperCase()</code>, <code>toLowerCase()</code>, <code>at(-1)</code>, <code>[0]</code>.</li></ul>\n<p>Remember: strings are immutable, so every method returns a new string. Methods <strong>chain</strong> nicely: <code>input.trim().toLowerCase().split(\" \")</code>.</p>\n<p>Cleaning text is one of the most common jobs in programming: trimming form input, normalizing case before comparing, splitting CSV lines, building slugs for URLs.</p>",
"ex": "const raw = \"  Hello, World  \";\nconsole.log(`[${raw.trim()}]`);\nconst s = raw.trim();\nconsole.log(s.toLowerCase(), s.includes(\"World\"), s.startsWith(\"Hi\"));\nconsole.log(s.slice(0, 5), s.slice(-5));\nconsole.log(\"a,b,c\".split(\",\"));\nconsole.log([\"a\", \"b\", \"c\"].join(\" | \"));\nconsole.log(\"2026-11-29\".replaceAll(\"-\", \"/\"));\nconsole.log(\"7\".padStart(3, \"0\"));\nconsole.log(\"JavaScript\".indexOf(\"Script\"));",
"task": "<p>Write <code>slugify(title)</code> that turns a title into a URL slug: trim it, make it lowercase, and join the words with single hyphens. <code>slugify(\"  Learn JavaScript Today \")</code> → <code>\"learn-javascript-today\"</code>. Words may be separated by more than one space.</p>",
"st": "function slugify(title) {\n  // trim, lowercase, split on spaces, join with \"-\"\n}",
"ck": "assert(typeof slugify === \"function\", \"Keep the function name slugify.\");\nassert(slugify(\"  Learn JavaScript Today \") === \"learn-javascript-today\", \"slugify(\\\"  Learn JavaScript Today \\\") should be \\\"learn-javascript-today\\\".\");\nassert(slugify(\"Hello\") === \"hello\", \"A single word should just be lowercased.\");\nassert(slugify(\"Big   Gaps  Here\") === \"big-gaps-here\", \"Several spaces between words should become one hyphen.\");",
"h": "Split on spaces, keep only the non-empty pieces with filter: .split(\" \").filter((w) => w !== \"\").join(\"-\")",
"s": "function slugify(title) {\n  return title\n    .trim()\n    .toLowerCase()\n    .split(\" \")\n    .filter((w) => w !== \"\")\n    .join(\"-\");\n}",
"deeper": "<p><code>split</code> and <code>replace</code> also accept <strong>regular expressions</strong> (Level 2): <code>title.trim().split(/\\s+/)</code> splits on any run of whitespace in one step, which is how a professional would write the task above.</p>\n<p>Comparing strings for people should usually ignore case and accents: <code>a.localeCompare(b, undefined, { sensitivity: \"base\" }) === 0</code>. For sorting names, <code>localeCompare</code> puts \"é\" next to \"e\" where a plain comparison wouldn't.</p>\n<p>Because some characters (emoji, many Asian scripts) take two UTF-16 code units, <code>slice</code> can cut a character in half. <code>[...text]</code> splits by real characters (code points), and <code>Intl.Segmenter</code> handles even combined emoji like family groups correctly.</p>",
"terms": [
[
"trim",
"Removes whitespace from both ends."
],
[
"split",
"Breaks a string into an array of pieces."
],
[
"join",
"Combines an array's items into a string."
],
[
"slice",
"Extracts part of a string by position."
],
[
"method chaining",
"Calling methods one after another on each result."
]
],
"mistakes": [
"Expecting a method to change the string in place.",
"Using replace when you meant replaceAll.",
"Comparing user input without trimming or normalizing case first."
],
"recap": [
"trim, toLowerCase and includes clean and test text.",
"split turns strings into arrays; join turns them back.",
"slice extracts; replaceAll substitutes every match.",
"Methods return new strings, so chain them."
],
"qs": [
{
"q": "What does this print?",
"w": "trim removes the spaces at both ends.",
"p": 1,
"c": "console.log(\"  hi  \".trim().length);",
"a": "2"
},
{
"q": "What does this print?",
"w": "replace with a string only changes the first match.",
"p": 1,
"c": "console.log(\"banana\".replace(\"a\", \"o\"));",
"o": [
"bonana",
"bonono",
"banana"
],
"a": 0
},
{
"q": "What does this print?",
"w": "split gives [\"2026\", \"11\", \"29\"].",
"p": 1,
"c": "console.log(\"2026-11-29\".split(\"-\")[1]);",
"a": "11"
},
{
"q": "What does this print?",
"w": "Negative positions count from the end.",
"p": 1,
"c": "console.log(\"Hello\".slice(-3));",
"a": "llo"
},
{
"q": "What does this print?",
"w": "Pads on the left to a total length of 5.",
"p": 1,
"c": "console.log(\"42\".padStart(5, \"0\"));",
"a": "00042"
},
{
"q": "Which method replaces every match, not just the first?",
"w": "replaceAll arrived in ES2021.",
"o": [
"replace",
"replaceAll",
"substitute"
],
"a": 1
}
]
},
{
"t": "Numbers and Math in depth",
"m": 12,
"b": "<p>The tools you'll reach for when working with numbers:</p>\n<ul><li><code>Math.round</code>, <code>Math.floor</code> (down), <code>Math.ceil</code> (up), <code>Math.trunc</code> (drop decimals).</li><li><code>Math.min(...)</code>, <code>Math.max(...)</code>, <code>Math.abs</code>, <code>Math.sqrt</code>, <code>Math.PI</code>.</li><li><code>n.toFixed(2)</code> → a string with 2 decimals, for display.</li><li><code>Number.isInteger(n)</code>, <code>Number.isNaN(n)</code>, <code>Number.isFinite(n)</code>.</li><li><code>parseFloat(\"3.5kg\")</code> → <code>3.5</code>.</li></ul>\n<p><strong>Random numbers</strong>: <code>Math.random()</code> is from 0 up to (not including) 1. A random whole number from <code>min</code> to <code>max</code> inclusive is <code>Math.floor(Math.random() * (max - min + 1)) + min</code>.</p>\n<p><strong>Rounding to decimal places</strong> for calculations: <code>Math.round(n * 100) / 100</code>. For <strong>money</strong>, store whole cents (integers) and only format at the end, because floating-point can't represent most decimals exactly: <code>0.1 + 0.2</code> isn't exactly <code>0.3</code>.</p>\n<p>For human-friendly formatting, <code>Intl.NumberFormat</code> handles separators and currencies: <code>new Intl.NumberFormat(\"en-US\", { style: \"currency\", currency: \"USD\" }).format(1234.5)</code> → <code>$1,234.50</code>.</p>",
"ex": "console.log(Math.round(2.5), Math.floor(-2.5), Math.ceil(2.1), Math.trunc(-2.7));\nconsole.log(Math.max(3, 9, 4), Math.abs(-7), Math.sqrt(144));\nconsole.log((19.999).toFixed(2), Number.isInteger(5.0));\nconsole.log(0.1 + 0.2);\nconst cents = 1099 + 250;\nconsole.log(`$${(cents / 100).toFixed(2)}`);\nconst fmt = new Intl.NumberFormat(\"en-US\", { style: \"currency\", currency: \"USD\" });\nconsole.log(fmt.format(1234.5));",
"task": "<p>Write <code>splitBill(totalCents, people)</code> that returns each person's share in whole cents, rounded <strong>up</strong> so the bill is always covered. <code>splitBill(1000, 3)</code> → <code>334</code>.</p>",
"st": "function splitBill(totalCents, people) {\n  // round up\n}",
"ck": "assert(typeof splitBill === \"function\", \"Keep the function name splitBill.\");\nassert(splitBill(1000, 3) === 334, \"splitBill(1000, 3) should be 334 (rounded up).\");\nassert(splitBill(900, 3) === 300, \"splitBill(900, 3) should be exactly 300.\");\nassert(splitBill(1, 2) === 1, \"splitBill(1, 2) should be 1.\");",
"h": "return Math.ceil(totalCents / people);",
"s": "function splitBill(totalCents, people) {\n  return Math.ceil(totalCents / people);\n}",
"deeper": "<p><code>Math.round</code> rounds halves up (toward positive infinity), so <code>Math.round(-2.5)</code> is <code>-2</code>. <code>toFixed</code> works on the binary value, so <code>(1.005).toFixed(2)</code> is <code>\"1.00\"</code> because 1.005 is actually stored as 1.00499999... For exact decimal money math in real systems, use integer cents or a decimal library.</p>\n<p><code>Math.random()</code> isn't secure: never use it for passwords, tokens or anything an attacker might guess. Use <code>crypto.getRandomValues()</code> or <code>crypto.randomUUID()</code> instead, available in browsers and Node.</p>\n<p>Numbers have useful constants: <code>Number.EPSILON</code> (for \"close enough\" comparisons: <code>Math.abs(a - b) &lt; Number.EPSILON</code>), <code>Number.MAX_SAFE_INTEGER</code>, and <code>Infinity</code>. Digit separators make big literals readable: <code>1_000_000</code>.</p>",
"terms": [
[
"Math.floor / ceil / round / trunc",
"Round down / up / to nearest / toward zero."
],
[
"toFixed",
"Formats a number with fixed decimals, returning a string."
],
[
"Intl.NumberFormat",
"Locale-aware number, currency and percent formatting."
],
[
"integer cents",
"Storing money as whole cents to avoid floating-point errors."
],
[
"Number.EPSILON",
"The tiny gap used for \"close enough\" float comparisons."
]
],
"mistakes": [
"Doing money math with decimals and accumulating rounding errors.",
"Doing math on toFixed's result, which is a string.",
"Using Math.random() for anything security-related."
],
"recap": [
"floor, ceil, round, trunc cover rounding needs.",
"Random integer: Math.floor(Math.random() * (max - min + 1)) + min.",
"Money: integer cents, format at the end.",
"Intl.NumberFormat for human-friendly numbers."
],
"qs": [
{
"q": "What does this print?",
"w": "ceil always rounds up.",
"p": 1,
"c": "console.log(Math.ceil(4.01));",
"a": "5"
},
{
"q": "What does this print?",
"w": "trunc drops the decimals, moving toward zero.",
"p": 1,
"c": "console.log(Math.trunc(-3.9));",
"o": [
"-4",
"-3",
"3"
],
"a": 1
},
{
"q": "What does this print?",
"w": "Spread the array into separate arguments.",
"p": 1,
"c": "console.log(Math.max(...[4, 11, 7]));",
"a": "11"
},
{
"q": "What does this print?",
"w": "toFixed returns a string.",
"p": 1,
"c": "console.log(typeof (2.5).toFixed(1));",
"a": "string"
},
{
"q": "What does this print?",
"w": "7.0 is the integer 7.",
"p": 1,
"c": "console.log(Number.isInteger(7.0), Number.isInteger(7.5));",
"a": "true false"
},
{
"q": "Why store money as whole cents?",
"w": "Integers are exact; most decimals aren't.",
"o": [
"To avoid floating-point rounding errors",
"Because JavaScript has no decimals",
"To save memory"
],
"a": 0
}
]
},
{
"t": "Errors and try/catch",
"m": 14,
"b": "<p>When something goes wrong at runtime, JavaScript <strong>throws</strong> an error, and unless something <strong>catches</strong> it, the program stops. You can catch errors with <code>try...catch</code>:</p>\n<pre><code>try {\n  const data = JSON.parse(text);\n  console.log(data.name);\n} catch (err) {\n  console.log(\"Couldn't read that:\", err.message);\n} finally {\n  console.log(\"Done either way\");\n}</code></pre>\n<ul><li>Code in <code>try</code> runs normally until an error is thrown; then it jumps to <code>catch</code>.</li><li><code>err</code> is an Error object with a <code>name</code> (like <code>SyntaxError</code>) and a <code>message</code>.</li><li><code>finally</code> runs whether or not there was an error, which is good for cleanup.</li></ul>\n<p>You can throw your own errors when input is invalid: <code>throw new Error(\"Age must be positive\");</code>. Throwing early, with a clear message, is far better than letting bad data cause a confusing problem later.</p>\n<p>Common built-in errors: <code>ReferenceError</code> (unknown name), <code>TypeError</code> (wrong kind of value, like calling a non-function or reading a property of <code>undefined</code>), <code>SyntaxError</code> (code or JSON can't be parsed), <code>RangeError</code> (number out of range).</p>",
"ex": "function parseAge(text) {\n  const age = Number(text);\n  if (!Number.isInteger(age) || age < 0) {\n    throw new Error(`\"${text}\" isn't a valid age`);\n  }\n  return age;\n}\nfor (const input of [\"29\", \"-3\", \"abc\"]) {\n  try {\n    console.log(\"Age:\", parseAge(input));\n  } catch (err) {\n    console.log(\"Error:\", err.message);\n  }\n}\ntry {\n  JSON.parse(\"{bad json}\");\n} catch (err) {\n  console.log(err.name);\n} finally {\n  console.log(\"finished\");\n}",
"task": "<p>Write <code>safeDivide(a, b)</code> that returns <code>a / b</code>, but <strong>throws</strong> an <code>Error</code> with the message <code>Cannot divide by zero</code> when <code>b</code> is 0. Then write <code>tryDivide(a, b)</code> that calls <code>safeDivide</code> and returns the result, or returns the error's message if it throws.</p>",
"st": "function safeDivide(a, b) {\n  // throw if b is 0\n}\nfunction tryDivide(a, b) {\n  // use try...catch\n}",
"ck": "assert(typeof safeDivide === \"function\" && typeof tryDivide === \"function\", \"Define safeDivide and tryDivide.\");\nassert(safeDivide(10, 4) === 2.5, \"safeDivide(10, 4) should return 2.5.\");\nlet threw = false; try { safeDivide(1, 0); } catch (e) { threw = e instanceof Error && e.message === \"Cannot divide by zero\"; }\nassert(threw, \"safeDivide(1, 0) should throw new Error(\\\"Cannot divide by zero\\\").\");\nassert(tryDivide(9, 3) === 3, \"tryDivide(9, 3) should return 3.\");\nassert(tryDivide(1, 0) === \"Cannot divide by zero\", \"tryDivide(1, 0) should return the error message.\");\nassert(/try\\s*\\{/.test(src) && /catch/.test(src), \"Use try...catch in tryDivide.\");",
"h": "if (b === 0) throw new Error(\"Cannot divide by zero\"); ... try { return safeDivide(a, b); } catch (err) { return err.message; }",
"s": "function safeDivide(a, b) {\n  if (b === 0) {\n    throw new Error(\"Cannot divide by zero\");\n  }\n  return a / b;\n}\nfunction tryDivide(a, b) {\n  try {\n    return safeDivide(a, b);\n  } catch (err) {\n    return err.message;\n  }\n}",
"deeper": "<p>Only catch errors you can actually handle. Wrapping everything in <code>try</code> and ignoring the error (\"swallowing\" it) hides bugs. A good pattern: validate and throw near where bad data enters, catch near the top of the program (or the edge of a feature), and show a helpful message.</p>\n<p>You can throw any value, but always throw <code>Error</code> objects (or subclasses): they capture a <strong>stack trace</strong> showing where the error came from. You'll create custom error classes like <code>ValidationError</code> in Level 3, and attach the original error as <code>new Error(\"msg\", { cause: err })</code>.</p>\n<p>Errors in asynchronous code (promises, <code>await</code>) need <code>try...catch</code> around the <code>await</code>, or <code>.catch()</code>. Level 5 covers this; uncaught promise errors are one of the most common production bugs.</p>",
"terms": [
[
"throw",
"Raise an error, stopping normal execution."
],
[
"try...catch",
"Run code and handle any error it throws."
],
[
"finally",
"A block that runs whether or not an error occurred."
],
[
"Error",
"The built-in object for errors, with name and message."
],
[
"stack trace",
"The list of function calls that led to an error."
]
],
"mistakes": [
"Empty catch blocks that silently swallow errors.",
"Throwing strings instead of Error objects (you lose the stack trace).",
"Wrapping huge blocks in try instead of the specific risky line."
],
"recap": [
"throw new Error(\"message\") signals a problem.",
"try...catch handles errors; finally always runs.",
"err.name and err.message describe what happened.",
"Validate early, catch where you can respond usefully."
],
"qs": [
{
"q": "What does this print?",
"w": "Reading a property of null is a TypeError.",
"p": 1,
"c": "try {\n  null.x;\n} catch (e) {\n  console.log(e.name);\n}",
"a": "TypeError"
},
{
"q": "What does this print?",
"w": "The message is what you passed to new Error.",
"p": 1,
"c": "try {\n  throw new Error(\"oops\");\n} catch (e) {\n  console.log(e.message);\n}",
"a": "oops"
},
{
"q": "What does this print?",
"w": "finally runs before the function actually returns.",
"c": "function f() {\n  try {\n    return \"try\";\n  } finally {\n    console.log(\"finally\");\n  }\n}\nconsole.log(f());",
"o": [
"finally, then try (two lines)",
"try, then finally",
"try"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Invalid JSON throws a SyntaxError.",
"p": 1,
"c": "try {\n  JSON.parse(\"nope\");\n} catch (e) {\n  console.log(e instanceof SyntaxError);\n}",
"a": "true"
},
{
"q": "What should you throw?",
"w": "Error objects carry a stack trace.",
"o": [
"A string describing the error",
"An Error object",
"Nothing; return null instead"
],
"a": 1
},
{
"q": "Which block runs whether or not an error happened?",
"w": "Good for cleanup.",
"a": "finally"
}
]
},
{
"t": "Debugging",
"m": 12,
"b": "<p>Every programmer writes bugs; good programmers find them quickly. A reliable process:</p>\n<ol><li><strong>Read the error.</strong> The type (<code>TypeError</code>), the message, and the line number usually point straight at the problem. Read the stack trace top to bottom: the first line in <em>your</em> code is where to look.</li><li><strong>Reproduce it.</strong> Find the smallest input that causes the bug.</li><li><strong>Inspect, don't guess.</strong> Print values with <code>console.log</code>. Label them: <code>console.log(\"total:\", total)</code>. Print the <code>typeof</code> when types might be the problem.</li><li><strong>Form a hypothesis and test it.</strong> Change one thing at a time.</li><li><strong>Fix the cause, not the symptom</strong>, then re-run all your checks.</li></ol>\n<p>Useful console tools: <code>console.table(arrayOfObjects)</code>, <code>console.error</code>, <code>console.count(\"label\")</code> (how often a line runs), <code>console.time</code>/<code>timeEnd</code>.</p>\n<p>In real browsers and VS Code, the <strong>debugger</strong> pauses your code on a chosen line (a <strong>breakpoint</strong>, or the <code>debugger;</code> statement) so you can step through line by line and inspect every variable. It's the single most powerful debugging tool, and worth learning early on your Mac.</p>\n<p>And when stuck: explain the code line by line, out loud, to someone or something (<strong>rubber duck debugging</strong>). Saying what each line <em>should</em> do often reveals what it actually does.</p>",
"ex": "function average(list) {\n  let total = 0;\n  for (const n of list) total += n;\n  console.log(\"debug: total =\", total, \"count =\", list.length);\n  return total / list.length;\n}\nconsole.log(average([3, 4, 5]));\nconsole.log(average([\"3\", 4, 5]));",
"task": "<p>This function should return the largest number in a list, but it gives the wrong answer for lists of negative numbers. Find and fix the bug. (Tip: log <code>best</code> before the loop.)</p>",
"st": "function largest(nums) {\n  let best = 0;\n  for (const n of nums) {\n    if (n > best) best = n;\n  }\n  return best;\n}\nconsole.log(largest([3, 9, 2]));\nconsole.log(largest([-5, -2, -8]));",
"ck": "assert(typeof largest === \"function\", \"Keep the function name largest.\");\nassert(largest([3, 9, 2]) === 9, \"largest([3, 9, 2]) should be 9.\");\nassert(largest([-5, -2, -8]) === -2, \"largest([-5, -2, -8]) should be -2. Starting best at 0 is the bug.\");\nassert(largest([7]) === 7, \"largest([7]) should be 7.\");",
"h": "Start best at the first item: let best = nums[0]; (or -Infinity).",
"s": "function largest(nums) {\n  let best = nums[0];\n  for (const n of nums) {\n    if (n > best) best = n;\n  }\n  return best;\n}\nconsole.log(largest([3, 9, 2]));\nconsole.log(largest([-5, -2, -8]));",
"deeper": "<p>Bugs like the one above come from <strong>hidden assumptions</strong> (\"the numbers are positive\"). Edge cases to always try: empty input, one item, negative numbers, zero, duplicates, very large values, and the wrong type. Writing these as automated tests (Level 2) means a fixed bug stays fixed.</p>\n<p>Error messages differ slightly between engines. V8 (Chrome, Node) says <code>Cannot read properties of undefined (reading 'x')</code>; Safari says <code>undefined is not an object (evaluating 'a.x')</code>. Same bug, different words: learn to recognise both.</p>\n<p>Professional debugging extends to logs (records from running systems), monitoring tools, and <code>git bisect</code>, which finds the exact commit that introduced a bug by binary search through history.</p>",
"terms": [
[
"bug",
"A mistake that makes a program behave wrongly."
],
[
"stack trace",
"The chain of calls that led to an error, newest first."
],
[
"breakpoint",
"A line where the debugger pauses so you can inspect state."
],
[
"edge case",
"An unusual input at the limits, like an empty list."
],
[
"rubber duck debugging",
"Explaining code line by line to find the flaw."
]
],
"mistakes": [
"Changing code randomly instead of inspecting values.",
"Fixing the symptom (special-casing one input) instead of the cause.",
"Ignoring the line number and error type in the message."
],
"recap": [
"Read the error, reproduce, inspect, hypothesize, fix the cause.",
"Label your console.log output.",
"Test edge cases: empty, one item, negatives, zero, wrong type.",
"Learn the real debugger on your Mac."
],
"mac": "<p>In VS Code, open a JavaScript file, click to the left of a line number to set a red breakpoint, then choose <em>Run → Start Debugging</em> and pick Node.js. Step with F10, step into with F11, and watch variables in the left panel. In Chrome, open DevTools (<code>⌥ ⌘ I</code>) → Sources, and click a line number in your script to do the same in the browser.</p>",
"qs": [
{
"q": "What does this print?",
"w": "\"5\" + 3 is \"53\", then - converts: 53 - 1 = 52. Tricky expressions like this are worth logging step by step.",
"p": 1,
"c": "console.log(\"5\" + 3 - 1);",
"a": "52"
},
{
"q": "What does this print?",
"w": "f(4), f(3), f(2), f(1): counting calls is a classic debugging trick.",
"p": 1,
"c": "let calls = 0;\nfunction f(n) {\n  calls++;\n  return n <= 1 ? 1 : f(n - 1) + 1;\n}\nf(4);\nconsole.log(calls);",
"a": "4"
},
{
"q": "Which edge case breaks a \"find the largest\" function that starts with best = 0?",
"w": "No negative number is greater than 0.",
"o": [
"A list of all negative numbers",
"A list with duplicates",
"A sorted list"
],
"a": 0
},
{
"q": "What's the first step when you hit an error?",
"w": "The message usually points right at the problem.",
"o": [
"Read the error type, message and line number",
"Rewrite the function",
"Add try/catch around everything"
],
"a": 0
},
{
"q": "What's a line where the debugger pauses called?",
"w": "Set one by clicking beside the line number.",
"a": [
"breakpoint",
"a breakpoint"
]
},
{
"q": "What's explaining code line by line out loud to find a bug called?",
"w": "It forces you to say what each line really does.",
"a": [
"rubber duck debugging",
"rubber ducking"
]
}
]
},
{
"t": "Level project: grade book",
"m": 25,
"project": true,
"b": "<p>Build a small grade book that combines functions, arrays, objects, destructuring, string formatting and errors. You'll write four functions that work together.</p>\n<ul><li><code>average(scores)</code> returns the average of an array of numbers, rounded to 1 decimal place. An empty array returns <code>0</code>.</li><li><code>letter(avg)</code> returns <code>\"A\"</code> (90+), <code>\"B\"</code> (80+), <code>\"C\"</code> (70+), <code>\"D\"</code> (60+) or <code>\"F\"</code>.</li><li><code>addStudent(book, name, scores)</code> adds <code>{ name, scores }</code> to the array <code>book</code>. It throws an <code>Error</code> if a student with that name already exists, or if any score isn't a number from 0 to 100.</li><li><code>report(book)</code> returns an array of strings like <code>\"Ada: 92.5 (A)\"</code>, one per student, sorted by average from highest to lowest.</li></ul>\n<p>Build and test one function at a time; that's how professionals work. Use <code>console.log</code> to check each piece before moving on.</p>\n<p>To sort an array of objects by a number, use <code>list.sort((a, b) => b.avg - a.avg)</code> (highest first). Level 2 explains exactly how that works.</p>",
"ex": "// Building blocks you'll need\nconst scores = [88, 92, 79];\nlet total = 0;\nfor (const s of scores) total += s;\nconsole.log(Math.round(total / scores.length * 10) / 10);\n\nconst people = [{ name: \"B\", avg: 70 }, { name: \"A\", avg: 95 }];\npeople.sort((a, b) => b.avg - a.avg);\nconsole.log(people.map((p) => p.name));",
"task": "<p>Implement <code>average</code>, <code>letter</code>, <code>addStudent</code> and <code>report</code> as described above.</p>",
"st": "function average(scores) {\n}\n\nfunction letter(avg) {\n}\n\nfunction addStudent(book, name, scores) {\n}\n\nfunction report(book) {\n}",
"ck": "assert([average, letter, addStudent, report].every((f) => typeof f === \"function\"), \"Define all four functions.\");\nassert(average([90, 95]) === 92.5, \"average([90, 95]) should be 92.5.\");\nassert(average([80, 85, 90]) === 85, \"average([80, 85, 90]) should be 85.\");\nassert(average([1, 2, 2]) === 1.7, \"average([1, 2, 2]) should be 1.7 (rounded to 1 decimal).\");\nassert(average([]) === 0, \"average([]) should be 0.\");\nassert(letter(95) === \"A\" && letter(90) === \"A\" && letter(89.9) === \"B\" && letter(70) === \"C\" && letter(65) === \"D\" && letter(12) === \"F\", \"letter() boundaries: 90+ A, 80+ B, 70+ C, 60+ D, else F.\");\nconst book = [];\naddStudent(book, \"Ada\", [90, 95]);\naddStudent(book, \"Bo\", [70, 72]);\naddStudent(book, \"Cy\", [88, 84]);\nassert(book.length === 3 && book[0].name === \"Ada\" && book[0].scores.join() === \"90,95\", \"addStudent should push { name, scores } objects into book.\");\nlet dup = false; try { addStudent(book, \"Ada\", [50]); } catch (e) { dup = e instanceof Error; }\nassert(dup && book.length === 3, \"Adding a student whose name already exists should throw an Error.\");\nlet bad = false; try { addStudent(book, \"Di\", [50, 101]); } catch (e) { bad = e instanceof Error; }\nlet bad2 = false; try { addStudent(book, \"Di\", [50, \"90\"]); } catch (e) { bad2 = e instanceof Error; }\nassert(bad && bad2 && book.length === 3, \"Scores must be numbers from 0 to 100; otherwise throw an Error.\");\nconst r = report(book);\nassert(Array.isArray(r) && r.join(\"|\") === \"Ada: 92.5 (A)|Cy: 86 (B)|Bo: 71 (C)\", \"report should return [\\\"Ada: 92.5 (A)\\\", \\\"Cy: 86 (B)\\\", \\\"Bo: 71 (C)\\\"], highest average first.\");",
"h": "In report, build an array of { name, avg } objects first, sort it, then turn each into a string.",
"s": "function average(scores) {\n  if (scores.length === 0) return 0;\n  let total = 0;\n  for (const s of scores) total += s;\n  return Math.round((total / scores.length) * 10) / 10;\n}\n\nfunction letter(avg) {\n  if (avg >= 90) return \"A\";\n  if (avg >= 80) return \"B\";\n  if (avg >= 70) return \"C\";\n  if (avg >= 60) return \"D\";\n  return \"F\";\n}\n\nfunction addStudent(book, name, scores) {\n  for (const student of book) {\n    if (student.name === name) throw new Error(`${name} is already in the book`);\n  }\n  for (const s of scores) {\n    if (typeof s !== \"number\" || s < 0 || s > 100) throw new Error(`Invalid score: ${s}`);\n  }\n  book.push({ name, scores });\n}\n\nfunction report(book) {\n  const rows = [];\n  for (const { name, scores } of book) {\n    rows.push({ name, avg: average(scores) });\n  }\n  rows.sort((a, b) => b.avg - a.avg);\n  const lines = [];\n  for (const { name, avg } of rows) {\n    lines.push(`${name}: ${avg} (${letter(avg)})`);\n  }\n  return lines;\n}",
"deeper": "<p>Notice the structure: small functions that each do one job, combined by <code>report</code>. Each one can be tested on its own, which is why the checker could test them separately. This is the <strong>single responsibility</strong> idea, and it scales from a grade book to a million-line codebase.</p>\n<p><code>addStudent</code> is the only function that changes anything (it mutates <code>book</code>); the others are pure. Keeping side effects in a few clear places makes programs predictable.</p>\n<p>In Level 2 you'll rewrite <code>report</code> in three lines with <code>map</code> and <code>sort</code>, and in Level 3 you'll turn the grade book into a class with private data.</p>",
"terms": [
[
"single responsibility",
"Each function does one job."
],
[
"side effect",
"A change outside the function, like mutating an array or printing."
],
[
"validation",
"Checking data before accepting it."
],
[
"sorting comparator",
"A function telling sort how to order two items."
]
],
"mistakes": [
"Writing everything in one big function.",
"Forgetting to validate before mutating, leaving half-added data.",
"Comparing averages as strings, so \"100\" sorts before \"90\"."
],
"recap": [
"Build and test one small function at a time.",
"Validate input and throw clear errors.",
"Keep side effects in few places; prefer pure functions.",
"Sort objects with a comparator: (a, b) => b.avg - a.avg."
],
"mac": "<p>Make the grade book a real tool: save your functions in <code>grades.js</code>, read students from a JSON file with <code>import fs from \"node:fs\"</code> and <code>JSON.parse(fs.readFileSync(\"grades.json\", \"utf8\"))</code>, and print the report. You'll learn the file system properly in Level 6, but this works today.</p>",
"qs": [
{
"q": "What does this print?",
"w": "y.v - x.v sorts highest first.",
"p": 1,
"c": "const r = [{ n: \"a\", v: 2 }, { n: \"b\", v: 9 }, { n: \"c\", v: 5 }];\nr.sort((x, y) => y.v - x.v);\nconsole.log(r[0].n);",
"a": "b"
},
{
"q": "What does this print?",
"w": "× 10 = 862.5, rounds to 863, ÷ 10 = 86.3.",
"p": 1,
"c": "console.log(Math.round(86.25 * 10) / 10);",
"a": "86.3"
},
{
"q": "Which of these functions has a side effect?",
"w": "It changes the book array passed in.",
"o": [
"average(scores)",
"letter(avg)",
"addStudent(book, name, scores)"
],
"a": 2
},
{
"q": "Why check all the scores before pushing the student?",
"w": "Validate, then change.",
"o": [
"So invalid data never gets half-added",
"Because push is slow",
"It doesn't matter"
],
"a": 0
},
{
"q": "What's the idea that each function should do one job called?",
"w": "Small, focused functions are easy to test.",
"a": [
"single responsibility",
"single responsibility principle",
"SRP"
]
},
{
"q": "What does this print?",
"w": "Chained ternaries check in order; 80 is >= 80.",
"p": 1,
"c": "const grade = (n) => (n >= 90 ? \"A\" : n >= 80 ? \"B\" : \"C\");\nconsole.log(grade(80));",
"a": "B"
}
]
}
],
"predict": [
{
"c": "const f = (a, b = 2) => a * b;\nconsole.log(f(5));",
"o": [
"10",
"NaN",
"5"
],
"a": "10",
"why": "b defaults to 2."
},
{
"c": "const a = [1, 2, 3];\nconst b = [...a];\nb.push(4);\nconsole.log(a.length);",
"o": [
"3",
"4"
],
"a": "3",
"why": "Spread made a separate copy."
},
{
"c": "const { a, ...rest } = { a: 1, b: 2, c: 3 };\nconsole.log(Object.keys(rest).length);",
"o": [
"2",
"3",
"1"
],
"a": "2",
"why": "rest gathers b and c."
},
{
"c": "console.log([\"b\", \"a\", \"c\"].indexOf(\"c\"));",
"o": [
"2",
"3",
"c"
],
"a": "2",
"why": "Index 2."
},
{
"c": "console.log(\"a-b-c\".split(\"-\").join(\"+\"));",
"o": [
"a+b+c",
"a-b-c",
"[ 'a', 'b', 'c' ]"
],
"a": "a+b+c",
"why": "split then join swaps the separator."
},
{
"c": "let x = 0;\nfunction inc() { x++; }\ninc(); inc();\nconsole.log(x);",
"o": [
"2",
"0",
"1"
],
"a": "2",
"why": "inc changes the outer x."
},
{
"c": "const o = { n: 1 };\nfunction bump(obj) { obj.n++; }\nbump(o);\nconsole.log(o.n);",
"o": [
"2",
"1"
],
"a": "2",
"why": "The function received a reference to the same object."
},
{
"c": "console.log([10, 1, 3].slice(-2));",
"o": [
"[ 1, 3 ]",
"[ 10, 1 ]",
"[ 3 ]"
],
"a": "[ 1, 3 ]",
"why": "slice(-2) takes the last two."
},
{
"c": "try { undefinedThing(); } catch (e) { console.log(e.name); }",
"o": [
"ReferenceError",
"TypeError",
"SyntaxError"
],
"a": "ReferenceError",
"why": "The name doesn't exist at all."
},
{
"c": "console.log(\"Hello\".at(-1) + \"Hello\"[0]);",
"o": [
"oH",
"Ho",
"HelloHello"
],
"a": "oH",
"why": "at(-1) is the last character; [0] the first."
}
],
"bugs": [
{
"c": "function area(w, h) {\n  w * h;\n}\nconsole.log(area(3, 4));",
"o": "12",
"tip": "The function computes the value but never hands it back.",
"fix": "function area(w, h) {\n  return w * h;\n}\nconsole.log(area(3, 4));"
},
{
"c": "const nums = [4, 8, 15];\nconsole.log(nums[nums.length]);",
"o": "15",
"tip": "Indexes start at 0, so the last one is one less than the length.",
"fix": "const nums = [4, 8, 15];\nconsole.log(nums[nums.length - 1]);"
},
{
"c": "const user = { name: \"Ana\" };\nconst field = \"name\";\nconsole.log(user.field);",
"o": "Ana",
"tip": "The property name is stored in a variable.",
"fix": "const user = { name: \"Ana\" };\nconst field = \"name\";\nconsole.log(user[field]);"
},
{
"c": "const square = (n) => { n * n };\nconsole.log(square(5));",
"o": "25",
"tip": "Braces mean you need to say what to give back.",
"fix": "const square = (n) => n * n;\nconsole.log(square(5));"
},
{
"c": "const word = \"hello\";\nword.toUpperCase();\nconsole.log(word);",
"o": "HELLO",
"tip": "Strings never change in place.",
"fix": "const word = \"hello\";\nconst loud = word.toUpperCase();\nconsole.log(loud);"
},
{
"c": "const counts = {};\nfor (const w of [\"a\", \"b\", \"a\"]) {\n  counts[w]++;\n}\nconsole.log(counts.a);",
"o": "2",
"tip": "The first count starts from undefined.",
"fix": "const counts = {};\nfor (const w of [\"a\", \"b\", \"a\"]) {\n  counts[w] = (counts[w] ?? 0) + 1;\n}\nconsole.log(counts.a);"
},
{
"c": "const list = [\"x\", \"y\", \"z\"];\nconst part = list.splice(0, 2);\nconsole.log(list.length);",
"o": "3",
"tip": "One of these methods changes the array in place; the other copies.",
"fix": "const list = [\"x\", \"y\", \"z\"];\nconst part = list.slice(0, 2);\nconsole.log(list.length);"
},
{
"c": "const account = {\n  balance: 10,\n  add: (n) => { this.balance += n; },\n};\naccount.add(5);\nconsole.log(account.balance);",
"o": "15",
"tip": "This method needs its own this.",
"fix": "const account = {\n  balance: 10,\n  add(n) { this.balance += n; },\n};\naccount.add(5);\nconsole.log(account.balance);"
}
]
});
