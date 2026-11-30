DETAIL("Classes and objects", {
deeper:`<p>Everything in Python is already an object with a class: <code>type(5)</code> is <code>int</code>, <code>type("hi")</code> is <code>str</code>, and <code>"hi".upper()</code> is calling a method on a str object. Writing your own class adds new types to the language, with the same dot syntax.</p>
<p>Creating an object (<strong>instantiation</strong>) happens in two steps: <code>__new__</code> creates the empty object, then <code>__init__</code> fills it in. You almost never write <code>__new__</code>. <code>__init__</code> must return <code>None</code>; its job is to set up attributes, not produce a value.</p>
<p>Design tip: an object should always be in a <strong>valid state</strong>. Validate in <code>__init__</code> and in methods that change data, so it's impossible to have, say, a negative quantity. That's the main practical advantage of classes over loose dicts: the rules live next to the data, and no other code can forget them.</p>`,
terms:[["class","A blueprint defining a new type: its data and behaviour."],["object / instance","One concrete thing created from a class."],["attribute","Data stored on an object, accessed with a dot."],["method","A function defined in a class that operates on an instance."],["self","The conventional name for the instance a method is working on."],["__init__","The initializer that runs when an object is created."]],
mistakes:["Forgetting self as the first parameter of a method.","Forgetting self. when setting attributes, which creates a local variable instead.","Calling Product.total_value() on the class instead of an instance."],
recap:["A class bundles data (attributes) and behaviour (methods).","__init__ sets up each new object.","self is the object the method was called on.","Each instance has its own attribute values."],
qs:[
{q:"What does this print?",c:"class Dog:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return self.name + \" says woof\"\nprint(Dog(\"Rex\").speak())",a:"Rex says woof",p:1,w:"The method uses the instance's own name."},
{q:"What does this print?",c:"class C:\n    def __init__(self):\n        self.n = 0\n    def inc(self):\n        self.n += 1\na, b = C(), C()\na.inc(); a.inc(); b.inc()\nprint(a.n, b.n)",a:"2 1",p:1,w:"Each instance keeps its own n."},
{q:"What is self?",o:["A keyword reserved by Python","The instance the method was called on","The class itself"],a:1,w:"self is just the conventional name for the instance."},
{q:"What does p.total() really call, if p is a Product?",o:["Product.total(p)","total(Product)","p.__init__()"],a:0,w:"Python passes the instance as the first argument."},
{q:"What does __init__ return?",a:["None"],w:"It initializes the object; it must return None."},
{q:"What does this print?",c:"class P:\n    def __init__(self, x):\n        x = x\np = P(5)\nprint(hasattr(p, \"x\"))",a:"False",p:1,w:"Without self., x is just a local variable."}
]});

DETAIL("Designing classes: properties and class methods", {
deeper:`<p>Properties let you start simple and add rules later without breaking anyone. Begin with a plain attribute <code>self.price</code>; if you later need validation, turn it into a property and every existing <code>obj.price = 5</code> still works but now goes through your setter. Languages without properties force "getter and setter" methods everywhere up front; Python doesn't.</p>
<p>A property can also be computed and read-only, like <code>area</code> on a rectangle. Don't make expensive work look cheap, though: readers expect attribute access to be fast. For a value that's expensive and never changes, <code>functools.cached_property</code> computes it once on first access and stores it.</p>
<p><code>@classmethod</code> receives the class, so it works correctly with subclasses: if <code>Card</code> inherits from <code>Account</code>, <code>Card.from_string(...)</code> builds a Card. A <code>@staticmethod</code> is just namespacing; if a static method doesn't really belong to the class, a module-level function is often cleaner.</p>`,
terms:[["class attribute","A value defined on the class, shared by all instances."],["instance attribute","A value stored on one object via self."],["@property","Makes a method readable like an attribute."],["setter","A property method that runs on assignment, often to validate."],["@classmethod","A method that receives the class (cls), often an alternative constructor."],["@staticmethod","A plain function stored in a class's namespace."]],
mistakes:["Putting a mutable list as a class attribute, so every instance shares it.","Naming the stored value the same as the property (self.price inside the price property), causing infinite recursion.","Using a class attribute to count instances but updating self.count, which creates an instance attribute instead."],
recap:["Class attributes are shared; instance attributes belong to one object.","Properties add computation or validation behind attribute syntax.","Class methods are alternative constructors.","__repr__ makes objects readable in lists and the debugger."],
qs:[
{q:"What does this print?",c:"class A:\n    count = 0\n    def __init__(self):\n        A.count += 1\nA(); A(); A()\nprint(A.count)",a:"3",p:1,w:"The class attribute is shared and incremented by each __init__."},
{q:"What does this print?",c:"class R:\n    def __init__(self, w, h):\n        self.w, self.h = w, h\n    @property\n    def area(self):\n        return self.w * self.h\nr = R(3, 4)\nr.w = 5\nprint(r.area)",a:"20",p:1,w:"The property is recomputed on each access."},
{q:"What does this print?",c:"class T:\n    def __init__(self, v):\n        self.v = v\n    @classmethod\n    def parse(cls, s):\n        return cls(int(s))\nprint(T.parse(\"42\").v)",a:"42",p:1,w:"The class method builds an instance from a string."},
{q:"Which decorator makes a method readable like an attribute?",o:["@staticmethod","@property","@classmethod"],a:1,w:"@property turns a method into a computed attribute."},
{q:"What is a class method's first parameter conventionally called?",a:["cls"],w:"It receives the class, not an instance."},
{q:"What happens if you assign to a read-only property (no setter)?",o:["The value is silently ignored","AttributeError","A new attribute is created"],a:1,w:"Without a setter, assignment raises AttributeError."}
]});

