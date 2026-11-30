/* generated from course-src/javascript/l3.txt — edit the source, not this file */
LEVELS.push({
"n": 3,
"title": "Intermediate JavaScript",
"blurb": "How JavaScript's objects really work: this, prototypes, classes, private fields, inheritance and composition, iterators, generators, modules, immutability and functional patterns.",
"lessons": [
{
"t": "this, call, apply and bind",
"m": 16,
"b": "<p><code>this</code> is a special value set <strong>each time a function is called</strong>, based on <em>how</em> it's called. Four rules cover almost everything:</p>\n<ol><li><strong>Method call</strong> <code>obj.fn()</code>: <code>this</code> is <code>obj</code>.</li><li><strong>Plain call</strong> <code>fn()</code>: <code>this</code> is <code>undefined</code> in strict mode (which modules and classes use).</li><li><strong>Explicit</strong>: <code>fn.call(obj, a, b)</code> and <code>fn.apply(obj, [a, b])</code> call <code>fn</code> with <code>this</code> set to <code>obj</code>. <code>fn.bind(obj)</code> returns a <em>new</em> function permanently bound to <code>obj</code>.</li><li><strong>Constructor</strong> <code>new Fn()</code>: <code>this</code> is the brand-new object being built.</li></ol>\n<p><strong>Arrow functions ignore all of these</strong>: they have no <code>this</code> of their own and use the <code>this</code> of the surrounding code. That makes them perfect for callbacks <em>inside</em> methods:</p>\n<pre><code>const timer = {\n  seconds: 0,\n  start() {\n    setInterval(() => { this.seconds++; }, 1000); // arrow: this is still timer\n  },\n};</code></pre>\n<p>The classic bug is passing a method as a callback: <code>setTimeout(user.greet, 100)</code> calls <code>greet</code> as a plain function, so <code>this</code> is lost. Fix it with <code>user.greet.bind(user)</code> or <code>() => user.greet()</code>.</p>",
"ex": "const user = {\n  name: \"Ada\",\n  greet(greeting = \"Hi\") {\n    return `${greeting}, I'm ${this.name}`;\n  },\n};\nconsole.log(user.greet());\n\nconst other = { name: \"Grace\" };\nconsole.log(user.greet.call(other, \"Hello\"));\nconsole.log(user.greet.apply(other, [\"Hey\"]));\n\nconst bound = user.greet.bind(other);\nconsole.log(bound(\"Yo\"));\n\nconst detached = user.greet;\ntry {\n  detached();\n} catch (err) {\n  console.log(\"Lost this:\", err.constructor.name);\n}",
"task": "<p><code>counter.start(3)</code> should call <code>tick</code> three times using <code>forEach</code>, increasing <code>this.count</code>. It currently crashes because the callback loses <code>this</code>. Fix it so <code>counter.count</code> ends at 3, without changing <code>tick</code>.</p>",
"st": "const counter = {\n  count: 0,\n  tick() {\n    this.count++;\n  },\n  start(times) {\n    [...Array(times)].forEach(function () {\n      this.tick();\n    });\n  },\n};\ncounter.start(3);\nconsole.log(counter.count);",
"ck": "assert(counter.count === 3, \"counter.count should be 3 after start(3).\");\nassert(/tick\\(\\)\\s*\\{\\s*this\\.count\\+\\+;?\\s*\\}/.test(src), \"Don't change tick; fix how the callback gets this.\");",
"h": "Use an arrow function for the forEach callback: forEach(() => { this.tick(); })",
"s": "const counter = {\n  count: 0,\n  tick() {\n    this.count++;\n  },\n  start(times) {\n    [...Array(times)].forEach(() => {\n      this.tick();\n    });\n  },\n};\ncounter.start(3);\nconsole.log(counter.count);",
"deeper": "<p><code>this</code> is \"dynamic scope\" in an otherwise lexically-scoped language, which is why it confuses people. The rules have a priority order: <code>new</code> beats <code>bind</code>, <code>bind</code> beats <code>call</code>/<code>apply</code>, which beat a method call, which beats a plain call. Arrow functions sit outside the system.</p>\n<p>Before arrow functions (2015), code wrote <code>const self = this;</code> before a callback and used <code>self</code> inside it. You'll still see this in older libraries.</p>\n<p><code>bind</code> can also pre-fill arguments (partial application): <code>const double = multiply.bind(null, 2)</code>. In class components and event handlers, binding methods once (or using arrow-function class fields) avoids creating new functions on every render.</p>",
"terms": [
[
"this",
"A value set per call, usually the object before the dot."
],
[
"call",
"Calls a function with a chosen this and listed arguments."
],
[
"apply",
"Like call, but arguments come as an array."
],
[
"bind",
"Returns a new function with this (and optionally arguments) fixed."
],
[
"lexical this",
"Arrow functions use the this of the surrounding code."
]
],
"mistakes": [
"Passing obj.method as a callback and losing this.",
"Using an arrow function as an object method that needs its own this.",
"Expecting bind to change the original function; it returns a new one."
],
"recap": [
"this depends on how a function is called.",
"call/apply set this for one call; bind makes a bound copy.",
"Arrow functions inherit this from their surroundings.",
"Detached methods lose this: bind them or wrap them in an arrow."
],
"qs": [
{
"q": "What does this print?",
"w": "call sets this to p.",
"p": 1,
"c": "const o = { v: 1, get() { return this.v; } };\nconst p = { v: 2 };\nconsole.log(o.get.call(p));",
"a": "2"
},
{
"q": "What does this print?",
"w": "A plain call in strict mode leaves this undefined.",
"p": 1,
"c": "function show() { return this === undefined; }\nconsole.log(show());",
"o": [
"true",
"false"
],
"a": 0
},
{
"q": "What does this print?",
"w": "bind makes a new function; the original is unchanged.",
"p": 1,
"c": "const o = { n: 5, getN() { return this.n; } };\nconst f = o.getN.bind({ n: 9 });\nconsole.log(f(), o.getN());",
"a": "9 5"
},
{
"q": "What does this print?",
"w": "apply takes the arguments as an array.",
"p": 1,
"c": "function sum(a, b) { return a + b + this.c; }\nconsole.log(sum.apply({ c: 10 }, [1, 2]));",
"a": "13"
},
{
"q": "Why do arrow functions work well as callbacks inside methods?",
"w": "Lexical this.",
"o": [
"They use the surrounding method's this",
"They're faster",
"They create a new this"
],
"a": 0
},
{
"q": "Which method returns a new function with this permanently set?",
"w": "call and apply invoke immediately.",
"a": [
"bind",
".bind"
]
}
]
},
{
"t": "Prototypes",
"m": 14,
"b": "<p>Every JavaScript object has a hidden link to another object, its <strong>prototype</strong>. When you read a property that the object doesn't have, JavaScript looks it up on the prototype, then the prototype's prototype, and so on: the <strong>prototype chain</strong>.</p>\n<pre><code>const animal = { eats: true, describe() { return `${this.name} eats: ${this.eats}`; } };\nconst rabbit = Object.create(animal); // rabbit's prototype is animal\nrabbit.name = \"Bun\";\nrabbit.describe(); // \"Bun eats: true\" (found on animal)</code></pre>\n<p>That's how <code>[1, 2].map</code> works: arrays don't each store a <code>map</code> function; they share one on <code>Array.prototype</code>. Strings find <code>toUpperCase</code> on <code>String.prototype</code>, and everything eventually reaches <code>Object.prototype</code> (where <code>toString</code> and <code>hasOwnProperty</code> live), whose prototype is <code>null</code>.</p>\n<ul><li><code>Object.getPrototypeOf(obj)</code> reads the link; <code>Object.create(proto)</code> makes an object with a given prototype.</li><li>Writing a property always writes to the object itself, never to the prototype. A same-named own property <strong>shadows</strong> the inherited one.</li><li><code>Object.hasOwn(obj, \"x\")</code> checks only the object's own properties.</li></ul>\n<p>Classes, which come next, are a cleaner syntax built on exactly this mechanism.</p>",
"ex": "const animal = {\n  eats: true,\n  describe() {\n    return `${this.name} eats: ${this.eats}`;\n  },\n};\nconst rabbit = Object.create(animal);\nrabbit.name = \"Bun\";\nconsole.log(rabbit.describe());\nconsole.log(Object.hasOwn(rabbit, \"eats\"), \"eats\" in rabbit);\nrabbit.eats = false;\nconsole.log(rabbit.describe(), animal.eats);\nconsole.log(Object.getPrototypeOf([]) === Array.prototype);\nconsole.log(Object.getPrototypeOf(Object.prototype));",
"task": "<p>Create a <code>shape</code> object with a method <code>area()</code> that returns <code>this.w * this.h</code>. Then use <code>Object.create(shape)</code> to make <code>rect</code> with own properties <code>w = 3</code> and <code>h = 4</code>. <code>rect.area()</code> should be 12 and <code>area</code> must <em>not</em> be an own property of <code>rect</code>.</p>",
"st": "// const shape = { ... };\n// const rect = Object.create(shape);",
"ck": "assert(typeof shape === \"object\" && typeof rect === \"object\", \"Create shape and rect.\");\nassert(Object.getPrototypeOf(rect) === shape, \"rect's prototype should be shape (use Object.create).\");\nassert(rect.area() === 12, \"rect.area() should be 12.\");\nassert(!Object.hasOwn(rect, \"area\"), \"area should be inherited from shape, not copied onto rect.\");",
"h": "const shape = { area() { return this.w * this.h; } }; const rect = Object.create(shape); rect.w = 3; rect.h = 4;",
"s": "const shape = {\n  area() {\n    return this.w * this.h;\n  },\n};\nconst rect = Object.create(shape);\nrect.w = 3;\nrect.h = 4;",
"deeper": "<p>JavaScript's prototype-based inheritance comes from the language Self. Unlike class-based languages (Java, C#), objects inherit directly from other objects, and the chain can even be changed at runtime (though <code>Object.setPrototypeOf</code> is slow and discouraged).</p>\n<p>Before classes, \"constructor functions\" were the pattern: <code>function User(name) { this.name = name; }</code> plus <code>User.prototype.greet = function () {...}</code>, called with <code>new User(\"Ada\")</code>. Every function has a <code>.prototype</code> object that becomes the prototype of instances made with <code>new</code>. You'll see this in older code everywhere.</p>\n<p>Never add methods to built-in prototypes (<code>Array.prototype.myThing = ...</code>) in shared code. It can clash with future JavaScript features; a library doing this famously forced the standard to rename <code>Array.prototype.contains</code> to <code>includes</code> (\"SmooshGate\").</p>",
"terms": [
[
"prototype",
"The object another object inherits from."
],
[
"prototype chain",
"The series of prototypes searched when reading a property."
],
[
"Object.create",
"Creates a new object with a chosen prototype."
],
[
"own property",
"A property stored on the object itself, not inherited."
],
[
"shadowing",
"An own property hiding an inherited one with the same name."
]
],
"mistakes": [
"Thinking each array stores its own copy of map, filter and so on.",
"Expecting a write to change the prototype; writes always create own properties.",
"Extending built-in prototypes in shared code."
],
"recap": [
"Objects inherit from their prototype via the prototype chain.",
"Methods like map live once on Array.prototype.",
"Object.create(proto) sets the prototype explicitly.",
"Classes are built on prototypes."
],
"qs": [
{
"q": "What does this print?",
"w": "greet is found on the prototype.",
"p": 1,
"c": "const base = { greet() { return \"hi\"; } };\nconst child = Object.create(base);\nconsole.log(child.greet(), Object.hasOwn(child, \"greet\"));",
"a": "hi false"
},
{
"q": "What does this print?",
"w": "Writing creates an own property on b; a is untouched.",
"p": 1,
"c": "const a = { x: 1 };\nconst b = Object.create(a);\nb.x = 2;\nconsole.log(a.x);",
"a": "1"
},
{
"q": "What does this print?",
"w": "Arrays inherit from Array.prototype.",
"p": 1,
"c": "console.log(Object.getPrototypeOf([1, 2]) === Array.prototype);",
"o": [
"true",
"false"
],
"a": 0
},
{
"q": "What does this print?",
"w": "The chain ends at null.",
"p": 1,
"c": "console.log(Object.getPrototypeOf(Object.prototype));",
"a": "null"
},
{
"q": "Where does [1, 2].map come from?",
"w": "All arrays share one map method.",
"o": [
"Array.prototype",
"The array itself",
"Object.prototype"
],
"a": 0
},
{
"q": "Which function creates an object with a chosen prototype?",
"w": "Object.create(proto).",
"a": [
"Object.create",
"Object.create()"
]
}
]
},
{
"t": "Classes",
"m": 16,
"b": "<p>A <strong>class</strong> is a blueprint for creating many objects with the same shape and behaviour:</p>\n<pre><code>class Workout {\n  constructor(name, minutes) {\n    this.name = name;\n    this.minutes = minutes;\n    this.done = false;\n  }\n  complete() {\n    this.done = true;\n    return this;\n  }\n  describe() {\n    return `${this.name} (${this.minutes} min)${this.done ? \" ✓\" : \"\"}`;\n  }\n}\nconst w = new Workout(\"Legs\", 50);\nw.complete().describe();</code></pre>\n<ul><li><code>constructor</code> runs when you call <code>new Workout(...)</code>, setting up the new object (an <strong>instance</strong>).</li><li>Methods are shared by all instances (they live on <code>Workout.prototype</code>).</li><li>Class names are PascalCase. <code>instance instanceof Workout</code> checks what made an object.</li><li><strong>Class fields</strong> declare properties with defaults right in the body: <code>done = false;</code></li></ul>\n<p>Classes always run in strict mode, can't be called without <code>new</code>, and aren't hoisted like function declarations. Use them when you need many objects that share behaviour: users, products, game characters, UI components.</p>",
"ex": "class Workout {\n  done = false;\n  constructor(name, minutes) {\n    this.name = name;\n    this.minutes = minutes;\n  }\n  complete() {\n    this.done = true;\n    return this;\n  }\n  describe() {\n    return `${this.name} (${this.minutes} min)${this.done ? \" ✓\" : \"\"}`;\n  }\n}\nconst legs = new Workout(\"Legs\", 50);\nconst push = new Workout(\"Push\", 45);\nconsole.log(legs.complete().describe());\nconsole.log(push.describe());\nconsole.log(legs instanceof Workout, typeof Workout);\nconsole.log(legs.describe === push.describe);\nconsole.log(legs);",
"task": "<p>Write a class <code>BankAccount</code> with a constructor taking <code>owner</code> and an optional starting <code>balance</code> (default 0). Add <code>deposit(amount)</code> and <code>withdraw(amount)</code> methods that change <code>balance</code> and return the new balance. <code>withdraw</code> must throw an <code>Error</code> if the amount is more than the balance.</p>",
"st": "class BankAccount {\n}",
"ck": "assert(typeof BankAccount === \"function\" && /class\\s+BankAccount/.test(src), \"Write a class named BankAccount.\");\nconst a = new BankAccount(\"Ada\");\nassert(a.owner === \"Ada\" && a.balance === 0, \"new BankAccount(\\\"Ada\\\") should have owner Ada and balance 0.\");\nassert(new BankAccount(\"Bo\", 50).balance === 50, \"An optional starting balance should be used.\");\nassert(a.deposit(100) === 100 && a.withdraw(30) === 70 && a.balance === 70, \"deposit and withdraw should update and return the balance.\");\nlet threw = false; try { a.withdraw(1000); } catch (e) { threw = e instanceof Error; }\nassert(threw && a.balance === 70, \"Withdrawing more than the balance should throw and leave the balance unchanged.\");",
"h": "constructor(owner, balance = 0) { this.owner = owner; this.balance = balance; } withdraw(amount) { if (amount > this.balance) throw new Error(\"Insufficient funds\"); ... }",
"s": "class BankAccount {\n  constructor(owner, balance = 0) {\n    this.owner = owner;\n    this.balance = balance;\n  }\n  deposit(amount) {\n    this.balance += amount;\n    return this.balance;\n  }\n  withdraw(amount) {\n    if (amount > this.balance) throw new Error(\"Insufficient funds\");\n    this.balance -= amount;\n    return this.balance;\n  }\n}",
"deeper": "<p>Classes arrived in ES2015 as \"syntactic sugar\" over prototypes: <code>typeof Workout</code> is <code>\"function\"</code>, and methods go on <code>Workout.prototype</code>. But they also fixed real problems: they enforce <code>new</code>, run in strict mode, and make inheritance and private state much cleaner.</p>\n<p>Class fields (<code>done = false;</code>) are set on each instance before the constructor body runs. An arrow-function field (<code>handleClick = () => {...}</code>) creates a per-instance function with <code>this</code> already bound, a common pattern for event handlers.</p>\n<p>Don't reach for classes by default. Many JavaScript problems are solved more simply with plain objects and functions. Classes earn their place when you have many instances with shared behaviour and internal state.</p>",
"terms": [
[
"class",
"A blueprint for creating objects with shared behaviour."
],
[
"instance",
"An object created from a class with new."
],
[
"constructor",
"The method that sets up a new instance."
],
[
"class field",
"A property declared in the class body with an initial value."
],
[
"instanceof",
"Checks whether an object was made by a class (via its prototype chain)."
]
],
"mistakes": [
"Forgetting new: Workout(\"Legs\") throws a TypeError.",
"Forgetting this. when setting or reading properties inside methods.",
"Putting commas between methods (classes don't use them, unlike object literals)."
],
"recap": [
"class Name { constructor() {...} method() {...} }",
"new creates an instance and runs the constructor.",
"Methods are shared via the prototype.",
"Fields declare per-instance properties."
],
"qs": [
{
"q": "What does this print?",
"w": "The constructor sets name; speak reads it.",
"p": 1,
"c": "class Dog {\n  constructor(name) { this.name = name; }\n  speak() { return `${this.name}: woof`; }\n}\nconsole.log(new Dog(\"Rex\").speak());",
"a": "Rex: woof"
},
{
"q": "What does this print?",
"w": "Classes are special functions under the hood.",
"p": 1,
"c": "class A {}\nconsole.log(typeof A);",
"o": [
"class",
"function",
"object"
],
"a": 1
},
{
"q": "What does this print?",
"w": "Returning this lets calls chain.",
"p": 1,
"c": "class C { count = 0; inc() { this.count++; return this; } }\nconst c = new C();\nc.inc().inc();\nconsole.log(c.count);",
"a": "2"
},
{
"q": "What does this print?",
"w": "Every class instance is also an Object.",
"p": 1,
"c": "class P {}\nconst p = new P();\nconsole.log(p instanceof P, p instanceof Object);",
"a": "true true"
},
{
"q": "What happens if you call a class without new?",
"w": "Classes must be called with new.",
"o": [
"TypeError",
"It works like a function",
"It returns undefined"
],
"a": 0
},
{
"q": "Which method runs when an instance is created?",
"w": "new Class(...) calls it.",
"a": "constructor"
}
]
},
{
"t": "Getters, setters and static members",
"m": 14,
"b": "<p><strong>Getters</strong> and <strong>setters</strong> let you run code when a property is read or assigned, while it still looks like a normal property from outside:</p>\n<pre><code>class Temperature {\n  constructor(celsius) { this.celsius = celsius; }\n  get fahrenheit() { return this.celsius * 9 / 5 + 32; }\n  set fahrenheit(f) { this.celsius = (f - 32) * 5 / 9; }\n}\nconst t = new Temperature(100);\nt.fahrenheit;      // 212 (no brackets: it's a getter)\nt.fahrenheit = 32; // runs the setter: t.celsius is now 0</code></pre>\n<p>Use getters for values <strong>derived</strong> from other data (so they never get out of sync), and setters to <strong>validate</strong> or transform assignments.</p>\n<p><strong>Static</strong> members belong to the class itself, not to instances. They're for utilities and factories related to the class:</p>\n<pre><code>class Temperature {\n  static fromFahrenheit(f) { return new Temperature((f - 32) * 5 / 9); }\n  static ABSOLUTE_ZERO = -273.15;\n}\nTemperature.fromFahrenheit(212);</code></pre>\n<p>Getters and setters also work in plain object literals: <code>{ get full() { return ... } }</code>.</p>",
"ex": "class Temperature {\n  static ABSOLUTE_ZERO = -273.15;\n  constructor(celsius) {\n    this.celsius = celsius;\n  }\n  get fahrenheit() {\n    return Math.round((this.celsius * 9 / 5 + 32) * 10) / 10;\n  }\n  set fahrenheit(f) {\n    this.celsius = (f - 32) * 5 / 9;\n  }\n  static fromFahrenheit(f) {\n    return new Temperature((f - 32) * 5 / 9);\n  }\n}\nconst t = new Temperature(100);\nconsole.log(t.fahrenheit);\nt.fahrenheit = 32;\nconsole.log(t.celsius);\nconsole.log(Temperature.fromFahrenheit(212).celsius);\nconsole.log(Temperature.ABSOLUTE_ZERO, t.ABSOLUTE_ZERO);",
"task": "<p>Extend the class <code>Rectangle</code>: add a getter <code>area</code> (computed from <code>width</code> and <code>height</code>, so it stays correct when either changes) and a static method <code>square(size)</code> that returns a Rectangle with equal sides.</p>",
"st": "class Rectangle {\n  constructor(width, height) {\n    this.width = width;\n    this.height = height;\n  }\n}",
"ck": "assert(typeof Rectangle === \"function\", \"Keep the class name Rectangle.\");\nconst r = new Rectangle(3, 4);\nassert(r.area === 12, \"new Rectangle(3, 4).area should be 12 (a getter, so no brackets).\");\nr.width = 10;\nassert(r.area === 40, \"After setting width to 10, area should be 40: compute it in a getter, don't store it.\");\nassert(typeof Rectangle.square === \"function\", \"Add a static method square.\");\nconst s = Rectangle.square(5);\nassert(s instanceof Rectangle && s.width === 5 && s.height === 5 && s.area === 25, \"Rectangle.square(5) should return a 5×5 Rectangle.\");\nassert(!Object.hasOwn(r, \"area\"), \"area should be a getter on the class, not a stored property.\");",
"h": "get area() { return this.width * this.height; } static square(size) { return new Rectangle(size, size); }",
"s": "class Rectangle {\n  constructor(width, height) {\n    this.width = width;\n    this.height = height;\n  }\n  get area() {\n    return this.width * this.height;\n  }\n  static square(size) {\n    return new Rectangle(size, size);\n  }\n}",
"deeper": "<p>Getters and setters are <strong>accessor properties</strong>, defined on the prototype for classes. <code>Object.defineProperty(obj, \"x\", { get() {...} })</code> creates them dynamically, and also controls whether a property is writable, enumerable (shows up in loops and <code>Object.keys</code>) and configurable. Frameworks like Vue 2 used this to detect changes to data.</p>\n<p>Getters should be cheap and have no side effects: people read properties freely and won't expect reading to be slow or to change anything. If it's expensive, make it a method (<code>calculateTotal()</code>) or cache the result.</p>\n<p>Static factory methods (<code>Date.now()</code>, <code>Array.from()</code>, <code>Promise.all()</code>, <code>Object.keys()</code>) are everywhere in the standard library. Inside a static method, <code>this</code> is the class itself.</p>",
"terms": [
[
"getter",
"A method that runs when a property is read."
],
[
"setter",
"A method that runs when a property is assigned."
],
[
"static",
"Belongs to the class itself, not to instances."
],
[
"factory method",
"A static method that creates instances in a convenient way."
],
[
"accessor property",
"A property defined by a getter and/or setter."
]
],
"mistakes": [
"Calling a getter with brackets: t.fahrenheit() throws.",
"A setter assigning to its own name (set x(v) { this.x = v; }), which recurses forever.",
"Expecting instances to have static members."
],
"recap": [
"get name() computes a property; set name(v) handles assignment.",
"Use getters for derived values so they never go stale.",
"static members live on the class: Class.method().",
"Factories create instances conveniently."
],
"qs": [
{
"q": "What does this print?",
"w": "The getter recomputes each time it's read.",
"p": 1,
"c": "const p = {\n  first: \"Ada\", last: \"Lovelace\",\n  get full() { return `${this.first} ${this.last}`; },\n};\np.first = \"Augusta\";\nconsole.log(p.full);",
"a": "Augusta Lovelace"
},
{
"q": "What does this print?",
"w": "Static methods aren't on instances.",
"p": 1,
"c": "class M { static twice(n) { return n * 2; } }\nconsole.log(M.twice(4), typeof new M().twice);",
"a": "8 undefined"
},
{
"q": "What does this print?",
"w": "The setter clamps the value.",
"p": 1,
"c": "class Box {\n  #v = 0;\n  get v() { return this.#v; }\n  set v(x) { this.#v = Math.max(0, x); }\n}\nconst b = new Box();\nb.v = -5;\nconsole.log(b.v);",
"o": [
"0",
"-5",
"undefined"
],
"a": 0
},
{
"q": "What's wrong with set x(v) { this.x = v; }?",
"w": "Store the value under a different name (like #x).",
"o": [
"It calls itself forever",
"Nothing",
"Setters can't use this"
],
"a": 0
},
{
"q": "How do you read a getter called area?",
"w": "Getters are read like properties.",
"o": [
"obj.area()",
"obj.area"
],
"a": 1
},
{
"q": "Which keyword makes a method belong to the class rather than its instances?",
"w": "Class.method().",
"a": "static"
}
]
},
{
"t": "Private fields and encapsulation",
"m": 14,
"b": "<p><strong>Encapsulation</strong> means hiding an object's internal details so the rest of the program can only use its public methods. Then you can change the internals freely, and nobody can put the object into an invalid state.</p>\n<p>JavaScript classes have truly private members, written with <code>#</code>:</p>\n<pre><code>class Account {\n  #balance = 0;              // private field\n  #log(msg) { ... }          // private method\n  deposit(amount) {\n    if (amount &lt;= 0) throw new Error(\"Deposit must be positive\");\n    this.#balance += amount;\n  }\n  get balance() { return this.#balance; } // read-only from outside\n}</code></pre>\n<ul><li><code>#balance</code> can only be used inside the class body. Outside, <code>account.#balance</code> is a syntax error.</li><li>A getter with no setter makes a property read-only from outside.</li><li><code>#field in obj</code> checks whether an object has that private field.</li></ul>\n<p>Before <code>#</code> (ES2022), the convention was a leading underscore (<code>this._balance</code>), which means \"please don't touch\" but doesn't stop anyone. Closures (Level 2) are the other way to get real privacy.</p>",
"ex": "class Account {\n  #balance = 0;\n  #history = [];\n  constructor(owner) {\n    this.owner = owner;\n  }\n  deposit(amount) {\n    if (amount <= 0) throw new Error(\"Deposit must be positive\");\n    this.#balance += amount;\n    this.#record(`+${amount}`);\n  }\n  #record(entry) {\n    this.#history.push(entry);\n  }\n  get balance() {\n    return this.#balance;\n  }\n  get history() {\n    return [...this.#history];\n  }\n}\nconst acct = new Account(\"Nigel\");\nacct.deposit(50);\nacct.deposit(25);\nconsole.log(acct.balance, acct.history);\ntry {\n  acct.balance = 1000000;\n} catch (err) {\n  console.log(\"Can't set balance:\", err.name);\n}\nconsole.log(acct.balance);\nconsole.log(acct);",
"task": "<p>Write a class <code>Stopwatch</code> with a private field <code>#laps</code> (an array). Add <code>lap(seconds)</code> to record a lap (throw an <code>Error</code> for non-positive numbers), a getter <code>count</code>, a getter <code>fastest</code> (the smallest lap, or <code>null</code> if none), and <code>laps()</code> returning a <strong>copy</strong> of the array so outsiders can't change it.</p>",
"st": "class Stopwatch {\n}",
"ck": "assert(typeof Stopwatch === \"function\", \"Keep the class name Stopwatch.\");\nassert(/#laps/.test(src), \"Store laps in a private field #laps.\");\nconst s = new Stopwatch();\nassert(s.count === 0 && s.fastest === null, \"A new stopwatch has count 0 and fastest null.\");\ns.lap(62); s.lap(58); s.lap(60);\nassert(s.count === 3 && s.fastest === 58, \"After laps 62, 58, 60: count 3, fastest 58.\");\nconst copy = s.laps(); copy.push(1);\nassert(s.count === 3 && s.laps().length === 3, \"laps() should return a copy: changing it mustn't affect the stopwatch.\");\nlet threw = false; try { s.lap(0); } catch (e) { threw = e instanceof Error; }\nassert(threw && s.count === 3, \"lap(0) should throw.\");\nassert(Object.keys(s).length === 0, \"No public properties should be visible: keep the laps private.\");",
"h": "#laps = []; lap(seconds) { if (!(seconds > 0)) throw new Error(\"...\"); this.#laps.push(seconds); } get fastest() { return this.#laps.length ? Math.min(...this.#laps) : null; }",
"s": "class Stopwatch {\n  #laps = [];\n  lap(seconds) {\n    if (!(typeof seconds === \"number\" && seconds > 0)) throw new Error(\"Lap time must be positive\");\n    this.#laps.push(seconds);\n  }\n  get count() {\n    return this.#laps.length;\n  }\n  get fastest() {\n    return this.#laps.length ? Math.min(...this.#laps) : null;\n  }\n  laps() {\n    return [...this.#laps];\n  }\n}",
"deeper": "<p>Assigning to a getter-only property (<code>acct.balance = 1000000</code>) throws a <code>TypeError</code> in strict mode, which is what this app, modules and classes use. In old sloppy-mode scripts it was silently ignored, a nasty source of bugs. Notice too that <code>console.log(acct)</code> shows only public properties: private fields stay hidden even from debugging output in Node.</p>\n<p>Returning a copy (<code>[...this.#history]</code>) is called a <strong>defensive copy</strong>. Without it, callers could push into your private array through the reference you handed out, breaking encapsulation.</p>\n<p>Encapsulation is about <strong>invariants</strong>: rules that must always hold (\"balance is never negative\"). If only the class's own methods can change the data, you only have to check the rules in those methods.</p>",
"terms": [
[
"encapsulation",
"Hiding internals behind a public interface."
],
[
"private field",
"A #name field accessible only inside its class."
],
[
"invariant",
"A rule about an object's state that must always hold."
],
[
"defensive copy",
"Returning a copy so callers can't modify internal data."
],
[
"read-only property",
"A getter with no setter."
]
],
"mistakes": [
"Returning the internal array itself, letting callers modify it.",
"Using _underscore names and assuming they're private.",
"Trying to read #field from outside the class (SyntaxError)."
],
"recap": [
"#fields and #methods are truly private.",
"Expose behaviour through methods and getters.",
"Getter without setter = read-only.",
"Return copies of internal collections."
],
"qs": [
{
"q": "What does this print?",
"w": "Private fields don't appear as properties.",
"p": 1,
"c": "class C { #secret = 42; reveal() { return this.#secret; } }\nconst c = new C();\nconsole.log(c.reveal(), Object.keys(c).length);",
"a": "42 0"
},
{
"q": "What does this print?",
"w": "Each instance has its own private field.",
"p": 1,
"c": "class Counter {\n  #n = 0;\n  inc() { return ++this.#n; }\n}\nconst a = new Counter(), b = new Counter();\na.inc(); a.inc(); b.inc();\nconsole.log(a.inc(), b.inc());",
"a": "3 2"
},
{
"q": "What does this print?",
"w": "#x in obj checks for the private field.",
"p": 1,
"c": "class T { #x = 1; static has(o) { return #x in o; } }\nconsole.log(T.has(new T()), T.has({}));",
"a": "true false"
},
{
"q": "Why return [...this.#items] instead of this.#items?",
"w": "A defensive copy protects the internals.",
"o": [
"So callers can't modify the private array",
"It's faster",
"Private fields can't be returned"
],
"a": 0
},
{
"q": "What does the # prefix on a class member mean?",
"w": "Only the class body can access it.",
"o": [
"It's private to the class",
"It's static",
"It's a constant"
],
"a": 0
},
{
"q": "What's a rule about an object's state that must always hold called?",
"w": "Encapsulation protects invariants.",
"a": [
"invariant",
"an invariant",
"class invariant"
]
}
]
},
{
"t": "Inheritance: extends and super",
"m": 14,
"b": "<p>A class can <strong>extend</strong> another, inheriting all its methods and adding or changing some:</p>\n<pre><code>class Animal {\n  constructor(name) { this.name = name; }\n  speak() { return `${this.name} makes a sound`; }\n}\nclass Dog extends Animal {\n  constructor(name, breed) {\n    super(name);           // run Animal's constructor first\n    this.breed = breed;\n  }\n  speak() {                // override\n    return `${super.speak()}... specifically, woof`;\n  }\n}</code></pre>\n<ul><li><code>Dog</code> is the <strong>subclass</strong> (child); <code>Animal</code> the <strong>superclass</strong> (parent).</li><li>In a subclass constructor, you must call <code>super(...)</code> before using <code>this</code>.</li><li>Defining a method with the same name <strong>overrides</strong> the parent's. <code>super.method()</code> calls the parent's version.</li><li><code>new Dog(...) instanceof Animal</code> is <code>true</code>.</li></ul>\n<p>Inheritance models an \"is-a\" relationship: a Dog <em>is an</em> Animal. Code that works with any Animal works with a Dog too (<strong>polymorphism</strong>): you can loop over a mixed list and call <code>speak()</code> on each.</p>\n<p>Extending built-ins works too: <code>class ValidationError extends Error</code> is the standard way to make custom errors.</p>",
"ex": "class Animal {\n  constructor(name) {\n    this.name = name;\n  }\n  speak() {\n    return `${this.name} makes a sound`;\n  }\n}\nclass Dog extends Animal {\n  constructor(name, breed) {\n    super(name);\n    this.breed = breed;\n  }\n  speak() {\n    return `${super.speak()}: woof`;\n  }\n}\nclass Cat extends Animal {\n  speak() {\n    return `${this.name}: meow`;\n  }\n}\nconst pets = [new Dog(\"Rex\", \"lab\"), new Cat(\"Tom\"), new Animal(\"Generic\")];\nfor (const p of pets) console.log(p.speak());\nconsole.log(pets[0] instanceof Animal, pets[0].breed);",
"task": "<p>Given the <code>Employee</code> class, write <code>Manager extends Employee</code>. Its constructor takes <code>name</code>, <code>salary</code> and <code>reports</code> (an array of names). Override <code>describe()</code> to return the parent's description plus <code> (manages 2)</code> using <code>super.describe()</code>.</p>",
"st": "class Employee {\n  constructor(name, salary) {\n    this.name = name;\n    this.salary = salary;\n  }\n  describe() {\n    return `${this.name} earns $${this.salary}`;\n  }\n}\n\n// class Manager extends Employee { ... }",
"ck": "assert(typeof Manager === \"function\" && /extends\\s+Employee/.test(src), \"Write class Manager extends Employee.\");\nconst m = new Manager(\"Ada\", 120000, [\"Bo\", \"Cy\"]);\nassert(m instanceof Employee && m.name === \"Ada\" && m.salary === 120000, \"Manager should call super(name, salary).\");\nassert(Array.isArray(m.reports) && m.reports.length === 2, \"Store reports on the manager.\");\nassert(m.describe() === \"Ada earns $120000 (manages 2)\", \"describe() should return: Ada earns $120000 (manages 2)\");\nassert(/super\\.describe\\(\\)/.test(src), \"Use super.describe() instead of repeating the parent's text.\");",
"h": "constructor(name, salary, reports) { super(name, salary); this.reports = reports; } describe() { return `${super.describe()} (manages ${this.reports.length})`; }",
"s": "class Employee {\n  constructor(name, salary) {\n    this.name = name;\n    this.salary = salary;\n  }\n  describe() {\n    return `${this.name} earns $${this.salary}`;\n  }\n}\n\nclass Manager extends Employee {\n  constructor(name, salary, reports) {\n    super(name, salary);\n    this.reports = reports;\n  }\n  describe() {\n    return `${super.describe()} (manages ${this.reports.length})`;\n  }\n}",
"deeper": "<p>Under the hood, <code>extends</code> links two prototype chains: <code>Dog.prototype</code>'s prototype is <code>Animal.prototype</code> (for instance methods) and <code>Dog</code>'s prototype is <code>Animal</code> (so static methods are inherited too).</p>\n<p>The <strong>Liskov substitution principle</strong> says a subclass should work anywhere its parent does. If <code>Square extends Rectangle</code> breaks code that sets width and height independently, the inheritance is wrong even though \"a square is a rectangle\" sounds right.</p>\n<p>Deep inheritance hierarchies (five levels of classes) become rigid and hard to change. That's why the next lesson's advice, \"prefer composition over inheritance\", is one of the most repeated in software design.</p>",
"terms": [
[
"extends",
"Makes one class inherit from another."
],
[
"super(...)",
"Calls the parent constructor."
],
[
"super.method()",
"Calls the parent's version of a method."
],
[
"override",
"Redefine an inherited method in a subclass."
],
[
"polymorphism",
"Treating different types the same way through a shared interface."
]
],
"mistakes": [
"Using this before calling super() in a subclass constructor (ReferenceError).",
"Forgetting to pass the parent's arguments to super.",
"Copying the parent's logic instead of calling super.method()."
],
"recap": [
"class Child extends Parent inherits methods.",
"Call super(...) first in the child constructor.",
"Override methods; reuse the parent's with super.method().",
"Use inheritance only for true \"is-a\" relationships."
],
"qs": [
{
"q": "What does this print?",
"w": "super.hi() runs A's version first.",
"p": 1,
"c": "class A { hi() { return \"A\"; } }\nclass B extends A { hi() { return super.hi() + \"B\"; } }\nconsole.log(new B().hi());",
"a": "AB"
},
{
"q": "What does this print?",
"w": "A subclass without a constructor uses the parent's.",
"p": 1,
"c": "class Base { constructor() { this.kind = \"base\"; } }\nclass Sub extends Base {}\nconsole.log(new Sub().kind);",
"a": "base"
},
{
"q": "What happens here?",
"w": "Call super() first.",
"c": "class P { constructor(n) { this.n = n; } }\nclass C extends P {\n  constructor(n) { this.extra = 1; super(n); }\n}\nnew C(1);",
"o": [
"ReferenceError: must call super before using this",
"It works",
"TypeError"
],
"a": 0
},
{
"q": "What does this print?",
"w": "Each object uses its own area method: polymorphism.",
"p": 1,
"c": "class Shape { area() { return 0; } }\nclass Sq extends Shape { constructor(s) { super(); this.s = s; } area() { return this.s ** 2; } }\nconst shapes = [new Shape(), new Sq(3)];\nconsole.log(shapes.map((s) => s.area()).join(\",\"));",
"a": "0,9"
},
{
"q": "What's redefining an inherited method in a subclass called?",
"w": "The subclass's version wins.",
"a": [
"overriding",
"override",
"method overriding"
]
},
{
"q": "Which relationship should inheritance model?",
"w": "A Dog is an Animal.",
"o": [
"is-a",
"has-a",
"uses-a"
],
"a": 0
}
]
},
{
"t": "Composition over inheritance",
"m": 14,
"b": "<p><strong>Composition</strong> builds objects from smaller pieces they <em>have</em> rather than parents they <em>are</em>. Instead of a deep tree like <code>Animal → FlyingAnimal → FlyingSwimmingAnimal</code>, you give objects the abilities they need:</p>\n<pre><code>const canFly = (obj) => ({ fly: () => `${obj.name} flies` });\nconst canSwim = (obj) => ({ swim: () => `${obj.name} swims` });\nfunction makeDuck(name) {\n  const self = { name };\n  return Object.assign(self, canFly(self), canSwim(self));\n}</code></pre>\n<p>Why designers prefer it:</p>\n<ul><li>Hierarchies force every case into one tree; real things share abilities across branches (penguins swim but don't fly; planes fly but aren't animals).</li><li>Changing a parent class can break every subclass (\"fragile base class\").</li><li>Small pieces are easier to test and reuse.</li></ul>\n<p>A common form is <strong>delegation</strong>: an object holds another and forwards work to it. A <code>Car</code> <em>has an</em> <code>Engine</code> and calls <code>this.engine.start()</code>; you can swap in an <code>ElectricEngine</code> without a new subclass. React components are built entirely by composition.</p>",
"ex": "const canFly = (obj) => ({ fly: () => `${obj.name} flies` });\nconst canSwim = (obj) => ({ swim: () => `${obj.name} swims` });\nconst canQuack = (obj) => ({ quack: () => `${obj.name}: quack!` });\n\nfunction makeDuck(name) {\n  const self = { name };\n  return Object.assign(self, canFly(self), canSwim(self), canQuack(self));\n}\nfunction makePenguin(name) {\n  const self = { name };\n  return Object.assign(self, canSwim(self));\n}\nconst d = makeDuck(\"Donald\"), p = makePenguin(\"Pingu\");\nconsole.log(d.fly(), \"|\", d.swim(), \"|\", p.swim());\nconsole.log(typeof p.fly);\n\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { return `Car: ${this.engine.start()}`; }\n}\nconsole.log(new Car({ start: () => \"vroom\" }).start());\nconsole.log(new Car({ start: () => \"silent hum\" }).start());",
"task": "<p>Write <code>makeLogger(prefix)</code> returning <code>{ log(msg) }</code> that returns <code>\"[prefix] msg\"</code>, and a class <code>OrderService</code> whose constructor takes a <code>logger</code> and stores it. Its method <code>place(item)</code> returns the logger's result for <code>`placed ${item}`</code>. The service should work with <em>any</em> object that has a <code>log</code> method (delegation).</p>",
"st": "function makeLogger(prefix) {\n}\n\nclass OrderService {\n}",
"ck": "assert(typeof makeLogger === \"function\" && typeof OrderService === \"function\", \"Define makeLogger and OrderService.\");\nconst lg = makeLogger(\"shop\");\nassert(lg.log(\"hello\") === \"[shop] hello\", \"makeLogger(\\\"shop\\\").log(\\\"hello\\\") should return \\\"[shop] hello\\\".\");\nconst svc = new OrderService(lg);\nassert(svc.place(\"tea\") === \"[shop] placed tea\", \"place(\\\"tea\\\") should return \\\"[shop] placed tea\\\" via the logger.\");\nconst fake = { log: (m) => \"FAKE \" + m };\nassert(new OrderService(fake).place(\"jam\") === \"FAKE placed jam\", \"Any object with a log method should work: that's delegation.\");\nassert(!/extends/.test(src), \"Use composition here, not inheritance.\");",
"h": "makeLogger: return { log: (msg) => `[${prefix}] ${msg}` }; OrderService: constructor(logger) { this.logger = logger; } place(item) { return this.logger.log(`placed ${item}`); }",
"s": "function makeLogger(prefix) {\n  return {\n    log: (msg) => `[${prefix}] ${msg}`,\n  };\n}\n\nclass OrderService {\n  constructor(logger) {\n    this.logger = logger;\n  }\n  place(item) {\n    return this.logger.log(`placed ${item}`);\n  }\n}",
"deeper": "<p>Passing collaborators in (instead of creating them inside) is called <strong>dependency injection</strong>. It's what made the task testable: the check passed a fake logger. Testing code that sends emails or charges cards relies on exactly this: inject a fake in tests, the real thing in production.</p>\n<p>JavaScript's flexible objects make composition natural: \"duck typing\" means any object with the right methods works (\"if it quacks like a duck...\"). TypeScript (a later course) formalises this with <em>interfaces</em> describing the required shape.</p>\n<p>\"Favor object composition over class inheritance\" comes from the 1994 <em>Design Patterns</em> book. It doesn't mean never inherit; shallow hierarchies (one or two levels, like custom errors) are fine.</p>",
"terms": [
[
"composition",
"Building objects from parts they have."
],
[
"delegation",
"Forwarding work to a contained object."
],
[
"mixin",
"A bundle of methods mixed into an object."
],
[
"dependency injection",
"Passing collaborators in instead of creating them inside."
],
[
"duck typing",
"Accepting any object with the needed methods, whatever its class."
]
],
"mistakes": [
"Building deep class hierarchies to share a single method.",
"Creating dependencies inside a class, making it hard to test.",
"Mixins that silently overwrite each other's methods."
],
"recap": [
"Composition: objects have abilities rather than inherit them.",
"Delegate work to contained objects.",
"Inject dependencies so they can be swapped.",
"Keep inheritance shallow."
],
"qs": [
{
"q": "What does this print?",
"w": "Spreading small pieces composes one object.",
"p": 1,
"c": "const withName = (n) => ({ name: n });\nconst withAge = (a) => ({ age: a });\nconst p = { ...withName(\"Ada\"), ...withAge(36) };\nconsole.log(Object.keys(p).join(\",\"));",
"a": "name,age"
},
{
"q": "What does this print?",
"w": "Svc delegates to its logger.",
"p": 1,
"c": "class Logger { log(m) { return \"LOG \" + m; } }\nclass Svc { constructor(l) { this.l = l; } run() { return this.l.log(\"run\"); } }\nconsole.log(new Svc(new Logger()).run());",
"a": "LOG run"
},
{
"q": "What does this print?",
"w": "Later sources overwrite earlier ones.",
"p": 1,
"c": "const a = { greet: () => \"A\" };\nconst b = { greet: () => \"B\" };\nconsole.log(Object.assign({}, a, b).greet());",
"o": [
"B",
"A",
"AB"
],
"a": 0
},
{
"q": "Which relationship does composition model?",
"w": "A Car has an Engine.",
"o": [
"is-a",
"has-a"
],
"a": 1
},
{
"q": "Passing a logger into a constructor instead of creating it inside is called...?",
"w": "It makes swapping and testing easy.",
"a": [
"dependency injection",
"DI"
]
},
{
"q": "What's accepting any object that has the right methods called?",
"w": "If it quacks like a duck...",
"a": "duck typing"
}
]
},
{
"t": "Iterators and iterables",
"m": 14,
"b": "<p><code>for...of</code>, spread (<code>...</code>), destructuring and <code>Array.from</code> all work on any <strong>iterable</strong>. An object is iterable if it has a method under the special key <code>Symbol.iterator</code> that returns an <strong>iterator</strong>.</p>\n<p>An iterator is an object with a <code>next()</code> method that returns <code>{ value, done }</code> each time it's called:</p>\n<pre><code>const it = [10, 20][Symbol.iterator]();\nit.next(); // { value: 10, done: false }\nit.next(); // { value: 20, done: false }\nit.next(); // { value: undefined, done: true }</code></pre>\n<p>You can make your own objects iterable:</p>\n<pre><code>const range = {\n  from: 1, to: 3,\n  [Symbol.iterator]() {\n    let current = this.from, last = this.to;\n    return { next: () => current &lt;= last ? { value: current++, done: false } : { value: undefined, done: true } };\n  },\n};\n[...range]; // [1, 2, 3]</code></pre>\n<p>Arrays, strings, Maps, Sets and many browser objects (like the result of <code>querySelectorAll</code>) are all iterable through this one protocol. Iterators are also <strong>lazy</strong>: values are produced one at a time, only when asked, which is how infinite sequences are possible.</p>",
"ex": "const it = [\"a\", \"b\"][Symbol.iterator]();\nconsole.log(it.next(), it.next(), it.next());\n\nconst range = {\n  from: 1,\n  to: 5,\n  [Symbol.iterator]() {\n    let current = this.from;\n    const last = this.to;\n    return {\n      next: () => (current <= last ? { value: current++, done: false } : { value: undefined, done: true }),\n    };\n  },\n};\nconsole.log([...range]);\nfor (const n of range) if (n % 2) console.log(\"odd\", n);\nconst [first, second] = range;\nconsole.log(first, second, Math.max(...range));",
"task": "<p>Make <code>countdown</code> iterable so that <code>[...countdown]</code> gives <code>[3, 2, 1]</code> (counting down from its <code>start</code> property to 1). Each new loop must start again from <code>start</code>.</p>",
"st": "const countdown = {\n  start: 3,\n  // [Symbol.iterator]() { ... },\n};\nconsole.log([...countdown]);",
"ck": "assert(typeof countdown[Symbol.iterator] === \"function\", \"Add a [Symbol.iterator]() method.\");\nassert(JSON.stringify([...countdown]) === \"[3,2,1]\", \"[...countdown] should be [3, 2, 1].\");\nassert(JSON.stringify([...countdown]) === \"[3,2,1]\", \"Iterating a second time should start again from 3.\");\ncountdown.start = 5;\nassert(JSON.stringify([...countdown]) === \"[5,4,3,2,1]\", \"It should use the start property.\");",
"h": "[Symbol.iterator]() { let n = this.start; return { next: () => (n >= 1 ? { value: n--, done: false } : { value: undefined, done: true }) }; }",
"s": "const countdown = {\n  start: 3,\n  [Symbol.iterator]() {\n    let n = this.start;\n    return {\n      next: () => (n >= 1 ? { value: n--, done: false } : { value: undefined, done: true }),\n    };\n  },\n};\nconsole.log([...countdown]);",
"deeper": "<p>The iteration protocol separates <em>what</em> is being looped over from <em>how</em> loops work, so new data structures plug straight into every language feature. Iterators can also have a <code>return()</code> method, called when a loop exits early (via <code>break</code>), to clean up resources.</p>\n<p>ES2025 added <strong>iterator helpers</strong>: <code>map</code>, <code>filter</code>, <code>take</code>, <code>drop</code> and more directly on iterators, working lazily without creating intermediate arrays: <code>naturals().filter(isPrime).take(10)</code>.</p>\n<p>Writing iterator objects by hand is fiddly. The next lesson's <strong>generators</strong> make it a few lines, and they're how most custom iterators are written in practice.</p>",
"terms": [
[
"iterable",
"An object with a [Symbol.iterator]() method."
],
[
"iterator",
"An object with next() returning { value, done }."
],
[
"Symbol.iterator",
"The special key that makes an object iterable."
],
[
"lazy",
"Producing values only when they're asked for."
],
[
"iteration protocol",
"The rules connecting iterables, iterators and for...of."
]
],
"mistakes": [
"Returning the same exhausted iterator every time, so the second loop is empty.",
"Forgetting done: true, causing an infinite loop.",
"Trying for...of on a plain object (not iterable)."
],
"recap": [
"Iterables have [Symbol.iterator]() returning an iterator.",
"Iterators return { value, done } from next().",
"for...of, spread and destructuring use the protocol.",
"Iterators can be lazy and even infinite."
],
"qs": [
{
"q": "What does this print?",
"w": "The second call gives the second character.",
"p": 1,
"c": "const it = \"hi\"[Symbol.iterator]();\nit.next();\nconsole.log(it.next().value);",
"a": "i"
},
{
"q": "What does this print?",
"w": "After the last value, done is true.",
"p": 1,
"c": "const it = [7][Symbol.iterator]();\nit.next();\nconsole.log(it.next().done);",
"a": "true"
},
{
"q": "What does this print?",
"w": "A generator method is the easy way to make something iterable (next lesson).",
"p": 1,
"c": "const pair = { [Symbol.iterator]: function* () { yield \"x\"; yield \"y\"; } };\nconsole.log([...pair].join(\"-\"));",
"a": "x-y"
},
{
"q": "Which of these is NOT iterable?",
"w": "Plain objects aren't iterable.",
"o": [
"\"text\"",
"new Map()",
"{ a: 1 }",
"[1, 2]"
],
"a": 2
},
{
"q": "What does an iterator's next() return?",
"w": "done becomes true when it's finished.",
"o": [
"{ value, done }",
"The next value only",
"true or false"
],
"a": 0
},
{
"q": "What special key makes an object iterable?",
"w": "[Symbol.iterator]() returns the iterator.",
"a": [
"Symbol.iterator",
"[Symbol.iterator]"
]
}
]
},
{
"t": "Generators",
"m": 14,
"b": "<p>A <strong>generator function</strong>, written <code>function*</code>, can pause and resume. Each <code>yield</code> hands out a value and pauses until the next value is requested:</p>\n<pre><code>function* countTo(n) {\n  for (let i = 1; i &lt;= n; i++) {\n    yield i;\n  }\n}\n[...countTo(3)]; // [1, 2, 3]</code></pre>\n<p>Calling a generator doesn't run its body; it returns a <strong>generator object</strong>, which is both an iterator and iterable. The body runs only as values are pulled with <code>next()</code> or <code>for...of</code>.</p>\n<p>Because they're lazy, generators can describe <strong>infinite sequences</strong>, safely, as long as you only take what you need:</p>\n<pre><code>function* naturals() { let n = 1; while (true) yield n++; }\nfunction* take(iter, count) { for (const x of iter) { if (count-- &lt;= 0) return; yield x; } }\n[...take(naturals(), 5)]; // [1, 2, 3, 4, 5]</code></pre>\n<p><code>yield*</code> delegates to another iterable: <code>yield* [1, 2]</code> yields each item. Generators make custom iterables trivial: give a class a <code>*[Symbol.iterator]() { ... }</code> method.</p>",
"ex": "function* countTo(n) {\n  for (let i = 1; i <= n; i++) yield i;\n}\nconsole.log([...countTo(4)]);\n\nfunction* naturals() {\n  let n = 1;\n  while (true) yield n++;\n}\nfunction* take(iter, count) {\n  for (const x of iter) {\n    if (count-- <= 0) return;\n    yield x;\n  }\n}\nfunction* mapIter(iter, fn) {\n  for (const x of iter) yield fn(x);\n}\nconsole.log([...take(mapIter(naturals(), (n) => n * n), 5)]);\n\nconst g = countTo(2);\nconsole.log(g.next(), g.next(), g.next());\n\nclass Playlist {\n  constructor(...songs) { this.songs = songs; }\n  *[Symbol.iterator]() { yield* this.songs; }\n}\nconsole.log([...new Playlist(\"a\", \"b\")]);",
"task": "<p>Write a generator <code>fibonacci()</code> that yields the Fibonacci sequence forever (0, 1, 1, 2, 3, 5, ...), and a generator <code>takeWhile(iter, test)</code> that yields items until <code>test(item)</code> is false. Then <code>[...takeWhile(fibonacci(), (n) => n &lt; 50)]</code> gives <code>[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]</code>.</p>",
"st": "function* fibonacci() {\n}\n\nfunction* takeWhile(iter, test) {\n}",
"ck": "assert(/function\\s*\\*\\s*fibonacci/.test(src) && /function\\s*\\*\\s*takeWhile/.test(src), \"Write both as generator functions (function*).\");\nconst r = [...takeWhile(fibonacci(), (n) => n < 50)];\nassert(JSON.stringify(r) === \"[0,1,1,2,3,5,8,13,21,34]\", \"Expected [0, 1, 1, 2, 3, 5, 8, 13, 21, 34], got \" + JSON.stringify(r));\nconst g = fibonacci(); let last; for (let i = 0; i < 31; i++) last = g.next().value;\nassert(last === 832040, \"fibonacci should keep going: the 31st value is 832040.\");\nassert(JSON.stringify([...takeWhile([2, 4, 5, 6], (n) => n % 2 === 0)]) === \"[2,4]\", \"takeWhile should stop at the first item that fails the test.\");",
"h": "fibonacci: let a = 0, b = 1; while (true) { yield a; [a, b] = [b, a + b]; }   takeWhile: for (const x of iter) { if (!test(x)) return; yield x; }",
"s": "function* fibonacci() {\n  let a = 0, b = 1;\n  while (true) {\n    yield a;\n    [a, b] = [b, a + b];\n  }\n}\n\nfunction* takeWhile(iter, test) {\n  for (const x of iter) {\n    if (!test(x)) return;\n    yield x;\n  }\n}",
"deeper": "<p>Generators are two-way: <code>gen.next(value)</code> sends a value <em>into</em> the generator, becoming the result of the paused <code>yield</code> expression. That turns them into coroutines, and before <code>async</code>/<code>await</code> existed, libraries like <code>co</code> used generators to write asynchronous code that looked synchronous. <code>async</code> functions are essentially generators that yield promises.</p>\n<p><code>async function*</code> creates async generators, consumed with <code>for await...of</code>: perfect for paging through an API or reading a large file in chunks (Level 5).</p>\n<p>Lazy pipelines avoid building huge intermediate arrays: processing a million log lines with generators uses constant memory, where chained array methods would allocate millions of items at each step.</p>",
"terms": [
[
"generator function",
"A function* that can pause at yield and resume later."
],
[
"yield",
"Produces a value and pauses the generator."
],
[
"generator object",
"What calling a generator returns: an iterator and iterable."
],
[
"yield*",
"Yields every value from another iterable."
],
[
"lazy evaluation",
"Computing values only when needed."
]
],
"mistakes": [
"Spreading an infinite generator ([...naturals()]), which never ends.",
"Expecting calling a generator to run its body immediately.",
"Reusing an exhausted generator object; call the function again for a fresh one."
],
"recap": [
"function* and yield create pausable functions.",
"Generators are iterators and iterables.",
"They're lazy, so infinite sequences work with take.",
"Use *[Symbol.iterator]() to make classes iterable."
],
"qs": [
{
"q": "What does this print?",
"w": "Two yields, two values.",
"p": 1,
"c": "function* g() { yield 1; yield 2; }\nconsole.log([...g()].length);",
"a": "2"
},
{
"q": "What does this print?",
"w": "The body doesn't run until next() is called.",
"p": 1,
"c": "function* g() { console.log(\"start\"); yield 1; }\nconst it = g();\nconsole.log(\"created\");",
"o": [
"created",
"start, then created",
"start"
],
"a": 0
},
{
"q": "What does this print?",
"w": "yield* delegates to the string's iterator.",
"p": 1,
"c": "function* g() { yield* \"ab\"; yield \"c\"; }\nconsole.log([...g()].join(\"\"));",
"a": "abc"
},
{
"q": "What does this print?",
"w": "It's paused between calls: 0, 1, then 2.",
"p": 1,
"c": "function* nums() { let n = 0; while (true) yield n++; }\nconst it = nums();\nit.next(); it.next();\nconsole.log(it.next().value);",
"a": "2"
},
{
"q": "What happens with [...naturals()] where naturals yields forever?",
"w": "Infinite sequences need a limit like take.",
"o": [
"It never finishes",
"It returns an empty array",
"It throws immediately"
],
"a": 0
},
{
"q": "Which keyword hands out a value and pauses a generator?",
"w": "The generator resumes on the next next().",
"a": "yield"
}
]
},
{
"t": "Custom errors",
"m": 12,
"b": "<p>Built-in errors say <em>what</em> broke (<code>TypeError</code>), but your program also needs to say <em>which kind of problem</em> happened, so callers can react differently. Make custom error classes by extending <code>Error</code>:</p>\n<pre><code>class ValidationError extends Error {\n  constructor(field, message) {\n    super(message);\n    this.name = \"ValidationError\";\n    this.field = field;\n  }\n}\ntry {\n  throw new ValidationError(\"email\", \"Email is required\");\n} catch (err) {\n  if (err instanceof ValidationError) showFieldError(err.field, err.message);\n  else throw err; // not ours: let it bubble up\n}</code></pre>\n<ul><li>Set <code>this.name</code> so logs and messages show the right type.</li><li>Add properties with useful context (<code>field</code>, <code>statusCode</code>, <code>retryAfter</code>).</li><li>Check with <code>instanceof</code> and <strong>re-throw</strong> errors you can't handle.</li><li>Wrap lower-level errors with a <code>cause</code>: <code>throw new Error(\"Couldn't load profile\", { cause: err })</code>, keeping the original for debugging.</li></ul>",
"ex": "class ValidationError extends Error {\n  constructor(field, message) {\n    super(message);\n    this.name = \"ValidationError\";\n    this.field = field;\n  }\n}\nclass NotFoundError extends Error {\n  name = \"NotFoundError\";\n}\nfunction findUser(id) {\n  if (typeof id !== \"number\") throw new ValidationError(\"id\", \"id must be a number\");\n  if (id > 100) throw new NotFoundError(`No user ${id}`);\n  return { id, name: \"Ada\" };\n}\nfor (const id of [5, \"x\", 999]) {\n  try {\n    console.log(findUser(id).name);\n  } catch (err) {\n    if (err instanceof ValidationError) console.log(`Bad input in ${err.field}: ${err.message}`);\n    else if (err instanceof NotFoundError) console.log(`${err.name}: ${err.message}`);\n    else throw err;\n  }\n}\nconst wrapped = new Error(\"Profile failed\", { cause: new NotFoundError(\"No user 7\") });\nconsole.log(wrapped.message, \"<-\", wrapped.cause.message);",
"task": "<p>Create <code>class InsufficientFundsError extends Error</code> with a constructor taking <code>needed</code> and <code>available</code>, setting <code>name</code> to <code>\"InsufficientFundsError\"</code>, storing both numbers, and using the message <code>Need $50 but only $20 available</code> (with the real numbers). Then write <code>pay(balance, amount)</code> that returns the new balance or throws this error.</p>",
"st": "class InsufficientFundsError extends Error {\n}\n\nfunction pay(balance, amount) {\n}",
"ck": "assert(typeof InsufficientFundsError === \"function\" && typeof pay === \"function\", \"Define the error class and pay.\");\nassert(pay(100, 30) === 70, \"pay(100, 30) should return 70.\");\nlet e = null; try { pay(20, 50); } catch (err) { e = err; }\nassert(e instanceof InsufficientFundsError && e instanceof Error, \"pay(20, 50) should throw an InsufficientFundsError.\");\nassert(e.name === \"InsufficientFundsError\", \"Set this.name = \\\"InsufficientFundsError\\\".\");\nassert(e.needed === 50 && e.available === 20, \"Store needed and available on the error.\");\nassert(e.message === \"Need $50 but only $20 available\", \"The message should be: Need $50 but only $20 available\");",
"h": "constructor(needed, available) { super(`Need $${needed} but only $${available} available`); this.name = \"InsufficientFundsError\"; this.needed = needed; this.available = available; }",
"s": "class InsufficientFundsError extends Error {\n  constructor(needed, available) {\n    super(`Need $${needed} but only $${available} available`);\n    this.name = \"InsufficientFundsError\";\n    this.needed = needed;\n    this.available = available;\n  }\n}\n\nfunction pay(balance, amount) {\n  if (amount > balance) throw new InsufficientFundsError(amount, balance);\n  return balance - amount;\n}",
"deeper": "<p>A good error strategy has layers: validate at the edges (user input, API responses) and throw specific errors; let errors you can't handle propagate; and catch them at a boundary (a request handler, a UI component's error boundary) to log them and show the user something helpful.</p>\n<p>Some codebases avoid exceptions for expected failures and return result objects instead: <code>{ ok: true, value }</code> or <code>{ ok: false, error }</code>. It makes failure explicit in the type, a style borrowed from Rust and Go. Both approaches are valid; consistency within a codebase matters most.</p>\n<p><code>AggregateError</code> holds several errors at once (used by <code>Promise.any</code>), and <code>error.cause</code> chains (ES2022) show up nicely in Node's and browsers' error output.</p>",
"terms": [
[
"custom error",
"A class extending Error for a specific kind of failure."
],
[
"re-throw",
"Throwing an error again after deciding not to handle it."
],
[
"cause",
"The original error attached to a higher-level one."
],
[
"error boundary",
"A place where errors are caught, logged and turned into a helpful response."
]
],
"mistakes": [
"Catching every error and only handling one kind, silently swallowing the rest.",
"Forgetting to call super(message) in the constructor.",
"Leaving name as \"Error\", making logs less useful."
],
"recap": [
"Extend Error for specific failures; set name; add context.",
"Use instanceof to choose how to respond.",
"Re-throw what you can't handle.",
"Wrap errors with { cause } to keep the original."
],
"qs": [
{
"q": "What does this print?",
"w": "Custom errors are still Errors.",
"p": 1,
"c": "class AppError extends Error { name = \"AppError\"; }\nconst e = new AppError(\"boom\");\nconsole.log(e.name, e.message, e instanceof Error);",
"a": "AppError boom true"
},
{
"q": "What does this print?",
"w": "instanceof tells the error types apart.",
"p": 1,
"c": "class E1 extends Error {}\nclass E2 extends Error {}\ntry { throw new E2(\"x\"); }\ncatch (e) { console.log(e instanceof E1 ? \"one\" : e instanceof E2 ? \"two\" : \"other\"); }",
"a": "two"
},
{
"q": "What does this print?",
"w": "cause keeps the original error.",
"p": 1,
"c": "const e = new Error(\"outer\", { cause: new Error(\"inner\") });\nconsole.log(e.cause.message);",
"a": "inner"
},
{
"q": "In a catch block, what should you do with errors you don't know how to handle?",
"w": "Let something higher up deal with them.",
"o": [
"Re-throw them",
"Ignore them",
"Log them and continue as if nothing happened"
],
"a": 0
},
{
"q": "What must a custom error's constructor call first?",
"w": "It's a subclass, so super comes first.",
"o": [
"super(message)",
"this.name = ...",
"Error.init()"
],
"a": 0
},
{
"q": "Which property should you set so logs show your error's type?",
"w": "e.g. this.name = \"ValidationError\".",
"a": [
"name",
"this.name"
]
}
]
},
{
"t": "Modules: import and export",
"m": 14,
"b": "<p>Real programs are split across many files called <strong>modules</strong>. Each module has its own scope: nothing inside it is visible to other files unless it's <strong>exported</strong>, and other files must <strong>import</strong> it explicitly.</p>\n<pre><code>// math.js\nexport const PI = 3.14159;\nexport function area(r) { return PI * r * r; }\nexport default function circumference(r) { return 2 * PI * r; }\n\n// main.js\nimport circumference, { area, PI } from \"./math.js\";\nimport * as math from \"./math.js\";</code></pre>\n<ul><li><strong>Named exports</strong> (<code>export function area</code>) are imported by name in braces. Rename with <code>as</code>: <code>import { area as circleArea }</code>.</li><li>A <strong>default export</strong> (one per file) is imported without braces, under any name you choose.</li><li>Imports are <strong>live</strong> and read-only: you can't reassign an imported name.</li><li>Modules run once, the first time they're imported, and always in strict mode.</li><li><code>await import(\"./big.js\")</code> loads a module on demand (dynamic import).</li></ul>\n<p>In browsers you load a module with <code>&lt;script type=\"module\" src=\"main.js\"&gt;</code>; in Node, name files <code>.mjs</code> or set <code>\"type\": \"module\"</code> in <code>package.json</code>. This app runs each lesson as a single file, so practise splitting files in the Mac mission. In-app, the <strong>module pattern</strong> below gives the same idea: a private scope with a public interface.</p>",
"ex": "// The module pattern: what modules did before import/export existed.\nconst cart = (() => {\n  const items = [];           // private: like a non-exported variable\n  function total() {          // private helper\n    return items.reduce((s, i) => s + i.price, 0);\n  }\n  return {                    // public API: like exports\n    add(name, price) { items.push({ name, price }); },\n    summary() { return `${items.length} items, $${total()}`; },\n  };\n})();\ncart.add(\"tea\", 4);\ncart.add(\"jam\", 6);\nconsole.log(cart.summary());\nconsole.log(cart.items, typeof cart.total);",
"task": "<p>Using the module pattern (an immediately-invoked function), create <code>idGen</code> with a private counter and a public API: <code>next()</code> returns <code>\"id-1\"</code>, <code>\"id-2\"</code>... and <code>reset()</code> starts again from 1. The counter must not be reachable from outside.</p>",
"st": "const idGen = (() => {\n  // private state here\n  return {\n  };\n})();",
"ck": "assert(typeof idGen === \"object\" && typeof idGen.next === \"function\" && typeof idGen.reset === \"function\", \"idGen needs next() and reset().\");\nassert(idGen.next() === \"id-1\" && idGen.next() === \"id-2\", \"next() should return id-1, then id-2.\");\nidGen.reset();\nassert(idGen.next() === \"id-1\", \"After reset(), next() returns id-1 again.\");\nassert(Object.keys(idGen).sort().join() === \"next,reset\", \"Only next and reset should be public.\");",
"h": "let n = 0; return { next() { n++; return `id-${n}`; }, reset() { n = 0; } };",
"s": "const idGen = (() => {\n  let n = 0;\n  return {\n    next() {\n      n++;\n      return `id-${n}`;\n    },\n    reset() {\n      n = 0;\n    },\n  };\n})();",
"deeper": "<p>JavaScript had no module system for its first 20 years. The community invented the module pattern (IIFEs), then <strong>CommonJS</strong> for Node (<code>const x = require(\"./x\")</code> and <code>module.exports = ...</code>), and AMD for browsers. ES modules (ESM, 2015) are now the standard everywhere, but you'll still meet CommonJS in older Node code and many npm packages.</p>\n<p>ES module imports are <strong>static</strong>: they're analysed before the code runs. That enables \"tree shaking\", where build tools (Vite, esbuild, Rollup) drop exports nobody imports, making web apps smaller. It's why imports must be at the top level, not inside <code>if</code> blocks (use dynamic <code>import()</code> for that).</p>\n<p>Prefer named exports in most code: they're easier to search for and refactor, and editors can auto-import them. Many style guides discourage default exports for that reason.</p>",
"terms": [
[
"module",
"A file with its own scope that exports and imports values."
],
[
"named export",
"export const x / export function f, imported in braces."
],
[
"default export",
"The single main export, imported without braces."
],
[
"dynamic import",
"import(\"./file.js\"), loading a module on demand."
],
[
"CommonJS",
"Node's older module system: require and module.exports."
],
[
"IIFE",
"An immediately-invoked function expression, used for the module pattern."
]
],
"mistakes": [
"Forgetting braces for named imports, or adding them for a default import.",
"Omitting the .js extension in browser and Node ESM import paths.",
"Trying to reassign an imported binding."
],
"recap": [
"export makes things public; import brings them in.",
"Named exports use braces; one default export doesn't.",
"Modules have their own scope and run once.",
"The module pattern (IIFE) gives private state in a single file."
],
"mac": "<p>On your Mac, make a folder with <code>package.json</code> containing <code>{ \"type\": \"module\" }</code>. Create <code>math.js</code> with two named exports and a default export, and <code>main.js</code> that imports them all three ways (named, default, <code>* as</code>). Run <code>node main.js</code>. Then try <code>const { area } = await import(\"./math.js\")</code> for a dynamic import.</p>",
"qs": [
{
"q": "How do you import a named export area from ./math.js?",
"w": "Named exports go in braces.",
"o": [
"import { area } from \"./math.js\";",
"import area from \"./math.js\";",
"require area from \"./math.js\";"
],
"a": 0
},
{
"q": "How many default exports can a module have?",
"w": "Only one default per module.",
"o": [
"One",
"As many as you like",
"None"
],
"a": 0
},
{
"q": "What does this print?",
"w": "The module pattern keeps secret private.",
"p": 1,
"c": "const mod = (() => {\n  const secret = 1;\n  return { read: () => secret + 1 };\n})();\nconsole.log(mod.read(), mod.secret);",
"a": "2 undefined"
},
{
"q": "What's Node's older module system, using require, called?",
"w": "ES modules are the modern standard.",
"a": [
"CommonJS",
"CJS"
]
},
{
"q": "Which syntax loads a module on demand at runtime?",
"w": "Dynamic import returns a promise of the module.",
"o": [
"import x from \"./x.js\" inside an if",
"await import(\"./x.js\")",
"require.lazy(\"./x.js\")"
],
"a": 1
},
{
"q": "What's removing unused exports at build time called?",
"w": "Static imports make it possible.",
"a": [
"tree shaking",
"tree-shaking"
]
}
]
},
{
"t": "Copying and immutability",
"m": 14,
"b": "<p>Objects and arrays are shared by <strong>reference</strong>, so changing one through any variable changes it everywhere. Unexpected shared mutation is one of the most common sources of bugs. Three tools help:</p>\n<ul><li><strong>Shallow copies</strong>: <code>[...arr]</code>, <code>{ ...obj }</code>, <code>arr.slice()</code>. The top level is new, nested objects are still shared.</li><li><strong>Deep copies</strong>: <code>structuredClone(value)</code> copies everything, including nested objects, Maps, Sets and Dates.</li><li><strong>Freezing</strong>: <code>Object.freeze(obj)</code> makes an object's properties unchangeable (shallowly). In strict mode, changing a frozen object throws.</li></ul>\n<p>Modern style favours <strong>immutable updates</strong>: never change existing data; create updated copies.</p>\n<pre><code>const updated = { ...user, address: { ...user.address, city: \"Paris\" } };\nconst added = [...todos, newTodo];\nconst removed = todos.filter((t) => t.id !== id);\nconst changed = todos.map((t) => (t.id === id ? { ...t, done: true } : t));\nconst sorted = todos.toSorted(byDate);</code></pre>\n<p>Immutability makes code easier to reason about (data can't change behind your back), enables undo/history, and is how React and Redux detect changes: a new reference means \"something changed\".</p>",
"ex": "const original = { name: \"Ada\", tags: [\"math\"], address: { city: \"London\" } };\nconst shallow = { ...original };\nshallow.tags.push(\"code\");\nconsole.log(original.tags);\n\nconst deep = structuredClone(original);\ndeep.address.city = \"Paris\";\nconsole.log(original.address.city, deep.address.city);\n\nconst frozen = Object.freeze({ level: 1 });\ntry {\n  frozen.level = 2;\n} catch (err) {\n  console.log(err.name);\n}\n\nconst todos = [{ id: 1, done: false }, { id: 2, done: false }];\nconst next = todos.map((t) => (t.id === 2 ? { ...t, done: true } : t));\nconsole.log(todos[1].done, next[1].done, todos[0] === next[0]);",
"task": "<p>Write <code>completeTodo(todos, id)</code> that returns a <strong>new</strong> array where the todo with that <code>id</code> has <code>done: true</code>, without changing the original array or its objects. Unchanged todos should be the same objects (not copies).</p>",
"st": "function completeTodo(todos, id) {\n  for (const t of todos) {\n    if (t.id === id) t.done = true;\n  }\n  return todos;\n}",
"ck": "assert(typeof completeTodo === \"function\", \"Keep the function name completeTodo.\");\nconst list = Object.freeze([Object.freeze({ id: 1, done: false }), Object.freeze({ id: 2, done: false })]);\nlet r;\ntry { r = completeTodo(list, 2); } catch (e) { fail(\"Don't change the original todos (they're frozen in this test): \" + e.message); }\nassert(r !== list && Array.isArray(r), \"Return a new array.\");\nassert(r[1].done === true && list[1].done === false, \"The matching todo should be done in the new array only.\");\nassert(r[0] === list[0], \"Todos that didn't change should be the same objects.\");",
"h": "return todos.map((t) => (t.id === id ? { ...t, done: true } : t));",
"s": "function completeTodo(todos, id) {\n  return todos.map((t) => (t.id === id ? { ...t, done: true } : t));\n}",
"deeper": "<p>Keeping unchanged items as the same objects (\"structural sharing\") is what makes immutable updates cheap: only the changed path is copied. Libraries like Immer let you write mutating-looking code that produces immutable updates under the hood.</p>\n<p><code>structuredClone</code> can't copy functions, DOM nodes or class identity (instances come back as plain objects). <code>JSON.parse(JSON.stringify(x))</code>, the old trick, also loses Dates, Maps, Sets and <code>undefined</code>. Choose the copy that matches your data.</p>\n<p>A proposal for true immutable data types in JavaScript (Records and Tuples, <code>#{ }</code> and <code>#[ ]</code>) was explored for years. Until something like it lands, freezing plus copying are the tools.</p>",
"terms": [
[
"shallow copy",
"A new top-level container sharing nested objects."
],
[
"deep copy",
"A full copy including all nested objects."
],
[
"structuredClone",
"Built-in deep copy for most data types."
],
[
"Object.freeze",
"Prevents changes to an object's properties (shallowly)."
],
[
"immutable update",
"Making a changed copy instead of mutating."
],
[
"structural sharing",
"Reusing unchanged parts between old and new versions."
]
],
"mistakes": [
"Assuming { ...obj } copies nested objects.",
"Assuming Object.freeze freezes nested objects too.",
"Mutating state in place in React and wondering why the screen doesn't update."
],
"recap": [
"Spread and slice make shallow copies; structuredClone makes deep copies.",
"Object.freeze stops changes, one level deep.",
"Update immutably: map, filter, spread, toSorted.",
"Unchanged parts can be shared safely."
],
"qs": [
{
"q": "What does this print?",
"w": "structuredClone copies nested objects too.",
"p": 1,
"c": "const a = { inner: { n: 1 } };\nconst b = structuredClone(a);\nb.inner.n = 2;\nconsole.log(a.inner.n);",
"a": "1"
},
{
"q": "What does this print?",
"w": "Spread is shallow: the inner arrays are shared.",
"p": 1,
"c": "const a = [[1], [2]];\nconst b = [...a];\nb[0].push(9);\nconsole.log(a[0].length);",
"o": [
"2",
"1"
],
"a": 0
},
{
"q": "What does this print?",
"w": "freeze is shallow: the nested array can still change.",
"p": 1,
"c": "const f = Object.freeze({ list: [1] });\nf.list.push(2);\nconsole.log(f.list.length);",
"a": "2"
},
{
"q": "What does this print?",
"w": "toSorted leaves the original alone.",
"p": 1,
"c": "const xs = [3, 1, 2];\nconst ys = xs.toSorted();\nconsole.log(xs.join(\"\"), ys.join(\"\"));",
"a": "312 123"
},
{
"q": "What does Object.freeze do in strict mode when you assign to a frozen property?",
"w": "Strict mode makes the failure loud.",
"o": [
"Throws a TypeError",
"Silently ignores it",
"Changes it anyway"
],
"a": 0
},
{
"q": "Which built-in function makes a deep copy?",
"w": "It handles nested objects, Maps, Sets and Dates.",
"a": [
"structuredClone",
"structuredClone()"
]
}
]
},
{
"t": "Equality and comparing objects",
"m": 12,
"b": "<p>JavaScript has four equality algorithms, and knowing which one you're using prevents a whole class of bugs:</p>\n<ul><li><code>===</code> (strict): same type and value; for objects, the <strong>same object</strong>.</li><li><code>==</code> (loose): converts types first. Avoid it.</li><li><code>Object.is(a, b)</code>: like <code>===</code> but <code>NaN</code> equals <code>NaN</code> and <code>0</code> differs from <code>-0</code>.</li><li><strong>SameValueZero</strong>: like <code>Object.is</code> but <code>0</code> equals <code>-0</code>. Used by <code>includes</code>, <code>Map</code> and <code>Set</code>.</li></ul>\n<p>The big surprise: two objects with identical contents are <strong>not</strong> equal: <code>{ a: 1 } === { a: 1 }</code> is <code>false</code>, because they're different objects. <code>===</code> compares <em>identity</em> (references), not <em>contents</em>.</p>\n<p>To compare contents you need <strong>deep equality</strong>: same keys, and recursively equal values. Testing libraries provide it (<code>expect(a).toEqual(b)</code>); for simple data, comparing <code>JSON.stringify</code> output works but is fragile (key order matters, and it loses <code>undefined</code>, Dates and more). Writing your own deep-equal is a classic exercise in recursion.</p>",
"ex": "const a = { x: 1 }, b = { x: 1 }, c = a;\nconsole.log(a === b, a === c);\nconsole.log(NaN === NaN, Object.is(NaN, NaN));\nconsole.log([NaN].includes(NaN), [NaN].indexOf(NaN));\nconsole.log(0 === -0, Object.is(0, -0));\nconsole.log(JSON.stringify({ x: 1, y: 2 }) === JSON.stringify({ y: 2, x: 1 }));\nconsole.log(new Set([{ id: 1 }, { id: 1 }]).size);",
"task": "<p>Write <code>deepEqual(a, b)</code> that returns true if two values are deeply equal. Handle primitives (use <code>Object.is</code>), arrays (same length, each item deeply equal) and plain objects (same set of keys, each value deeply equal). Key order must not matter.</p>",
"st": "function deepEqual(a, b) {\n}",
"ck": "assert(typeof deepEqual === \"function\", \"Keep the function name deepEqual.\");\nconst T = (x, y, msg) => assert(deepEqual(x, y) === true, msg + \" should be equal.\");\nconst F = (x, y, msg) => assert(deepEqual(x, y) === false, msg + \" should NOT be equal.\");\nT(1, 1, \"1 and 1\"); T(\"a\", \"a\", \"\\\"a\\\" and \\\"a\\\"\"); T(NaN, NaN, \"NaN and NaN\"); F(1, \"1\", \"1 and \\\"1\\\"\");\nT([1, [2, 3]], [1, [2, 3]], \"Nested arrays\"); F([1, 2], [1, 2, 3], \"Arrays of different length\"); F([1, 2], [2, 1], \"Arrays in a different order\");\nT({ a: 1, b: { c: [1, 2] } }, { b: { c: [1, 2] }, a: 1 }, \"Objects with keys in a different order\");\nF({ a: 1 }, { a: 1, b: 2 }, \"Objects with an extra key\"); F({ a: undefined }, { b: undefined }, \"{ a: undefined } and { b: undefined }\");\nF([1], { 0: 1, length: 1 }, \"An array and an array-like object\"); F(null, {}, \"null and {}\"); T(null, null, \"null and null\");",
"h": "If either isn't an object (or is null), return Object.is(a, b). If Array.isArray differs, false. Compare Object.keys lengths, then every key: Object.hasOwn(b, k) && deepEqual(a[k], b[k]).",
"s": "function deepEqual(a, b) {\n  if (typeof a !== \"object\" || typeof b !== \"object\" || a === null || b === null) {\n    return Object.is(a, b);\n  }\n  if (Array.isArray(a) !== Array.isArray(b)) return false;\n  const ka = Object.keys(a), kb = Object.keys(b);\n  if (ka.length !== kb.length) return false;\n  return ka.every((k) => Object.hasOwn(b, k) && deepEqual(a[k], b[k]));\n}",
"deeper": "<p>Production deep-equal functions (Node's <code>assert.deepStrictEqual</code>, Lodash's <code>isEqual</code>) also handle Dates, RegExps, Maps, Sets, typed arrays, prototypes, and circular references (tracking pairs already being compared to avoid infinite recursion).</p>\n<p>Reference equality is cheap (one comparison) and deep equality is expensive (visits everything). That's why React compares props by reference and why immutable updates matter: they let a cheap <code>===</code> answer \"did anything change?\".</p>\n<p>For objects you look up by content (like coordinates), use a string key in a Map: <code>map.set(`${x},${y}`, value)</code>. That turns \"same contents\" into \"same string\".</p>",
"terms": [
[
"reference equality",
"Two values are the very same object."
],
[
"deep equality",
"Two values have equal contents, recursively."
],
[
"Object.is",
"Equality where NaN equals NaN and 0 differs from -0."
],
[
"SameValueZero",
"The equality used by includes, Map and Set."
]
],
"mistakes": [
"Using === to compare two arrays or objects' contents.",
"Comparing JSON.stringify output when key order may differ.",
"Expecting a Set to remove objects that merely look alike."
],
"recap": [
"=== compares identity for objects, value for primitives.",
"Object.is handles NaN and -0 precisely.",
"Deep equality compares contents recursively.",
"Content-based keys: turn them into strings."
],
"qs": [
{
"q": "What does this print?",
"w": "Two different arrays, even with the same contents.",
"p": 1,
"c": "console.log([1, 2] === [1, 2]);",
"a": "false"
},
{
"q": "What does this print?",
"w": "Same reference.",
"p": 1,
"c": "const a = [1];\nconst b = a;\nconsole.log(a === b);",
"a": "true"
},
{
"q": "What does this print?",
"w": "Object.is distinguishes the zeros.",
"p": 1,
"c": "console.log(Object.is(-0, 0), -0 === 0);",
"a": "false true"
},
{
"q": "What does this print?",
"w": "indexOf uses ===; includes uses SameValueZero.",
"p": 1,
"c": "console.log([NaN].indexOf(NaN), [NaN].includes(NaN));",
"o": [
"-1 true",
"0 true",
"-1 false"
],
"a": 0
},
{
"q": "How many items does new Set([{ a: 1 }, { a: 1 }]) hold?",
"w": "They're different objects.",
"o": [
"2",
"1"
],
"a": 0
},
{
"q": "Which built-in treats NaN as equal to NaN?",
"w": "includes, Map and Set do too (SameValueZero).",
"a": [
"Object.is",
"Object.is()"
]
}
]
},
{
"t": "Functional programming patterns",
"m": 14,
"b": "<p>Functional programming (FP) builds programs from small <strong>pure functions</strong> combined together. JavaScript isn't purely functional, but these patterns are everywhere in modern code:</p>\n<ul><li><strong>Pure functions</strong>: same input, same output, no side effects. Easy to test, cache and reason about.</li><li><strong>Composition</strong>: build a function from others. <code>pipe(f, g, h)(x)</code> means <code>h(g(f(x)))</code>, read left to right.</li><li><strong>Currying / partial application</strong>: a function of several arguments becomes a chain of functions of one, so you can pre-fill some: <code>const add = (a) => (b) => a + b; const add10 = add(10);</code></li><li><strong>Memoization</strong>: cache results of a pure function by its input.</li><li><strong>Immutability</strong>: transform data into new data instead of mutating.</li></ul>\n<pre><code>const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);\nconst slug = pipe((s) => s.trim(), (s) => s.toLowerCase(), (s) => s.replace(/\\s+/g, \"-\"));\nslug(\"  Hello World \"); // \"hello-world\"</code></pre>\n<p>The payoff: small, reusable, testable pieces snapped together, instead of long functions that do everything.</p>",
"ex": "const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);\nconst trim = (s) => s.trim();\nconst lower = (s) => s.toLowerCase();\nconst hyphenate = (s) => s.replace(/\\s+/g, \"-\");\nconst slug = pipe(trim, lower, hyphenate);\nconsole.log(slug(\"  Hello Big World \"));\n\nconst multiply = (a) => (b) => a * b;\nconst double = multiply(2);\nconsole.log([1, 2, 3].map(double));\n\nfunction memoize(fn) {\n  const cache = new Map();\n  return (n) => {\n    if (!cache.has(n)) cache.set(n, fn(n));\n    return cache.get(n);\n  };\n}\nlet calls = 0;\nconst slowSquare = (n) => { calls++; return n * n; };\nconst fastSquare = memoize(slowSquare);\nfastSquare(9); fastSquare(9); fastSquare(9);\nconsole.log(fastSquare(9), \"calls:\", calls);",
"task": "<p>Write <code>compose(...fns)</code>, which composes right to left: <code>compose(f, g)(x)</code> is <code>f(g(x))</code>. Then use it to build <code>shout</code> from the given <code>exclaim</code> and <code>upper</code> so that <code>shout(\"hi\")</code> returns <code>\"HI!\"</code>. <code>compose()</code> with no functions should return its input unchanged.</p>",
"st": "const exclaim = (s) => s + \"!\";\nconst upper = (s) => s.toUpperCase();\n\nfunction compose(...fns) {\n}\n\nconst shout = null; // build with compose",
"ck": "assert(typeof compose === \"function\", \"Define compose.\");\nassert(compose((x) => x + 1, (x) => x * 2)(5) === 11, \"compose(f, g)(x) is f(g(x)): (5 * 2) + 1 = 11.\");\nassert(compose()(42) === 42, \"compose() with no functions returns its input.\");\nassert(typeof shout === \"function\" && shout(\"hi\") === \"HI!\", \"shout(\\\"hi\\\") should be \\\"HI!\\\".\");\nassert(/compose\\(/.test(src.split(\"const shout\")[1] || \"\"), \"Build shout with compose.\");",
"h": "return (x) => fns.reduceRight((acc, fn) => fn(acc), x);   const shout = compose(exclaim, upper);",
"s": "const exclaim = (s) => s + \"!\";\nconst upper = (s) => s.toUpperCase();\n\nfunction compose(...fns) {\n  return (x) => fns.reduceRight((acc, fn) => fn(acc), x);\n}\n\nconst shout = compose(exclaim, upper);",
"deeper": "<p>Function composition comes from mathematics (<em>f ∘ g</em>). Languages like Haskell are built around it; JavaScript libraries like Ramda and lodash/fp offer curried, composable versions of common utilities. A pipeline operator (<code>x |> f |> g</code>) has long been proposed for JavaScript to make pipes read even more naturally.</p>\n<p>Memoization only works for pure functions; caching a function whose result depends on time or outside state returns stale answers. Caches also grow forever unless limited (an LRU cache keeps only the most recent N results).</p>\n<p>Don't go overboard: a long chain of tiny anonymous functions can be harder to read than a clear loop. Use FP patterns where they make the code simpler.</p>",
"terms": [
[
"pure function",
"Same input gives the same output, with no side effects."
],
[
"composition",
"Combining functions so the output of one feeds the next."
],
[
"pipe",
"Compose left to right."
],
[
"currying",
"Turning a multi-argument function into a chain of one-argument functions."
],
[
"partial application",
"Pre-filling some of a function's arguments."
],
[
"memoization",
"Caching a pure function's results by input."
]
],
"mistakes": [
"Memoizing a function that isn't pure.",
"Getting the order wrong: compose is right-to-left, pipe is left-to-right.",
"Building unreadable chains of anonymous functions."
],
"recap": [
"Prefer small pure functions.",
"pipe/compose snap functions together.",
"Currying enables partial application.",
"Memoize expensive pure functions."
],
"qs": [
{
"q": "What does this print?",
"w": "Left to right: (2 + 1) × 10.",
"p": 1,
"c": "const pipe = (...fs) => (x) => fs.reduce((a, f) => f(a), x);\nconsole.log(pipe((x) => x + 1, (x) => x * 10)(2));",
"a": "30"
},
{
"q": "What does this print?",
"w": "Right to left: (2 × 10) + 1.",
"p": 1,
"c": "const compose = (...fs) => (x) => fs.reduceRight((a, f) => f(a), x);\nconsole.log(compose((x) => x + 1, (x) => x * 10)(2));",
"a": "21"
},
{
"q": "What does this print?",
"w": "Partial application makes a ready-to-use callback.",
"p": 1,
"c": "const greet = (greeting) => (name) => `${greeting} ${name}`;\nconsole.log([\"Ana\", \"Bo\"].map(greet(\"Hey\")).join(\", \"));",
"a": "Hey Ana, Hey Bo"
},
{
"q": "Which function is pure?",
"w": "No side effects and no hidden inputs.",
"o": [
"(a, b) => a + b",
"(x) => { console.log(x); return x; }",
"() => Date.now()"
],
"a": 0
},
{
"q": "What's turning f(a, b) into f(a)(b) called?",
"w": "Named after logician Haskell Curry.",
"a": "currying"
},
{
"q": "Why can't you safely memoize a function that reads the current time?",
"w": "Memoization assumes same input, same output.",
"o": [
"It isn't pure, so cached results go stale",
"Dates can't be stored in a Map",
"It's too fast to need caching"
],
"a": 0
}
]
},
{
"t": "Tagged templates and String.raw",
"m": 10,
"b": "<p>A <strong>tagged template</strong> puts a function name directly before a template literal. The function receives the literal's fixed text pieces and the interpolated values separately, and returns whatever it likes:</p>\n<pre><code>function tag(strings, ...values) {\n  // strings: [\"Hi \", \", you have \", \" messages\"]\n  // values:  [\"Ada\", 3]\n}\ntag`Hi ${name}, you have ${count} messages`;</code></pre>\n<p>Because the tag sees the values separately from the trusted text, it can transform or <strong>escape</strong> them safely. That's how libraries protect against injection attacks:</p>\n<ul><li>HTML: escape <code>&lt;</code> and <code>&amp;</code> in values so user text can't become tags.</li><li>SQL: send values as separate parameters, never pasted into the query.</li><li>Styling: CSS-in-JS libraries use tags like <code>styled.div`color: red;`</code>.</li></ul>\n<p>The built-in tag <code>String.raw</code> keeps backslashes literally: <code>String.raw`C:\\new\\folder`</code> doesn't turn <code>\\n</code> into a newline. Handy for regex sources and Windows paths.</p>",
"ex": "function highlight(strings, ...values) {\n  return strings.reduce((out, str, i) => out + str + (i < values.length ? `[${values[i]}]` : \"\"), \"\");\n}\nconst user = \"Ada\", count = 3;\nconsole.log(highlight`Hi ${user}, you have ${count} messages`);\n\nfunction inspectTag(strings, ...values) {\n  return { strings: [...strings], values };\n}\nconsole.log(inspectTag`a${1}b${2}c`);\n\nconsole.log(String.raw`C:\\new\\folder`);\nconsole.log(`C:\\\\new\\\\folder`);",
"task": "<p>Write a tag function <code>safeHtml</code> that escapes every interpolated value (replace <code>&amp;</code> with <code>&amp;amp;</code>, <code>&lt;</code> with <code>&amp;lt;</code>, <code>&gt;</code> with <code>&amp;gt;</code> and <code>\"</code> with <code>&amp;quot;</code>) but leaves the template's own text alone. <code>safeHtml`&lt;p&gt;${\"&lt;b&gt;hi&lt;/b&gt;\"}&lt;/p&gt;`</code> → <code>&lt;p&gt;&amp;lt;b&amp;gt;hi&amp;lt;/b&amp;gt;&lt;/p&gt;</code>.</p>",
"st": "function safeHtml(strings, ...values) {\n}",
"ck": "assert(typeof safeHtml === \"function\", \"Keep the function name safeHtml.\");\nconst bad = \"<script>alert(1)</script>\";\nassert(safeHtml`<p>${bad}</p>` === \"<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>\", \"Interpolated HTML should be escaped; the template's own <p> tags kept.\");\nassert(safeHtml`<a title=\"${'say \"hi\" & bye'}\">x</a>` === '<a title=\"say &quot;hi&quot; &amp; bye\">x</a>', \"Escape quotes and & too (& first!).\");\nassert(safeHtml`plain` === \"plain\", \"With no values, return the text unchanged.\");\nassert(safeHtml`${1}+${2}` === \"1+2\", \"Non-string values should be converted to strings.\");",
"h": "const esc = (v) => String(v).replaceAll(\"&\", \"&amp;\").replaceAll(\"<\", \"&lt;\").replaceAll(\">\", \"&gt;\").replaceAll('\"', \"&quot;\"); then join strings[i] + esc(values[i]).",
"s": "function safeHtml(strings, ...values) {\n  const esc = (v) =>\n    String(v)\n      .replaceAll(\"&\", \"&amp;\")\n      .replaceAll(\"<\", \"&lt;\")\n      .replaceAll(\">\", \"&gt;\")\n      .replaceAll('\"', \"&quot;\");\n  let out = strings[0];\n  values.forEach((v, i) => {\n    out += esc(v) + strings[i + 1];\n  });\n  return out;\n}",
"deeper": "<p>The <code>strings</code> array always has one more item than <code>values</code>, and it's frozen and cached per call site, so a tag can memoize work for a given template (lit-html uses this to render efficiently). <code>strings.raw</code> holds the unprocessed text with backslashes intact.</p>\n<p>Escaping must replace <code>&amp;</code> first; otherwise the <code>&amp;</code> in <code>&amp;lt;</code> gets escaped again. Escaping is the core defence against <strong>cross-site scripting (XSS)</strong>, which you'll meet properly in Level 4.</p>\n<p>Tagged templates power GraphQL queries (<code>gql`...`</code>), SQL builders (<code>sql`SELECT * FROM users WHERE id = ${id}`</code>), and translation tools (<code>t`Hello ${name}`</code>).</p>",
"terms": [
[
"tagged template",
"A template literal processed by a function: tag`...`."
],
[
"strings array",
"The fixed text pieces a tag receives."
],
[
"String.raw",
"A built-in tag that keeps backslashes literally."
],
[
"escaping",
"Converting special characters so they're shown as text, not interpreted."
]
],
"mistakes": [
"Escaping & after < and >, double-escaping the result.",
"Forgetting that strings has one more item than values.",
"Building HTML or SQL by pasting raw user input into strings."
],
"recap": [
"tag`...` calls tag(strings, ...values).",
"Tags can escape or transform values safely.",
"String.raw keeps backslashes.",
"Escape & first."
],
"qs": [
{
"q": "What does this print?",
"w": "Strings always has one more item than values.",
"p": 1,
"c": "const t = (s, ...v) => s.length + \":\" + v.length;\nconsole.log(t`a${1}b${2}c`);",
"a": "3:2"
},
{
"q": "What does this print?",
"w": "The backslash and n stay as two characters.",
"p": 1,
"c": "console.log(String.raw`a\\nb`.length);",
"a": "4"
},
{
"q": "What does this print?",
"w": "The tag transformed only the value.",
"p": 1,
"c": "const up = (s, ...v) => s.reduce((o, x, i) => o + x + (v[i] ?? \"\").toString().toUpperCase(), \"\");\nconsole.log(up`hi ${\"ada\"}!`);",
"a": "hi ADA!"
},
{
"q": "Why must & be escaped before < when escaping HTML?",
"w": "Order matters to avoid double-escaping.",
"o": [
"Otherwise the & in &lt; gets escaped again",
"Because & is more common",
"It doesn't matter"
],
"a": 0
},
{
"q": "What attack does escaping interpolated HTML prevent?",
"w": "Escaping stops injected script tags.",
"o": [
"Cross-site scripting (XSS)",
"SQL injection",
"Denial of service"
],
"a": 0
},
{
"q": "Which built-in tag keeps backslashes literally?",
"w": "Handy for regex sources and Windows paths.",
"a": "String.raw"
}
]
},
{
"t": "Level project: inventory system",
"m": 30,
"project": true,
"b": "<p>Model a small shop's inventory with classes, private fields, getters, inheritance, custom errors and iteration.</p>\n<ul><li><code>class OutOfStockError extends Error</code> with <code>name = \"OutOfStockError\"</code> and a <code>sku</code> property.</li><li><code>class Product</code>: constructor <code>(sku, name, price)</code>; a getter <code>label</code> returning <code>\"Tea ($4.50)\"</code> (price with 2 decimals).</li><li><code>class PerishableProduct extends Product</code>: adds <code>expires</code> (an ISO date string) and overrides <code>label</code> to append <code> exp 2026-12-01</code> using <code>super.label</code>.</li><li><code>class Inventory</code> with a private <code>#stock</code> Map from sku to <code>{ product, qty }</code>:<ul><li><code>add(product, qty)</code> adds stock (adding more of an existing sku increases its qty).</li><li><code>remove(sku, qty)</code> removes stock, throwing <code>OutOfStockError</code> if there isn't enough.</li><li>getter <code>totalValue</code>: the sum of price × qty, rounded to 2 decimals.</li><li><code>*[Symbol.iterator]()</code> yielding <code>[product, qty]</code> pairs, so <code>for (const [p, q] of inventory)</code> works.</li></ul></li></ul>",
"ex": "class Product {\n  constructor(sku, name, price) {\n    Object.assign(this, { sku, name, price });\n  }\n  get label() {\n    return `${this.name} ($${this.price.toFixed(2)})`;\n  }\n}\nconsole.log(new Product(\"T1\", \"Tea\", 4.5).label);\nconst stock = new Map([[\"T1\", { qty: 3 }]]);\nstock.get(\"T1\").qty += 2;\nconsole.log(stock.get(\"T1\").qty);",
"task": "<p>Implement <code>OutOfStockError</code>, <code>Product</code>, <code>PerishableProduct</code> and <code>Inventory</code> as described.</p>",
"st": "class OutOfStockError extends Error {\n}\n\nclass Product {\n}\n\nclass PerishableProduct extends Product {\n}\n\nclass Inventory {\n}",
"ck": "for (const C of [OutOfStockError, Product, PerishableProduct, Inventory]) assert(typeof C === \"function\", \"Define all four classes.\");\nconst tea = new Product(\"T1\", \"Tea\", 4.5);\nassert(tea.label === \"Tea ($4.50)\", \"Product label should be \\\"Tea ($4.50)\\\".\");\nconst milk = new PerishableProduct(\"M1\", \"Milk\", 2.25, \"2026-12-01\");\nassert(milk instanceof Product && milk.expires === \"2026-12-01\", \"PerishableProduct should extend Product and store expires.\");\nassert(milk.label === \"Milk ($2.25) exp 2026-12-01\", \"Perishable label should be \\\"Milk ($2.25) exp 2026-12-01\\\".\");\nassert(/super\\.label/.test(src), \"Use super.label in PerishableProduct.\");\nconst inv = new Inventory();\ninv.add(tea, 10); inv.add(milk, 4); inv.add(tea, 2);\nassert(inv.totalValue === 63, \"totalValue: 12 × 4.50 + 4 × 2.25 = 63. Got \" + inv.totalValue);\ninv.remove(\"T1\", 5);\nassert(inv.totalValue === 40.5, \"After removing 5 tea, totalValue should be 40.5.\");\nlet e = null; try { inv.remove(\"M1\", 99); } catch (err) { e = err; }\nassert(e instanceof OutOfStockError && e.name === \"OutOfStockError\" && e.sku === \"M1\", \"Removing too much should throw OutOfStockError with sku M1.\");\nassert(inv.totalValue === 40.5, \"A failed remove shouldn't change the stock.\");\nconst rows = [...inv].map(([p, q]) => p.sku + \":\" + q).join(\",\");\nassert(rows === \"T1:7,M1:4\", \"Iterating should give [product, qty] pairs: T1:7, M1:4. Got \" + rows);\nassert(Object.keys(inv).length === 0 && /#stock/.test(src), \"Keep the stock in a private #stock field.\");",
"h": "Inventory: #stock = new Map(); add(p, qty) { const e = this.#stock.get(p.sku); if (e) e.qty += qty; else this.#stock.set(p.sku, { product: p, qty }); } *[Symbol.iterator]() { for (const { product, qty } of this.#stock.values()) yield [product, qty]; }",
"s": "class OutOfStockError extends Error {\n  constructor(sku, message = `Not enough stock for ${sku}`) {\n    super(message);\n    this.name = \"OutOfStockError\";\n    this.sku = sku;\n  }\n}\n\nclass Product {\n  constructor(sku, name, price) {\n    this.sku = sku;\n    this.name = name;\n    this.price = price;\n  }\n  get label() {\n    return `${this.name} ($${this.price.toFixed(2)})`;\n  }\n}\n\nclass PerishableProduct extends Product {\n  constructor(sku, name, price, expires) {\n    super(sku, name, price);\n    this.expires = expires;\n  }\n  get label() {\n    return `${super.label} exp ${this.expires}`;\n  }\n}\n\nclass Inventory {\n  #stock = new Map();\n  add(product, qty) {\n    const entry = this.#stock.get(product.sku);\n    if (entry) entry.qty += qty;\n    else this.#stock.set(product.sku, { product, qty });\n  }\n  remove(sku, qty) {\n    const entry = this.#stock.get(sku);\n    if (!entry || entry.qty < qty) throw new OutOfStockError(sku);\n    entry.qty -= qty;\n  }\n  get totalValue() {\n    let total = 0;\n    for (const { product, qty } of this.#stock.values()) total += product.price * qty;\n    return Math.round(total * 100) / 100;\n  }\n  *[Symbol.iterator]() {\n    for (const { product, qty } of this.#stock.values()) yield [product, qty];\n  }\n}",
"deeper": "<p>Look at what each feature bought you: private <code>#stock</code> means only <code>add</code> and <code>remove</code> can change quantities, so the \"never negative\" rule is checked in one place; the getter keeps <code>totalValue</code> always correct; the iterator lets callers loop without exposing the Map; the custom error lets a checkout page react specifically to \"out of stock\".</p>\n<p>In a real shop, prices would be integer cents, the inventory would live in a database (Level 6), and every change would be recorded as an event for auditing. The class shape you built would survive almost unchanged; only the storage behind it would move.</p>\n<p>Consider whether <code>PerishableProduct</code> should be a subclass at all, or a <code>Product</code> with an optional <code>expires</code> field. Both work; the composition-versus-inheritance trade-off is a judgement call you'll make constantly.</p>",
"terms": [
[
"domain model",
"Classes that represent the real-world things a program manages."
],
[
"invariant",
"A rule like \"quantity is never negative\" that must always hold."
],
[
"iterator method",
"*[Symbol.iterator]() making a class work with for...of."
],
[
"SKU",
"Stock-keeping unit: a product's unique code."
]
],
"mistakes": [
"Exposing the internal Map so outside code can break the invariants.",
"Changing stock before checking there's enough.",
"Storing totalValue as a field that goes stale."
],
"recap": [
"Private fields protect invariants.",
"Getters compute derived values.",
"Subclasses extend with super.",
"Custom errors and iterators make classes pleasant to use."
],
"mac": "<p>Split the project into modules on your Mac: <code>errors.js</code>, <code>product.js</code>, <code>inventory.js</code> and <code>main.js</code>, each exporting its classes. Load products from a JSON file, and print a stock report with <code>console.table([...inventory].map(([p, q]) =&gt; ({ sku: p.sku, label: p.label, qty: q })))</code>.</p>",
"qs": [
{
"q": "What does this print?",
"w": "super works with getters too.",
"p": 1,
"c": "class A { get v() { return \"A\"; } }\nclass B extends A { get v() { return super.v + \"B\"; } }\nconsole.log(new B().v);",
"a": "AB"
},
{
"q": "What does this print?",
"w": "The iterator exposes items without exposing the array.",
"p": 1,
"c": "class Bag {\n  #items = [\"x\", \"y\"];\n  *[Symbol.iterator]() { yield* this.#items; }\n}\nconsole.log([...new Bag()].length);",
"a": "2"
},
{
"q": "What does this print?",
"w": "54 + 9.",
"p": 1,
"c": "console.log(Math.round((12 * 4.5 + 4 * 2.25) * 100) / 100);",
"a": "63"
},
{
"q": "Why check the quantity before subtracting in remove()?",
"w": "Validate, then change.",
"o": [
"So a failed removal never leaves stock negative",
"Because subtraction is slow",
"Map values can't go below zero anyway"
],
"a": 0
},
{
"q": "What does SKU stand for?",
"w": "A product's unique code.",
"a": [
"stock-keeping unit",
"stock keeping unit"
]
},
{
"q": "Which feature lets for (const [p, q] of inventory) work?",
"w": "The iteration protocol.",
"o": [
"A *[Symbol.iterator]() method",
"A getter called entries",
"Extending Map"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "class A { static n = 0; constructor() { A.n++; } }\nnew A(); new A();\nconsole.log(A.n);",
"o": [
"2",
"0",
"1"
],
"a": "2",
"why": "Static fields are shared on the class."
},
{
"c": "const o = { v: 1, f() { return () => this.v; } };\nconsole.log(o.f()());",
"o": [
"1",
"undefined",
"TypeError"
],
"a": "1",
"why": "The arrow function uses f's this."
},
{
"c": "function* g() { yield 1; return 2; yield 3; }\nconsole.log([...g()].join(\",\"));",
"o": [
"1",
"1,2",
"1,2,3"
],
"a": "1",
"why": "return ends the generator; spread ignores the return value."
},
{
"c": "const a = { n: 1 };\nconst b = Object.freeze({ ...a });\na.n = 5;\nconsole.log(b.n);",
"o": [
"1",
"5"
],
"a": "1",
"why": "b is a separate (frozen) copy."
},
{
"c": "class Base { who() { return \"base\"; } call() { return this.who(); } }\nclass Kid extends Base { who() { return \"kid\"; } }\nconsole.log(new Kid().call());",
"o": [
"kid",
"base"
],
"a": "kid",
"why": "this is the Kid instance, so its who() runs."
},
{
"c": "console.log({} instanceof Object, Object.create(null) instanceof Object);",
"o": [
"true false",
"true true",
"false false"
],
"a": "true false",
"why": "A null-prototype object isn't linked to Object.prototype."
},
{
"c": "const it = new Set([\"a\", \"b\"]).values();\nit.next();\nconsole.log(it.next().value);",
"o": [
"b",
"a",
"undefined"
],
"a": "b",
"why": "Sets iterate in insertion order."
},
{
"c": "class E extends Error { name = \"E\"; }\nconsole.log(String(new E(\"oops\")));",
"o": [
"E: oops",
"Error: oops",
"oops"
],
"a": "E: oops",
"why": "Error's toString uses name and message."
},
{
"c": "const add = (a) => (b) => (c) => a + b + c;\nconsole.log(add(1)(2)(3));",
"o": [
"6",
"123",
"[Function (anonymous)]"
],
"a": "6",
"why": "Each call supplies one argument."
},
{
"c": "const xs = [1, 2, 3];\nconst ys = xs.with(1, 9);\nconsole.log(xs[1], ys[1]);",
"o": [
"2 9",
"9 9",
"2 2"
],
"a": "2 9",
"why": "with() returns a changed copy."
}
],
"bugs": [
{
"c": "class Point {\n  constructor(x, y) {\n    x = x;\n    y = y;\n  }\n  sum() { return this.x + this.y; }\n}\nconsole.log(new Point(2, 3).sum());",
"o": "5",
"tip": "The constructor assigns to the parameters, not the new object.",
"fix": "class Point {\n  constructor(x, y) {\n    this.x = x;\n    this.y = y;\n  }\n  sum() { return this.x + this.y; }\n}\nconsole.log(new Point(2, 3).sum());"
},
{
"c": "class Animal { constructor(name) { this.name = name; } }\nclass Dog extends Animal {\n  constructor(name) { this.sound = \"woof\"; super(name); }\n}\nconsole.log(new Dog(\"Rex\").name);",
"o": "Rex",
"tip": "The order of two lines in the subclass constructor matters.",
"fix": "class Animal { constructor(name) { this.name = name; } }\nclass Dog extends Animal {\n  constructor(name) { super(name); this.sound = \"woof\"; }\n}\nconsole.log(new Dog(\"Rex\").name);"
},
{
"c": "const timer = {\n  ticks: 0,\n  run() {\n    [1, 2, 3].forEach(function () { this.ticks++; });\n  },\n};\ntimer.run();\nconsole.log(timer.ticks);",
"o": "3",
"tip": "The callback needs the method's this.",
"fix": "const timer = {\n  ticks: 0,\n  run() {\n    [1, 2, 3].forEach(() => { this.ticks++; });\n  },\n};\ntimer.run();\nconsole.log(timer.ticks);"
},
{
"c": "const settings = { theme: { color: \"blue\" } };\nconst copy = { ...settings };\ncopy.theme.color = \"red\";\nconsole.log(settings.theme.color);",
"o": "blue",
"tip": "The copy is only one level deep.",
"fix": "const settings = { theme: { color: \"blue\" } };\nconst copy = structuredClone(settings);\ncopy.theme.color = \"red\";\nconsole.log(settings.theme.color);"
},
{
"c": "function* countTo(n) {\n  for (let i = 1; i <= n; i++) return i;\n}\nconsole.log([...countTo(3)].join(\" \"));",
"o": "1 2 3",
"tip": "Generators hand out values with a different keyword.",
"fix": "function* countTo(n) {\n  for (let i = 1; i <= n; i++) yield i;\n}\nconsole.log([...countTo(3)].join(\" \"));"
},
{
"c": "class Circle {\n  constructor(r) { this.r = r; }\n  get area() { return Math.round(Math.PI * this.r ** 2); }\n}\nconsole.log(new Circle(2).area());",
"o": "13",
"tip": "Getters are read like properties.",
"fix": "class Circle {\n  constructor(r) { this.r = r; }\n  get area() { return Math.round(Math.PI * this.r ** 2); }\n}\nconsole.log(new Circle(2).area);"
},
{
"c": "console.log([1, 2] === [1, 2] ? \"same\" : \"different\");",
"o": "same",
"tip": "=== compares identity for arrays. Compare the contents.",
"fix": "console.log(JSON.stringify([1, 2]) === JSON.stringify([1, 2]) ? \"same\" : \"different\");"
},
{
"c": "class ValidationError extends Error {\n  constructor(msg) { this.name = \"ValidationError\"; }\n}\ntry { throw new ValidationError(\"bad\"); } catch (e) { console.log(e.name, e.message); }",
"o": "ValidationError bad",
"tip": "A subclass constructor must run its parent's constructor first, and pass the message.",
"fix": "class ValidationError extends Error {\n  constructor(msg) { super(msg); this.name = \"ValidationError\"; }\n}\ntry { throw new ValidationError(\"bad\"); } catch (e) { console.log(e.name, e.message); }"
}
]
});
