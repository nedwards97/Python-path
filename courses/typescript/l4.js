/* generated from course-src/typescript/l4.txt — edit the source, not this file */
LEVELS.push({
"n": 4,
"title": "Classes, object-oriented TypeScript and nominal tricks",
"blurb": "Typed classes, access modifiers and true privacy, parameter properties, getters, setters and statics, inheritance with abstract classes and override, implementing interfaces, generic classes, enums versus unions, and branded types, ending with an inventory system.",
"lessons": [
{
"t": "Typed classes",
"m": 14,
"b": "<p>A JavaScript class becomes a TypeScript class by declaring its <strong>fields</strong> with types:</p>\n<pre><code>class Timer {\n  label: string;\n  elapsed = 0;               // type inferred: number\n  constructor(label: string) {\n    this.label = label;\n  }\n  tick(seconds: number): void {\n    this.elapsed += seconds;\n  }\n}</code></pre>\n<ul><li>Fields must be declared (TypeScript errors on <code>this.unknownField</code>).</li><li>Under strict mode (<code>strictPropertyInitialization</code>), every field must be initialised in its declaration or the constructor, or typed as optional.</li><li>A class name is also a <strong>type</strong>: <code>const t: Timer = new Timer(\"plank\")</code> describes instances.</li><li>Classes are real JavaScript, so unlike interfaces they exist at run time: <code>x instanceof Timer</code> works.</li></ul>",
"ex": "class RepCounter {\n  exercise: string;\n  sets: number[] = [];\n  constructor(exercise: string) {\n    this.exercise = exercise;\n  }\n  log(reps: number): this {\n    this.sets.push(reps);\n    return this;\n  }\n  total(): number {\n    return this.sets.reduce((a, b) => a + b, 0);\n  }\n}\nconst pushups = new RepCounter(\"Push-ups\").log(20).log(18).log(15);\nconsole.log(`${pushups.exercise}: ${pushups.total()} reps in ${pushups.sets.length} sets`);",
"task": "<p>Write a class <code>Tab</code> (a bar or café tab) with fields <code>customer: string</code> and <code>items: { name: string; price: number }[]</code> (starting empty), a constructor taking the customer, a method <code>add(name: string, price: number): void</code> and a method <code>total(): number</code>. Create a tab for <code>\"Ana\"</code>, add a latte (4.5) and a muffin (3.25), and print <code>Ana owes $7.75</code>.</p>",
"st": "// class Tab { ... }",
"ck": "assert(kinds.Tab === \"class\", \"Declare class Tab.\");\nassert(/customer\\s*:\\s*string/.test(tsSrc) && /items\\s*:\\s*\\{\\s*name\\s*:\\s*string\\s*;\\s*price\\s*:\\s*number\\s*;?\\s*\\}\\s*\\[\\]/.test(tsSrc), \"Declare the fields customer: string and items: { name: string; price: number }[].\");\nassert(/add\\s*\\(\\s*name\\s*:\\s*string\\s*,\\s*price\\s*:\\s*number\\s*\\)\\s*:\\s*void/.test(tsSrc) && /total\\s*\\(\\s*\\)\\s*:\\s*number/.test(tsSrc), \"Declare add(name: string, price: number): void and total(): number.\");\nassert(out.trim() === \"Ana owes $7.75\", \"Print Ana owes $7.75\");",
"h": "class Tab { customer: string; items: { name: string; price: number }[] = []; constructor(customer: string) { this.customer = customer; } ... }",
"s": "class Tab {\n  customer: string;\n  items: { name: string; price: number }[] = [];\n  constructor(customer: string) {\n    this.customer = customer;\n  }\n  add(name: string, price: number): void {\n    this.items.push({ name, price });\n  }\n  total(): number {\n    return this.items.reduce((sum, i) => sum + i.price, 0);\n  }\n}\nconst tab = new Tab(\"Ana\");\ntab.add(\"latte\", 4.5);\ntab.add(\"muffin\", 3.25);\nconsole.log(`${tab.customer} owes $${tab.total().toFixed(2)}`);",
"deeper": "<p>The example's <code>log(): this</code> return type allows chaining, and in subclasses it correctly returns the subclass type, a feature called polymorphic <code>this</code>.</p>\n<p>If a field is set somewhere TypeScript can't see (a framework fills it in), the definite assignment assertion <code>name!: string</code> silences the initialisation check. Use it sparingly.</p>\n<p>Because TypeScript is structural, any object with a class's public shape is assignable to the class type, even if it wasn't created with <code>new</code>. Private fields change that (next lesson).</p>",
"terms": [
[
"class field",
"A property declared in a class body with a type."
],
[
"strictPropertyInitialization",
"Requires fields to be initialised."
],
[
"instance type",
"The type named by a class, describing its instances."
],
[
"polymorphic this",
"A this return type that follows subclasses."
]
],
"mistakes": [
"Using this.x without declaring x.",
"Forgetting to initialise a field in the constructor.",
"Expecting interfaces to support instanceof like classes."
],
"recap": [
"Declare fields with types.",
"Initialise every field.",
"The class name is a type for instances.",
"Classes exist at run time."
],
"qs": [
{
"q": "Does this compile?",
"w": "name is never initialised.",
"tc": 1,
"c": "class P { name: string; }",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Structural typing: the shape matches.",
"tc": 1,
"c": "class P { name: string; constructor(n: string) { this.name = n; } }\nconst p: P = { name: \"Ada\" };",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "speed isn't declared.",
"tc": 1,
"c": "class C { go() { this.speed = 5; } }",
"a": "no"
},
{
"q": "What's printed?",
"w": "Chained calls.",
"p": 1,
"c": "class Counter { n = 0; inc() { this.n++; return this; } }\nconsole.log(new Counter().inc().inc().n);",
"a": "2"
},
{
"q": "Do classes exist at run time?",
"w": "instanceof works.",
"o": [
"Yes, they're JavaScript",
"No, they're erased like interfaces"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Classes are functions under the hood.",
"p": 1,
"c": "class A {}\nconst a = new A();\nconsole.log(a instanceof A, typeof A);",
"a": "true function"
}
]
},
{
"t": "Access modifiers and true privacy",
"m": 14,
"b": "<p>TypeScript adds visibility modifiers to class members:</p>\n<ul><li><code>public</code> (default): usable anywhere.</li><li><code>private</code>: only inside this class.</li><li><code>protected</code>: inside this class and subclasses.</li><li><code>readonly</code>: can be set only in the declaration or constructor.</li></ul>\n<p>These are <strong>compile-time only</strong>: at run time a <code>private</code> field is an ordinary property anyone can read with <code>obj[\"secret\"]</code> or <code>console.log</code>. JavaScript's own <strong>#private</strong> fields (<code>#balance</code>) are truly private at run time, enforced by the engine.</p>\n<pre><code>class Account {\n  #balance = 0;                        // truly private\n  constructor(public readonly owner: string) {}\n  deposit(amount: number) { this.#balance += amount; }\n  get balance() { return this.#balance; }\n}</code></pre>\n<p>Modern guidance: prefer <code>#private</code> for real encapsulation; <code>private</code> is still common in existing code (and in frameworks like Angular).</p>",
"ex": "class Wallet {\n  #cents = 0;\n  readonly currency = \"USD\";\n  add(dollars: number): void {\n    if (dollars <= 0) throw new RangeError(\"Amount must be positive\");\n    this.#cents += Math.round(dollars * 100);\n  }\n  balance(): string {\n    return `$${(this.#cents / 100).toFixed(2)}`;\n  }\n}\nconst w = new Wallet();\nw.add(5.25);\nw.add(1.1);\nconsole.log(w.balance(), Object.keys(w));",
"task": "<p>Make <code>PinPad</code> keep its PIN truly private with a <code>#pin</code> field (set in the constructor), make <code>attempts</code> readable from outside but not assignable (a <code>#attempts</code> field plus a <code>get attempts()</code> getter), and keep <code>check(pin: string): boolean</code> public (it counts attempts). The demo should print <code>false true 2</code> and <code>[]</code> (no visible keys).</p>",
"st": "class PinPad {\n  pin: string;\n  attempts = 0;\n  constructor(pin: string) {\n    this.pin = pin;\n  }\n  check(pin: string): boolean {\n    this.attempts++;\n    return pin === this.pin;\n  }\n}\nconst pad = new PinPad(\"4417\");\nconsole.log(pad.check(\"0000\"), pad.check(\"4417\"), pad.attempts);\nconsole.log(Object.keys(pad));",
"ck": "assert(/#pin/.test(tsSrc) && /#attempts/.test(tsSrc), \"Use #pin and #attempts private fields.\");\nassert(/get\\s+attempts\\s*\\(\\s*\\)/.test(tsSrc), \"Expose attempts with a getter: get attempts().\");\nassert(out.trim() === \"false true 2\\n[]\", \"Print false true 2 then [].\");",
"h": "class PinPad { #pin: string; #attempts = 0; constructor(pin: string) { this.#pin = pin; } get attempts() { return this.#attempts; } ... }",
"s": "class PinPad {\n  #pin: string;\n  #attempts = 0;\n  constructor(pin: string) {\n    this.#pin = pin;\n  }\n  get attempts(): number {\n    return this.#attempts;\n  }\n  check(pin: string): boolean {\n    this.#attempts++;\n    return pin === this.#pin;\n  }\n}\nconst pad = new PinPad(\"4417\");\nconsole.log(pad.check(\"0000\"), pad.check(\"4417\"), pad.attempts);\nconsole.log(Object.keys(pad));",
"deeper": "<p>Private members (both kinds) also make class types <em>nominal</em>: an object literal can't impersonate a class with private fields, because it can't have them. That's sometimes exactly what you want.</p>\n<p><code>#private</code> fields are per-class: a subclass can't access its parent's #fields (use <code>protected</code> or methods for that). <code>#field in obj</code> is a safe brand check: true only for real instances.</p>\n<p>Never store secrets client-side expecting privacy: anything in the browser can be inspected. #private protects against accidental misuse by other code, not against users.</p>",
"terms": [
[
"public",
"Accessible anywhere (the default)."
],
[
"private",
"Compile-time-only restriction to the class."
],
[
"protected",
"Accessible in the class and its subclasses."
],
[
"#private field",
"JavaScript runtime-enforced private field."
],
[
"readonly",
"Assignable only at declaration or in the constructor."
]
],
"mistakes": [
"Believing TypeScript private hides data at run time.",
"Making fields public that should only change through methods.",
"Using protected when composition would be simpler."
],
"recap": [
"public, private, protected, readonly.",
"TS modifiers are compile-time only.",
"#fields are truly private.",
"Expose read-only views with getters."
],
"qs": [
{
"q": "Does this compile?",
"w": "x is private.",
"tc": 1,
"c": "class A { private x = 1; }\nconsole.log(new A().x);",
"a": "no"
},
{
"q": "What's printed?",
"w": "TypeScript private is a normal property at run time.",
"p": 1,
"c": "class A { private x = 1; }\nconsole.log(Object.keys(new A()));",
"a": "[ 'x' ]"
},
{
"q": "What's printed?",
"w": "#private fields aren't enumerable properties.",
"p": 1,
"c": "class A { #x = 1; }\nconsole.log(Object.keys(new A()));",
"a": "[]"
},
{
"q": "Does this compile?",
"w": "readonly can't be reassigned in methods.",
"tc": 1,
"c": "class A { readonly id = 1; bump() { this.id = 2; } }",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Which modifier allows access from subclasses but not outside?",
"w": "protected.",
"o": [
"protected",
"private",
"readonly"
],
"a": 0
},
{
"q": "Which kind of private is enforced by the JavaScript engine?",
"w": "# is runtime privacy.",
"o": [
"#private fields",
"The private keyword",
"Both"
],
"a": 0
}
]
},
{
"t": "Parameter properties, getters, setters and statics",
"m": 14,
"b": "<p><strong>Parameter properties</strong> declare and assign a field straight from the constructor:</p>\n<pre><code>class Point {\n  constructor(public readonly x: number, public readonly y: number) {}\n}</code></pre>\n<p>That's shorthand for declaring <code>x</code> and <code>y</code> and assigning them. Convenient, but it's one of the few TypeScript features that <em>emits</em> JavaScript, so Node's type-stripping mode and the <code>erasableSyntaxOnly</code> flag reject it. Many new codebases avoid it for that reason.</p>\n<p><strong>Accessors</strong> run code when a property is read or written: <code>get total() { ... }</code>, <code>set qty(v: number) { ... }</code> (validate in the setter).</p>\n<p><strong>Static</strong> members belong to the class itself, not instances: <code>static fromJSON(s: string)</code> factory methods, counters, constants (<code>static readonly MAX = 10</code>). A <code>private constructor</code> plus a static factory forces creation through validation.</p>",
"ex": "class Temperature {\n  static readonly ABSOLUTE_ZERO = -273.15;\n  #celsius: number;\n  private constructor(celsius: number) {\n    this.#celsius = celsius;\n  }\n  static fromFahrenheit(f: number): Temperature {\n    return new Temperature((f - 32) * (5 / 9));\n  }\n  static fromCelsius(c: number): Temperature {\n    if (c < Temperature.ABSOLUTE_ZERO) throw new RangeError(\"Below absolute zero\");\n    return new Temperature(c);\n  }\n  get celsius(): number { return Math.round(this.#celsius * 10) / 10; }\n  get fahrenheit(): number { return Math.round((this.#celsius * 9 / 5 + 32) * 10) / 10; }\n}\nconst t = Temperature.fromFahrenheit(98.6);\nconsole.log(t.celsius, Temperature.fromCelsius(20).fahrenheit);",
"task": "<p>Write a class <code>CartLine</code> with a <code>#qty</code> field, a constructor <code>(name: string, unitPrice: number, qty: number)</code> storing <code>name</code> and <code>unitPrice</code> as <code>readonly</code> fields, a <code>get qty()</code>, a <code>set qty(v: number)</code> that throws <code>RangeError(\"qty must be a whole number from 1 to 99\")</code> for invalid values, a <code>get total()</code>, and a <code>static fromString(s: string): CartLine</code> parsing <code>\"name|price|qty\"</code>. Run the demo.</p>",
"st": "// class CartLine\n\n// ---- demo (don't change) ----\nconst line = CartLine.fromString(\"Oat milk|4.29|2\");\nconsole.log(line.name, line.total.toFixed(2));\nline.qty = 3;\nconsole.log(line.qty, line.total.toFixed(2));\ntry { line.qty = 0; } catch (e) { console.log(e instanceof RangeError ? e.message : \"?\"); }",
"ck": "assert(/#qty/.test(tsSrc) && /get\\s+qty\\s*\\(\\s*\\)/.test(tsSrc) && /set\\s+qty\\s*\\(\\s*v\\s*:\\s*number\\s*\\)/.test(tsSrc), \"Use a #qty field with get qty() and set qty(v: number).\");\nassert(/static\\s+fromString\\s*\\(\\s*s\\s*:\\s*string\\s*\\)\\s*:\\s*CartLine/.test(tsSrc), \"Declare static fromString(s: string): CartLine.\");\nassert(/readonly\\s+name\\s*:\\s*string/.test(tsSrc) && /readonly\\s+unitPrice\\s*:\\s*number/.test(tsSrc), \"Declare readonly name: string and readonly unitPrice: number.\");\nassert(out.trim() === \"Oat milk 8.58\\n3 12.87\\nqty must be a whole number from 1 to 99\", \"Check the demo output.\");",
"h": "set qty(v: number) { if (!Number.isInteger(v) || v < 1 || v > 99) throw new RangeError(\"qty must be a whole number from 1 to 99\"); this.#qty = v; }",
"s": "class CartLine {\n  readonly name: string;\n  readonly unitPrice: number;\n  #qty = 1;\n  constructor(name: string, unitPrice: number, qty: number) {\n    this.name = name;\n    this.unitPrice = unitPrice;\n    this.qty = qty;\n  }\n  get qty(): number {\n    return this.#qty;\n  }\n  set qty(v: number) {\n    if (!Number.isInteger(v) || v < 1 || v > 99) throw new RangeError(\"qty must be a whole number from 1 to 99\");\n    this.#qty = v;\n  }\n  get total(): number {\n    return this.unitPrice * this.#qty;\n  }\n  static fromString(s: string): CartLine {\n    const [name, price, qty] = s.split(\"|\");\n    return new CartLine(name, Number(price), Number(qty));\n  }\n}\n\n// ---- demo (don't change) ----\nconst line = CartLine.fromString(\"Oat milk|4.29|2\");\nconsole.log(line.name, line.total.toFixed(2));\nline.qty = 3;\nconsole.log(line.qty, line.total.toFixed(2));\ntry { line.qty = 0; } catch (e) { console.log(e instanceof RangeError ? e.message : \"?\"); }",
"deeper": "<p>The constructor assigns through the setter (<code>this.qty = qty</code>), so validation runs on creation too. That's why <code>#qty</code> needs an initial value: TypeScript can't see that the setter initialises it.</p>\n<p>A getter without a setter makes a read-only property: assigning to <code>line.total</code> is a compile error.</p>\n<p><code>static</code> blocks (<code>static { ... }</code>) run once when the class is defined, for complex static initialisation.</p>",
"terms": [
[
"parameter property",
"A constructor parameter with a modifier, creating a field."
],
[
"getter / setter",
"Methods that run on property read / write."
],
[
"static member",
"A property or method on the class itself."
],
[
"factory method",
"A static method that creates instances."
],
[
"erasableSyntaxOnly",
"A flag rejecting TS features that emit code."
]
],
"mistakes": [
"Setters without validation (then a plain field is simpler).",
"Forgetting static members are accessed on the class, not instances.",
"Using parameter properties in code that must be type-strippable."
],
"recap": [
"Parameter properties: shorthand that emits code.",
"get/set for computed and validated properties.",
"static for class-level members and factories.",
"Private constructor + static factory = controlled creation."
],
"qs": [
{
"q": "Does this compile?",
"w": "A getter without a setter is read-only.",
"tc": 1,
"c": "class A { get n() { return 1; } }\nconst a = new A();\na.n = 2;",
"a": "no"
},
{
"q": "What's printed?",
"w": "Parameter properties create fields.",
"p": 1,
"c": "class P { constructor(public x: number, public y: number) {} }\nconst p = new P(3, 4);\nconsole.log(p.x + p.y);",
"a": "7"
},
{
"q": "Does this compile?",
"w": "count is on the class: A.count.",
"tc": 1,
"c": "class A { static count = 0; }\nconsole.log(new A().count);",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "The constructor is private.",
"tc": 1,
"c": "class A { private constructor() {} }\nconst a = new A();",
"a": "no"
},
{
"q": "What's printed?",
"w": "The static counter increments per instance.",
"p": 1,
"c": "class Id { static next = 1; id = Id.next++; }\nnew Id(); new Id();\nconsole.log(new Id().id);",
"a": "3"
},
{
"q": "Why do some codebases avoid parameter properties?",
"w": "Not erasable syntax.",
"o": [
"They emit JavaScript, so type stripping can't remove them",
"They're slower",
"They're deprecated"
],
"a": 0
}
]
},
{
"t": "Inheritance, abstract classes and override",
"m": 14,
"b": "<p>A class can <code>extend</code> another, inheriting its members; <code>super(...)</code> calls the parent constructor (required before using <code>this</code>), and <code>super.method()</code> calls the parent's version.</p>\n<p>An <strong>abstract class</strong> is a partial blueprint: it can't be instantiated, and its <code>abstract</code> methods must be implemented by subclasses:</p>\n<pre><code>abstract class Notifier {\n  abstract send(to: string, msg: string): string;\n  notifyAll(to: string[], msg: string) { return to.map((t) =&gt; this.send(t, msg)); }\n}\nclass SmsNotifier extends Notifier {\n  override send(to: string, msg: string) { return `SMS ${to}: ${msg}`; }\n}</code></pre>\n<p>The <code>override</code> keyword marks methods that replace a parent's; with <code>noImplicitOverride</code> (on in this app) it's required, so renaming a parent method can't silently leave a stale child method behind.</p>\n<p>Prefer shallow hierarchies. \"Composition over inheritance\": often an object that <em>has</em> a notifier is more flexible than one that <em>is</em> a notifier.</p>",
"ex": "abstract class Shape {\n  constructor(readonly name: string) {}\n  abstract area(): number;\n  describe(): string {\n    return `${this.name}: ${this.area().toFixed(2)}`;\n  }\n}\nclass Circle extends Shape {\n  constructor(private r: number) { super(\"circle\"); }\n  override area() { return Math.PI * this.r ** 2; }\n}\nclass Square extends Shape {\n  constructor(private side: number) { super(\"square\"); }\n  override area() { return this.side ** 2; }\n  override describe() { return super.describe() + \" (all sides equal)\"; }\n}\nconst shapes: Shape[] = [new Circle(1), new Square(3)];\nfor (const s of shapes) console.log(s.describe());",
"task": "<p>Make <code>Employee</code> abstract with an abstract method <code>weeklyPay(): number</code>. Write <code>Hourly extends Employee</code> (constructor takes name, rate and hours; pay is rate × hours, with 1.5× for hours over 40) and <code>Salaried extends Employee</code> (annual salary / 52, rounded to cents). Use <code>override</code>. Print the payroll lines.</p>",
"st": "class Employee {\n  constructor(readonly name: string) {}\n  weeklyPay(): number { return 0; }\n  payLine(): string { return `${this.name}: $${this.weeklyPay().toFixed(2)}`; }\n}\n\n// ---- demo (don't change) ----\nconst staff: Employee[] = [new Hourly(\"Nigel\", 22, 44), new Salaried(\"Dana\", 62400)];\nfor (const e of staff) console.log(e.payLine());",
"ck": "assert(/abstract\\s+class\\s+Employee/.test(tsSrc) && /abstract\\s+weeklyPay\\s*\\(\\s*\\)\\s*:\\s*number/.test(tsSrc), \"Make Employee abstract with abstract weeklyPay(): number.\");\nassert(/class\\s+Hourly\\s+extends\\s+Employee/.test(tsSrc) && /class\\s+Salaried\\s+extends\\s+Employee/.test(tsSrc), \"Write Hourly and Salaried extending Employee.\");\nassert((tsSrc.match(/override\\s+weeklyPay/g) || []).length === 2, \"Use override on both weeklyPay implementations.\");\nassert(out.trim() === \"Nigel: $1012.00\\nDana: $1200.00\", \"Expected Nigel: $1012.00 and Dana: $1200.00.\");",
"h": "Hourly pay: Math.min(hours, 40) * rate + Math.max(0, hours - 40) * rate * 1.5",
"s": "abstract class Employee {\n  constructor(readonly name: string) {}\n  abstract weeklyPay(): number;\n  payLine(): string { return `${this.name}: $${this.weeklyPay().toFixed(2)}`; }\n}\nclass Hourly extends Employee {\n  constructor(name: string, private rate: number, private hours: number) {\n    super(name);\n  }\n  override weeklyPay(): number {\n    const regular = Math.min(this.hours, 40) * this.rate;\n    const overtime = Math.max(0, this.hours - 40) * this.rate * 1.5;\n    return regular + overtime;\n  }\n}\nclass Salaried extends Employee {\n  constructor(name: string, private annual: number) {\n    super(name);\n  }\n  override weeklyPay(): number {\n    return Math.round((this.annual / 52) * 100) / 100;\n  }\n}\n\n// ---- demo (don't change) ----\nconst staff: Employee[] = [new Hourly(\"Nigel\", 22, 44), new Salaried(\"Dana\", 62400)];\nfor (const e of staff) console.log(e.payLine());",
"deeper": "<p>Overtime rules vary: US federal law (FLSA) requires 1.5× for hours over 40 per week for non-exempt workers, and some states (California) add daily overtime. Modelling that is a good argument for a <code>PayPolicy</code> object you compose in, rather than more subclasses.</p>\n<p>An abstract class differs from an interface: it can contain implemented methods and state, but a class can extend only one. Interfaces can be implemented many times over (next lesson).</p>\n<p>The example uses parameter properties (<code>private r: number</code>) for brevity; in erasable-only codebases you'd declare the field and assign it.</p>",
"terms": [
[
"extends (class)",
"Inherits from a parent class."
],
[
"super",
"Calls the parent constructor or methods."
],
[
"abstract class",
"A class that can't be instantiated and may have abstract members."
],
[
"abstract method",
"A method subclasses must implement."
],
[
"override",
"Marks a method replacing a parent method."
]
],
"mistakes": [
"Deep inheritance hierarchies.",
"Using this before super() in a subclass constructor.",
"Forgetting override (or overriding a method that doesn't exist)."
],
"recap": [
"extends + super for inheritance.",
"abstract: blueprint with required methods.",
"override makes replacements explicit.",
"Prefer composition for flexibility."
],
"qs": [
{
"q": "Does this compile?",
"w": "Abstract classes can't be instantiated.",
"tc": 1,
"c": "abstract class A { abstract f(): number; }\nconst a = new A();",
"a": "no"
},
{
"q": "Does this compile?",
"w": "B doesn't implement f.",
"tc": 1,
"c": "abstract class A { abstract f(): number; }\nclass B extends A {}",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Does this compile here (noImplicitOverride is on)?",
"w": "override is required.",
"tc": 1,
"c": "class A { f() { return 1; } }\nclass B extends A { f() { return 2; } }",
"a": "no"
},
{
"q": "What's printed?",
"w": "super calls the parent.",
"p": 1,
"c": "class A { hi() { return \"A\"; } }\nclass B extends A { override hi() { return super.hi() + \"B\"; } }\nconsole.log(new B().hi());",
"a": "AB"
},
{
"q": "What's the error code for a missing override modifier?",
"w": "This member must have an 'override' modifier.",
"tc": 1,
"c": "class A { f() {} }\nclass B extends A { f() {} }",
"a": "TS4114"
},
{
"q": "How many classes can one class extend?",
"w": "Interfaces are implemented many times.",
"o": [
"One",
"Any number",
"Two"
],
"a": 0
}
]
},
{
"t": "Implementing interfaces",
"m": 12,
"b": "<p>A class can promise to match an interface with <code>implements</code>; TypeScript checks the class has every member with compatible types:</p>\n<pre><code>interface PaymentProvider {\n  readonly name: string;\n  charge(cents: number): Promise&lt;string&gt;;   // returns a transaction id\n  refund(txId: string): Promise&lt;void&gt;;\n}\nclass StripeProvider implements PaymentProvider { ... }\nclass FakeProvider implements PaymentProvider { ... }   // for tests</code></pre>\n<p>A class can implement several interfaces: <code>class Logger implements Writable, Closeable</code>. Code that depends on the <em>interface</em> (not a specific class) can swap implementations: a real payment provider in production, a fake one in tests. This is <strong>dependency inversion</strong>, the core idea behind testable architecture.</p>\n<p><code>implements</code> only checks; it doesn't add anything to the class. And thanks to structural typing, a class matching the shape works even without the keyword; writing it just moves errors to the class definition, where they're clearer.</p>",
"ex": "interface Storage {\n  get(key: string): string | undefined;\n  set(key: string, value: string): void;\n}\nclass MemoryStorage implements Storage {\n  #data = new Map<string, string>();\n  get(key: string) { return this.#data.get(key); }\n  set(key: string, value: string) { this.#data.set(key, value); }\n}\nfunction remember(store: Storage, name: string): string {\n  const seen = store.get(name);\n  store.set(name, \"yes\");\n  return seen ? `Welcome back, ${name}` : `Hello, ${name}`;\n}\nconst s = new MemoryStorage();\nconsole.log(remember(s, \"Ada\"));\nconsole.log(remember(s, \"Ada\"));",
"task": "<p>Given <code>interface Clock { now(): number }</code>, write <code>SystemClock implements Clock</code> (returns <code>Date.now()</code>) and <code>FixedClock implements Clock</code> (constructor takes a time; <code>now()</code> returns it). <code>isOpen(clock: Clock)</code> is provided and depends only on the interface. Print <code>isOpen(new FixedClock(Date.UTC(2026, 10, 29, 15)))</code> and <code>isOpen(new FixedClock(Date.UTC(2026, 10, 29, 3)))</code>: <code>true</code> then <code>false</code>.</p>",
"st": "interface Clock { now(): number }\nfunction isOpen(clock: Clock): boolean {\n  const hour = new Date(clock.now()).getUTCHours();\n  return hour >= 9 && hour < 21;\n}\n// SystemClock, FixedClock",
"ck": "assert(/class\\s+SystemClock\\s+implements\\s+Clock/.test(tsSrc) && /class\\s+FixedClock\\s+implements\\s+Clock/.test(tsSrc), \"Write SystemClock and FixedClock, both implementing Clock.\");\nassert(/Date\\.now\\(\\)/.test(tsSrc), \"SystemClock should return Date.now().\");\nassert(out.trim() === \"true\\nfalse\", \"Print true then false.\");",
"h": "class FixedClock implements Clock { #t: number; constructor(t: number) { this.#t = t; } now() { return this.#t; } }",
"s": "interface Clock { now(): number }\nfunction isOpen(clock: Clock): boolean {\n  const hour = new Date(clock.now()).getUTCHours();\n  return hour >= 9 && hour < 21;\n}\nclass SystemClock implements Clock {\n  now(): number { return Date.now(); }\n}\nclass FixedClock implements Clock {\n  #time: number;\n  constructor(time: number) { this.#time = time; }\n  now(): number { return this.#time; }\n}\nconsole.log(isOpen(new FixedClock(Date.UTC(2026, 10, 29, 15))));\nconsole.log(isOpen(new FixedClock(Date.UTC(2026, 10, 29, 3))));",
"deeper": "<p>Injecting a clock is a classic testing technique: code that calls <code>Date.now()</code> directly gives different results every run and can't test \"what happens at closing time\". Passing a <code>Clock</code> makes it deterministic.</p>\n<p>Months in <code>Date.UTC</code> are zero-based (10 = November), a notorious JavaScript quirk. The upcoming <code>Temporal</code> API (types included in TypeScript 6) fixes dates properly.</p>\n<p>Interfaces describe only the public side; you can't declare private members in an interface.</p>",
"terms": [
[
"implements",
"Checks a class against an interface."
],
[
"dependency inversion",
"Depending on interfaces, not concrete classes."
],
[
"test double",
"A fake implementation used in tests."
],
[
"dependency injection",
"Passing dependencies in rather than creating them inside."
]
],
"mistakes": [
"Depending on concrete classes where an interface would allow swapping.",
"Expecting implements to add members.",
"Calling Date.now() deep inside logic you want to test."
],
"recap": [
"class X implements I checks the shape.",
"Several interfaces allowed.",
"Depend on interfaces; inject implementations.",
"Fakes make tests deterministic."
],
"qs": [
{
"q": "Does this compile?",
"w": "stop is missing.",
"tc": 1,
"c": "interface I { go(): void; stop(): void }\nclass C implements I { go() {} }",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Several interfaces are fine.",
"tc": 1,
"c": "interface A { a(): void }\ninterface B { b(): void }\nclass C implements A, B { a() {} b() {} }",
"o": [
"yes",
"no"
],
"a": 0
},
{
"q": "Does implements add any methods to the class?",
"w": "Purely a compile-time check.",
"o": [
"No, it only checks",
"Yes, empty versions"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Used through the interface type.",
"p": 1,
"c": "interface Greeter { greet(n: string): string }\nclass Loud implements Greeter { greet(n: string) { return n.toUpperCase() + \"!\"; } }\nconst g: Greeter = new Loud();\nconsole.log(g.greet(\"hi\"));",
"a": "HI!"
},
{
"q": "Why inject a Clock instead of calling Date.now() directly?",
"w": "Deterministic tests.",
"o": [
"To make time-dependent code testable",
"Date.now() is slow",
"TypeScript requires it"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "Structural: Q has a name.",
"tc": 1,
"c": "interface P { name: string }\nclass Q { name = \"x\"; extra = 1; }\nconst p: P = new Q();",
"a": "yes"
}
]
},
{
"t": "Generic classes",
"m": 14,
"b": "<p>Classes take type parameters just like functions and types, perfect for containers:</p>\n<pre><code>class Stack&lt;T&gt; {\n  #items: T[] = [];\n  push(item: T): void { this.#items.push(item); }\n  pop(): T | undefined { return this.#items.pop(); }\n  peek(): T | undefined { return this.#items.at(-1); }\n  get size(): number { return this.#items.length; }\n}\nconst undo = new Stack&lt;string&gt;();\nundo.push(\"type a\");\nundo.push(42);   // error: number isn't string</code></pre>\n<p>The type argument is inferred from constructor arguments when possible (<code>new Box(5)</code> is <code>Box&lt;number&gt;</code>); otherwise write it (<code>new Stack&lt;string&gt;()</code>), or you'll get <code>Stack&lt;unknown&gt;</code>.</p>\n<p>Constraints work too: <code>class Repository&lt;T extends { id: string }&gt;</code> can index items by id.</p>",
"ex": "class Queue<T> {\n  #items: T[] = [];\n  enqueue(...items: T[]): void { this.#items.push(...items); }\n  dequeue(): T | undefined { return this.#items.shift(); }\n  get length(): number { return this.#items.length; }\n}\ntype Delivery = { id: number; address: string };\nconst q = new Queue<Delivery>();\nq.enqueue({ id: 1, address: \"12 Main St\" }, { id: 2, address: \"4 Oak Ave\" });\nconsole.log(q.dequeue()?.address, q.length);",
"task": "<p>Write <code>class Repository&lt;T extends { id: string }&gt;</code> with a private <code>Map&lt;string, T&gt;</code>, and methods <code>save(item: T): void</code>, <code>find(id: string): T | undefined</code>, <code>all(): T[]</code> and <code>remove(id: string): boolean</code>. Use it with the <code>Member</code> type in the demo.</p>",
"st": "type Member = { id: string; name: string; plan: \"basic\" | \"pro\" };\n// class Repository<T extends { id: string }>\n\n// ---- demo (don't change) ----\nconst members = new Repository<Member>();\nmembers.save({ id: \"m1\", name: \"Ada\", plan: \"pro\" });\nmembers.save({ id: \"m2\", name: \"Linus\", plan: \"basic\" });\nmembers.save({ id: \"m1\", name: \"Ada L.\", plan: \"pro\" });\nconsole.log(members.find(\"m1\")?.name, members.all().length);\nconsole.log(members.remove(\"m2\"), members.remove(\"m9\"), members.all().map((m) => m.id));",
"ck": "assert(/class\\s+Repository\\s*<\\s*T\\s+extends\\s*\\{\\s*id\\s*:\\s*string\\s*;?\\s*\\}\\s*>/.test(tsSrc), \"Declare class Repository<T extends { id: string }>.\");\nassert(/Map\\s*<\\s*string\\s*,\\s*T\\s*>/.test(tsSrc), \"Store items in a Map<string, T>.\");\nassert(/find\\s*\\(\\s*id\\s*:\\s*string\\s*\\)\\s*:\\s*T\\s*\\|\\s*undefined/.test(tsSrc), \"Declare find(id: string): T | undefined.\");\nassert(out.trim() === \"Ada L. 2\\ntrue false [ 'm1' ]\", \"Check the demo output.\");",
"h": "#items = new Map<string, T>(); save(item: T) { this.#items.set(item.id, item); } ...",
"s": "type Member = { id: string; name: string; plan: \"basic\" | \"pro\" };\nclass Repository<T extends { id: string }> {\n  #items = new Map<string, T>();\n  save(item: T): void {\n    this.#items.set(item.id, item);\n  }\n  find(id: string): T | undefined {\n    return this.#items.get(id);\n  }\n  all(): T[] {\n    return [...this.#items.values()];\n  }\n  remove(id: string): boolean {\n    return this.#items.delete(id);\n  }\n}\n\n// ---- demo (don't change) ----\nconst members = new Repository<Member>();\nmembers.save({ id: \"m1\", name: \"Ada\", plan: \"pro\" });\nmembers.save({ id: \"m2\", name: \"Linus\", plan: \"basic\" });\nmembers.save({ id: \"m1\", name: \"Ada L.\", plan: \"pro\" });\nconsole.log(members.find(\"m1\")?.name, members.all().length);\nconsole.log(members.remove(\"m2\"), members.remove(\"m9\"), members.all().map((m) => m.id));",
"deeper": "<p>The Repository pattern isolates data storage behind an interface. Swap the Map for IndexedDB, a REST API or SQLite without changing the code that uses it; combine with the previous lesson's <code>implements</code> to have <code>MemoryRepository&lt;T&gt;</code> and <code>ApiRepository&lt;T&gt;</code>.</p>\n<p>Static members can't use the class's type parameter (<code>static empty: T</code> is an error), because statics exist once for all instantiations.</p>\n<p>Map preserves insertion order, and re-setting an existing key keeps its original position, which is why <code>m1</code> stays first.</p>",
"terms": [
[
"generic class",
"A class with type parameters, like Stack<T>."
],
[
"repository pattern",
"A class abstracting how items are stored and found."
],
[
"type argument inference (classes)",
"Inferring T from constructor arguments."
]
],
"mistakes": [
"new Stack() without a type argument (Stack<unknown>).",
"Using any[] inside containers.",
"Trying to use T in static members."
],
"recap": [
"class Name<T> { ... }.",
"Write the type argument when nothing infers it.",
"Constraints unlock properties like id.",
"Great for containers and repositories."
],
"qs": [
{
"q": "Does this compile?",
"w": "T is inferred as number.",
"tc": 1,
"c": "class Box<T> { constructor(public v: T) {} }\nconst b = new Box(5);\nconst s: string = b.v;",
"a": "no"
},
{
"q": "Does this compile?",
"w": "1 isn't a string.",
"tc": 1,
"c": "class Stack<T> { items: T[] = []; push(x: T) { this.items.push(x); } }\nconst s = new Stack<string>();\ns.push(1);",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Swapped.",
"p": 1,
"c": "class Pair<A, B> { constructor(public a: A, public b: B) {} swap() { return new Pair(this.b, this.a); } }\nconsole.log(new Pair(\"x\", 1).swap().a);",
"a": "1"
},
{
"q": "What's the type argument of new Stack() with no hints?",
"w": "Write new Stack<string>().",
"o": [
"unknown",
"any",
"never"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "Statics can't use the type parameter.",
"tc": 1,
"c": "class C<T> { static v: T; }",
"a": "no"
},
{
"q": "What's printed?",
"w": "Updating keeps the key's position.",
"p": 1,
"c": "const m = new Map<string, number>([[\"a\", 1], [\"b\", 2]]);\nm.set(\"a\", 9);\nconsole.log([...m.keys()].join(\"\"), m.get(\"a\"));",
"a": "ab 9"
}
]
},
{
"t": "Enums versus literal unions",
"m": 12,
"b": "<p>TypeScript has <code>enum</code>, a named set of constants:</p>\n<pre><code>enum Direction { Up, Down, Left, Right }          // numeric: 0, 1, 2, 3\nenum Status { Draft = \"draft\", Live = \"live\" }     // string enum</code></pre>\n<p>Enums are one of the few TypeScript features that generate JavaScript (an object), and they have quirks: numeric enums accept any number in some positions, reverse mappings add extra keys, and they can't be type-stripped (Node's direct <code>.ts</code> execution and <code>erasableSyntaxOnly</code> reject them).</p>\n<p>The modern idiomatic alternative is a literal union, plus an <code>as const</code> object when you want named constants at run time:</p>\n<pre><code>const Status = { Draft: \"draft\", Live: \"live\" } as const;\ntype Status = (typeof Status)[keyof typeof Status];   // \"draft\" | \"live\"\nfunction publish(s: Status) {}\npublish(Status.Live);   // or simply publish(\"live\")</code></pre>\n<p>You'll still meet enums in existing codebases (Angular, older Node projects), so know how to read them; for new code, prefer unions.</p>",
"ex": "enum Level { Low = 1, Medium = 2, High = 3 }\nconsole.log(Level.High, Level[2], Object.keys(Level));\n\nconst Priority = { Low: \"low\", Medium: \"medium\", High: \"high\" } as const;\ntype Priority = (typeof Priority)[keyof typeof Priority];\nconst p: Priority = Priority.High;\nconsole.log(p, Object.keys(Priority));",
"task": "<p>Replace the enum with an <code>as const</code> object named <code>Size</code> and a type <code>Size</code> derived from its values (<code>\"S\" | \"M\" | \"L\"</code>). Keep <code>price(size: Size)</code> working, and print <code>price(Size.M)</code> and <code>price(\"L\")</code>: <code>4.5</code> then <code>5.25</code>.</p>",
"st": "enum Size { S = \"S\", M = \"M\", L = \"L\" }\nfunction price(size: Size): number {\n  return size === Size.S ? 3.75 : size === Size.M ? 4.5 : 5.25;\n}\nconsole.log(price(Size.M));\nconsole.log(price(Size.L));",
"ck": "assert(!/\\benum\\b/.test(tsSrc), \"Remove the enum.\");\nassert(/const\\s+Size\\s*=\\s*\\{[^}]*\\}\\s*as\\s+const/.test(tsSrc), \"Declare const Size = { ... } as const.\");\nassert(/type\\s+Size\\s*=\\s*\\(\\s*typeof\\s+Size\\s*\\)\\s*\\[\\s*keyof\\s+typeof\\s+Size\\s*\\]/.test(tsSrc), \"Declare type Size = (typeof Size)[keyof typeof Size].\");\nassert(/price\\(\\s*\"L\"\\s*\\)/.test(tsSrc), \"Call price(\\\"L\\\") with a plain string literal.\");\nassert(out.trim() === \"4.5\\n5.25\", \"Print 4.5 then 5.25.\");",
"h": "const Size = { S: \"S\", M: \"M\", L: \"L\" } as const; type Size = (typeof Size)[keyof typeof Size];",
"s": "const Size = { S: \"S\", M: \"M\", L: \"L\" } as const;\ntype Size = (typeof Size)[keyof typeof Size];\nfunction price(size: Size): number {\n  return size === Size.S ? 3.75 : size === Size.M ? 4.5 : 5.25;\n}\nconsole.log(price(Size.M));\nconsole.log(price(\"L\"));",
"deeper": "<p>Notice a value and a type can share the name <code>Size</code>: TypeScript keeps values and types in separate namespaces, and enums and classes occupy both. That's what makes the const-object pattern feel like an enum.</p>\n<p>A string enum <em>doesn't</em> accept the plain string: with <code>enum Size { L = \"L\" }</code>, <code>price(\"L\")</code> is an error, which is one reason teams find enums awkward with JSON data.</p>\n<p><code>const enum</code> inlines values at compile time but breaks with isolated per-file compilation (Babel, esbuild); avoid it in application code.</p>",
"terms": [
[
"enum",
"A TypeScript construct defining named constants, emitting a JavaScript object."
],
[
"numeric enum",
"Enum members numbered automatically."
],
[
"reverse mapping",
"Numeric enums mapping values back to names."
],
[
"const object pattern",
"as const object + derived union type."
]
],
"mistakes": [
"Using numeric enums and passing arbitrary numbers.",
"Expecting string enums to accept plain strings.",
"Using enums in code that must be type-strippable."
],
"recap": [
"Enums emit JavaScript and have quirks.",
"Prefer literal unions.",
"Need runtime names? as const object + derived type.",
"Read enums in existing code."
],
"qs": [
{
"q": "What's printed?",
"w": "Numeric enums start at 0.",
"p": 1,
"c": "enum D { Up, Down }\nconsole.log(D.Down);",
"a": "1"
},
{
"q": "Does this compile?",
"w": "String enums don't accept plain strings.",
"tc": 1,
"c": "enum S { A = \"a\" }\nfunction f(s: S) {}\nf(\"a\");",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "The union accepts the literal.",
"tc": 1,
"c": "const S = { A: \"a\" } as const;\ntype S = (typeof S)[keyof typeof S];\nfunction f(s: S) {}\nf(\"a\");",
"a": "yes"
},
{
"q": "What's printed?",
"w": "Reverse mappings: \"0\", \"1\", \"X\", \"Y\".",
"p": 1,
"c": "enum E { X, Y }\nconsole.log(Object.keys(E).length);",
"a": "4"
},
{
"q": "Why prefer unions over enums in new code?",
"w": "Fewer quirks.",
"o": [
"Unions are plain JavaScript values and type-strippable",
"Enums are deprecated",
"Unions are faster"
],
"a": 0
},
{
"q": "Can a type and a value share a name?",
"w": "The const object pattern relies on it.",
"o": [
"Yes, they live in separate namespaces",
"No"
],
"a": 0
}
]
},
{
"t": "Branded types",
"m": 12,
"b": "<p>Structural typing means two aliases of <code>string</code> are interchangeable: a <code>UserId</code> can be passed where an <code>OrderId</code> is expected, and dollars where cents are expected. <strong>Branded</strong> (nominal) types prevent mixing them by adding an invisible tag:</p>\n<pre><code>type Brand&lt;T, B extends string&gt; = T &amp; { readonly __brand: B };\ntype UserId = Brand&lt;string, \"UserId\"&gt;;\ntype OrderId = Brand&lt;string, \"OrderId\"&gt;;\ntype Cents = Brand&lt;number, \"Cents\"&gt;;</code></pre>\n<p>Plain strings and numbers don't have the brand, so you create branded values through a function that validates (a \"smart constructor\"), the one place an <code>as</code> is justified:</p>\n<pre><code>function toCents(dollars: number): Cents {\n  return Math.round(dollars * 100) as Cents;\n}</code></pre>\n<p>The brand exists only in types; at run time it's just a number. Brands are great for ids, units (cents vs dollars, metres vs feet), and validated strings (an <code>Email</code> that has passed validation).</p>",
"ex": "type Brand<T, B extends string> = T & { readonly __brand: B };\ntype Cents = Brand<number, \"Cents\">;\ntype Dollars = Brand<number, \"Dollars\">;\nconst dollars = (n: number) => n as Dollars;\nconst toCents = (d: Dollars): Cents => Math.round(d * 100) as Cents;\nfunction charge(amount: Cents): string {\n  return `Charging ${amount} cents`;\n}\nconsole.log(charge(toCents(dollars(12.99))));",
"task": "<p>Create branded types <code>Email</code> and <code>MemberId</code> with the provided <code>Brand</code>. Write <code>parseEmail(s: string): Email | null</code> (valid if it matches <code>/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/</code>, lowercased) and <code>memberId(n: number): MemberId</code> (<code>\"M-\" + n</code> padded to 4 digits). Then <code>sendWelcome(to: Email, id: MemberId)</code> returns <code>Welcome M-0042 → nigel@example.com</code>. Print it for <code>\"Nigel@Example.com\"</code> and 42, or <code>invalid email</code>.</p>",
"st": "type Brand<T, B extends string> = T & { readonly __brand: B };\n// Email, MemberId, parseEmail, memberId, sendWelcome",
"ck": "assert(/type\\s+Email\\s*=\\s*Brand\\s*<\\s*string\\s*,\\s*\"Email\"\\s*>/.test(tsSrc) && /type\\s+MemberId\\s*=\\s*Brand\\s*<\\s*string\\s*,\\s*\"MemberId\"\\s*>/.test(tsSrc), \"Declare Email and MemberId with Brand<string, ...>.\");\nassert(/parseEmail\\s*\\(\\s*s\\s*:\\s*string\\s*\\)\\s*:\\s*Email\\s*\\|\\s*null/.test(tsSrc), \"Declare parseEmail(s: string): Email | null.\");\nassert(/sendWelcome\\s*\\(\\s*to\\s*:\\s*Email\\s*,\\s*id\\s*:\\s*MemberId\\s*\\)/.test(tsSrc), \"Declare sendWelcome(to: Email, id: MemberId).\");\nassert(out.trim() === \"Welcome M-0042 → nigel@example.com\", \"Print Welcome M-0042 → nigel@example.com\");",
"h": "const email = parseEmail(\"Nigel@Example.com\"); console.log(email ? sendWelcome(email, memberId(42)) : \"invalid email\");",
"s": "type Brand<T, B extends string> = T & { readonly __brand: B };\ntype Email = Brand<string, \"Email\">;\ntype MemberId = Brand<string, \"MemberId\">;\n\nfunction parseEmail(s: string): Email | null {\n  const t = s.trim().toLowerCase();\n  return /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(t) ? (t as Email) : null;\n}\nfunction memberId(n: number): MemberId {\n  return (\"M-\" + String(n).padStart(4, \"0\")) as MemberId;\n}\nfunction sendWelcome(to: Email, id: MemberId): string {\n  return `Welcome ${id} → ${to}`;\n}\nconst email = parseEmail(\"Nigel@Example.com\");\nconsole.log(email ? sendWelcome(email, memberId(42)) : \"invalid email\");",
"deeper": "<p>Try <code>sendWelcome(\"x@y.com\", memberId(1))</code>: a compile error, because a plain string hasn't been validated. Validation happens once, at the boundary, and the type remembers it everywhere afterwards. This idea is called \"parse, don't validate\" (Alexis King, 2019).</p>\n<p>Zod has <code>.brand&lt;\"Email\"&gt;()</code>, combining runtime validation and branding. Some codebases use a <code>unique symbol</code> for the brand key so it can't collide with real properties.</p>\n<p>Classes with #private fields are another way to get nominal types, at the cost of a runtime object.</p>",
"terms": [
[
"branded type",
"A primitive type with a compile-time tag that prevents mixing."
],
[
"nominal typing",
"Compatibility by name rather than shape."
],
[
"smart constructor",
"A function that validates and returns a branded value."
],
[
"parse, don't validate",
"Turning checked input into a more precise type once."
]
],
"mistakes": [
"Using plain string ids that get swapped by accident.",
"Creating branded values with as all over the code.",
"Mixing units (cents and dollars) with plain numbers."
],
"recap": [
"Brand<T, \"Name\"> = T & { __brand: \"Name\" }.",
"Create brands only via validating functions.",
"Brands vanish at run time.",
"Ids, units and validated strings."
],
"qs": [
{
"q": "Does this compile?",
"w": "A plain string lacks the brand.",
"tc": 1,
"c": "type UserId = string & { __brand: \"UserId\" };\nfunction load(id: UserId) {}\nload(\"u1\");",
"a": "no"
},
{
"q": "Does this compile?",
"w": "Different brands don't mix.",
"tc": 1,
"c": "type A = string & { __b: \"A\" };\ntype B = string & { __b: \"B\" };\nconst a = \"x\" as A;\nconst b: B = a;",
"o": [
"no",
"yes"
],
"a": 0
},
{
"q": "Does this compile?",
"w": "A branded number is still a number.",
"tc": 1,
"c": "type Cents = number & { __brand: \"Cents\" };\nconst c = 500 as Cents;\nconsole.log(c / 100);",
"a": "yes"
},
{
"q": "What's printed?",
"w": "The brand doesn't exist at run time.",
"p": 1,
"c": "type Cents = number & { __brand: \"Cents\" };\nconst c = 250 as Cents;\nconsole.log(typeof c);",
"a": "number"
},
{
"q": "What is the one place an as is justified for brands?",
"w": "Validate once, brand once.",
"o": [
"Inside the validating smart constructor",
"Everywhere a value is used",
"Never"
],
"a": 0
},
{
"q": "What's the name of the idea of checking input once into a more precise type?",
"w": "Alexis King's essay.",
"o": [
"Parse, don't validate",
"Duck typing",
"Defensive copying"
],
"a": 0
}
]
},
{
"t": "Level project: an inventory system",
"m": 40,
"project": true,
"b": "<p>Build the core of a store inventory system (the kind behind a POS and product intake). Requirements (no <code>any</code>; <code>as</code> only inside smart constructors):</p>\n<ul><li>Branded <code>Sku</code> (<code>Brand&lt;string, \"Sku\"&gt;</code>) with <code>sku(s: string): Sku</code> that uppercases and validates <code>/^[A-Z]{2,4}-\\d{2,5}$/</code> (throw <code>RangeError(\"Invalid SKU: s\")</code>).</li><li><code>type Movement = { kind: \"intake\"; qty: number; supplier: string } | { kind: \"sale\"; qty: number; orderId: string } | { kind: \"adjustment\"; qty: number; reason: string }</code> (adjustment qty may be negative).</li><li><code>class Product</code> with readonly <code>sku</code>, <code>name</code>, <code>reorderAt</code>, a private <code>#onHand</code> (starts 0), a <code>get onHand()</code>, and <code>apply(m: Movement): void</code> using an exhaustive switch; a sale larger than stock throws <code>RangeError(\"Not enough NAME in stock\")</code>.</li><li><code>class Inventory</code> using a <code>Map&lt;Sku, Product&gt;</code>: <code>add(p: Product)</code>, <code>record(s: Sku, m: Movement)</code>, <code>lowStock(): Product[]</code> (onHand ≤ reorderAt) and <code>value(prices: Record&lt;string, number&gt;)</code> returning the total stock value.</li></ul>",
"ex": "type Brand<T, B extends string> = T & { readonly __brand: B };\ntype Sku = Brand<string, \"Sku\">;\nconst sku = (s: string): Sku => s.toUpperCase() as Sku;\nconsole.log(sku(\"wtr-24\"));",
"task": "<p>Implement the inventory above the demo.</p>",
"st": "type Brand<T, B extends string> = T & { readonly __brand: B };\n// Sku, sku(), Movement, Product, Inventory\n\n\n// ---- demo (don't change) ----\nconst inv = new Inventory();\ninv.add(new Product(sku(\"wtr-24\"), \"Water 24pk\", 5));\ninv.add(new Product(sku(\"PB-12\"), \"Protein bars\", 10));\ninv.record(sku(\"WTR-24\"), { kind: \"intake\", qty: 20, supplier: \"Sysco\" });\ninv.record(sku(\"PB-12\"), { kind: \"intake\", qty: 12, supplier: \"Costco\" });\ninv.record(sku(\"WTR-24\"), { kind: \"sale\", qty: 16, orderId: \"A100\" });\ninv.record(sku(\"PB-12\"), { kind: \"adjustment\", qty: -3, reason: \"damaged\" });\ntry { inv.record(sku(\"PB-12\"), { kind: \"sale\", qty: 50, orderId: \"A101\" }); } catch (e) { console.log(e instanceof Error ? e.message : e); }\ntry { sku(\"bad sku\"); } catch (e) { console.log(e instanceof Error ? e.message : e); }\nconsole.log(inv.lowStock().map((p) => `${p.name}: ${p.onHand}`));\nconsole.log(inv.value({ \"WTR-24\": 4.99, \"PB-12\": 2.5 }).toFixed(2));",
"ck": "assert(!/\\bany\\b/.test(tsSrc), \"No any.\");\nassert(/type\\s+Sku\\s*=\\s*Brand\\s*<\\s*string\\s*,\\s*\"Sku\"\\s*>/.test(tsSrc), \"Declare type Sku = Brand<string, \\\"Sku\\\">.\");\nassert(kinds.Movement === \"type\" && /\"intake\"/.test(types.Movement) && /\"sale\"/.test(types.Movement) && /\"adjustment\"/.test(types.Movement), \"Declare the Movement union.\");\nassert(/#onHand/.test(tsSrc) && /get\\s+onHand\\s*\\(\\s*\\)/.test(tsSrc), \"Product needs a private #onHand and a get onHand().\");\nassert(/switch\\s*\\(\\s*m\\.kind\\s*\\)/.test(tsSrc) && /:\\s*never/.test(tsSrc), \"apply should switch on m.kind with an exhaustive never check.\");\nassert(/Map\\s*<\\s*Sku\\s*,\\s*Product\\s*>/.test(tsSrc), \"Inventory should use a Map<Sku, Product>.\");\nassert(out.trim() === \"Not enough Protein bars in stock\\nInvalid SKU: bad sku\\n[ 'Water 24pk: 4', 'Protein bars: 9' ]\\n42.46\", \"Check the demo output.\");",
"h": "In apply: case \"sale\": if (m.qty > this.#onHand) throw new RangeError(`Not enough ${this.name} in stock`); this.#onHand -= m.qty; break;",
"s": "type Brand<T, B extends string> = T & { readonly __brand: B };\ntype Sku = Brand<string, \"Sku\">;\n\nfunction sku(s: string): Sku {\n  const v = s.trim().toUpperCase();\n  if (!/^[A-Z]{2,4}-\\d{2,5}$/.test(v)) throw new RangeError(`Invalid SKU: ${s}`);\n  return v as Sku;\n}\n\ntype Movement =\n  | { kind: \"intake\"; qty: number; supplier: string }\n  | { kind: \"sale\"; qty: number; orderId: string }\n  | { kind: \"adjustment\"; qty: number; reason: string };\n\nclass Product {\n  readonly sku: Sku;\n  readonly name: string;\n  readonly reorderAt: number;\n  #onHand = 0;\n  constructor(sku: Sku, name: string, reorderAt: number) {\n    this.sku = sku;\n    this.name = name;\n    this.reorderAt = reorderAt;\n  }\n  get onHand(): number {\n    return this.#onHand;\n  }\n  apply(m: Movement): void {\n    switch (m.kind) {\n      case \"intake\":\n        this.#onHand += m.qty;\n        break;\n      case \"sale\":\n        if (m.qty > this.#onHand) throw new RangeError(`Not enough ${this.name} in stock`);\n        this.#onHand -= m.qty;\n        break;\n      case \"adjustment\":\n        this.#onHand = Math.max(0, this.#onHand + m.qty);\n        break;\n      default: {\n        const unhandled: never = m;\n        throw new Error(\"Unknown movement \" + JSON.stringify(unhandled));\n      }\n    }\n  }\n}\n\nclass Inventory {\n  #products = new Map<Sku, Product>();\n  add(p: Product): void {\n    this.#products.set(p.sku, p);\n  }\n  record(s: Sku, m: Movement): void {\n    const p = this.#products.get(s);\n    if (!p) throw new RangeError(`Unknown SKU ${s}`);\n    p.apply(m);\n  }\n  lowStock(): Product[] {\n    return [...this.#products.values()].filter((p) => p.onHand <= p.reorderAt);\n  }\n  value(prices: Record<string, number>): number {\n    let total = 0;\n    for (const p of this.#products.values()) total += p.onHand * (prices[p.sku] ?? 0);\n    return total;\n  }\n}\n\n// ---- demo (don't change) ----\nconst inv = new Inventory();\ninv.add(new Product(sku(\"wtr-24\"), \"Water 24pk\", 5));\ninv.add(new Product(sku(\"PB-12\"), \"Protein bars\", 10));\ninv.record(sku(\"WTR-24\"), { kind: \"intake\", qty: 20, supplier: \"Sysco\" });\ninv.record(sku(\"PB-12\"), { kind: \"intake\", qty: 12, supplier: \"Costco\" });\ninv.record(sku(\"WTR-24\"), { kind: \"sale\", qty: 16, orderId: \"A100\" });\ninv.record(sku(\"PB-12\"), { kind: \"adjustment\", qty: -3, reason: \"damaged\" });\ntry { inv.record(sku(\"PB-12\"), { kind: \"sale\", qty: 50, orderId: \"A101\" }); } catch (e) { console.log(e instanceof Error ? e.message : e); }\ntry { sku(\"bad sku\"); } catch (e) { console.log(e instanceof Error ? e.message : e); }\nconsole.log(inv.lowStock().map((p) => `${p.name}: ${p.onHand}`));\nconsole.log(inv.value({ \"WTR-24\": 4.99, \"PB-12\": 2.5 }).toFixed(2));",
"deeper": "<p>Real inventory systems store the <em>movements</em> (an append-only ledger) and compute stock from them, rather than only a running number. That's \"event sourcing\": you can audit every change and rebuild state at any point in time. Adding <code>#history: Movement[]</code> to Product is the first step.</p>\n<p>Notice the domain rules (no negative stock from sales, valid SKU format) live inside the classes, so no caller can bypass them. Combined with branded SKUs and an exhaustive Movement union, most bugs become compile errors or loud exceptions at the boundary.</p>\n<p>The value calculation uses <code>prices[p.sku] ?? 0</code>: an unknown price counts as zero. In production you'd rather surface that as an error or warning.</p>",
"terms": [
[
"domain model",
"Types and classes representing a business's concepts and rules."
],
[
"ledger",
"An append-only record of changes."
],
[
"event sourcing",
"Deriving current state from a history of events."
],
[
"invariant",
"A rule that must always hold, like stock ≥ 0."
]
],
"mistakes": [
"Letting outside code set stock directly.",
"Plain string SKUs that skip validation.",
"A movement type with optional fields instead of a union."
],
"recap": [
"Brands for validated identifiers.",
"Discriminated unions for events.",
"Classes protect invariants with private state.",
"Exhaustive switches keep changes safe."
],
"mac": "<p>Split the project into modules: <code>sku.ts</code>, <code>movement.ts</code>, <code>product.ts</code>, <code>inventory.ts</code> and <code>main.ts</code>, with <code>export</code> and <code>import</code>. Run <code>npx tsc --noEmit</code>, then add a fifth movement kind <code>\"return\"</code> and follow the compiler's errors to every place that needs updating.</p>",
"qs": [
{
"q": "Why is onHand a private field with a getter?",
"w": "Protecting an invariant.",
"o": [
"So stock can only change through apply's rules",
"Getters are faster",
"Fields can't be numbers"
],
"a": 0
},
{
"q": "What's printed?",
"w": "12 - 3 + 5.",
"p": 1,
"c": "let onHand = 12;\nfor (const qty of [-3, 5]) onHand = Math.max(0, onHand + qty);\nconsole.log(onHand);",
"a": "14"
},
{
"q": "Which kind of type makes SKU strings impossible to pass unvalidated?",
"w": "Brand<string, \"Sku\">.",
"a": [
"branded",
"a branded type",
"brand"
]
},
{
"q": "Does this compile with the project's Movement type?",
"w": "A sale has orderId, not supplier.",
"tc": 1,
"c": "type Movement = { kind: \"sale\"; qty: number; orderId: string } | { kind: \"intake\"; qty: number; supplier: string };\nconst m: Movement = { kind: \"sale\", qty: 2, supplier: \"X\" };",
"a": "no"
},
{
"q": "What's the name for storing every change and computing state from them?",
"w": "An append-only ledger.",
"o": [
"Event sourcing",
"Caching",
"Memoisation"
],
"a": 0
},
{
"q": "What does the never assignment in apply's default branch give you?",
"w": "Exhaustiveness.",
"o": [
"A compile error if a movement kind is unhandled",
"Faster switches",
"Nothing at run time or compile time"
],
"a": 0
}
]
}
],
"predict": [
{
"c": "class A { x = 1; }\nclass B extends A { y = 2; }\nconst b = new B();\nconsole.log(b.x + b.y);",
"o": [
"3",
"2"
],
"a": "3",
"why": "Inherited x."
},
{
"c": "class C { #n = 5; get n() { return this.#n; } }\nconst c = new C();\nconsole.log(c.n, JSON.stringify(c));",
"o": [
"5 {}",
"5 {\"n\":5}"
],
"a": "5 {}",
"why": "#fields and getters aren't serialised."
},
{
"c": "class P { constructor(readonly x: number) {} }\nconst p = new P(2);\np.x = 3;",
"o": [
"no",
"yes"
],
"a": "no",
"why": "readonly parameter property.",
"tc": 1
},
{
"c": "abstract class S { abstract a(): number; double() { return this.a() * 2; } }\nclass Sq extends S { override a() { return 9; } }\nconsole.log(new Sq().double());",
"o": [
"18",
"9"
],
"a": "18",
"why": "The abstract method's implementation is used."
},
{
"c": "enum E { A = 10, B }\nconsole.log(E.B);",
"o": [
"11",
"1",
"B"
],
"a": "11",
"why": "Numeric enums continue from the previous value."
},
{
"c": "class Box<T> { constructor(public v: T) {} }\nconst b: Box<string> = new Box(42);",
"o": [
"no",
"yes"
],
"a": "no",
"why": "T is inferred from 42 as number.",
"tc": 1
},
{
"c": "interface I { f(): string }\nclass K implements I { f() { return \"k\"; } g() { return \"g\"; } }\nconst i: I = new K();\nconsole.log(i.f());",
"o": [
"k",
"g"
],
"a": "k",
"why": "Extra methods are allowed."
},
{
"c": "class T { static made = 0; constructor() { T.made++; } }\nnew T(); new T(); new T();\nconsole.log(T.made);",
"o": [
"3",
"0",
"1"
],
"a": "3",
"why": "One shared counter."
},
{
"c": "type Id = string & { __b: \"Id\" };\nconst id: Id = \"abc\";",
"o": [
"no",
"yes"
],
"a": "no",
"why": "A literal string isn't branded.",
"tc": 1
},
{
"c": "class A { name = \"A\"; who() { return this.name; } }\nclass B extends A { override name = \"B\"; }\nconsole.log(new B().who());",
"o": [
"B",
"A"
],
"a": "B",
"why": "The overridden field is used by the inherited method."
}
],
"bugs": [
{
"c": "class Counter {\n  count: number;\n  inc() { this.count++; return this.count; }\n}\nconsole.log(new Counter().inc());",
"o": "1",
"tip": "The field is never initialised: start it at 0.",
"fix": "class Counter {\n  count = 0;\n  inc() { this.count++; return this.count; }\n}\nconsole.log(new Counter().inc());"
},
{
"c": "class Animal { speak() { return \"...\"; } }\nclass Dog extends Animal { speak() { return \"Woof\"; } }\nconsole.log(new Dog().speak());",
"o": "Woof",
"tip": "With noImplicitOverride, mark the replacement with override.",
"fix": "class Animal { speak() { return \"...\"; } }\nclass Dog extends Animal { override speak() { return \"Woof\"; } }\nconsole.log(new Dog().speak());"
},
{
"c": "class Child {\n  constructor(public name: string) {}\n}\nclass Teen extends Child {\n  constructor(name: string, public phone: string) {\n    this.phone = phone;\n    super(name);\n  }\n}\nconsole.log(new Teen(\"Sam\", \"555\").phone);",
"o": "555",
"tip": "super() must be called before using this.",
"fix": "class Child {\n  constructor(public name: string) {}\n}\nclass Teen extends Child {\n  constructor(name: string, public phone: string) {\n    super(name);\n  }\n}\nconsole.log(new Teen(\"Sam\", \"555\").phone);"
},
{
"c": "interface Shape { area(): number }\nclass Sq implements Shape { side = 2; areaa() { return this.side ** 2; } }\nconsole.log(new Sq().areaa());",
"o": "4",
"tip": "The method name doesn't match the interface: rename it area.",
"fix": "interface Shape { area(): number }\nclass Sq implements Shape { side = 2; area() { return this.side ** 2; } }\nconsole.log(new Sq().area());"
},
{
"c": "class Stack<T> { #xs: T[] = []; push(x: T) { this.#xs.push(x); } get size() { return this.#xs.length; } }\nconst s = new Stack();\ns.push(\"a\");\nconst n: number = s.size;\nconst names: Stack<string> = s;\nconsole.log(n);",
"o": "1",
"tip": "Give the Stack a type argument: new Stack<string>().",
"fix": "class Stack<T> { #xs: T[] = []; push(x: T) { this.#xs.push(x); } get size() { return this.#xs.length; } }\nconst s = new Stack<string>();\ns.push(\"a\");\nconst n: number = s.size;\nconst names: Stack<string> = s;\nconsole.log(n);"
},
{
"c": "abstract class Report { abstract title(): string; print() { return \"# \" + this.title(); } }\nconst r = new Report();\nconsole.log(r.print());",
"o": "# Sales",
"tip": "Abstract classes can't be instantiated: create a subclass whose title is Sales.",
"fix": "abstract class Report { abstract title(): string; print() { return \"# \" + this.title(); } }\nclass SalesReport extends Report { override title() { return \"Sales\"; } }\nconst r = new SalesReport();\nconsole.log(r.print());"
},
{
"c": "class Account {\n  #balance = 0;\n  deposit(n: number) { this.#balance += n; }\n}\nconst a = new Account();\na.deposit(50);\nconsole.log(a.balance);",
"o": "50",
"tip": "Add a getter for the private balance.",
"fix": "class Account {\n  #balance = 0;\n  deposit(n: number) { this.#balance += n; }\n  get balance() { return this.#balance; }\n}\nconst a = new Account();\na.deposit(50);\nconsole.log(a.balance);"
},
{
"c": "enum Plan { Basic = \"basic\", Pro = \"pro\" }\nfunction price(p: Plan) { return p === Plan.Pro ? 20 : 10; }\nconsole.log(price(\"pro\"));",
"o": "20",
"tip": "String enums reject plain strings: pass Plan.Pro.",
"fix": "enum Plan { Basic = \"basic\", Pro = \"pro\" }\nfunction price(p: Plan) { return p === Plan.Pro ? 20 : 10; }\nconsole.log(price(Plan.Pro));"
}
]
});