DETAIL("Encapsulation and introspection", {
deeper:`<p>Python's philosophy on privacy is often summed up as "we're all consenting adults here": the language trusts programmers instead of enforcing access rules. A single underscore says "internal; use at your own risk", and that convention is respected by tools (IDEs hide such names, <code>import *</code> skips them) and people alike.</p>
<p>Introspection powers much of Python's tooling: <code>dataclasses</code> reads annotations, <code>pytest</code> finds functions starting with <code>test_</code>, <code>json</code> checks types, and FastAPI reads function signatures. The <code>inspect</code> module goes further: <code>inspect.signature(f)</code>, <code>inspect.getmembers(obj)</code>, <code>inspect.getsource(f)</code>.</p>
<p>Use <code>getattr(obj, name)</code> when the attribute name is data, like a column name from a CSV header or a command typed by a user. Combined with a whitelist of allowed names, it lets you build flexible dispatchers. Without a whitelist, it can expose internals you never meant to be reachable.</p>`,
terms:[["encapsulation","Bundling data with the code that protects it."],["name mangling","Renaming __attr to _ClassName__attr inside a class."],["introspection","A program examining objects at runtime."],["__dict__","The dict holding an object's own attributes."],["getattr / setattr","Get or set an attribute whose name is a string."],["isinstance / issubclass","Type checks that respect inheritance."]],
mistakes:["Treating __double_underscore names as secure; they're only renamed.","Using type(x) == Cls, which ignores subclasses; prefer isinstance.","Using getattr with user-supplied names and no whitelist."],
recap:["_name is internal by convention; __name is mangled.","Instance attributes hide class attributes of the same name.","__dict__, vars(), dir() and getattr let code inspect objects.","Prefer isinstance over comparing types."],
qs:[
{q:"What does this print?",c:"class A:\n    x = 1\na = A()\na.x = 5\ndel a.x\nprint(a.x)",a:"1",p:1,w:"Deleting the instance attribute reveals the class attribute again."},
{q:"What does this print?",c:"class B:\n    def __init__(self):\n        self.__secret = 7\nprint(B()._B__secret)",a:"7",p:1,w:"Mangling renames the attribute but doesn't hide it."},
{q:"What does this print?",c:"class P:\n    pass\nclass C(P):\n    pass\nprint(C.__bases__[0].__name__, issubclass(C, P))",a:"P True",p:1,w:"__bases__ lists direct parents."},
{q:"What does this print?",c:"class S:\n    def __init__(self):\n        self.a = 1\n        self._b = 2\nprint(vars(S()))",a:"{'a': 1, '_b': 2}",p:1,w:"vars() returns the instance __dict__, underscores included."},
{q:"Which is the better type check for an object that might be a subclass?",o:["type(x) == Card","isinstance(x, Card)"],a:1,w:"isinstance respects inheritance."},
{q:"Which built-in reads an attribute whose name is in a string variable?",o:["vars","getattr","hasattr","dir"],a:1,w:"getattr(obj, \"name\", default)."}
]});

DETAIL("Inheritance and composition", {
deeper:`<p>The <strong>Liskov substitution principle</strong> is the test for good inheritance: anywhere code expects the parent, a child must work correctly. A <code>Square</code> that inherits from a mutable <code>Rectangle</code> can break this: code that sets a rectangle's width without changing its height breaks a square's guarantee. If substitution fails, use composition or rethink the hierarchy.</p>
<p>Composition shines when behaviour varies independently. A delivery <code>Order</code> <em>has</em> a payment method, a shipping method and a discount policy; making subclasses for every combination (CardExpressStudentOrder...) explodes, while composing three small objects stays flexible.</p>
<p>Python also has <strong>mixins</strong>: small classes that add one capability (like JSON serialization) through multiple inheritance, used heavily in Django. And <code>typing.Protocol</code> (Level 5) formalizes duck typing: "anything with these methods", checked by tools without requiring inheritance.</p>`,
terms:[["inheritance","A child class reuses and extends a parent class (is-a)."],["override","Redefining a parent's method in a child class."],["super()","Calls the parent's (next class in the MRO's) version of a method."],["polymorphism","Different classes responding to the same method call."],["composition","Building objects out of other objects (has-a)."],["abstract base class","A class that can't be instantiated and requires methods in subclasses."]],
mistakes:["Forgetting to call super().__init__() in a child that defines __init__.","Building deep inheritance trees for code reuse when composition fits.","Subclassing to change behaviour that breaks the parent's promises."],
recap:["class Child(Parent): inherits everything.","Override methods; extend them with super().","Duck typing: any object with the right methods works.","Favour composition over inheritance."],
qs:[
{q:"What does this print?",c:"class A:\n    def hi(self):\n        return \"A\"\nclass B(A):\n    def hi(self):\n        return \"B+\" + super().hi()\nprint(B().hi())",a:"B+A",p:1,w:"super() calls the parent's version."},
{q:"What does this print?",c:"class Animal:\n    def sound(self): return \"...\"\nclass Cat(Animal):\n    def sound(self): return \"meow\"\nclass Fish(Animal):\n    pass\nprint([a.sound() for a in (Cat(), Fish())])",a:"['meow', '...']",p:1,w:"Fish inherits the default; Cat overrides it."},
{q:"What does this print?",c:"class P:\n    def __init__(self):\n        self.ready = True\nclass C(P):\n    def __init__(self):\n        self.extra = 1\nprint(hasattr(C(), \"ready\"))",a:"False",p:1,w:"C's __init__ never calls super().__init__()."},
{q:"A Car has an Engine. Which relationship is that?",o:["Inheritance","Composition","Polymorphism"],a:1,w:"has-a is composition."},
{q:"What happens when you try to create an instance of an ABC with an abstract method?",o:["It works normally","TypeError","It returns None"],a:1,w:"Abstract classes can't be instantiated."},
{q:"Which built-in function calls the parent class's version of a method? Type it with brackets.",a:["super()"],w:"super() returns a proxy to the next class in the MRO."}
]});

