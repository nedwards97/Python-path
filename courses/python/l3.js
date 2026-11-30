LEVELS.push({n:3,title:"Intermediate Python",
blurb:"Object-oriented programming, special methods, iterators and generators, decorators, context managers, testing, and setting up real projects with virtual environments and pip.",
lessons:[
{t:"Classes and objects",m:22,
b:`<p>So far, data (variables) and behaviour (functions) have lived separately. A <strong>class</strong> bundles them together into your own custom type. It's a blueprint; each <strong>object</strong> (or <em>instance</em>) made from it is one concrete thing.</p>
<pre>class Product:
    def __init__(self, name, price, qty=0):
        self.name = name
        self.price = price
        self.qty = qty

    def total_value(self):
        return self.price * self.qty</pre>
<ul><li><code>class Product:</code> defines the type. Class names use <code>CapitalizedWords</code>.</li><li><code>__init__</code> is the <strong>initializer</strong>. It runs automatically when you create an object: <code>p = Product("cable", 9.99, 40)</code>.</li><li><code>self</code> is the specific object being worked on. Python passes it in for you: <code>p.total_value()</code> is really <code>Product.total_value(p)</code>.</li><li><code>self.name = name</code> creates an <strong>attribute</strong>, data stored on that object. Each object has its own copy.</li><li>Functions inside a class are called <strong>methods</strong>.</li></ul>
<h3>Why bother?</h3>
<p>When a program has many "things" (products, users, workouts, enemies in a game), each with its own data and actions, classes keep everything about one thing in one place. Instead of passing a dict to ten separate functions, the object carries its own data and knows how to act on it. This style is called <strong>object-oriented programming (OOP)</strong>.</p>
<p>Methods can change an object's attributes (<code>self.qty -= n</code>), and the change sticks, because they're working on the same object.</p>`,
ex:R`class Product:
    def __init__(self, name, price, qty=0):
        self.name = name
        self.price = price
        self.qty = qty

    def total_value(self):
        return round(self.price * self.qty, 2)

    def sell(self, n):
        if n > self.qty:
            raise ValueError(f"only {self.qty} {self.name} in stock")
        self.qty -= n

cable = Product("cable", 9.99, 40)
case = Product("case", 15.0)
cable.sell(5)
print(cable.name, cable.qty, cable.total_value())
print(case.qty, type(cable))
try:
    case.sell(1)
except ValueError as e:
    print("error:", e)`,
task:`<p>Write a class <code>Workout</code>:</p><ul><li><code>__init__(self, name)</code> stores the name and starts an empty list <code>self.sets</code>.</li><li><code>add_set(self, weight, reps)</code> appends a <code>(weight, reps)</code> tuple.</li><li><code>volume(self)</code> returns the total of weight × reps.</li><li><code>best_set(self)</code> returns the tuple with the highest weight × reps, or <code>None</code> if there are no sets.</li></ul>`,
st:R`class Workout:
    pass

w = Workout("Leg day")
w.add_set(225, 5)
w.add_set(245, 3)
print(w.name, w.volume(), w.best_set())
`,
ck:R`W = g["Workout"]
w = W("Push")
assert w.name == "Push" and w.sets == [], "A new Workout should have its name and an empty sets list"
assert w.best_set() is None and w.volume() == 0, "With no sets: volume 0 and best_set None"
w.add_set(135, 10); w.add_set(155, 8); w.add_set(185, 3)
assert w.sets == [(135, 10), (155, 8), (185, 3)], "add_set should append (weight, reps) tuples"
assert w.volume() == 135*10 + 155*8 + 185*3, "volume is the sum of weight * reps"
assert w.best_set() == (135, 10), "best_set should be (135, 10) here (1350 is the most)"
w2 = W("Other")
assert w2.sets == [], "Each Workout needs its own list (create it inside __init__)"`,
h:`In __init__: self.name = name; self.sets = []. best_set: if not self.sets: return None; return max(self.sets, key=lambda s: s[0] * s[1]).`,
s:R`class Workout:
    def __init__(self, name):
        self.name = name
        self.sets = []

    def add_set(self, weight, reps):
        self.sets.append((weight, reps))

    def volume(self):
        return sum(w * r for w, r in self.sets)

    def best_set(self):
        if not self.sets:
            return None
        return max(self.sets, key=lambda s: s[0] * s[1])

w = Workout("Leg day")
w.add_set(225, 5)
w.add_set(245, 3)
print(w.name, w.volume(), w.best_set())`},

{t:"Designing classes: properties and class methods",m:22,
b:`<h3>Class attributes vs instance attributes</h3>
<p>An attribute set on <code>self</code> belongs to one object. An attribute set directly in the class body is shared by <em>all</em> objects: <code>tax_rate = 0.0925</code>. Use class attributes for constants and shared settings. (Never put a mutable list there by mistake: every object would share it.)</p>
<h3>Encapsulation by convention</h3>
<p>Python has no truly private attributes. Instead, a leading underscore, <code>self._balance</code>, means "internal, don't touch from outside". Everyone respects it.</p>
<h3>@property</h3>
<p>A <strong>property</strong> looks like an attribute but runs a method. Use it for computed values (<code>order.total</code> instead of <code>order.total()</code>) and to validate on assignment with a <code>@x.setter</code>. You can start with a plain attribute and switch to a property later without changing any code that uses it.</p>
<h3>@classmethod and @staticmethod</h3>
<ul><li>A <strong>class method</strong> receives the class (<code>cls</code>) instead of an object. Its main use is <em>alternative constructors</em>: <code>Product.from_csv("cable,9.99,40")</code>.</li><li>A <strong>static method</strong> receives neither. It's a plain function that lives in the class because it belongs there logically.</li></ul>
<h3>__repr__</h3>
<p>Define <code>__repr__</code> to control how an object displays when printed in a list or in the debugger. Without it you get unhelpful text like <code>&lt;Product object at 0x10a3&gt;</code>. Much more on these "dunder" methods two lessons from now.</p>`,
ex:R`class Product:
    tax_rate = 0.0925                       # shared by all products

    def __init__(self, name, price):
        self.name = name
        self.price = price                  # goes through the setter below

    @property
    def price(self):
        return self._price

    @price.setter
    def price(self, value):
        if value < 0:
            raise ValueError("price can't be negative")
        self._price = value

    @property
    def price_with_tax(self):
        return round(self.price * (1 + Product.tax_rate), 2)

    @classmethod
    def from_csv(cls, line):
        name, price = line.split(",")
        return cls(name.strip(), float(price))

    @staticmethod
    def is_valid_sku(sku):
        return sku.startswith("SKU-") and sku[4:].isdigit()

    def __repr__(self):
        return f"Product({self.name!r}, {self.price})"

p = Product.from_csv("charger, 24.50")
print(p, p.price_with_tax)
print([p, Product("cable", 9.99)])
print(Product.is_valid_sku("SKU-0042"))
try:
    p.price = -5
except ValueError as e:
    print("blocked:", e)`,
task:`<p>Write a class <code>Account</code> for a store gift card:</p><ul><li><code>__init__(self, owner, balance=0)</code>. Store the balance in <code>self._balance</code>.</li><li>A read-only <code>balance</code> property (no setter).</li><li><code>deposit(amount)</code> and <code>spend(amount)</code>: both raise <code>ValueError</code> for amounts ≤ 0; <code>spend</code> also raises <code>ValueError</code> if the amount is more than the balance.</li><li>A class attribute <code>count</code> that tracks how many accounts have been created (increase it in <code>__init__</code> using <code>Account.count</code>).</li><li>A class method <code>from_string(text)</code> that builds an account from <code>"Ana:25.5"</code>.</li><li><code>__repr__</code> returning <code>Account('Ana', 25.5)</code>.</li></ul>`,
st:R`class Account:
    pass
`,
ck:R`A = g["Account"]
start = A.count if hasattr(A, "count") else None
assert start is not None, "Add a class attribute count"
a = A("Ana", 25.5)
assert A.count == start + 1, "count should go up by one per account"
assert a.balance == 25.5, "balance property should return the balance"
try:
    a.balance = 100; raise AssertionError("balance should be read-only (no setter)")
except AttributeError: pass
a.deposit(10); a.spend(5.5)
assert a.balance == 30, "After deposit(10) and spend(5.5), balance should be 30"
for bad in (lambda: a.deposit(0), lambda: a.spend(-1), lambda: a.spend(1000)):
    try:
        bad(); raise AssertionError("Invalid deposits or spends should raise ValueError")
    except ValueError: pass
b = A.from_string("Ben:12.25")
assert isinstance(b, A) and b.owner == "Ben" and b.balance == 12.25, "from_string('Ben:12.25') should build an account"
assert repr(A("Ana", 25.5)) == "Account('Ana', 25.5)", "repr should look like Account('Ana', 25.5)"`,
h:`count = 0 in the class body, then Account.count += 1 in __init__. Property: @property def balance(self): return self._balance. from_string: owner, amt = text.split(":"); return cls(owner, float(amt)).`,
s:R`class Account:
    count = 0

    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance
        Account.count += 1

    @property
    def balance(self):
        return self._balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self._balance += amount

    def spend(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        if amount > self._balance:
            raise ValueError("insufficient balance")
        self._balance -= amount

    @classmethod
    def from_string(cls, text):
        owner, amount = text.split(":")
        return cls(owner, float(amount))

    def __repr__(self):
        return f"Account({self.owner!r}, {self._balance})"`},

{t:"Inheritance and composition",m:22,
b:`<h3>Inheritance: "is a"</h3>
<p>A class can <strong>inherit</strong> from another, getting all its attributes and methods, then add or change some. <code>class Employee(Person):</code> means an Employee <em>is a</em> Person with extras.</p>
<ul><li><strong>Override</strong> a method by defining one with the same name in the child class.</li><li><code>super().__init__(...)</code> calls the parent's version, so you extend it instead of rewriting it.</li><li><code>isinstance(x, Person)</code> is True for Persons <em>and</em> anything that inherits from Person.</li><li>Every class ultimately inherits from <code>object</code>.</li></ul>
<h3>Polymorphism</h3>
<p>Different classes can share a method name, so code can treat them the same way: loop over a list of shapes and call <code>.area()</code> on each without caring which shape it is. Python also has <strong>duck typing</strong>: "if it walks like a duck and quacks like a duck, it's a duck". Any object with an <code>area()</code> method works, inheritance or not.</p>
<h3>Abstract base classes</h3>
<p><code>from abc import ABC, abstractmethod</code> lets you define a parent that can't be created directly and <em>forces</em> children to implement certain methods. Useful for defining a contract, like "every payment method must have <code>charge()</code>".</p>
<h3>Composition: "has a"</h3>
<p>Often better than inheritance: build objects out of other objects. A <code>Car</code> <em>has an</em> <code>Engine</code>; it isn't one. The rule of thumb professionals use is <strong>"favour composition over inheritance"</strong>. Deep inheritance trees become rigid and confusing; composed objects stay flexible. Use inheritance when there is a genuine "is a" relationship and shared behaviour.</p>`,
ex:R`from abc import ABC, abstractmethod

class Payment(ABC):
    def __init__(self, amount):
        self.amount = amount

    @abstractmethod
    def fee(self):
        ...

    def total(self):
        return round(self.amount + self.fee(), 2)

class Cash(Payment):
    def fee(self):
        return 0

class Card(Payment):
    def __init__(self, amount, last4):
        super().__init__(amount)
        self.last4 = last4
    def fee(self):
        return self.amount * 0.029 + 0.30

for p in [Cash(20), Card(20, "4417")]:
    print(type(p).__name__, p.total(), isinstance(p, Payment))

try:
    Payment(5)
except TypeError as e:
    print("can't create:", e)

class Engine:                 # composition
    def start(self):
        return "vroom"
class Car:
    def __init__(self):
        self.engine = Engine()
    def drive(self):
        return self.engine.start() + ", driving"
print(Car().drive())`,
task:`<ol><li>Write an abstract class <code>Shape</code> with an abstract method <code>area()</code> and a normal method <code>describe()</code> returning e.g. <code>"Rectangle with area 12.0"</code> (use <code>type(self).__name__</code>, and round the area to 2 decimals).</li><li>Write <code>Rectangle(w, h)</code>, <code>Square(side)</code> (which inherits from Rectangle and calls <code>super().__init__</code>), and <code>Circle(r)</code> (use <code>math.pi</code>).</li><li>Write <code>total_area(shapes)</code> returning the sum of all areas rounded to 2 decimals.</li></ol>`,
st:R`import math
from abc import ABC, abstractmethod
`,
ck:R`S = g["Shape"]; Rc = g["Rectangle"]; Sq = g["Square"]; C = g["Circle"]; ta = g["total_area"]
try:
    S(); raise AssertionError("Shape should be abstract (can't be created)")
except TypeError: pass
assert Rc(3, 4).area() == 12, "Rectangle(3, 4).area() should be 12"
sq = Sq(5)
assert sq.area() == 25 and isinstance(sq, Rc), "Square(5) should have area 25 and be a Rectangle"
assert sq.describe() == "Square with area 25", "Square(5).describe() should be 'Square with area 25'"
assert C(1).describe() == "Circle with area 3.14", "Circle(1).describe() should be 'Circle with area 3.14'"
assert ta([Rc(2, 3), Sq(2), C(2)]) == 22.57, "total_area([Rectangle(2,3), Square(2), Circle(2)]) should be 22.57"
assert "super()" in src, "Square should call super().__init__"`,
h:`class Square(Rectangle): def __init__(self, side): super().__init__(side, side). describe: return f"{type(self).__name__} with area {round(self.area(), 2)}".`,
s:R`import math
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        ...

    def describe(self):
        return f"{type(self).__name__} with area {round(self.area(), 2)}"

class Rectangle(Shape):
    def __init__(self, w, h):
        self.w, self.h = w, h
    def area(self):
        return self.w * self.h

class Square(Rectangle):
    def __init__(self, side):
        super().__init__(side, side)

class Circle(Shape):
    def __init__(self, r):
        self.r = r
    def area(self):
        return math.pi * self.r ** 2

def total_area(shapes):
    return round(sum(s.area() for s in shapes), 2)

print(Square(5).describe(), total_area([Rectangle(2, 3), Square(2), Circle(2)]))`},

{t:"Special (dunder) methods",m:22,
b:`<p>Methods with double underscores on both sides, like <code>__init__</code>, are called <strong>dunder</strong> (double-underscore) or <strong>magic</strong> methods. Python calls them automatically when you use built-in syntax. They let your objects behave like built-in types.</p>
<table>
<tr><th>You write</th><th>Python calls</th></tr>
<tr><td><code>str(x)</code>, <code>print(x)</code></td><td><code>x.__str__()</code>: friendly text for users</td></tr>
<tr><td><code>repr(x)</code>, the debugger</td><td><code>x.__repr__()</code>: unambiguous text for developers</td></tr>
<tr><td><code>x == y</code></td><td><code>x.__eq__(y)</code></td></tr>
<tr><td><code>x &lt; y</code>, <code>sorted()</code></td><td><code>x.__lt__(y)</code></td></tr>
<tr><td><code>x + y</code>, <code>x * 3</code></td><td><code>x.__add__(y)</code>, <code>x.__mul__(3)</code></td></tr>
<tr><td><code>len(x)</code></td><td><code>x.__len__()</code></td></tr>
<tr><td><code>x[i]</code></td><td><code>x.__getitem__(i)</code></td></tr>
<tr><td><code>item in x</code></td><td><code>x.__contains__(item)</code></td></tr>
<tr><td><code>for a in x</code></td><td><code>x.__iter__()</code> (next lesson)</td></tr>
<tr><td><code>if x:</code></td><td><code>x.__bool__()</code>, or <code>__len__</code></td></tr>
<tr><td><code>hash(x)</code>, dict keys</td><td><code>x.__hash__()</code></td></tr>
</table>
<p>Return <code>NotImplemented</code> from a comparison or math method when the other object is a type you don't support, so Python can try the other side or raise a clean TypeError.</p>
<p><code>functools.total_ordering</code> fills in <code>&lt;=</code>, <code>&gt;</code> and <code>&gt;=</code> if you define <code>__eq__</code> and <code>__lt__</code>. If you define <code>__eq__</code>, Python removes the default hashing, so define <code>__hash__</code> too if objects should work in sets or as dict keys.</p>
<p>This system is called the <strong>Python data model</strong>, and it's why Python code reads so naturally: everything uses the same small set of protocols.</p>`,
ex:R`class Money:
    def __init__(self, cents):
        self.cents = cents
    def __repr__(self):
        return f"Money({self.cents})"
    def __str__(self):
        return f"${"$"}{self.cents / 100:.2f}"
    def __add__(self, other):
        if not isinstance(other, Money):
            return NotImplemented
        return Money(self.cents + other.cents)
    def __eq__(self, other):
        return isinstance(other, Money) and self.cents == other.cents
    def __lt__(self, other):
        return self.cents < other.cents
    def __hash__(self):
        return hash(self.cents)
    def __bool__(self):
        return self.cents != 0

a, b = Money(1999), Money(501)
print(a + b, repr(a + b))
print(a == Money(1999), sorted([a, b]), bool(Money(0)))
print({Money(5), Money(5)})`,
task:`<p>Write a class <code>Vector</code> for 2-D vectors with:</p><ul><li><code>__init__(self, x, y)</code></li><li><code>__repr__</code> → <code>Vector(1, 2)</code></li><li><code>__add__</code> and <code>__sub__</code> with another Vector</li><li><code>__mul__</code> by a number (scaling): <code>Vector(1, 2) * 3</code> → <code>Vector(3, 6)</code></li><li><code>__eq__</code></li><li><code>__abs__</code> → the length, <code>math.hypot(x, y)</code></li><li><code>__iter__</code> so <code>x, y = v</code> works (hint: <code>return iter((self.x, self.y))</code>)</li></ul>`,
st:R`import math

class Vector:
    pass
`,
ck:R`V = g["Vector"]
a, b = V(1, 2), V(3, 4)
assert repr(a) == "Vector(1, 2)", "repr(Vector(1, 2)) should be 'Vector(1, 2)'"
assert a + b == V(4, 6) and b - a == V(2, 2), "+ and - should work component by component"
assert a * 3 == V(3, 6), "Vector(1, 2) * 3 should be Vector(3, 6)"
assert abs(b) == 5.0, "abs(Vector(3, 4)) should be 5.0"
assert a != b and a == V(1, 2), "== should compare x and y"
x, y = b
assert (x, y) == (3, 4), "x, y = Vector(3, 4) should unpack"`,
h:`def __add__(self, o): return Vector(self.x + o.x, self.y + o.y). __eq__: return isinstance(o, Vector) and (self.x, self.y) == (o.x, o.y).`,
s:R`import math

class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __repr__(self):
        return f"Vector({self.x}, {self.y})"
    def __add__(self, o):
        return Vector(self.x + o.x, self.y + o.y)
    def __sub__(self, o):
        return Vector(self.x - o.x, self.y - o.y)
    def __mul__(self, k):
        return Vector(self.x * k, self.y * k)
    def __eq__(self, o):
        return isinstance(o, Vector) and (self.x, self.y) == (o.x, o.y)
    def __abs__(self):
        return math.hypot(self.x, self.y)
    def __iter__(self):
        return iter((self.x, self.y))

print(Vector(1, 2) + Vector(3, 4), abs(Vector(3, 4)))`},

{t:"Iterators and generators",m:22,
b:`<h3>How for loops really work</h3>
<p><code>for x in thing:</code> calls <code>iter(thing)</code> to get an <strong>iterator</strong>, then calls <code>next()</code> on it repeatedly until it raises <code>StopIteration</code>. That's the <strong>iterator protocol</strong>. Anything that supports it (lists, strings, dicts, files, ranges) is <strong>iterable</strong>.</p>
<h3>Generators</h3>
<p>Writing iterator classes by hand is tedious. A <strong>generator function</strong> is the shortcut: any function containing <code>yield</code>. Calling it doesn't run the body; it returns a generator. Each <code>next()</code> runs until the next <code>yield</code>, hands out that value, and <em>pauses</em>, keeping all its local variables, until it's asked again.</p>
<h3>Why it matters: laziness</h3>
<p>Generators produce values one at a time, <em>on demand</em>. A list of a billion numbers would need gigabytes; a generator of a billion numbers takes almost no memory. You can even write infinite generators (<code>while True: yield ...</code>) and just take what you need. Reading a giant log file line by line is the same idea.</p>
<ul><li><strong>Generator expressions:</strong> <code>(x * x for x in nums)</code> are lazy comprehensions.</li><li>A generator can only be consumed <strong>once</strong>. Loop over it again and it's empty.</li><li><code>yield from other</code> passes along everything from another iterable.</li></ul>
<h3>itertools</h3>
<p>The standard library's toolbox for iterators: <code>count</code>, <code>cycle</code>, <code>islice</code> (take the first n from anything), <code>chain</code>, <code>takewhile</code>, <code>accumulate</code>, <code>groupby</code>, <code>permutations</code>, <code>combinations</code>, <code>product</code>. Level 5 covers it in depth.</p>`,
ex:R`nums = [10, 20]
it = iter(nums)
print(next(it), next(it))
try:
    next(it)
except StopIteration:
    print("exhausted")

def countdown(n):
    print("(starting)")
    while n > 0:
        yield n
        n -= 1

gen = countdown(3)
print("created, nothing has run yet")
for x in gen:
    print(x)
print(list(gen))            # empty: generators run once

def evens():
    n = 0
    while True:             # infinite, but lazy
        yield n
        n += 2

from itertools import islice
print(list(islice(evens(), 5)))
print(sum(x * x for x in range(100_000)))   # no 100,000-item list is built`,
task:`<ol><li>Write a generator <code>fib()</code> that yields Fibonacci numbers forever: 0, 1, 1, 2, 3, 5, ...</li><li>Write a generator <code>chunks(items, size)</code> that yields consecutive lists of <code>size</code> items (the last may be shorter): <code>chunks([1,2,3,4,5], 2)</code> → [1, 2], [3, 4], [5].</li><li>Write <code>first_over(gen, limit)</code> that returns the first value from any iterable greater than <code>limit</code>, or <code>None</code>.</li></ol><p>All three must use <code>yield</code> or iterate lazily. <code>first_over(fib(), 1000)</code> has to work even though fib never ends.</p>`,
st:``,
ck:R`import types
from itertools import islice
fib = g["fib"]; ch = g["chunks"]; fo = g["first_over"]
assert isinstance(fib(), types.GeneratorType), "fib should be a generator function (use yield)"
assert list(islice(fib(), 10)) == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34], "fib should yield 0, 1, 1, 2, 3, 5, ..."
assert isinstance(ch([1], 1), types.GeneratorType), "chunks should use yield"
assert list(ch([1, 2, 3, 4, 5], 2)) == [[1, 2], [3, 4], [5]], "chunks([1,2,3,4,5], 2) should give [1,2], [3,4], [5]"
assert list(ch([], 3)) == [], "chunks of an empty list yields nothing"
assert fo(fib(), 1000) == 1597, "first_over(fib(), 1000) should be 1597"
assert fo([1, 2, 3], 10) is None, "first_over should return None if nothing qualifies"`,
h:`fib: a, b = 0, 1; while True: yield a; a, b = b, a + b. chunks: for i in range(0, len(items), size): yield items[i:i + size]. first_over: loop and return the first match.`,
s:R`def fib():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

def chunks(items, size):
    for i in range(0, len(items), size):
        yield items[i:i + size]

def first_over(gen, limit):
    for x in gen:
        if x > limit:
            return x
    return None

print(first_over(fib(), 1000), list(chunks([1, 2, 3, 4, 5], 2)))`},

{t:"Decorators",m:25,
b:`<p>A <strong>decorator</strong> wraps a function to add behaviour (timing, logging, caching, permission checks) without changing the function's own code. You've already used <code>@property</code> and <code>@lru_cache</code>. Now you'll build your own. It rests on three ideas you already know:</p>
<ol><li><strong>Functions are objects:</strong> you can pass them around and return them.</li><li><strong>Functions can be defined inside functions.</strong></li><li><strong>Closures:</strong> an inner function remembers the variables of the function it was created in, even after that outer function has returned.</li></ol>
<pre>def shout(func):
    def wrapper(*args, **kwargs):
        result = func(*args, **kwargs)
        return result.upper()
    return wrapper

@shout
def greet(name):
    return f"hi {name}"</pre>
<p><code>@shout</code> above a definition is exactly the same as writing <code>greet = shout(greet)</code> afterwards. The name <code>greet</code> now points to <code>wrapper</code>, which calls the original and changes its result.</p>
<ul><li><code>*args, **kwargs</code> let the wrapper accept and pass on any arguments, so it works on any function.</li><li><code>@functools.wraps(func)</code> on the wrapper copies the original's name and docstring over. Always use it; without it, debugging shows "wrapper" everywhere.</li><li><strong>Decorators with arguments</strong> like <code>@retry(times=3)</code> need one more layer: a function that takes the arguments and <em>returns</em> a decorator.</li><li>Stacking <code>@a</code> over <code>@b</code> applies b first, then a.</li></ul>
<p>Web frameworks are built on this: in FastAPI, <code>@app.get("/users")</code> registers a function as the handler for a web address. You'll build a mini version in Level 6.</p>`,
ex:R`import functools, time

def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        ms = (time.perf_counter() - start) * 1000
        print(f"{func.__name__} took {ms:.2f} ms")
        return result
    return wrapper

def repeat(times):                 # decorator WITH arguments
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            return [func(*args, **kwargs) for _ in range(times)]
        return wrapper
    return decorator

@timer
def slow_sum(n):
    """Add up 0..n-1 with a loop."""
    total = 0
    for i in range(n):
        total += i
    return total

@repeat(3)
def roll():
    return "rolled"

print(slow_sum(100000))
print(roll(), slow_sum.__name__, slow_sum.__doc__)`,
task:`<ol><li>Write a decorator <code>count_calls</code> that counts how many times the decorated function is called, stored as an attribute <code>wrapper.calls</code> (start it at 0). Use <code>functools.wraps</code>.</li><li>Write <code>require_positive</code>, a decorator that raises <code>ValueError</code> if <strong>any</strong> positional argument that is a number is ≤ 0, before calling the function.</li></ol>`,
st:R`import functools

def count_calls(func):
    pass

def require_positive(func):
    pass

@count_calls
def hello():
    return "hi"

hello(); hello()
print(hello.calls)
`,
ck:R`cc = g["count_calls"]; rp = g["require_positive"]
@cc
def add(a, b):
    "adds"
    return a + b
assert add.calls == 0, "calls should start at 0"
assert add(2, 3) == 5 and add(1, 1) == 2 and add.calls == 2, "The wrapper must return the result and count calls"
assert add.__name__ == "add" and add.__doc__ == "adds", "Use functools.wraps so the name and docstring are kept"
@rp
def area(w, h):
    return w * h
assert area(2, 3) == 6, "require_positive should allow positive numbers"
for bad in ((0, 3), (2, -1)):
    try:
        area(*bad); raise AssertionError(f"area{bad} should raise ValueError")
    except ValueError: pass
@rp
def label(name, n):
    return f"{name}{n}"
assert label("x", 2) == "x2", "Non-number arguments should be ignored"`,
h:`count_calls: define wrapper that does wrapper.calls += 1 then returns func(*args, **kwargs). After defining it: wrapper.calls = 0; return wrapper. require_positive: loop over args, check isinstance(a, (int, float)) and a <= 0.`,
s:R`import functools

def count_calls(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper

def require_positive(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        for a in args:
            if isinstance(a, (int, float)) and a <= 0:
                raise ValueError(f"{func.__name__} needs positive numbers, got {a}")
        return func(*args, **kwargs)
    return wrapper

@count_calls
def hello():
    return "hi"

hello(); hello()
print(hello.calls)`},

{t:"Context managers",m:18,
b:`<p>You've used <code>with open(...) as f:</code>. The <code>with</code> statement guarantees that setup and cleanup happen in pairs: the file is closed even if an exception occurs in the middle. Anything that needs "do X, then always undo X" fits this pattern: files, database connections and transactions, locks, timers, temporarily changing a setting.</p>
<h3>Writing one as a class</h3>
<ul><li><code>__enter__(self)</code> runs at the start. Whatever it returns is bound to the name after <code>as</code>.</li><li><code>__exit__(self, exc_type, exc, tb)</code> runs at the end, always. If an exception happened, its details are passed in; otherwise all three are <code>None</code>. Return <code>True</code> to swallow the exception (rarely right), or a falsy value to let it continue.</li></ul>
<h3>Writing one as a generator</h3>
<p><code>@contextlib.contextmanager</code> is the shortcut: write setup code, <code>yield</code> once, then cleanup code. Put the yield inside <code>try/finally</code> so cleanup runs even on errors.</p>
<p><code>contextlib.AbstractContextManager</code> is an abstract base class you can inherit from: it supplies a default <code>__enter__</code> that returns self, so you only write <code>__exit__</code>. A context manager whose cleanup itself fails, or that forgets to release a resource on one code path, causes <strong>resource leaks</strong> (open files, database connections), which is exactly what <code>with</code> exists to prevent.</p>
<h3>Useful built-ins</h3>
<p><code>contextlib.suppress(FileNotFoundError)</code> ignores one specific exception; <code>contextlib.redirect_stdout</code> captures prints; and <code>with a, b:</code> opens several at once.</p>`,
ex:R`import time
from contextlib import contextmanager, suppress

class Timer:
    def __enter__(self):
        self.start = time.perf_counter()
        return self
    def __exit__(self, exc_type, exc, tb):
        self.ms = (time.perf_counter() - self.start) * 1000
        print(f"block took {self.ms:.1f} ms")
        return False            # don't hide errors

with Timer() as t:
    sum(range(200000))

@contextmanager
def section(title):
    print(f"--- {title} ---")
    try:
        yield
    finally:
        print(f"--- end {title} ---")

with section("report"):
    print("inside")

with suppress(ZeroDivisionError):
    1 / 0
print("carried on")`,
task:`<p>Write a context manager class <code>Transaction</code> that simulates a database transaction on a dict:</p><ul><li><code>Transaction(data)</code> stores the dict.</li><li><code>__enter__</code> saves a <strong>copy</strong> of the dict (<code>dict(self.data)</code>) and returns the original dict for editing.</li><li><code>__exit__</code>: if an exception happened, restore the dict to the saved copy (use <code>.clear()</code> then <code>.update()</code> so it's the same object). Either way, don't swallow the exception.</li></ul><p>Then write a <code>@contextmanager</code> function <code>tag(name)</code> that prints <code>&lt;name&gt;</code> before the block and <code>&lt;/name&gt;</code> after, even if the block raises.</p>`,
st:R`from contextlib import contextmanager

class Transaction:
    pass

@contextmanager
def tag(name):
    pass

stock = {"cable": 10}
with Transaction(stock) as s:
    s["cable"] -= 3
print(stock)
`,
ck:R`import io, contextlib
T = g["Transaction"]; tg = g["tag"]
d = {"a": 1}
with T(d) as x:
    assert x is d, "__enter__ should return the original dict"
    x["a"] = 5
assert d == {"a": 5}, "Changes should stay when there's no error"
try:
    with T(d) as x:
        x["a"] = 99; x["b"] = 2
        raise KeyError("boom")
except KeyError: pass
else: raise AssertionError("The exception should not be swallowed")
assert d == {"a": 5}, "After an error, the dict should be restored"
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    try:
        with tg("b"):
            print("x"); raise ValueError
    except ValueError: pass
assert buf.getvalue().split() == ["<b>", "x", "</b>"], "tag should print <b>, the block, then </b>, even on error"`,
h:`__exit__(self, exc_type, exc, tb): if exc_type is not None: self.data.clear(); self.data.update(self.saved). return False. tag: print open; try: yield; finally: print close.`,
s:R`from contextlib import contextmanager

class Transaction:
    def __init__(self, data):
        self.data = data
    def __enter__(self):
        self.saved = dict(self.data)
        return self.data
    def __exit__(self, exc_type, exc, tb):
        if exc_type is not None:
            self.data.clear()
            self.data.update(self.saved)
        return False

@contextmanager
def tag(name):
    print(f"<{name}>")
    try:
        yield
    finally:
        print(f"</{name}>")

stock = {"cable": 10}
with Transaction(stock) as s:
    s["cable"] -= 3
print(stock)`},

{t:"Testing your code",m:25,
b:`<p>Professional code is <strong>tested</strong> by more code. Tests are small programs that call your functions with known inputs and check the outputs. They catch bugs early, let you change code without fear (if tests still pass, you didn't break anything), and document how the code is meant to behave.</p>
<h3>Kinds of tests</h3>
<ul><li><strong>Unit tests</strong> check one small piece (a function or class) in isolation. Most of your tests.</li><li><strong>Integration tests</strong> check that pieces work together (your code plus a database).</li><li><strong>End-to-end tests</strong> drive the whole app like a user would.</li></ul>
<h3>What to test</h3>
<p>The normal case, the <strong>edge cases</strong> (empty, zero, one item, maximum, negative), and the <strong>error cases</strong> (does it raise the right exception?). A good test name says what it checks: <code>test_discount_never_goes_below_zero</code>.</p>
<h3>pytest (the standard)</h3>
<p>On your Mac you'll use <strong>pytest</strong>: write functions whose names start with <code>test_</code> in files named <code>test_*.py</code>, use plain <code>assert</code>, and run <code>pytest</code>. It finds and runs everything, and shows exactly what failed. <code>with pytest.raises(ValueError):</code> checks that an error is raised.</p>
<h3>unittest (built in)</h3>
<p>Python's standard library includes <code>unittest</code>, which uses test classes. It runs on this page, as in the example.</p>
<h3>Test-driven development (TDD)</h3>
<p>Write a failing test first, then write just enough code to pass it, then tidy up. Red → green → refactor. It forces you to decide what "correct" means before you write code.</p>`,
ex:R`import unittest, sys

def discount(price, percent):
    if not 0 <= percent <= 100:
        raise ValueError("percent must be 0-100")
    return round(price * (1 - percent / 100), 2)

class TestDiscount(unittest.TestCase):
    def test_normal(self):
        self.assertEqual(discount(100, 25), 75)
    def test_zero_percent(self):
        self.assertEqual(discount(19.99, 0), 19.99)
    def test_full_discount(self):
        self.assertEqual(discount(50, 100), 0)
    def test_invalid_percent_raises(self):
        with self.assertRaises(ValueError):
            discount(10, 150)

suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestDiscount)
unittest.TextTestRunner(stream=sys.stdout, verbosity=2).run(suite)`,
task:`<p>This time <strong>you write the tests</strong>. Write a function <code>run_tests(is_valid_password)</code> that receives a password-checking function and uses <code>assert</code> statements to test it thoroughly. The rules: at least 8 characters, at least one digit, at least one uppercase letter, and no spaces.</p><p>The checker will run your tests against a correct checker (they must all pass) and against <strong>four broken checkers</strong>, each missing one rule (your tests must catch every one).</p>`,
st:R`def run_tests(is_valid_password):
    assert is_valid_password("Strong123") is True
    # add assertions that would catch a checker missing each rule

# A correct version to try your tests on:
def good(pw):
    return len(pw) >= 8 and any(c.isdigit() for c in pw) and any(c.isupper() for c in pw) and " " not in pw

run_tests(good)
print("all tests passed")
`,
ck:R`rt = g["run_tests"]
def good(pw):
    return len(pw) >= 8 and any(c.isdigit() for c in pw) and any(c.isupper() for c in pw) and " " not in pw
rt(good)
broken = {
    "length": lambda pw: any(c.isdigit() for c in pw) and any(c.isupper() for c in pw) and " " not in pw,
    "digit": lambda pw: len(pw) >= 8 and any(c.isupper() for c in pw) and " " not in pw,
    "uppercase": lambda pw: len(pw) >= 8 and any(c.isdigit() for c in pw) and " " not in pw,
    "spaces": lambda pw: len(pw) >= 8 and any(c.isdigit() for c in pw) and any(c.isupper() for c in pw),
}
for rule, f in broken.items():
    try:
        rt(f)
    except AssertionError:
        continue
    raise AssertionError(f"Your tests didn't catch a checker that ignores the {rule} rule")`,
h:`For each rule, add a password that breaks ONLY that rule and assert it's False: "Short1A" (7 chars), "NoDigitsHere", "lowercase123", "Has Space1".`,
s:R`def run_tests(is_valid_password):
    assert is_valid_password("Strong123") is True
    assert is_valid_password("Abcdefg1") is True       # exactly 8 is fine
    assert is_valid_password("Short1A") is False       # 7 characters
    assert is_valid_password("NoDigitsHere") is False
    assert is_valid_password("lowercase123") is False
    assert is_valid_password("Has Space1") is False

def good(pw):
    return len(pw) >= 8 and any(c.isdigit() for c in pw) and any(c.isupper() for c in pw) and " " not in pw

run_tests(good)
print("all tests passed")`,
mac:`<ol><li>In your project folder run <code>python3 -m pip install pytest</code> (after the next lesson, do this inside a virtual environment).</li><li>Put <code>discount</code> in <code>pricing.py</code> and create <code>test_pricing.py</code> with <code>from pricing import discount</code> and a few <code>def test_...():</code> functions using plain <code>assert</code>.</li><li>Run <code>pytest -v</code>. Break the function on purpose and watch the tests catch it.</li></ol>`},

{t:"Virtual environments, pip and project structure",m:20,
b:`<p>Real projects depend on outside libraries: requests, pandas, FastAPI, thousands more. They're published on <strong>PyPI</strong> (the Python Package Index) and installed with <strong>pip</strong>. But projects need different versions of the same library, so each project gets its own isolated set of packages in a <strong>virtual environment</strong> (venv).</p>
<h3>The everyday workflow</h3>
<pre>cd ~/python-path/my-project
python3 -m venv .venv            # create the environment (once)
source .venv/bin/activate        # turn it on (each new terminal)
python -m pip install requests   # install into THIS project only
python -m pip freeze > requirements.txt   # record exact versions
deactivate                       # turn it off</pre>
<p>When activated, your prompt shows <code>(.venv)</code> and <code>python</code> means the project's Python. Anyone else can recreate your setup with <code>pip install -r requirements.txt</code>. Never commit the <code>.venv</code> folder itself to Git; it's rebuilt from requirements.txt.</p>
<h3>A standard project layout</h3>
<pre>my-project/
├── .venv/              # not shared
├── src/my_project/
│   ├── __init__.py
│   ├── models.py
│   └── services.py
├── tests/
│   └── test_models.py
├── pyproject.toml      # project name, version, dependencies, tool settings
├── requirements.txt
├── README.md
└── .gitignore</pre>
<h3>Modern tools</h3>
<p><strong>pyproject.toml</strong> is the standard config file for Python projects (Level 5 covers packaging). <strong>uv</strong> is a newer, extremely fast tool that replaces venv + pip with commands like <code>uv init</code>, <code>uv add requests</code> and <code>uv run main.py</code>; many teams now use it. Learn the venv/pip basics first, since everything else is built on them.</p>
<p>VS Code detects your venv: press <code>⌘ + Shift + P</code>, choose "Python: Select Interpreter", and pick the one in <code>.venv</code>.</p>`,
mac:`<ol><li>Create <code>~/python-path/weather</code>, then <code>cd</code> into it.</li><li>Create and activate a venv as shown above, and confirm with <code>which python</code> (the path should end in <code>.venv/bin/python</code>).</li><li><code>python -m pip install requests rich</code></li><li>Make <code>main.py</code>: <code>from rich import print</code> then <code>print("[bold green]venv works![/bold green]")</code>, and run it.</li><li>Run <code>pip freeze &gt; requirements.txt</code> and look inside.</li><li>Create <code>.gitignore</code> containing <code>.venv/</code> and <code>__pycache__/</code>.</li></ol>`},

{t:"Level project: store inventory system",m:45,project:true,
b:`<p>This project models something you know from work: a store's inventory. It combines classes, properties, dunder methods, exceptions, generators and tests: everything from this level in one small, well-designed system.</p>
<p>Design first. There are two kinds of object: a <code>Product</code> (one item type) and an <code>Inventory</code> (the collection, composed of Products). Notice this is composition: an Inventory <em>has</em> Products.</p>`,
task:`<p>Build:</p>
<ol>
<li><code>class OutOfStock(Exception)</code>, your own exception type (an empty class body, <code>pass</code>, is fine).</li>
<li><code>Product(sku, name, price, qty=0, reorder_at=5)</code> with a <code>value</code> property (price × qty, rounded to 2), <code>needs_reorder</code> property (qty ≤ reorder_at), and <code>__repr__</code> → <code>Product('A1', 'cable', qty=4)</code>.</li>
<li><code>Inventory()</code> with:
<ul><li><code>add(product)</code>: raises <code>ValueError</code> if that sku already exists</li>
<li><code>receive(sku, n)</code>: adds stock; unknown sku → <code>KeyError</code></li>
<li><code>sell(sku, n)</code>: removes stock, raises <code>OutOfStock</code> if not enough; returns the sale total (price × n, rounded to 2)</li>
<li><code>__len__</code> (number of products), <code>__contains__</code> (by sku), and <code>__iter__</code> (iterate over products)</li>
<li><code>reorder_list()</code>: a <strong>generator</strong> yielding products that need reordering, in the order they were added</li>
<li><code>total_value</code> property: the sum of all product values, rounded to 2</li></ul></li>
</ol>`,
st:R`class OutOfStock(Exception):
    pass

class Product:
    pass

class Inventory:
    pass

inv = Inventory()
inv.add(Product("A1", "cable", 9.99, 4))
inv.add(Product("B2", "charger", 24.5, 20))
print(len(inv), "A1" in inv, list(inv.reorder_list()))
`,
ck:R`import types
P = g["Product"]; I = g["Inventory"]; OOS = g["OutOfStock"]
assert issubclass(OOS, Exception), "OutOfStock should inherit from Exception"
p = P("A1", "cable", 9.99, 4)
assert p.value == 39.96 and p.needs_reorder is True, "Product value should be 39.96 and needs_reorder True (qty 4 <= 5)"
assert repr(p) == "Product('A1', 'cable', qty=4)", "repr should be Product('A1', 'cable', qty=4)"
inv = I()
inv.add(p); inv.add(P("B2", "charger", 24.5, 20)); inv.add(P("C3", "case", 15, 2, reorder_at=1))
try:
    inv.add(P("A1", "dup", 1)); raise AssertionError("Adding a duplicate sku should raise ValueError")
except ValueError: pass
assert len(inv) == 3 and "B2" in inv and "Z9" not in inv, "len and in should work"
assert [x.sku for x in inv] == ["A1", "B2", "C3"], "Iterating should give products in the order added"
assert inv.sell("B2", 3) == 73.5, "sell should return price * n"
try:
    inv.sell("C3", 5); raise AssertionError("Selling more than in stock should raise OutOfStock")
except OOS: pass
try:
    inv.receive("Z9", 1); raise AssertionError("receive on an unknown sku should raise KeyError")
except KeyError: pass
inv.receive("A1", 10)
r = inv.reorder_list()
assert isinstance(r, types.GeneratorType), "reorder_list should be a generator"
assert [x.sku for x in r] == [], "After receiving 10 cables, nothing needs reordering (C3 has 2, reorder_at 1)"
inv.sell("C3", 1)
assert [x.sku for x in inv.reorder_list()] == ["C3"], "C3 should need reordering after selling one"
assert inv.total_value == round(14*9.99 + 17*24.5 + 1*15, 2), "total_value is wrong"`,
h:`Store products in a dict: self._items = {} (dicts keep insertion order). __iter__: return iter(self._items.values()). reorder_list: for p in self: if p.needs_reorder: yield p.`,
s:R`class OutOfStock(Exception):
    pass

class Product:
    def __init__(self, sku, name, price, qty=0, reorder_at=5):
        self.sku, self.name, self.price = sku, name, price
        self.qty, self.reorder_at = qty, reorder_at

    @property
    def value(self):
        return round(self.price * self.qty, 2)

    @property
    def needs_reorder(self):
        return self.qty <= self.reorder_at

    def __repr__(self):
        return f"Product({self.sku!r}, {self.name!r}, qty={self.qty})"

class Inventory:
    def __init__(self):
        self._items = {}

    def add(self, product):
        if product.sku in self._items:
            raise ValueError(f"duplicate sku {product.sku}")
        self._items[product.sku] = product

    def receive(self, sku, n):
        self._items[sku].qty += n

    def sell(self, sku, n):
        p = self._items[sku]
        if n > p.qty:
            raise OutOfStock(f"only {p.qty} of {p.name}")
        p.qty -= n
        return round(p.price * n, 2)

    def __len__(self):
        return len(self._items)

    def __contains__(self, sku):
        return sku in self._items

    def __iter__(self):
        return iter(self._items.values())

    def reorder_list(self):
        for p in self:
            if p.needs_reorder:
                yield p

    @property
    def total_value(self):
        return round(sum(p.value for p in self), 2)

inv = Inventory()
inv.add(Product("A1", "cable", 9.99, 4))
inv.add(Product("B2", "charger", 24.5, 20))
print(len(inv), "A1" in inv, list(inv.reorder_list()))`,
mac:`<p>Turn this into a real project: a folder with a venv, <code>inventory.py</code> holding the classes, and <code>tests/test_inventory.py</code> with at least eight pytest tests (include <code>pytest.raises(OutOfStock)</code>). Then add <code>save(path)</code> and <code>load(path)</code> methods using the <code>json</code> module, which you'll meet properly in Level 4.</p>`}
],
predict:[
{c:'class A:\n    def __init__(self):\n        self.x = 1\na = A()\nb = A()\na.x = 5\nprint(b.x)',a:"1",o:["1","5","Error"],why:"Each object has its own attributes."},
{c:'class A:\n    items = []\na, b = A(), A()\na.items.append(1)\nprint(b.items)',a:"[1]",o:["[]","[1]","Error"],why:"A class attribute list is shared by every instance: a classic bug."},
{c:'class P:\n    def __str__(self):\n        return "P!"\nprint(P())',a:"P!",o:["P!","<P object>","None"],why:"print uses __str__."},
{c:'class Base:\n    def hi(self):\n        return "base"\nclass Kid(Base):\n    def hi(self):\n        return "kid " + super().hi()\nprint(Kid().hi())',a:"kid base",o:["kid","base","kid base"],why:"super() calls the parent's version."},
{c:'def gen():\n    yield 1\n    yield 2\ng = gen()\nprint(list(g), list(g))',a:"[1, 2] []",o:["[1, 2] [1, 2]","[1, 2] []","[] []"],why:"A generator can only be consumed once."},
{c:'def deco(f):\n    def w():\n        return f() * 2\n    return w\n@deco\ndef five():\n    return 5\nprint(five())',a:"10",o:["5","10","Error"],why:"five now points to the wrapper, which doubles the result."},
{c:'class Box:\n    def __len__(self):\n        return 0\nprint(bool(Box()))',a:"False",o:["True","False","0"],why:"With no __bool__, Python uses __len__; 0 counts as False."},
{c:'class T:\n    def __enter__(self):\n        print("in")\n        return self\n    def __exit__(self, *a):\n        print("out")\nwith T():\n    print("body")',a:"in\nbody\nout",o:["in\nbody\nout","body","in\nout\nbody"],why:"enter, the block, then exit."},
{c:'print(isinstance(True, int))',a:"True",o:["True","False","Error"],why:"bool is a subclass of int in Python."}
],
bugs:[
{c:'class Dog:\n    def __init__(name):\n        self.name = name\nprint(Dog("Rex").name)',o:"Rex",tip:"Methods need self as their first parameter."},
{c:'class Counter:\n    def __init__(self):\n        count = 0\n    def inc(self):\n        self.count += 1\nc = Counter()\nc.inc()\nprint(c.count)',o:"1",tip:"Attributes need self. in front, or they're just local variables."},
{c:'def squares(n):\n    for i in range(n):\n        return i * i\nprint(list(squares(3)))',o:"[0, 1, 4]",tip:"return ends the function. Which keyword pauses it instead?"},
{c:'class Item:\n    def __init__(self, p):\n        self.p = p\nprint(sorted([Item(3), Item(1)])[0].p)',o:"1",tip:"Python doesn't know how to compare Items. Sort with a key=lambda, or add __lt__."}
]});
