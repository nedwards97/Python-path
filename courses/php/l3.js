/* generated from course-src/php/l3.txt — edit the source, not this file */
LEVELS.push({
"n": 3,
"title": "Object-oriented PHP",
"blurb": "Modelling a domain with classes: properties, methods and constructor promotion, visibility and readonly properties, validation in constructors and named constructors, inheritance and abstract classes, interfaces and polymorphism, traits, enums, and immutable value objects, ending with a loyalty-points account.",
"lessons": [
{
"t": "Classes and objects",
"m": 14,
"b": "<p>A <strong>class</strong> bundles data (properties) with behaviour (methods). Each <code>new</code> creates an object:</p>\n<pre><code>class Order\n{\n    public array $lines = [];\n\n    public function __construct(public string $id, public string $customer)   // constructor promotion (PHP 8)\n    {\n    }\n\n    public function add(string $sku, int $qty, int $unitCents): void\n    {\n        $this-&gt;lines[] = ['sku' =&gt; $sku, 'qty' =&gt; $qty, 'unit' =&gt; $unitCents];\n    }\n\n    public function total(): int\n    {\n        return array_sum(array_map(fn($l) =&gt; $l['qty'] * $l['unit'], $this-&gt;lines));\n    }\n}\n\n$o = new Order('ord-1', 'Nigel');\n$o-&gt;add('OATS', 2, 349);\necho $o-&gt;total();</code></pre>\n<ul><li><code>$this</code> is the current object; <code>-&gt;</code> accesses properties and methods.</li><li>Constructor promotion (<code>public string $id</code> in the parameter list) declares and assigns a property in one step.</li><li>Typed properties (<code>public array $lines</code>) are enforced; an uninitialised typed property can't be read.</li><li><strong>Objects are handles</strong>: <code>$b = $a</code> makes both variables point at the same object, unlike arrays. Use <code>clone $a</code> for a (shallow) copy.</li><li>Class names are StudlyCase; methods and properties camelCase (the PSR-12 style).</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nclass Order\n{\n    public array $lines = [];\n\n    public function __construct(public string $id, public string $customer)\n    {\n    }\n\n    public function add(string $sku, int $qty, int $unitCents): void\n    {\n        $this->lines[] = ['sku' => $sku, 'qty' => $qty, 'unit' => $unitCents];\n    }\n\n    public function total(): int\n    {\n        return array_sum(array_map(fn($l) => $l['qty'] * $l['unit'], $this->lines));\n    }\n}\n\n$o = new Order('ord-1', 'Nigel');\n$o->add('OATS', 2, 349);\n$o->add('TEA', 1, 450);\necho $o->id, \" for \", $o->customer, \": \", count($o->lines), \" lines, \", $o->total(), \" cents\\n\";\n$same = $o;\n$same->add('RICE', 1, 899);\necho \"original now \", count($o->lines), \" lines\\n\";\n$copy = clone $o;\n$copy->add('MILK', 1, 389);\necho \"original \", count($o->lines), \", copy \", count($copy->lines), \"\\n\";\nvar_dump($o === $same, $o === $copy, $o instanceof Order);\necho get_class($o), \"\\n\";",
"task": "<p>Write a class <code>Shift</code> with promoted constructor properties <code>string $driver</code>, <code>int $minutes</code> and <code>int $deliveries</code>, and methods <code>pay(): int</code> (1850 cents per hour per minute, half up: <code>intdiv($minutes * 1850 + 30, 60)</code>, plus 125 per delivery) and <code>describe(): string</code>. Create shifts for Ana (240 min, 7) and Ben (150 min, 4) and print <code>Ana 240 min 7 deliveries $82.75</code> and <code>Ben 150 min 4 deliveries $51.25</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/class\\s+Shift/.test(code) && /__construct\\(\\s*(public|private|protected)/.test(code), \"Use constructor promotion in class Shift.\");\nassert(/\\$this->/.test(code), \"Use $this in the methods.\");\nassert(out.trim() === \"Ana 240 min 7 deliveries $82.75\\nBen 150 min 4 deliveries $51.25\", \"Check both lines.\");",
"h": "return sprintf('%s %d min %d deliveries $%d.%02d', $this->driver, $this->minutes, $this->deliveries, intdiv($p, 100), $p % 100);",
"s": "<?php\n\ndeclare(strict_types=1);\n\nclass Shift\n{\n    public function __construct(\n        public string $driver,\n        public int $minutes,\n        public int $deliveries,\n    ) {\n    }\n\n    public function pay(): int\n    {\n        return intdiv($this->minutes * 1850 + 30, 60) + $this->deliveries * 125;\n    }\n\n    public function describe(): string\n    {\n        $p = $this->pay();\n        return sprintf('%s %d min %d deliveries $%d.%02d', $this->driver, $this->minutes, $this->deliveries, intdiv($p, 100), $p % 100);\n    }\n}\n\nforeach ([new Shift('Ana', 240, 7), new Shift('Ben', 150, 4)] as $shift) {\n    echo $shift->describe(), \"\\n\";\n}",
"deeper": "<p>The handle behaviour is the biggest difference from Level 1's arrays: passing an object to a function lets the function change it, because both share the object. That's why later lessons make value-like objects <code>readonly</code>: if nothing can change, sharing is safe.</p>\n<p>A trailing comma after the last constructor parameter is allowed (PHP 8) and makes multi-line parameter lists tidy to edit.</p>",
"terms": [
[
"class",
"A blueprint defining properties and methods."
],
[
"object",
"An instance of a class created with new."
],
[
"$this",
"The object a method was called on."
],
[
"constructor promotion",
"Declaring properties directly in __construct's parameters."
],
[
"clone",
"Creates a shallow copy of an object."
]
],
"mistakes": [
"Forgetting $this-> inside methods.",
"Expecting $b = $a to copy an object.",
"Reading a typed property before it's initialised."
],
"recap": [
"class, new, ->.",
"__construct with promotion.",
"Objects are shared handles.",
"clone for copies."
],
"qs": [
{
"q": "What's printed?",
"w": "Both variables hold the same object.",
"p": 1,
"c": "<?php\nclass C { public int $n = 0; }\n$a = new C();\n$b = $a;\n$b->n = 5;\necho $a->n, \"\\n\";",
"a": "5"
},
{
"q": "What's printed?",
"w": "clone made a copy.",
"p": 1,
"c": "<?php\nclass C { public int $n = 0; }\n$a = new C();\n$b = clone $a;\n$b->n = 5;\necho $a->n, \"\\n\";",
"a": "0"
},
{
"q": "What's printed?",
"w": "A promoted property.",
"p": 1,
"c": "<?php\nclass P { public function __construct(public string $name) {} }\necho (new P(\"Ana\"))->name, \"\\n\";",
"a": "Ana"
},
{
"q": "Which variable refers to the current object inside a method?",
"w": "$this->property.",
"a": "$this"
},
{
"q": "What does constructor promotion do?",
"w": "PHP 8.",
"o": [
"Declares and assigns properties from constructor parameters in one step",
"Makes the constructor static",
"Promotes properties to public"
],
"a": 0
},
{
"q": "Which naming style does PSR-12 use for class names?",
"w": "Order, LoyaltyAccount.",
"o": [
"StudlyCase (PascalCase)",
"snake_case",
"camelCase"
],
"a": 0
}
],
"exOut": "ord-1 for Nigel: 2 lines, 1148 cents\noriginal now 3 lines\noriginal 3, copy 4\nbool(true)\nbool(false)\nbool(true)\nOrder"
},
{
"t": "Encapsulation and invariants",
"m": 14,
"b": "<p><strong>Encapsulation</strong> means an object protects its own rules (invariants) so no outside code can break them:</p>\n<pre><code>final class Wallet\n{\n    private int $cents = 0;                       // only this class can touch it\n\n    public function __construct(public readonly string $owner)   // readonly: set once\n    {\n        if (trim($owner) === '') {\n            throw new InvalidArgumentException('owner required');\n        }\n    }\n\n    public function deposit(int $cents): void\n    {\n        if ($cents &lt;= 0) {\n            throw new InvalidArgumentException(\"deposit must be positive\");\n        }\n        $this-&gt;cents += $cents;\n    }\n\n    public function balance(): int { return $this-&gt;cents; }      // read access only\n}</code></pre>\n<ul><li><code>private</code>: this class only. <code>protected</code>: this class and subclasses. <code>public</code>: everyone.</li><li><code>readonly</code> properties can be assigned once, inside the class; later writes throw an <code>Error</code>.</li><li>Throwing an exception from the constructor means an invalid object never exists. (Level 4 covers exceptions in depth; for now, <code>throw</code> and <code>try/catch</code> are enough.)</li><li><strong>Named constructors</strong> (<code>public static function fromDollars(string $s): self</code>) give clear, validated ways to build objects. <code>static</code> members belong to the class: <code>Wallet::$count</code>, <code>self::</code> inside.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfinal class Wallet\n{\n    private int $cents = 0;\n    private static int $opened = 0;\n\n    public function __construct(public readonly string $owner)\n    {\n        if (trim($owner) === '') {\n            throw new InvalidArgumentException('owner required');\n        }\n        self::$opened++;\n    }\n\n    public static function withBalance(string $owner, int $cents): self\n    {\n        $w = new self($owner);\n        $w->deposit($cents);\n        return $w;\n    }\n\n    public static function opened(): int\n    {\n        return self::$opened;\n    }\n\n    public function deposit(int $cents): void\n    {\n        if ($cents <= 0) {\n            throw new InvalidArgumentException(\"deposit must be positive, got $cents\");\n        }\n        $this->cents += $cents;\n    }\n\n    public function balance(): int\n    {\n        return $this->cents;\n    }\n}\n\n$w = Wallet::withBalance('Nigel', 2500);\necho $w->owner, \" \", $w->balance(), \"\\n\";\nforeach ([fn() => $w->deposit(-5), fn() => new Wallet(' '), fn() => $w->owner = 'Ben'] as $attempt) {\n    try {\n        $attempt();\n    } catch (InvalidArgumentException $e) {\n        echo \"invalid: \", $e->getMessage(), \"\\n\";\n    } catch (Error $e) {\n        echo \"error: \", $e->getMessage(), \"\\n\";\n    }\n}\necho \"wallets opened: \", Wallet::opened(), \"\\n\";",
"task": "<p>Write <code>final class Stock</code> with a promoted <code>public readonly string $sku</code> and a <code>private int $onHand</code> (starting at 0). The constructor rejects SKUs that don't match <code>/^[A-Z]{2,8}$/</code> by throwing <code>InvalidArgumentException(\"bad sku \\\"$sku\\\"\")</code>. Methods: <code>receive(int $n)</code>, <code>sell(int $n)</code> (throws <code>\"only N on hand\"</code> when short, changing nothing) and <code>onHand(): int</code>. In a <code>try</code> block for each step, print <code>OATS 12</code> after receiving 20 and selling 8, then <code>error: only 12 on hand</code> for selling 15, then <code>error: bad sku \"oats\"</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/private\\s+int\\s+\\$onHand/.test(code), \"Keep onHand private.\");\nassert(/readonly\\s+string\\s+\\$sku/.test(code), \"Make sku readonly.\");\nassert(/throw\\s+new\\s+InvalidArgumentException/.test(code), \"Throw InvalidArgumentException.\");\nassert(out.trim() === \"OATS 12\\nerror: only 12 on hand\\nerror: bad sku \\\"oats\\\"\", \"Check the three lines.\");",
"h": "if ($n > $this->onHand) { throw new InvalidArgumentException(\"only {$this->onHand} on hand\"); }",
"s": "<?php\n\ndeclare(strict_types=1);\n\nfinal class Stock\n{\n    private int $onHand = 0;\n\n    public function __construct(public readonly string $sku)\n    {\n        if (!preg_match('/^[A-Z]{2,8}$/', $sku)) {\n            throw new InvalidArgumentException(\"bad sku \\\"$sku\\\"\");\n        }\n    }\n\n    public function receive(int $n): void\n    {\n        $this->onHand += $n;\n    }\n\n    public function sell(int $n): void\n    {\n        if ($n > $this->onHand) {\n            throw new InvalidArgumentException(\"only {$this->onHand} on hand\");\n        }\n        $this->onHand -= $n;\n    }\n\n    public function onHand(): int\n    {\n        return $this->onHand;\n    }\n}\n\n$oats = new Stock('OATS');\n$oats->receive(20);\n$oats->sell(8);\necho $oats->sku, \" \", $oats->onHand(), \"\\n\";\ntry {\n    $oats->sell(15);\n} catch (InvalidArgumentException $e) {\n    echo \"error: \", $e->getMessage(), \"\\n\";\n}\ntry {\n    new Stock('oats');\n} catch (InvalidArgumentException $e) {\n    echo \"error: \", $e->getMessage(), \"\\n\";\n}",
"deeper": "<p>Compare Level 1's inventory array: anything could set <code>$stock['OATS'] = -40</code>. With a class, the only way to change stock is through methods that enforce the rules, so \"stock is never negative\" is guaranteed everywhere, not just where someone remembered to check.</p>\n<p><code>final</code> prevents subclassing. Making classes final by default and opening them deliberately is common modern advice: inheritance is a strong coupling, and the next lessons show when it's worth it.</p>",
"terms": [
[
"encapsulation",
"Hiding an object's data behind methods that enforce its rules."
],
[
"invariant",
"A condition that is always true for a valid object."
],
[
"readonly property",
"A property that can be assigned only once."
],
[
"named constructor",
"A static factory method with a descriptive name."
],
[
"static",
"Belonging to the class rather than an instance."
]
],
"mistakes": [
"Public mutable properties for data with rules.",
"Validation outside the class instead of in the constructor.",
"self:: versus $this-> confusion (static vs instance)."
],
"recap": [
"private / protected / public.",
"readonly for set-once data.",
"Throw in constructors to forbid invalid objects.",
"Static named constructors."
],
"qs": [
{
"q": "What's printed?",
"w": "Read through a public method.",
"p": 1,
"c": "<?php\nclass A { private int $x = 1; public function x(): int { return $this->x; } }\necho (new A())->x(), \"\\n\";",
"a": "1"
},
{
"q": "What happens when code outside a class assigns to a private property?",
"w": "Cannot modify private property.",
"o": [
"An Error is thrown",
"The value is silently ignored",
"A new public property is created"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Shared by the class.",
"p": 1,
"c": "<?php\nclass C { public static int $n = 0; public function __construct() { self::$n++; } }\nnew C(); new C(); new C();\necho C::$n, \"\\n\";",
"a": "3"
},
{
"q": "Can a readonly property be assigned a second time?",
"w": "Set once.",
"o": [
"No, the second assignment throws an Error",
"Yes, from inside the class",
"Yes, with clone"
],
"a": 0
},
{
"q": "Which visibility allows access from subclasses but not from outside?",
"w": "private is this class only.",
"a": "protected"
},
{
"q": "What does throwing from a constructor achieve?",
"w": "Invariants hold from birth.",
"o": [
"No invalid object can ever be created",
"It makes the constructor private",
"It retries the construction"
],
"a": 0
}
],
"exOut": "Nigel 2500\ninvalid: deposit must be positive, got -5\ninvalid: owner required\nerror: Cannot modify readonly property Wallet::$owner\nwallets opened: 1"
},
{
"t": "Inheritance and abstract classes",
"m": 14,
"b": "<p>A class can <code>extend</code> another, inheriting its members and overriding methods:</p>\n<pre><code>abstract class Discount\n{\n    public function __construct(protected string $code) {}\n\n    abstract public function apply(int $cents): int;      // subclasses must implement\n\n    public function describe(int $cents): string          // shared behaviour (template method)\n    {\n        return sprintf('%s saves %d', $this-&gt;code, $cents - $this-&gt;apply($cents));\n    }\n}\n\nfinal class PercentOff extends Discount\n{\n    public function __construct(string $code, private int $percent)\n    {\n        parent::__construct($code);                       // call the parent constructor\n    }\n\n    public function apply(int $cents): int\n    {\n        return $cents - intdiv($cents * $this-&gt;percent + 50, 100);\n    }\n}</code></pre>\n<ul><li>An <code>abstract</code> class can't be instantiated; it exists to be extended.</li><li><code>parent::method()</code> calls the overridden version; constructors aren't called automatically.</li><li>PHP has single inheritance (one parent). Use interfaces and traits for other kinds of sharing.</li><li>Overriding methods must keep compatible signatures (Liskov substitution: a subclass must work anywhere its parent does).</li><li>Prefer shallow hierarchies; deep \"is-a\" chains become hard to change. \"Composition over inheritance\" is the usual advice.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nabstract class Discount\n{\n    public function __construct(protected string $code)\n    {\n    }\n\n    abstract public function apply(int $cents): int;\n\n    public function describe(int $cents): string\n    {\n        return sprintf('%s saves %d', $this->code, $cents - $this->apply($cents));\n    }\n}\n\nfinal class PercentOff extends Discount\n{\n    public function __construct(string $code, private int $percent)\n    {\n        parent::__construct($code);\n    }\n\n    public function apply(int $cents): int\n    {\n        return $cents - intdiv($cents * $this->percent + 50, 100);\n    }\n}\n\nfinal class AmountOff extends Discount\n{\n    public function __construct(string $code, private int $off, private int $minimum)\n    {\n        parent::__construct($code);\n    }\n\n    public function apply(int $cents): int\n    {\n        return $cents >= $this->minimum ? max(0, $cents - $this->off) : $cents;\n    }\n\n    public function describe(int $cents): string\n    {\n        return parent::describe($cents) . \" (min {$this->minimum})\";\n    }\n}\n\n$discounts = [new PercentOff('SAVE10', 10), new AmountOff('FIVEOFF', 500, 2500)];\nforeach ($discounts as $d) {\n    echo $d->describe(3396), \" | \", $d->describe(1686), \"\\n\";\n}\ntry {\n    $d = new Discount('X');\n} catch (Error $e) {\n    echo \"Error: \", $e->getMessage(), \"\\n\";\n}\nvar_dump($discounts[0] instanceof Discount);",
"task": "<p>Write <code>abstract class Vehicle</code> with a promoted <code>protected string $id</code>, an abstract <code>costPerMile(): int</code>, and a concrete <code>tripCost(float $miles): int</code> returning <code>(int) round($miles * $this-&gt;costPerMile())</code> plus a <code>label(): string</code> returning <code>\"$id: N cents/mile\"</code>. Subclasses: <code>Bike</code> (12 cents/mile) and <code>Van</code> (58, but <code>tripCost</code> adds a 300-cent base fee using <code>parent::tripCost</code>). Print <code>bike-1: 12 cents/mile, 4.5 miles = 54</code> and <code>van-2: 58 cents/mile, 4.5 miles = 561</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/abstract\\s+class\\s+Vehicle/.test(code) && /abstract\\s+(public\\s+)?function\\s+costPerMile/.test(code), \"Make Vehicle and costPerMile abstract.\");\nassert(/parent::tripCost/.test(code), \"Van must call parent::tripCost.\");\nassert(out.trim() === \"bike-1: 12 cents/mile, 4.5 miles = 54\\nvan-2: 58 cents/mile, 4.5 miles = 561\", \"Check both lines.\");",
"h": "class Van extends Vehicle { public function costPerMile(): int { return 58; } public function tripCost(float $miles): int { return parent::tripCost($miles) + 300; } }",
"s": "<?php\n\ndeclare(strict_types=1);\n\nabstract class Vehicle\n{\n    public function __construct(protected string $id)\n    {\n    }\n\n    abstract public function costPerMile(): int;\n\n    public function tripCost(float $miles): int\n    {\n        return (int) round($miles * $this->costPerMile());\n    }\n\n    public function label(): string\n    {\n        return \"{$this->id}: {$this->costPerMile()} cents/mile\";\n    }\n}\n\nfinal class Bike extends Vehicle\n{\n    public function costPerMile(): int\n    {\n        return 12;\n    }\n}\n\nfinal class Van extends Vehicle\n{\n    public function costPerMile(): int\n    {\n        return 58;\n    }\n\n    public function tripCost(float $miles): int\n    {\n        return parent::tripCost($miles) + 300;\n    }\n}\n\nforeach ([new Bike('bike-1'), new Van('van-2')] as $v) {\n    echo $v->label(), \", 4.5 miles = \", $v->tripCost(4.5), \"\\n\";\n}",
"deeper": "<p><code>describe</code> in the example is the <strong>template method</strong> pattern: the parent defines the algorithm and calls an abstract step that each subclass fills in. It's one of the few places inheritance clearly shines.</p>\n<p>Interpolating a method call works in double-quoted strings with braces: <code>\"{$this-&gt;costPerMile()}\"</code>. Function calls without an object (<code>{strlen($x)}</code>) don't interpolate.</p>",
"terms": [
[
"inheritance",
"A class extending another and reusing its members."
],
[
"abstract class",
"A class that can't be instantiated and may declare abstract methods."
],
[
"override",
"Redefining an inherited method in a subclass."
],
[
"parent",
":: Refers to the parent class's version of a member."
],
[
"Liskov substitution",
"Subclasses must be usable wherever the parent is."
]
],
"mistakes": [
"Forgetting parent::__construct in subclass constructors.",
"Deep inheritance trees for code reuse.",
"Overrides that change what the method means."
],
"recap": [
"extends, abstract, final.",
"parent::method().",
"Template method pattern.",
"Prefer composition."
],
"qs": [
{
"q": "What's printed?",
"w": "parent:: calls A's version.",
"p": 1,
"c": "<?php\nclass A { public function hi(): string { return \"A\"; } }\nclass B extends A { public function hi(): string { return \"B\" . parent::hi(); } }\necho (new B())->hi(), \"\\n\";",
"a": "BA"
},
{
"q": "Can you create an object of an abstract class with new?",
"w": "Instantiate a subclass.",
"o": [
"No",
"Yes, if it has a constructor"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The parent constructor isn't called automatically.",
"p": 1,
"c": "<?php\nclass A { public function __construct() { echo \"A\"; } }\nclass B extends A { public function __construct() { echo \"B\"; } }\nnew B();\necho \"\\n\";",
"a": "B"
},
{
"q": "How many classes can a PHP class extend directly?",
"w": "Single inheritance.",
"a": "1"
},
{
"q": "What's printed?",
"w": "The template method calls the subclass's area.",
"p": 1,
"c": "<?php\nabstract class S { abstract public function area(): int; public function twice(): int { return 2 * $this->area(); } }\nclass Sq extends S { public function area(): int { return 9; } }\necho (new Sq())->twice(), \"\\n\";",
"a": "18"
},
{
"q": "What does final on a class do?",
"w": "Closed for inheritance.",
"o": [
"Prevents it from being extended",
"Makes all properties readonly",
"Makes it a singleton"
],
"a": 0
}
],
"exOut": "SAVE10 saves 340 | SAVE10 saves 169\nFIVEOFF saves 500 (min 2500) | FIVEOFF saves 0 (min 2500)\nError: Cannot instantiate abstract class Discount\nbool(true)"
},
{
"t": "Interfaces and polymorphism",
"m": 14,
"b": "<p>An <strong>interface</strong> lists methods a class promises to provide, with no implementation. Code that depends only on the interface works with every implementation (<strong>polymorphism</strong>):</p>\n<pre><code>interface PaymentMethod\n{\n    public function name(): string;\n    public function charge(int $cents): string;     // returns a reference id\n}\n\nfinal class Cash implements PaymentMethod { ... }\nfinal class Card implements PaymentMethod, Refundable { ... }   // several interfaces\n\nfunction checkout(int $cents, PaymentMethod $method): string    // accepts any implementation\n{\n    return $method-&gt;charge($cents);\n}\n\nif ($method instanceof Refundable) { $method-&gt;refund($ref); }  // optional capability</code></pre>\n<ul><li>A class can implement many interfaces but extend only one class.</li><li>Interfaces can declare constants and extend other interfaces.</li><li>Built-in interfaces: <code>Stringable</code> (any class with <code>__toString</code>), <code>Countable</code>, <code>IteratorAggregate</code>, <code>JsonSerializable</code>.</li><li>Depend on interfaces, not concrete classes: it's what lets you swap a real payment gateway for a fake one in tests (Level 7).</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\ninterface PaymentMethod\n{\n    public function name(): string;\n    public function charge(int $cents): string;\n}\n\ninterface Refundable\n{\n    public function refund(string $ref): string;\n}\n\nfinal class Cash implements PaymentMethod\n{\n    public function name(): string\n    {\n        return \"cash\";\n    }\n\n    public function charge(int $cents): string\n    {\n        return \"cash-$cents\";\n    }\n}\n\nfinal class Card implements PaymentMethod, Refundable\n{\n    public function __construct(private string $last4)\n    {\n    }\n\n    public function name(): string\n    {\n        return \"card {$this->last4}\";\n    }\n\n    public function charge(int $cents): string\n    {\n        return \"ch-{$this->last4}-$cents\";\n    }\n\n    public function refund(string $ref): string\n    {\n        return \"refunded $ref\";\n    }\n}\n\nfinal class Money implements Stringable, JsonSerializable\n{\n    public function __construct(private int $cents)\n    {\n    }\n\n    public function __toString(): string\n    {\n        return sprintf('$%d.%02d', intdiv($this->cents, 100), $this->cents % 100);\n    }\n\n    public function jsonSerialize(): int\n    {\n        return $this->cents;\n    }\n}\n\nfunction checkout(int $cents, PaymentMethod $method): string\n{\n    $ref = $method->charge($cents);\n    $note = $method instanceof Refundable ? \" (refundable)\" : \"\";\n    return \"{$method->name()} -> $ref$note\";\n}\n\nforeach ([new Cash(), new Card('4417')] as $m) {\n    echo checkout(4250, $m), \"\\n\";\n}\n$price = new Money(1250);\necho \"price $price \", json_encode(['price' => $price]), \"\\n\";",
"task": "<p>Define <code>interface Notifier { public function send(string $to, string $msg): string; }</code> with two implementations, <code>SmsNotifier</code> (returns <code>\"SMS to $to: $msg\"</code>, truncating the message to 16 characters with <code>mb_substr</code>) and <code>EmailNotifier</code> (returns <code>\"Email to $to: $msg\"</code>). Write <code>function notifyAll(array $notifiers, string $msg): void</code> taking <code>to</code>/<code>notifier</code> pairs and printing each result. Send <code>\"Your order ord-7 is out for delivery\"</code> to <code>555-0101</code> by SMS and <code>nigel@example.com</code> by email.</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/interface\\s+Notifier/.test(code) && (code.match(/implements\\s+Notifier/g) || []).length === 2, \"Two classes implement Notifier.\");\nassert(/function\\s+notifyAll/.test(code), \"Write notifyAll.\");\nassert(out.trim() === \"SMS to 555-0101: Your order ord-7\\nEmail to nigel@example.com: Your order ord-7 is out for delivery\", \"Check both lines.\");",
"h": "foreach ($pairs as [$to, $notifier]) { echo $notifier->send($to, $msg), \"\\n\"; }",
"s": "<?php\n\ndeclare(strict_types=1);\n\ninterface Notifier\n{\n    public function send(string $to, string $msg): string;\n}\n\nfinal class SmsNotifier implements Notifier\n{\n    public function send(string $to, string $msg): string\n    {\n        return \"SMS to $to: \" . mb_substr($msg, 0, 16);\n    }\n}\n\nfinal class EmailNotifier implements Notifier\n{\n    public function send(string $to, string $msg): string\n    {\n        return \"Email to $to: $msg\";\n    }\n}\n\nfunction notifyAll(array $pairs, string $msg): void\n{\n    foreach ($pairs as [$to, $notifier]) {\n        echo $notifier->send($to, $msg), \"\\n\";\n    }\n}\n\nnotifyAll([['555-0101', new SmsNotifier()], ['nigel@example.com', new EmailNotifier()]], \"Your order ord-7 is out for delivery\");",
"deeper": "<p>The payment-method interfaces here are a preview of Level 4's project, a payment processor that tries methods in order. Optional capabilities (Refundable) discovered with <code>instanceof</code> mirror Go's interface type assertions and Rust's trait objects.</p>\n<p><code>JsonSerializable</code> controls how an object appears in <code>json_encode</code>; without it, only public properties are encoded.</p>",
"terms": [
[
"interface",
"A contract listing methods a class must implement."
],
[
"polymorphism",
"Using different classes through one shared interface."
],
[
"instanceof",
"Tests whether an object is an instance of a class or interface."
],
[
"Stringable",
"The interface for objects with __toString."
]
],
"mistakes": [
"Type-hinting concrete classes where an interface would do.",
"Giant interfaces (split them by capability).",
"Forgetting __toString returns a string."
],
"recap": [
"interface, implements (many).",
"Type hint the interface.",
"instanceof for optional capabilities.",
"Stringable, JsonSerializable."
],
"qs": [
{
"q": "How many interfaces can one class implement?",
"w": "implements A, B, C.",
"o": [
"As many as it needs",
"One",
"Two"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Polymorphic calls.",
"p": 1,
"c": "<?php\ninterface Shape { public function area(): int; }\nclass Sq implements Shape { public function area(): int { return 4; } }\nclass Rect implements Shape { public function area(): int { return 6; } }\necho array_sum(array_map(fn(Shape $s) => $s->area(), [new Sq(), new Rect()])), \"\\n\";",
"a": "10"
},
{
"q": "What's printed?",
"w": "__toString is used for string conversion.",
"p": 1,
"c": "<?php\nclass T { public function __toString(): string { return \"tea\"; } }\necho \"I like \" . new T(), \"\\n\";",
"a": "I like tea"
},
{
"q": "What's printed?",
"w": "instanceof works with interfaces.",
"p": 1,
"c": "<?php\ninterface A {}\nclass B implements A {}\nvar_dump(new B() instanceof A);",
"a": "bool(true)"
},
{
"q": "Which built-in interface lets an object control its json_encode output?",
"w": "Implement jsonSerialize().",
"a": "JsonSerializable"
},
{
"q": "Why type-hint an interface rather than a concrete class?",
"w": "Loose coupling.",
"o": [
"Any implementation (including test fakes) can be passed in",
"Interfaces are faster",
"PHP forbids class type hints"
],
"a": 0
}
],
"exOut": "cash -> cash-4250\ncard 4417 -> ch-4417-4250 (refundable)\nprice $12.50 {\"price\":1250}"
},
{
"t": "Traits",
"m": 12,
"b": "<p>A <strong>trait</strong> is a reusable block of methods (and properties) copied into classes with <code>use</code>. It's PHP's answer to sharing code across unrelated classes without inheritance:</p>\n<pre><code>trait HasHistory\n{\n    private array $history = [];\n\n    protected function record(string $event): void\n    {\n        $this-&gt;history[] = $event;\n    }\n\n    public function history(): array\n    {\n        return $this-&gt;history;\n    }\n}\n\nfinal class Account\n{\n    use HasHistory;\n    public function deposit(int $c): void { $this-&gt;record(\"deposit $c\"); }\n}</code></pre>\n<ul><li>A class can use several traits; conflicts are resolved with <code>insteadof</code> and <code>as</code>.</li><li>Traits can declare abstract methods the using class must provide, and static members.</li><li>Traits are copy-paste with compiler help: they don't create a type (<code>instanceof HasHistory</code> doesn't work). Pair a trait with an interface when callers need a type.</li><li>Use them sparingly, for small, focused behaviours (timestamps, history, money formatting).</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\ntrait HasHistory\n{\n    private array $history = [];\n\n    protected function record(string $event): void\n    {\n        $this->history[] = $event;\n    }\n\n    public function history(): array\n    {\n        return $this->history;\n    }\n}\n\ntrait FormatsMoney\n{\n    protected static function money(int $c): string\n    {\n        return sprintf('$%d.%02d', intdiv($c, 100), $c % 100);\n    }\n}\n\nfinal class GiftCard\n{\n    use HasHistory, FormatsMoney;\n\n    public function __construct(private int $balance)\n    {\n        $this->record(\"issued \" . self::money($balance));\n    }\n\n    public function spend(int $c): void\n    {\n        $this->balance -= $c;\n        $this->record(\"spent \" . self::money($c));\n    }\n}\n\nfinal class Driver\n{\n    use HasHistory;\n\n    public function deliver(string $order): void\n    {\n        $this->record(\"delivered $order\");\n    }\n}\n\n$card = new GiftCard(2500);\n$card->spend(1250);\n$driver = new Driver();\n$driver->deliver(\"ord-7\");\necho implode(\", \", $card->history()), \" | \", implode(\", \", $driver->history()), \"\\n\";\necho implode(\",\", class_uses($card)), \"\\n\";",
"task": "<p>Write a trait <code>Timestamps</code> with a private <code>?DateTimeImmutable $createdAt</code>, a <code>stamp(DateTimeImmutable $at): void</code> that sets it, and <code>age(DateTimeImmutable $now): string</code> returning the difference as <code>\"Nh Mm\"</code> (<code>diff</code>, then <code>$d-&gt;h</code> and <code>$d-&gt;i</code>). Use it in two classes, <code>Ticket</code> and <code>Delivery</code>. Stamp a ticket at <code>2026-11-30 09:15</code> and a delivery at <code>2026-11-30 10:40</code> (UTC) and print their ages at <code>2026-11-30 11:05</code>: <code>ticket 1h 50m</code>, <code>delivery 0h 25m</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);\n\n$utc = new DateTimeZone('UTC');\n$now = new DateTimeImmutable('2026-11-30 11:05', $utc);",
"ck": "assert(/trait\\s+Timestamps/.test(code), \"Define the Timestamps trait.\");\nassert((code.match(/use\\s+Timestamps/g) || []).length === 2, \"Use it in two classes.\");\nassert(out.trim() === \"ticket 1h 50m\\ndelivery 0h 25m\", \"Check both lines.\");",
"h": "$d = $this->createdAt->diff($now); return \"{$d->h}h {$d->i}m\";",
"s": "<?php\n\ndeclare(strict_types=1);\n\ntrait Timestamps\n{\n    private ?DateTimeImmutable $createdAt = null;\n\n    public function stamp(DateTimeImmutable $at): void\n    {\n        $this->createdAt = $at;\n    }\n\n    public function age(DateTimeImmutable $now): string\n    {\n        $d = $this->createdAt->diff($now);\n        return \"{$d->h}h {$d->i}m\";\n    }\n}\n\nfinal class Ticket\n{\n    use Timestamps;\n}\n\nfinal class Delivery\n{\n    use Timestamps;\n}\n\n$utc = new DateTimeZone('UTC');\n$now = new DateTimeImmutable('2026-11-30 11:05', $utc);\n$ticket = new Ticket();\n$ticket->stamp(new DateTimeImmutable('2026-11-30 09:15', $utc));\n$delivery = new Delivery();\n$delivery->stamp(new DateTimeImmutable('2026-11-30 10:40', $utc));\necho \"ticket \", $ticket->age($now), \"\\n\";\necho \"delivery \", $delivery->age($now), \"\\n\";",
"deeper": "<p>Laravel uses traits heavily (<code>HasFactory</code>, <code>SoftDeletes</code>, <code>Notifiable</code>), which is where most PHP developers meet them. They're convenient, but a class that uses six traits can be hard to understand: its behaviour is spread across several files.</p>\n<p>Passing <code>$now</code> in, rather than calling <code>new DateTimeImmutable()</code> inside <code>age</code>, makes the method deterministic and testable. \"Inject the clock\" is a recurring professional habit (Level 7).</p>",
"terms": [
[
"trait",
"A reusable set of methods and properties mixed into classes with use."
],
[
"horizontal reuse",
"Sharing code between unrelated classes."
],
[
"class_uses",
"Lists the traits a class uses."
]
],
"mistakes": [
"Expecting instanceof to work with traits.",
"Traits that depend on undeclared properties of the host class.",
"Overusing traits instead of composition."
],
"recap": [
"trait T { ... } and use T; in a class.",
"Several traits per class.",
"No type: pair with an interface.",
"Keep traits small."
],
"qs": [
{
"q": "What's printed?",
"w": "The method is copied into A.",
"p": 1,
"c": "<?php\ntrait Hello { public function hi(): string { return \"hi\"; } }\nclass A { use Hello; }\necho (new A())->hi(), \"\\n\";",
"a": "hi"
},
{
"q": "Does $obj instanceof SomeTrait work?",
"w": "Use an interface for types.",
"o": [
"No, traits don't define a type",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Each object has its own property.",
"p": 1,
"c": "<?php\ntrait Counter { private int $n = 0; public function inc(): int { return ++$this->n; } }\nclass A { use Counter; }\nclass B { use Counter; }\n$a = new A(); $b = new B();\n$a->inc(); $a->inc();\necho $a->inc(), $b->inc(), \"\\n\";",
"a": "31"
},
{
"q": "Which keyword brings a trait into a class?",
"w": "Inside the class body.",
"a": "use"
},
{
"q": "How do you resolve two traits defining the same method?",
"w": "use A, B { A::hi insteadof B; }.",
"o": [
"insteadof (and as for aliases)",
"override",
"Traits can't conflict"
],
"a": 0
},
{
"q": "What's a good use for a trait?",
"w": "Small and focused.",
"o": [
"A small behaviour shared by unrelated classes, like keeping a history",
"Replacing all inheritance",
"Defining a type for parameters"
],
"a": 0
}
],
"exOut": "issued $25.00, spent $12.50 | delivered ord-7\nHasHistory,FormatsMoney"
},
{
"t": "Enums",
"m": 14,
"b": "<p>PHP 8.1 <strong>enums</strong> define a type with a fixed set of values, replacing magic strings like <code>\"Gold\"</code>:</p>\n<pre><code>enum Tier: string                 // backed enum: each case has a string (or int) value\n{\n    case Standard = 'standard';\n    case Silver = 'silver';\n    case Gold = 'gold';\n\n    public static function forSpend(int $cents): self\n    {\n        return match (true) {\n            $cents &gt;= 100000 =&gt; self::Gold,\n            $cents &gt;= 25000 =&gt; self::Silver,\n            default =&gt; self::Standard,\n        };\n    }\n\n    public function multiplier(): int\n    {\n        return $this === self::Gold ? 2 : 1;\n    }\n}\n\nTier::Gold-&gt;value;           // 'gold'\nTier::Gold-&gt;name;            // 'Gold'\nTier::from('silver');        // Tier::Silver (throws ValueError if unknown)\nTier::tryFrom('platinum');   // null\nTier::cases();               // all cases, in order</code></pre>\n<ul><li>Enum cases are singletons: compare with <code>===</code>.</li><li>A <code>match</code> over an enum without <code>default</code> throws if a case is unhandled, so adding a case surfaces every place that must be updated.</li><li>Enums can implement interfaces and have constants; they can't have state (no properties).</li><li>Pure enums (<code>enum Status { case Open; case Closed; }</code>) have no backing values.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nenum Tier: string\n{\n    case Standard = 'standard';\n    case Silver = 'silver';\n    case Gold = 'gold';\n\n    public static function forSpend(int $cents): self\n    {\n        return match (true) {\n            $cents >= 100000 => self::Gold,\n            $cents >= 25000 => self::Silver,\n            default => self::Standard,\n        };\n    }\n\n    public function multiplier(): int\n    {\n        return $this === self::Gold ? 2 : 1;\n    }\n\n    public function label(): string\n    {\n        return ucfirst($this->value);\n    }\n}\n\nenum OrderStatus\n{\n    case Open;\n    case Shipped;\n    case Cancelled;\n}\n\nforeach ([12000, 27000, 127000] as $spend) {\n    $t = Tier::forSpend($spend);\n    echo $spend, \" \", $t->name, \" x\", $t->multiplier(), \"\\n\";\n}\necho Tier::from('silver')->label(), \" \", var_export(Tier::tryFrom('platinum'), true), \"\\n\";\necho implode(\",\", array_map(fn(Tier $t) => $t->value, Tier::cases())), \"\\n\";\n$s = OrderStatus::Shipped;\necho match ($s) {\n    OrderStatus::Open => \"awaiting pickup\",\n    OrderStatus::Shipped => \"on the way\",\n    OrderStatus::Cancelled => \"cancelled\",\n}, \"\\n\";\nvar_dump($s === OrderStatus::Shipped, $s instanceof UnitEnum);\ntry {\n    Tier::from('bronze');\n} catch (ValueError $e) {\n    echo \"ValueError\\n\";\n}",
"task": "<p>Write a backed enum <code>Zone: string</code> with cases <code>North = 'N'</code>, <code>East = 'E'</code>, <code>South = 'S'</code>, <code>West = 'W'</code> and a method <code>fee(): int</code> using <code>match ($this)</code> (North and South 399, East 299, West 499). For the codes <code>[\"E\", \"W\", \"X\", \"N\"]</code> use <code>Zone::tryFrom</code> and print <code>East 299</code>, <code>West 499</code>, <code>unknown zone X</code>, <code>North 399</code>, then the total of all four zones' fees using <code>Zone::cases()</code>: <code>all zones 1596</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/enum\\s+Zone\\s*:\\s*string/.test(code), \"Declare a string-backed enum Zone.\");\nassert(/tryFrom/.test(code) && /cases\\(\\)/.test(code), \"Use tryFrom and cases().\");\nassert(/match\\s*\\(\\s*\\$this\\s*\\)/.test(code), \"Use match ($this).\");\nassert(out.trim() === \"East 299\\nWest 499\\nunknown zone X\\nNorth 399\\nall zones 1596\", \"Check the five lines.\");",
"h": "self::North, self::South => 399,",
"s": "<?php\n\ndeclare(strict_types=1);\n\nenum Zone: string\n{\n    case North = 'N';\n    case East = 'E';\n    case South = 'S';\n    case West = 'W';\n\n    public function fee(): int\n    {\n        return match ($this) {\n            self::North, self::South => 399,\n            self::East => 299,\n            self::West => 499,\n        };\n    }\n}\n\nforeach ([\"E\", \"W\", \"X\", \"N\"] as $code) {\n    $zone = Zone::tryFrom($code);\n    echo $zone === null ? \"unknown zone $code\" : \"{$zone->name} {$zone->fee()}\", \"\\n\";\n}\necho \"all zones \", array_sum(array_map(fn(Zone $z) => $z->fee(), Zone::cases())), \"\\n\";",
"deeper": "<p>Before PHP 8.1, codebases used class constants (<code>const GOLD = 'gold'</code>), which are just strings: nothing stopped a function from receiving <code>'golld'</code>. A parameter typed <code>Tier</code> can only ever receive one of the three cases.</p>\n<p>Backed enums map cleanly to databases and JSON (store <code>-&gt;value</code>, load with <code>from</code>); <code>json_encode(Tier::Gold)</code> gives <code>\"gold\"</code>.</p>",
"terms": [
[
"enum",
"A type with a fixed set of named cases."
],
[
"backed enum",
"An enum whose cases have string or int values."
],
[
"from / tryFrom",
"Look up a case by value, throwing or returning null if not found."
],
[
"cases()",
"Returns all cases in declaration order."
]
],
"mistakes": [
"Magic strings instead of enums.",
"from() on untrusted input (use tryFrom and handle null).",
"default arms in enum matches (hides unhandled new cases)."
],
"recap": [
"enum Name: string { case A = 'a'; }.",
">name, ->value.",
"from, tryFrom, cases.",
"match ($this) in enum methods."
],
"qs": [
{
"q": "What's printed?",
"w": "value and name.",
"p": 1,
"c": "<?php\nenum Size: string { case S = 'small'; case L = 'large'; }\necho Size::L->value, \" \", Size::L->name, \"\\n\";",
"a": "large L"
},
{
"q": "What does Size::tryFrom('medium') return when there's no such case?",
"w": "from() throws instead.",
"o": [
"null",
"false",
"A ValueError"
],
"a": 0
},
{
"q": "What's printed?",
"w": "All cases.",
"p": 1,
"c": "<?php\nenum E { case A; case B; case C; }\necho count(E::cases()), \"\\n\";",
"a": "3"
},
{
"q": "Can enum cases have mutable properties?",
"w": "Methods and constants only.",
"o": [
"No, enums can't hold state",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Backed enums encode as their value.",
"p": 1,
"c": "<?php\nenum Tier: string { case Gold = 'gold'; }\necho json_encode(['tier' => Tier::Gold]), \"\\n\";",
"a": "{\"tier\":\"gold\"}"
},
{
"q": "How do you compare two enum values?",
"w": "Cases are singletons.",
"a": "==="
}
],
"exOut": "12000 Standard x1\n27000 Silver x1\n127000 Gold x2\nSilver NULL\nstandard,silver,gold\non the way\nbool(true)\nbool(true)\nValueError"
},
{
"t": "Value objects and immutability",
"m": 14,
"b": "<p>A <strong>value object</strong> is defined by its value, not identity: two <code>Money(1250)</code> objects are interchangeable. Make them immutable so they can be shared safely:</p>\n<pre><code>final readonly class Money          // PHP 8.2: every property is readonly\n{\n    public function __construct(public int $cents)\n    {\n        if ($cents &lt; 0) throw new InvalidArgumentException('negative money');\n    }\n\n    public static function fromString(string $s): self { ... }      // \"$12.50\"\n\n    public function add(Money $o): self { return new self($this-&gt;cents + $o-&gt;cents); }   // returns NEW\n    public function equals(Money $o): bool { return $this-&gt;cents === $o-&gt;cents; }\n}</code></pre>\n<ul><li>\"Wither\" methods (<code>withQty(3)</code>) return a modified copy instead of changing the object.</li><li><code>==</code> on objects compares class and properties; <code>===</code> compares identity. Write an explicit <code>equals</code> to say what equality means.</li><li><code>readonly</code> properties holding objects are shallow: the property can't be reassigned, but the inner object could still change (unless it's immutable too).</li><li>Value objects remove whole classes of bugs: Money can't be negative, an Email always contains one @, a Sku always matches its pattern.</li></ul>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nfinal readonly class Money implements Stringable\n{\n    public function __construct(public int $cents)\n    {\n        if ($cents < 0) {\n            throw new InvalidArgumentException('negative money');\n        }\n    }\n\n    public static function fromString(string $s): self\n    {\n        if (!preg_match('/^\\$(\\d+)\\.(\\d{2})$/', $s, $m)) {\n            throw new InvalidArgumentException(\"bad amount \\\"$s\\\"\");\n        }\n        return new self((int) $m[1] * 100 + (int) $m[2]);\n    }\n\n    public function add(Money $o): self\n    {\n        return new self($this->cents + $o->cents);\n    }\n\n    public function times(int $n): self\n    {\n        return new self($this->cents * $n);\n    }\n\n    public function equals(Money $o): bool\n    {\n        return $this->cents === $o->cents;\n    }\n\n    public function __toString(): string\n    {\n        return sprintf('$%d.%02d', intdiv($this->cents, 100), $this->cents % 100);\n    }\n}\n\n$price = Money::fromString('$3.49');\n$total = $price->times(2)->add(new Money(450));\necho \"$price x2 + \\$4.50 = $total\\n\";\n$a = new Money(1250);\n$b = new Money(1250);\nvar_dump($a == $b, $a === $b, $a->equals($b));\ntry {\n    $a->cents = 1;\n} catch (Error $e) {\n    echo \"Error: \", $e->getMessage(), \"\\n\";\n}\nforeach (['$12', '-$1.00'] as $bad) {\n    try {\n        Money::fromString($bad);\n    } catch (InvalidArgumentException $e) {\n        echo $e->getMessage(), \"\\n\";\n    }\n}",
"task": "<p>Write <code>final readonly class LineItem</code> with promoted <code>string $sku</code>, <code>int $qty</code> and <code>int $unitCents</code>; the constructor requires qty 1–99 (throw <code>InvalidArgumentException(\"quantity must be 1-99\")</code>). Add <code>withQty(int $qty): self</code> (a new item), <code>total(): int</code> and <code>equals(LineItem $o): bool</code>. Create OATS ×2 at 349, make <code>$more = $line-&gt;withQty(5)</code>, and print <code>2 698 | 5 1745</code>; print whether <code>$line-&gt;equals(new LineItem('OATS', 2, 349))</code> (<code>equal: yes</code>); then catch <code>withQty(0)</code>: <code>quantity must be 1-99</code>.</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/final\\s+readonly\\s+class\\s+LineItem/.test(code), \"Declare final readonly class LineItem.\");\nassert(/function\\s+withQty[\\s\\S]*new\\s+(self|static|LineItem)\\(/.test(code), \"withQty returns a new object.\");\nassert(out.trim() === \"2 698 | 5 1745\\nequal: yes\\nquantity must be 1-99\", \"Check the three lines.\");",
"h": "return new self($this->sku, $qty, $this->unitCents);",
"s": "<?php\n\ndeclare(strict_types=1);\n\nfinal readonly class LineItem\n{\n    public function __construct(public string $sku, public int $qty, public int $unitCents)\n    {\n        if ($qty < 1 || $qty > 99) {\n            throw new InvalidArgumentException(\"quantity must be 1-99\");\n        }\n    }\n\n    public function withQty(int $qty): self\n    {\n        return new self($this->sku, $qty, $this->unitCents);\n    }\n\n    public function total(): int\n    {\n        return $this->qty * $this->unitCents;\n    }\n\n    public function equals(LineItem $o): bool\n    {\n        return $this->sku === $o->sku && $this->qty === $o->qty && $this->unitCents === $o->unitCents;\n    }\n}\n\n$line = new LineItem('OATS', 2, 349);\n$more = $line->withQty(5);\necho $line->qty, \" \", $line->total(), \" | \", $more->qty, \" \", $more->total(), \"\\n\";\necho \"equal: \", $line->equals(new LineItem('OATS', 2, 349)) ? \"yes\" : \"no\", \"\\n\";\ntry {\n    $line->withQty(0);\n} catch (InvalidArgumentException $e) {\n    echo $e->getMessage(), \"\\n\";\n}",
"deeper": "<p>Because <code>withQty</code> goes through the constructor, the 1–99 rule can't be bypassed: there's exactly one way to make a LineItem, and it validates. That's the payoff of combining encapsulation with immutability.</p>\n<p>Value objects are central to domain-driven design (DDD) and to the professional PHP style of Symfony applications. Level 7's capstone builds its point-of-sale system from them.</p>",
"terms": [
[
"value object",
"An object defined by its values and usually immutable."
],
[
"readonly class",
"A class whose properties are all readonly (PHP 8.2)."
],
[
"wither",
"A method returning a modified copy (withX)."
],
[
"identity vs equality",
"=== compares identity; equals() compares values."
]
],
"mistakes": [
"Setters on value objects.",
"Relying on == for object equality.",
"Withers that bypass validation."
],
"recap": [
"final readonly class.",
"Validate in the constructor.",
"Withers return new objects.",
"Explicit equals()."
],
"qs": [
{
"q": "What's printed?",
"w": "Equal values, different objects.",
"p": 1,
"c": "<?php\nfinal readonly class P { public function __construct(public int $x) {} }\n$a = new P(1);\n$b = new P(1);\necho $a == $b ? \"eq\" : \"ne\", \" \", $a === $b ? \"same\" : \"different\", \"\\n\";",
"a": "eq different"
},
{
"q": "What does a wither method like withQty() return?",
"w": "Immutability.",
"o": [
"A new object with the change, leaving the original untouched",
"The same object, modified",
"void"
],
"a": 0
},
{
"q": "What's printed?",
"w": "The result of add was discarded.",
"p": 1,
"c": "<?php\nfinal readonly class M { public function __construct(public int $c) {} public function add(int $n): self { return new self($this->c + $n); } }\n$m = new M(5);\n$m->add(3);\necho $m->c, \"\\n\";",
"a": "5"
},
{
"q": "In a readonly class, can a method change a property after construction?",
"w": "All properties are readonly.",
"o": [
"No, it throws an Error",
"Yes, from inside the class"
],
"a": 0
},
{
"q": "Which PHP version introduced readonly classes?",
"w": "readonly properties came in 8.1.",
"a": "8.2"
},
{
"q": "Why should withX methods call the constructor?",
"w": "One way in.",
"o": [
"So the same validation rules apply to every new object",
"Because clone is slower",
"PHP requires it"
],
"a": 0
}
],
"exOut": "$3.49 x2 + $4.50 = $11.48\nbool(true)\nbool(false)\nbool(true)\nError: Cannot modify readonly property Money::$cents\nbad amount \"$12\"\nbad amount \"-$1.00\""
},
{
"t": "Level project: a loyalty-points account",
"m": 35,
"project": true,
"b": "<p>The loyalty program from the Go and Rust courses, designed with PHP objects. Requirements:</p>\n<ul><li><code>final readonly class Money</code> (cents, <code>__toString</code> as <code>$12.50</code>, <code>add</code>).</li><li><code>enum Tier: string</code> (Standard, Silver, Gold) with <code>forSpend(Money)</code> (Silver at $250, Gold at $1000) and <code>multiplier()</code> (2 at Gold).</li><li><code>final readonly class Member</code> with name and email, validated in the constructor (name required; exactly one <code>@</code>, else <code>invalid email \"…\"</code> as an <code>InvalidArgumentException</code>), and <code>greeting()</code>.</li><li>A <code>HasHistory</code> trait.</li><li><code>final class Account</code> holding a Member, points, tier, spend: <code>purchase(Money)</code> (1 point per whole dollar × multiplier at the <em>current</em> tier; record <code>purchase $X</code> and <code>tier -&gt; Silver</code> on changes), <code>redeem(int $points): Money</code> (multiples of 100, not more than the balance; 100 points = $5.00; throws <code>DomainException</code>), <code>summary()</code>.</li></ul>\n<pre><code>Welcome back, Nigel!\ninvalid email \"nigel.example.com\"\nredeemed $15.00\nredeem 250: points must be a multiple of 100\nredeem 5000: only 1170 points available\nhistory: purchase $120.00, purchase $150.00, tier -&gt; Silver, purchase $800.00, tier -&gt; Gold, redeem 300, purchase $200.00\nNigel: Gold, spent $1270.00, 1170 points</code></pre>",
"ex": "<?php\n\ndeclare(strict_types=1);\n\nenum Tier: string\n{\n    case Standard = 'standard';\n    case Gold = 'gold';\n\n    public function multiplier(): int\n    {\n        return $this === self::Gold ? 2 : 1;\n    }\n}\n\n$points = 0;\nforeach ([[12000, Tier::Standard], [20000, Tier::Gold]] as [$cents, $tier]) {\n    $points += intdiv($cents, 100) * $tier->multiplier();\n}\necho $points, \"\\n\";",
"task": "<p>Implement the classes and the demo so the output matches.</p>",
"st": "<?php\n\ndeclare(strict_types=1);",
"ck": "assert(/readonly\\s+class\\s+Money/.test(code) && /enum\\s+Tier/.test(code) && /trait\\s+HasHistory/.test(code), \"Use a readonly Money class, a Tier enum and a HasHistory trait.\");\nassert(/DomainException/.test(code), \"Throw DomainException from redeem.\");\nassert(out.trim() === \"Welcome back, Nigel!\\ninvalid email \\\"nigel.example.com\\\"\\nredeemed $15.00\\nredeem 250: points must be a multiple of 100\\nredeem 5000: only 1170 points available\\nhistory: purchase $120.00, purchase $150.00, tier -> Silver, purchase $800.00, tier -> Gold, redeem 300, purchase $200.00\\nNigel: Gold, spent $1270.00, 1170 points\", \"Check the output line by line.\");",
"h": "public function purchase(Money $m): void { $this->points += intdiv($m->cents, 100) * $this->tier->multiplier(); $this->spend = $this->spend->add($m); ... }",
"s": "<?php\n\ndeclare(strict_types=1);\n\nfinal readonly class Money implements Stringable\n{\n    public function __construct(public int $cents)\n    {\n    }\n\n    public function add(Money $o): self\n    {\n        return new self($this->cents + $o->cents);\n    }\n\n    public function __toString(): string\n    {\n        return sprintf('$%d.%02d', intdiv($this->cents, 100), $this->cents % 100);\n    }\n}\n\nenum Tier: string\n{\n    case Standard = 'standard';\n    case Silver = 'silver';\n    case Gold = 'gold';\n\n    public static function forSpend(Money $spend): self\n    {\n        return match (true) {\n            $spend->cents >= 100000 => self::Gold,\n            $spend->cents >= 25000 => self::Silver,\n            default => self::Standard,\n        };\n    }\n\n    public function multiplier(): int\n    {\n        return $this === self::Gold ? 2 : 1;\n    }\n}\n\nfinal readonly class Member\n{\n    public function __construct(public string $name, public string $email)\n    {\n        if (trim($name) === '') {\n            throw new InvalidArgumentException('name required');\n        }\n        if (substr_count($email, '@') !== 1) {\n            throw new InvalidArgumentException(\"invalid email \\\"$email\\\"\");\n        }\n    }\n\n    public function greeting(): string\n    {\n        return \"Welcome back, {$this->name}!\";\n    }\n}\n\ntrait HasHistory\n{\n    private array $history = [];\n\n    protected function record(string $event): void\n    {\n        $this->history[] = $event;\n    }\n\n    public function history(): array\n    {\n        return $this->history;\n    }\n}\n\nfinal class Account\n{\n    use HasHistory;\n\n    private int $points = 0;\n    private Tier $tier = Tier::Standard;\n    private Money $spend;\n\n    public function __construct(public readonly Member $member)\n    {\n        $this->spend = new Money(0);\n    }\n\n    public function purchase(Money $amount): void\n    {\n        $this->points += intdiv($amount->cents, 100) * $this->tier->multiplier();\n        $this->spend = $this->spend->add($amount);\n        $this->record(\"purchase $amount\");\n        $newTier = Tier::forSpend($this->spend);\n        if ($newTier !== $this->tier) {\n            $this->tier = $newTier;\n            $this->record(\"tier -> \" . ucfirst($newTier->value));\n        }\n    }\n\n    public function redeem(int $points): Money\n    {\n        if ($points <= 0 || $points % 100 !== 0) {\n            throw new DomainException('points must be a multiple of 100');\n        }\n        if ($points > $this->points) {\n            throw new DomainException(\"only {$this->points} points available\");\n        }\n        $this->points -= $points;\n        $this->record(\"redeem $points\");\n        return new Money(intdiv($points, 100) * 500);\n    }\n\n    public function summary(): string\n    {\n        return sprintf('%s: %s, spent %s, %d points', $this->member->name, ucfirst($this->tier->value), $this->spend, $this->points);\n    }\n}\n\n$account = new Account(new Member('Nigel', 'nigel@example.com'));\necho $account->member->greeting(), \"\\n\";\ntry {\n    new Member('Nigel', 'nigel.example.com');\n} catch (InvalidArgumentException $e) {\n    echo $e->getMessage(), \"\\n\";\n}\nforeach ([12000, 15000, 80000] as $cents) {\n    $account->purchase(new Money($cents));\n}\necho \"redeemed \", $account->redeem(300), \"\\n\";\n$account->purchase(new Money(20000));\nforeach ([250, 5000] as $p) {\n    try {\n        $account->redeem($p);\n    } catch (DomainException $e) {\n        echo \"redeem $p: \", $e->getMessage(), \"\\n\";\n    }\n}\necho \"history: \", implode(\", \", $account->history()), \"\\n\";\necho $account->summary(), \"\\n\";",
"deeper": "<p>Points: $120 → 120, $150 → 150 (now Silver), $800 → 800 (now Gold, but this purchase earned at Silver rate), −300, then $200 at Gold → 400. Total 1170, the same as Go and Rust. Earning at the tier <em>before</em> the purchase is a business rule, and it's encoded in the order of two lines in <code>purchase</code>.</p>\n<p>The PHP design differs from Go's in useful ways: <code>Tier</code> is a real type (not a string), invalid Members can't exist, and Money can't be modified after creation.</p>",
"terms": [
[
"domain model",
"Classes that represent the concepts and rules of a business."
],
[
"DomainException",
"An SPL exception for violations of business rules."
],
[
"composition",
"An object holding other objects (Account has a Member)."
]
],
"mistakes": [
"Updating the tier before awarding points.",
"Tier as a string field.",
"Mutating Money instead of replacing it."
],
"recap": [
"Value objects: Money, Member.",
"Enum with behaviour: Tier.",
"Trait for history.",
"Entity with invariants: Account."
],
"mac": "<p>On your Mac, add a <code>Tier::Platinum</code> case at $5000 with a 3× multiplier. Notice that every <code>match ($this)</code> without a default now fails until you handle the new case.</p>",
"qs": [
{
"q": "How many points did the $800 purchase earn?",
"w": "Earned at Silver (1×) before the upgrade to Gold.",
"a": "800"
},
{
"q": "Why is Money a readonly class here?",
"w": "Immutability makes sharing safe.",
"o": [
"So a Money value can be shared without anything changing it",
"readonly objects are faster",
"PHP requires it for __toString"
],
"a": 0
},
{
"q": "What does redeem(300) return?",
"w": "3 × $5.00.",
"a": "$15.00"
},
{
"q": "Which exception type fits a broken business rule like \"only N points available\"?",
"w": "An SPL exception for domain logic.",
"o": [
"DomainException",
"TypeError",
"ParseError"
],
"a": 0
},
{
"q": "Why is the email check in Member's constructor rather than in Account?",
"w": "Invariants live with the data.",
"o": [
"Every Member anywhere is guaranteed valid",
"Accounts can't throw exceptions",
"To make it faster"
],
"a": 0
},
{
"q": "What's the Gold threshold in cents?",
"w": "$1000.00.",
"a": "100000"
}
],
"exOut": "520"
}
],
"predict": [
{
"c": "<?php\nclass C { public array $xs = []; }\n$a = new C();\n$b = $a;\n$b->xs[] = 1;\necho count($a->xs), \"\\n\";",
"o": [
"1",
"0"
],
"a": "1",
"why": "Same object."
},
{
"c": "<?php\n$a = ['xs' => []];\n$b = $a;\n$b['xs'][] = 1;\necho count($a['xs']), \"\\n\";",
"o": [
"0",
"1"
],
"a": "0",
"why": "Arrays are copied."
},
{
"c": "<?php\nenum S: int { case Low = 1; case High = 3; }\necho S::from(3)->name, \" \", S::tryFrom(2)?->name ?? \"none\", \"\\n\";",
"o": [
"High none",
"High Low"
],
"a": "High none",
"why": "tryFrom(2) is null; ?-> short-circuits."
},
{
"c": "<?php\nabstract class A { public function who(): string { return static::class; } }\nclass B extends A {}\necho (new B())->who(), \"\\n\";",
"o": [
"B",
"A"
],
"a": "B",
"why": "static::class is the runtime class."
},
{
"c": "<?php\nclass P { public function __construct(public int $n) {} }\n$xs = [new P(1), new P(2)];\nforeach ($xs as $p) { $p->n *= 10; }\necho $xs[0]->n + $xs[1]->n, \"\\n\";",
"o": [
"30",
"3"
],
"a": "30",
"why": "Objects are handles, so the loop changes them."
},
{
"c": "<?php\ninterface I { const RATE = 725; }\nclass T implements I {}\necho T::RATE, \"\\n\";",
"o": [
"725",
"An error"
],
"a": "725",
"why": "Interface constants are inherited."
},
{
"c": "<?php\nfinal readonly class V { public function __construct(public int $x) {} public function with(int $x): self { return new self($x); } }\n$v = new V(1);\n$w = $v->with(2);\necho $v->x, $w->x, \"\\n\";",
"o": [
"12",
"22"
],
"a": "12",
"why": "A new object."
},
{
"c": "<?php\ntrait T { public function hi(): string { return \"T\"; } }\nclass A { use T; public function hi(): string { return \"A\"; } }\necho (new A())->hi(), \"\\n\";",
"o": [
"A",
"T"
],
"a": "A",
"why": "Class methods override trait methods."
},
{
"c": "<?php\nclass Counter { private static int $n = 0; public static function next(): int { return ++self::$n; } }\nCounter::next();\nCounter::next();\necho Counter::next(), \"\\n\";",
"o": [
"3",
"1"
],
"a": "3",
"why": "Static state is shared."
},
{
"c": "<?php\nclass M { public function __toString(): string { return \"M\"; } }\necho strlen(new M() . \"!\"), \"\\n\";",
"o": [
"2",
"1"
],
"a": "2",
"why": "\"M!\"."
}
],
"bugs": [
{
"c": "<?php\nclass Account\n{\n    private int $points = 0;\n\n    public function add(int $p): void\n    {\n        $points = $this->points + $p;\n    }\n\n    public function points(): int\n    {\n        return $this->points;\n    }\n}\n\n$a = new Account();\n$a->add(120);\necho $a->points(), \"\\n\";",
"o": "120",
"tip": "$points without $this-> is a local variable, so the property never changes. Assign $this->points.",
"fix": "<?php\nclass Account\n{\n    private int $points = 0;\n\n    public function add(int $p): void\n    {\n        $this->points = $this->points + $p;\n    }\n\n    public function points(): int\n    {\n        return $this->points;\n    }\n}\n\n$a = new Account();\n$a->add(120);\necho $a->points(), \"\\n\";"
},
{
"c": "<?php\nclass Discount\n{\n    public function __construct(protected string $code) {}\n}\n\nclass PercentOff extends Discount\n{\n    public function __construct(string $code, private int $percent) {}\n\n    public function label(): string\n    {\n        return \"{$this->code} {$this->percent}%\";\n    }\n}\n\necho (new PercentOff('SAVE10', 10))->label(), \"\\n\";",
"o": "SAVE10 10%",
"tip": "PercentOff's constructor never calls parent::__construct, so $code is uninitialised (an Error). Call the parent constructor.",
"fix": "<?php\nclass Discount\n{\n    public function __construct(protected string $code) {}\n}\n\nclass PercentOff extends Discount\n{\n    public function __construct(string $code, private int $percent)\n    {\n        parent::__construct($code);\n    }\n\n    public function label(): string\n    {\n        return \"{$this->code} {$this->percent}%\";\n    }\n}\n\necho (new PercentOff('SAVE10', 10))->label(), \"\\n\";"
},
{
"c": "<?php\nfinal readonly class Money\n{\n    public function __construct(public int $cents) {}\n    public function add(Money $o): self { return new self($this->cents + $o->cents); }\n}\n\n$total = new Money(0);\nforeach ([349, 450] as $c) {\n    $total->add(new Money($c));\n}\necho $total->cents, \"\\n\";",
"o": "799",
"tip": "add returns a new Money, which is thrown away. Reassign the result.",
"fix": "<?php\nfinal readonly class Money\n{\n    public function __construct(public int $cents) {}\n    public function add(Money $o): self { return new self($this->cents + $o->cents); }\n}\n\n$total = new Money(0);\nforeach ([349, 450] as $c) {\n    $total = $total->add(new Money($c));\n}\necho $total->cents, \"\\n\";"
},
{
"c": "<?php\nclass Cart\n{\n    public array $items = [];\n}\n\n$template = new Cart();\n$template->items[] = 'BAG';\n$mine = $template;\n$mine->items[] = 'OATS';\necho count($template->items), \"\\n\";",
"o": "1",
"tip": "$mine = $template shares the object, so the template gained OATS. Clone it.",
"fix": "<?php\nclass Cart\n{\n    public array $items = [];\n}\n\n$template = new Cart();\n$template->items[] = 'BAG';\n$mine = clone $template;\n$mine->items[] = 'OATS';\necho count($template->items), \"\\n\";"
},
{
"c": "<?php\nenum Tier: string\n{\n    case Silver = 'silver';\n    case Gold = 'gold';\n}\n\n$fromDb = 'Gold';\necho Tier::tryFrom($fromDb)?->name ?? 'unknown', \"\\n\";",
"o": "Gold",
"tip": "Backed values are lowercase ('gold'); tryFrom matches values, not names. Look up by the value.",
"fix": "<?php\nenum Tier: string\n{\n    case Silver = 'silver';\n    case Gold = 'gold';\n}\n\n$fromDb = 'gold';\necho Tier::tryFrom($fromDb)?->name ?? 'unknown', \"\\n\";"
},
{
"c": "<?php\nfunction tierFor(int $cents): string\n{\n    return match (true) {\n        $cents >= 25000 => 'Silver',\n        $cents >= 100000 => 'Gold',\n        default => 'Standard',\n    };\n}\n\necho tierFor(127000), \"\\n\";",
"o": "Gold",
"tip": "The first true arm wins, and 127000 >= 25000 is true. Check the higher threshold first.",
"fix": "<?php\nfunction tierFor(int $cents): string\n{\n    return match (true) {\n        $cents >= 100000 => 'Gold',\n        $cents >= 25000 => 'Silver',\n        default => 'Standard',\n    };\n}\n\necho tierFor(127000), \"\\n\";"
},
{
"c": "<?php\ninterface Shape { public function area(): int; }\n\nclass Square implements Shape\n{\n    public function __construct(private int $side) {}\n    public function area(): int { return $this->side * $this->side; }\n}\n\nclass Rect implements Shape\n{\n    public function __construct(private int $w, private int $h) {}\n}\n\necho array_sum(array_map(fn(Shape $s) => $s->area(), [new Square(3), new Rect(2, 5)])), \"\\n\";",
"o": "19",
"tip": "Rect claims to implement Shape but has no area() method: a fatal error. Implement it.",
"fix": "<?php\ninterface Shape { public function area(): int; }\n\nclass Square implements Shape\n{\n    public function __construct(private int $side) {}\n    public function area(): int { return $this->side * $this->side; }\n}\n\nclass Rect implements Shape\n{\n    public function __construct(private int $w, private int $h) {}\n    public function area(): int { return $this->w * $this->h; }\n}\n\necho array_sum(array_map(fn(Shape $s) => $s->area(), [new Square(3), new Rect(2, 5)])), \"\\n\";"
},
{
"c": "<?php\nfinal class Wallet\n{\n    private int $cents = 0;\n\n    public function spend(int $c): void\n    {\n        $this->cents -= $c;\n        if ($this->cents < 0) {\n            throw new DomainException('insufficient funds');\n        }\n    }\n\n    public function balance(): int { return $this->cents; }\n}\n\n$w = new Wallet();\ntry {\n    $w->spend(500);\n} catch (DomainException $e) {\n}\necho $w->balance(), \"\\n\";",
"o": "0",
"tip": "The balance is changed before the check, so a failed spend still leaves it at -500. Check first, then change.",
"fix": "<?php\nfinal class Wallet\n{\n    private int $cents = 0;\n\n    public function spend(int $c): void\n    {\n        if ($c > $this->cents) {\n            throw new DomainException('insufficient funds');\n        }\n        $this->cents -= $c;\n    }\n\n    public function balance(): int { return $this->cents; }\n}\n\n$w = new Wallet();\ntry {\n    $w->spend(500);\n} catch (DomainException $e) {\n}\necho $w->balance(), \"\\n\";"
}
]
});