DETAIL("Exceptions in depth", {
deeper:`<p>Design your exceptions for the <em>caller</em>. Ask: what will the code that catches this need to do differently? If callers react differently to "not found" and "permission denied", make them different classes. If they only ever log and give up, one class with a clear message is enough.</p>
<p>Translate exceptions at boundaries. A storage layer might hit <code>sqlite3.IntegrityError</code>; the layer above shouldn't need to know you use SQLite, so it catches that and raises your own <code>DuplicateSKU</code> <em>from</em> the original, keeping the debugging trail while presenting a stable interface.</p>
<p>Notes and groups help with modern code: <code>add_note()</code> attaches context as an error travels up ("while importing row 1,204"), and ExceptionGroups report every failure in a batch or concurrent job instead of just the first. <code>contextlib.suppress</code> is the clean way to ignore one specific, expected exception.</p>`,
terms:[["BaseException","The root of all exceptions, including SystemExit and KeyboardInterrupt."],["Exception","The base class for ordinary errors you should catch."],["propagation","An unhandled exception travelling up the call stack."],["exception chaining","Linking a new exception to the one that caused it (raise ... from e)."],["ExceptionGroup","Several exceptions raised together, handled with except*."],["custom exception","Your own exception class, usually inheriting from Exception."]],
mistakes:["Catching Exception before more specific exceptions, so they're never reached.","Inheriting custom exceptions from BaseException instead of Exception.","Using raise from None everywhere, hiding causes you'll need when debugging."],
recap:["except matches the class and its subclasses; order specific first.","Bare raise re-raises the current exception.","Create an exception hierarchy for your app.","raise X from e keeps the cause; except* handles exception groups."],
qs:[
{q:"What does this print?",c:"try:\n    int(\"x\")\nexcept Exception:\n    print(\"general\")\nexcept ValueError:\n    print(\"value\")",a:"general",p:1,w:"The first matching branch wins, so put specific ones first."},
{q:"What does this print?",c:"class AppError(Exception): pass\nclass NotFound(AppError): pass\ntry:\n    raise NotFound(\"sku A1\")\nexcept AppError as e:\n    print(type(e).__name__, e)",a:"NotFound sku A1",p:1,w:"Catching the base class catches subclasses."},
{q:"What does this print?",c:"try:\n    try:\n        1 / 0\n    except ZeroDivisionError as e:\n        raise ValueError(\"bad\") from e\nexcept ValueError as v:\n    print(type(v.__cause__).__name__)",a:"ZeroDivisionError",p:1,w:"raise ... from e stores the cause in __cause__."},
{q:"Which exception should you normally NOT catch?",o:["ValueError","KeyboardInterrupt","KeyError"],a:1,w:"KeyboardInterrupt (Ctrl+C) inherits from BaseException, not Exception."},
{q:"Which syntax handles part of an ExceptionGroup? Type the keyword with its symbol.",a:["except*","except *"],w:"except* matches matching exceptions inside a group."},
{q:"Inside an except block, what does a bare raise do?",o:["Raises a new RuntimeError","Re-raises the current exception unchanged","Nothing"],a:1,w:"It passes the same exception on."}
]});

DETAIL("Special (dunder) methods", {
deeper:`<p>When you write <code>a + b</code>, Python tries <code>a.__add__(b)</code>. If that returns <code>NotImplemented</code>, it tries the reflected <code>b.__radd__(a)</code>. That's why <code>3 * vector</code> needs <code>__rmul__</code> while <code>vector * 3</code> uses <code>__mul__</code>. In-place operators (<code>+=</code>) look for <code>__iadd__</code> first.</p>
<p><code>__repr__</code> should ideally look like valid code that recreates the object (<code>Vector(1, 2)</code>); <code>__str__</code> is for end users. If you define only one, define <code>__repr__</code>: <code>str()</code> falls back to it.</p>
<p>Container behaviour comes in protocols: implement <code>__len__</code> and <code>__getitem__</code> and your class supports indexing, slicing (if you handle slice objects), <code>in</code>, iteration and <code>reversed()</code>. Implementing these protocols, rather than inventing method names like <code>get_size()</code>, is what makes a class feel "Pythonic".</p>`,
terms:[["dunder method","A double-underscore method Python calls for built-in syntax."],["__repr__","Unambiguous developer-facing text for an object."],["__str__","Friendly user-facing text for an object."],["NotImplemented","Returned by operator methods for unsupported types, so Python tries the other side."],["data model","Python's system of protocols that built-in syntax relies on."],["hashable","Has a hash that never changes; usable as a dict key or in a set."]],
mistakes:["Defining __eq__ without __hash__ and then putting objects in sets (TypeError: unhashable).","Returning False instead of NotImplemented for unsupported types.","Making __repr__ print instead of returning a string."],
recap:["Dunder methods connect your classes to Python syntax.","__repr__ for developers, __str__ for users.","__eq__, __lt__, __add__, __len__, __getitem__, __iter__ make objects feel built-in.","Define __hash__ along with __eq__ for hashable objects."],
qs:[
{q:"What does this print?",c:"class M:\n    def __init__(self, c): self.c = c\n    def __add__(self, o): return M(self.c + o.c)\n    def __repr__(self): return f\"M({self.c})\"\nprint(M(2) + M(3))",a:"M(5)",p:1,w:"+ calls __add__; print falls back to __repr__."},
{q:"What does this print?",c:"class Box:\n    def __init__(self, items): self.items = items\n    def __len__(self): return len(self.items)\n    def __getitem__(self, i): return self.items[i]\nb = Box([\"a\", \"b\", \"c\"])\nprint(len(b), b[1], \"c\" in b)",a:"3 b True",p:1,w:"__len__ and __getitem__ enable len, indexing and in."},
{q:"Which method does print(obj) use first?",o:["__repr__","__str__","__format__"],a:1,w:"print uses str(), which calls __str__ (falling back to __repr__)."},
{q:"What should __add__ return for an unsupported type?",o:["False","None","NotImplemented"],a:2,w:"NotImplemented lets Python try the reflected method."},
{q:"Which dunder method makes 3 * v work when v is your Vector? Type its name.",a:["__rmul__"],w:"The reflected multiply runs when the left operand doesn't know how."},
{q:"What does this print?",c:"class Pt:\n    def __init__(self, x): self.x = x\n    def __eq__(self, o): return self.x == o.x\ntry:\n    {Pt(1)}\n    print(\"ok\")\nexcept TypeError:\n    print(\"unhashable\")",a:"unhashable",p:1,w:"Defining __eq__ removes the default __hash__."}
]});

DETAIL("Iterators and generators", {
deeper:`<p>An <strong>iterable</strong> can produce an iterator (it has <code>__iter__</code>). An <strong>iterator</strong> produces values one at a time (it has <code>__next__</code>) and is exhausted after one pass. Lists are iterable but not iterators, which is why you can loop over a list many times but a generator only once.</p>
<p>Generators keep their state between yields: local variables, the position in the code, even open <code>try</code> blocks. That makes them perfect for streams of data: reading a log file line by line, paging through an API, or producing an endless series of IDs.</p>
<p>Many built-ins return lazy iterators: <code>map</code>, <code>filter</code>, <code>zip</code>, <code>enumerate</code>, <code>reversed</code>, <code>open()</code>, <code>dict.items()</code> views. Wrap them in <code>list()</code> when you need to look at them twice. The itertools module adds dozens more building blocks, and Level 5 covers advanced generator features: <code>send()</code>, <code>yield from</code> and pipelines.</p>`,
terms:[["iterable","Anything you can loop over; has __iter__."],["iterator","An object that returns the next value with next(); used once."],["StopIteration","Signals that an iterator is exhausted."],["generator","A function using yield that produces values lazily."],["yield","Hands out a value and pauses the generator until next() is called."],["lazy evaluation","Computing values only when needed."]],
mistakes:["Looping over a generator twice and getting nothing the second time.","Calling len() on a generator (TypeError); generators don't know their length.","Using return when you meant yield inside a generator."],
recap:["for loops call iter() then next() until StopIteration.","Any function with yield is a generator function.","Generators are lazy and memory-efficient.","Generator expressions look like comprehensions with round brackets."],
qs:[
{q:"What does this print?",c:"def gen():\n    yield 1\n    yield 2\n    yield 3\ng = gen()\nprint(next(g), next(g), list(g))",a:"1 2 [3]",p:1,w:"list(g) takes whatever is left."},
{q:"What does this print?",c:"g = (x * 2 for x in range(3))\nprint(sum(g), sum(g))",a:"6 0",p:1,w:"The generator is exhausted after the first sum."},
{q:"What does this print?",c:"def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\nprint(list(countdown(4)))",a:"[4, 3, 2, 1]",p:1,w:"Each yield hands out one value."},
{q:"What exception signals that an iterator has no more values?",o:["IndexError","StopIteration","EOFError"],a:1,w:"next() raises StopIteration at the end."},
{q:"What does this print?",c:"from itertools import islice, count\nprint(list(islice(count(5, 5), 3)))",a:"[5, 10, 15]",p:1,w:"islice takes 3 items from an infinite count."},
{q:"Why are generators memory-efficient?",o:["They compress data","They produce values one at a time instead of storing them all","They run in C"],a:1,w:"Lazy evaluation keeps only the current value."}
]});

DETAIL("Decorators", {
deeper:`<p>The decorator is applied once, at <strong>definition time</strong>, when Python reaches the <code>def</code>. The wrapper runs at <strong>call time</strong>, every call. Code in the decorator outside the wrapper (like registering the function in a dict) runs once at import; that's how Flask and FastAPI routes get registered before any request arrives.</p>
<p>Closures make decorators work: the wrapper "closes over" <code>func</code>, keeping a reference to it after the decorator returns. You can inspect this: <code>wrapper.__closure__</code> holds the captured cells.</p>
<p>Real decorators you'll meet: <code>@functools.lru_cache</code> and <code>@cache</code> (memoization), <code>@functools.wraps</code>, <code>@property</code>, <code>@classmethod</code>, <code>@staticmethod</code>, <code>@dataclass</code>, <code>@contextmanager</code>, <code>@pytest.fixture</code>, <code>@app.get(...)</code> in FastAPI, and <code>@login_required</code> in Django. Most are just the pattern from this lesson, written carefully.</p>`,
terms:[["decorator","A function that takes a function and returns a modified version."],["wrapper","The inner function that runs around the original."],["closure","An inner function that remembers variables from its enclosing function."],["functools.wraps","Copies the original function's name and docstring onto the wrapper."],["decorator factory","A function that takes arguments and returns a decorator."]],
mistakes:["Forgetting to return the wrapper from the decorator (the function becomes None).","Forgetting to return func's result from the wrapper.","Omitting @functools.wraps, so every decorated function is called 'wrapper' in tracebacks."],
recap:["@deco above def f is f = deco(f).","Wrappers use *args, **kwargs to accept anything.","Always use functools.wraps.","Decorators with arguments need an extra outer function."],
qs:[
{q:"What does this print?",c:"def twice(f):\n    def w(*a):\n        return f(*a) * 2\n    return w\n@twice\ndef add(a, b):\n    return a + b\nprint(add(2, 3))",a:"10",p:1,w:"The wrapper doubles add's result."},
{q:"What does this print?",c:"import functools\ndef deco(f):\n    @functools.wraps(f)\n    def w(): return f()\n    return w\n@deco\ndef hello(): return 1\nprint(hello.__name__)",a:"hello",p:1,w:"wraps copies the original name onto the wrapper."},
{q:"What does this print?",c:"def deco(f):\n    print(\"decorating\")\n    return f\n@deco\ndef g():\n    print(\"running\")\ng()",a:"decorating\nrunning",p:1,w:"The decorator runs at definition time; g runs when called."},
{q:"@deco above def f(): ... is equivalent to which statement?",o:["f = deco","f = deco(f)","deco = f(deco)"],a:1,w:"The decorator replaces f with its return value."},
{q:"What does this print?",c:"def repeat(n):\n    def deco(f):\n        def w():\n            return [f() for _ in range(n)]\n        return w\n    return deco\n@repeat(3)\ndef one(): return 1\nprint(one())",a:"[1, 1, 1]",p:1,w:"repeat(3) returns the actual decorator."},
{q:"What is an inner function that remembers variables from its enclosing function called?",o:["A closure","A generator","A lambda"],a:0,w:"Closures are what let wrappers keep a reference to func."}
]});

DETAIL("Context managers", {
deeper:`<p>The with statement is equivalent to this try/finally (simplified):</p>
<pre>mgr = Transaction(data)
value = mgr.__enter__()
try:
    ...  # the block
except BaseException as e:
    if not mgr.__exit__(type(e), e, e.__traceback__):
        raise
else:
    mgr.__exit__(None, None, None)</pre>
<p>That's why cleanup is guaranteed, and why returning True from <code>__exit__</code> swallows the exception. Swallowing should be rare and deliberate.</p>
<p>Real context managers you'll use: files, <code>sqlite3</code> connections (commit or roll back a transaction), <code>threading.Lock</code>, <code>decimal.localcontext()</code> (temporary precision), <code>unittest.mock.patch</code>, <code>tempfile.TemporaryDirectory()</code>, <code>contextlib.chdir</code> (3.11+), and <code>contextlib.ExitStack</code> for a variable number of resources. The pattern to recognize: anything you'd otherwise have to remember to "close", "release", "restore" or "undo".</p>`,
terms:[["context manager","An object that sets up and tears down around a with block."],["__enter__","Runs at the start; its return value is bound by as."],["__exit__","Runs at the end, always; receives exception details if one occurred."],["@contextmanager","Turns a generator with one yield into a context manager."],["resource leak","A resource (file, connection, lock) that's never released."]],
mistakes:["Returning True from __exit__ by accident, silently hiding errors.","In @contextmanager, forgetting try/finally around yield, so cleanup is skipped on errors.","Yielding more than once in a @contextmanager generator."],
recap:["with guarantees setup and cleanup happen in pairs.","Class style: __enter__ and __exit__.","Generator style: @contextmanager with code before and after one yield.","Don't swallow exceptions unless you mean to."],
qs:[
{q:"What does this print?",c:"class T:\n    def __enter__(self):\n        print(\"in\"); return \"value\"\n    def __exit__(self, *a):\n        print(\"out\")\nwith T() as v:\n    print(v)",a:"in\nvalue\nout",p:1,w:"__enter__'s return value is bound by as."},
{q:"What does this print?",c:"from contextlib import contextmanager\n@contextmanager\ndef tag():\n    print(\"<b>\")\n    try:\n        yield\n    finally:\n        print(\"</b>\")\ntry:\n    with tag():\n        raise ValueError\nexcept ValueError:\n    print(\"caught\")",a:"<b>\n</b>\ncaught",p:1,w:"finally runs the cleanup before the exception continues."},
{q:"What does this print?",c:"from contextlib import suppress\nwith suppress(KeyError):\n    {}[\"x\"]\nprint(\"fine\")",a:"fine",p:1,w:"suppress ignores the named exception."},
{q:"What happens if __exit__ returns True after an exception?",o:["The exception propagates","The exception is swallowed","The program exits"],a:1,w:"A true return value suppresses the exception."},
{q:"Which method's return value is bound to the name after as?",o:["__init__","__enter__","__exit__"],a:1,w:"with X() as v: binds v = X().__enter__()."},
{q:"Which decorator turns a generator with a single yield into a context manager? Type it with the @.",a:["@contextmanager","@contextlib.contextmanager"],w:"From the contextlib module."}
]});

DETAIL("Testing your code", {
deeper:`<p>A well-structured test follows <strong>Arrange, Act, Assert</strong>: set up the inputs, call the code, check the result. One behaviour per test, with a descriptive name, makes failures self-explanatory: <code>test_sell_more_than_stock_raises</code> failing tells you exactly what broke.</p>
<p>The <strong>testing pyramid</strong>: many fast unit tests at the bottom, fewer integration tests in the middle, a handful of slow end-to-end tests at the top. Fast tests get run constantly; slow ones get skipped. pytest runs hundreds of unit tests in a second.</p>
<p>Good tests check <strong>behaviour, not implementation</strong>: they call public methods and check results, not private attributes. Then you can refactor freely and the tests still pass. Writing tests also improves design: code that's hard to test (it reads globals, prints instead of returning, hard-codes the clock) is usually hard to reuse too.</p>`,
terms:[["unit test","A test of one small piece of code in isolation."],["assertion","A check that must be true for the test to pass."],["test case","One scenario: inputs plus the expected result."],["test suite","A collection of tests run together."],["regression","A bug that reappears after being fixed."],["TDD","Test-driven development: write a failing test first, then code."]],
mistakes:["Only testing the happy path and skipping edge and error cases.","Tests that depend on each other or on run order.","Asserting implementation details, so refactoring breaks tests that should pass."],
recap:["Tests are code that checks code.","Test normal, edge and error cases.","pytest: test_ functions with plain assert.","Red → green → refactor."],
qs:[
{q:"What does this print?",c:"def is_even(n): return n % 2 == 0\ntry:\n    assert is_even(3), \"3 should be odd\"\n    print(\"passed\")\nexcept AssertionError as e:\n    print(\"failed:\", e)",a:"failed: 3 should be odd",p:1,w:"is_even(3) is False, so the assert fails and its message is printed."},
{q:"In pytest, how must test function names begin?",o:["check_","test_","it_"],a:1,w:"pytest discovers functions starting with test_."},
{q:"Which input is a boundary test for a function accepting percents from 0 to 100?",o:["50","100","42"],a:1,w:"Boundaries are the edges of the valid range."},
{q:"What are the three steps of a well-structured test?",o:["Arrange, Act, Assert","Read, Run, Report","Setup, Loop, Exit"],a:0,w:"AAA: set up, call, check."},
{q:"What does TDD stand for?",a:["test-driven development","test driven development"],w:"Write the test first, watch it fail, then make it pass."},
{q:"What does this print?",c:"import unittest, io\nclass T(unittest.TestCase):\n    def test_a(self): self.assertEqual(2 + 2, 4)\n    def test_b(self): self.assertEqual(2 * 2, 5)\nr = unittest.TextTestRunner(stream=io.StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(T))\nprint(r.testsRun, len(r.failures))",a:"2 1",p:1,w:"Two tests ran; test_b failed."}
]});

DETAIL("Mocking, fixtures and coverage", {
deeper:`<p>Test doubles come in flavours: a <strong>stub</strong> returns canned answers, a <strong>fake</strong> is a working lightweight version (like an in-memory database), a <strong>mock</strong> records calls so you can assert on them, and a <strong>spy</strong> wraps a real object and records calls. <code>Mock</code> can play all these roles.</p>
<p>Over-mocking is a real risk: if a test mocks everything, it only tests that your code calls the mocks the way the test expects, which may not match reality. Mock at <strong>boundaries</strong> (network, clock, filesystem, randomness, third-party APIs) and use real objects inside your own code. <code>Mock(spec=RealClass)</code> makes the mock reject attributes the real class doesn't have, catching typos.</p>
<p>pytest fixtures can have scopes (<code>scope="module"</code> shares expensive setup), can <code>yield</code> to run teardown afterwards, and can depend on other fixtures. Built-in fixtures include <code>tmp_path</code> (a fresh temporary folder), <code>monkeypatch</code> (set environment variables or attributes safely) and <code>capsys</code> (capture printed output).</p>`,
terms:[["mock","A stand-in object that records how it was used."],["patch","Temporarily replacing an object during a test."],["fixture","Reusable test setup provided to tests that ask for it."],["parametrize","Running one test with many input sets."],["coverage","The share of code lines and branches executed by tests."],["test isolation","Each test runs independently of the others."]],
mistakes:["Patching where a name is defined instead of where it's looked up.","Mocking your own code so heavily that tests prove nothing.","Treating 100% coverage as proof of correctness."],
recap:["Replace slow or unpredictable dependencies with mocks.","assert_called_once_with checks exact calls.","Fixtures give each test fresh state; parametrize multiplies cases.","Coverage finds untested and dead code."],
qs:[
{q:"What does this print?",c:"from unittest.mock import Mock\nm = Mock()\nm.get.return_value = 42\nprint(m.get(\"x\"), m.get.call_count)",a:"42 1",p:1,w:"return_value sets the result; the call is recorded."},
{q:"What does this print?",c:"from unittest.mock import Mock\nm = Mock(side_effect=[1, 2])\nprint(m(), m())",a:"1 2",p:1,w:"A list side_effect returns a different value on each call."},
{q:"What does this print?",c:"from unittest.mock import Mock\napi = Mock()\napi.send(\"hi\", to=\"ana\")\ntry:\n    api.send.assert_called_once_with(\"hi\", to=\"ben\")\nexcept AssertionError:\n    print(\"mismatch\")",a:"mismatch",p:1,w:"The recorded arguments don't match."},
{q:"Where should you mock?",o:["Everything, for speed","At boundaries like network, clock and filesystem","Only private methods"],a:1,w:"Mock what's slow or unpredictable, not your own logic."},
{q:"What does 100% line coverage prove?",o:["The code is correct","Every line ran at least once during tests","There are no bugs"],a:1,w:"Coverage shows execution, not correctness."},
{q:"Which pytest marker runs one test with many input sets? Type its name.",a:["parametrize","pytest.mark.parametrize","@pytest.mark.parametrize"],w:"Note the spelling: parametrize."}
]});

DETAIL("Virtual environments, pip and project structure", {
deeper:`<p>A virtual environment is just a folder containing a link to a Python interpreter plus its own <code>site-packages</code>. "Activating" it only edits your shell's PATH so <code>python</code> and <code>pip</code> point inside it. You can skip activation entirely by running <code>.venv/bin/python script.py</code> directly.</p>
<p><strong>Dependency pinning:</strong> <code>requests&gt;=2.31</code> allows upgrades; <code>requests==2.32.3</code> pins an exact version. Applications pin exact versions (usually through a lock file) so every install is identical; libraries declare ranges so they can coexist with other packages. <code>pip install</code> resolves sub-dependencies automatically, which is why <code>pip freeze</code> lists more packages than you installed.</p>
<p>Never <code>sudo pip install</code> into the system Python. On macOS it can conflict with system tools, and recent Python versions refuse with an "externally managed environment" error for exactly that reason. One venv per project is the professional default; tools like uv, Poetry and pipx build on the same idea.</p>`,
terms:[["virtual environment","An isolated set of installed packages for one project."],["pip","Python's package installer."],["PyPI","The Python Package Index, where packages are published."],["requirements.txt","A file listing a project's dependencies and versions."],["dependency","A package your project needs to run."],["site-packages","The folder where installed packages live."]],
mistakes:["Installing packages globally instead of in a venv.","Forgetting to activate the venv, so pip installs to the wrong Python.","Committing the .venv folder to Git."],
recap:["python3 -m venv .venv creates an environment; source .venv/bin/activate turns it on.","python -m pip install adds packages to that environment.","pip freeze > requirements.txt records versions.","Keep .venv out of Git."],
qs:[
{q:"Which command creates a virtual environment in a folder called .venv?",o:["pip install venv","python3 -m venv .venv","python3 venv create"],a:1,w:"The venv module creates environments."},
{q:"Why use python -m pip instead of just pip?",o:["It's faster","It guarantees pip installs into the Python you're running","pip is deprecated"],a:1,w:"It avoids installing into a different Python by accident."},
{q:"What command turns on a venv on macOS? Type it.",a:["source .venv/bin/activate",". .venv/bin/activate"],w:"source runs the activate script in your current shell."},
{q:"Which file conventionally lists a project's pinned dependencies? Type its name.",a:["requirements.txt"],w:"Recreate the environment with pip install -r requirements.txt."},
{q:"Should the .venv folder be committed to Git?",o:["Yes, so others get the same packages","No; it's rebuilt from requirements.txt"],a:1,w:"Venvs are machine-specific and large."},
{q:"What's the name of the official public package repository for Python?",a:["PyPI","pypi","Python Package Index"],w:"pip downloads from PyPI by default."}
]});

DETAIL("Packages and the import system", {
deeper:`<p>Since Python 3.3 a folder <em>without</em> <code>__init__.py</code> can still be imported as a <strong>namespace package</strong>, which lets one package be split across several directories (used by big plugin ecosystems). For your own projects, include <code>__init__.py</code>: it's explicit and avoids confusing behaviour.</p>
<p>Imports run the module's top-level code once, then cache it in <code>sys.modules</code>. So avoid slow work or side effects (network calls, printing) at the top level of library modules; put them in functions. <code>importlib.reload(module)</code> re-runs a module during interactive experiments, but it's rarely used in real programs.</p>
<p>Absolute imports (<code>from shop.pricing import total</code>) are clearer and recommended by PEP 8; relative imports (<code>from .pricing import total</code>) are fine inside a package. Running a module inside a package directly (<code>python shop/pricing.py</code>) breaks relative imports; run it as <code>python -m shop.pricing</code> from the project root instead.</p>`,
terms:[["namespace","The set of names defined in a module or scope."],["sys.path","The list of folders Python searches for imports."],["package","A folder of modules, usually with __init__.py."],["__init__.py","Runs when a package is imported; defines its public face."],["relative import","from .module import name, relative to the current package."],["__all__","The list of names exported by from module import *."]],
mistakes:["Naming a file the same as a module you import (random.py, json.py), shadowing it.","Circular imports between two modules.","Running a package module as a script, which breaks relative imports; use python -m."],
recap:["import searches sys.modules, built-ins, then sys.path.","Packages are folders of modules with __init__.py.","__all__ and leading underscores control what's public.","Use python -m pip, and python -m package.module to run modules."],
qs:[
{q:"What does this print?",c:"import sys\nimport json\nprint(\"json\" in sys.modules)",a:"True",p:1,w:"Imported modules are cached in sys.modules."},
{q:"What does this print?",c:"import math as m\nprint(m.sqrt(49), m.__name__)",a:"7.0 math",p:1,w:"The alias is just another name; the module still knows its real name."},
{q:"You created random.py in your project folder. What happens when another file does import random?",o:["Python imports the standard library module","Your file is imported instead","An error about duplicate modules"],a:1,w:"The script's folder comes first in sys.path, so your file shadows the real module."},
{q:"Which file makes a folder a regular package? Type its name.",a:["__init__.py"],w:"It runs when the package is first imported."},
{q:"How do you correctly run a module inside a package so its relative imports work?",o:["python shop/pricing.py","python -m shop.pricing","import shop.pricing.run"],a:1,w:"-m runs it as part of its package."},
{q:"What does __all__ control?",o:["Which names from module import * brings in","The order modules load","Which files are in a package"],a:0,w:"__all__ lists the public names for import *."}
]});

DETAIL("Level project: store inventory system", {
deeper:`<p>This design separates <strong>entities</strong> (Product: data plus rules about one item) from a <strong>collection that manages them</strong> (Inventory). That separation is the seed of real architecture: in Level 7 the Inventory becomes a repository that could be backed by a dict, a database or an API without the rest of the program noticing.</p>
<p>Look at the error design: <code>OutOfStock</code> is a domain error your app understands, while <code>KeyError</code> for an unknown SKU is a lookup failure. A user interface would show "only 2 left" for one and "unknown product" for the other, which is only possible because they're different exception types.</p>
<p>Ideas to extend it toward a real point-of-sale system: a <code>Sale</code> record with a timestamp, a sales history, end-of-day totals, a <code>receive_shipment</code> that reads a CSV packing list, and JSON save/load. Each is a small addition because the structure is sound.</p>`,
terms:[["entity","An object with identity and its own rules, like a Product."],["invariant","A rule that must always hold, like stock never being negative."],["domain error","An exception describing a business-rule failure, like OutOfStock."],["composition","The Inventory contains Products rather than inheriting from them."]],
mistakes:["Letting quantity go negative because a check is missing.","Returning error strings instead of raising exceptions.","Exposing the internal dict so other code bypasses the rules."],
recap:["Model each concept as a class with its own rules.","Raise specific domain exceptions.","Use dunder methods so collections feel built-in.","Generators provide filtered views lazily."],
qs:[
{q:"What does this print?",c:"class Inv:\n    def __init__(self): self._items = {\"A1\": 3, \"B2\": 0}\n    def __len__(self): return len(self._items)\n    def __contains__(self, sku): return sku in self._items\n    def low(self):\n        for k, v in self._items.items():\n            if v < 1: yield k\ni = Inv()\nprint(len(i), \"A1\" in i, list(i.low()))",a:"2 True ['B2']",p:1,w:"Dunder methods and a generator give a natural interface."},
{q:"Why define OutOfStock instead of raising ValueError?",o:["ValueError is deprecated","Callers can handle the business-rule failure specifically","It's faster"],a:1,w:"Specific exceptions let callers react precisely."},
{q:"What is a rule that must always hold true for an object, like 'stock is never negative'?",a:["invariant","an invariant"],w:"Classes protect their invariants."},
{q:"Inventory contains Products. Which relationship is that?",o:["Inheritance","Composition"],a:1,w:"An inventory has products; it isn't a product."},
{q:"What does this print?",c:"class OutOfStock(Exception): pass\ndef sell(stock, n):\n    if n > stock: raise OutOfStock(f\"only {stock} left\")\n    return stock - n\ntry:\n    sell(2, 5)\nexcept OutOfStock as e:\n    print(e)",a:"only 2 left",p:1,w:"The custom exception carries a helpful message."}
]});
