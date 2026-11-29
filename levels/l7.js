LEVELS.push({n:7,title:"Expert Python",
blurb:"How Python runs your code, the object and memory model, descriptors and metaprogramming, pattern matching, design patterns and architecture, extending Python with C and Rust, and how experts keep growing. Ends with building your own programming language.",
lessons:[
{t:"How Python runs your code",m:30,
b:`<p>When you run a <code>.py</code> file, the standard implementation, <strong>CPython</strong> (written in C), works in stages:</p>
<ol><li><strong>Tokenizing:</strong> the source text is split into tokens: names, numbers, operators, indentation.</li><li><strong>Parsing:</strong> tokens become an <strong>Abstract Syntax Tree (AST)</strong>, a tree describing the program's structure. <code>1 + 2 * 3</code> becomes Add(1, Mult(2, 3)).</li><li><strong>Compiling:</strong> the AST becomes <strong>bytecode</strong>, simple instructions for a virtual machine. These are cached in <code>__pycache__/*.pyc</code> files so imports are faster next time.</li><li><strong>Executing:</strong> the CPython <strong>virtual machine</strong> runs the bytecode one instruction at a time, using a stack. Recent versions (3.11+) specialize instructions as they run, which made Python much faster, and 3.13 began adding an experimental JIT compiler.</li></ol>
<h3>Look inside</h3>
<ul><li><code>ast.parse(source)</code> gives you the tree; <code>ast.dump(tree, indent=2)</code> prints it.</li><li><code>dis.dis(func)</code> disassembles bytecode, showing the actual instructions your code becomes.</li><li><code>compile()</code>, <code>exec()</code> and <code>eval()</code> run each stage yourself.</li></ul>
<h3>Why experts care</h3>
<p>The AST is how real tools work: linters (Ruff), formatters, type checkers, test frameworks (pytest rewrites your <code>assert</code> statements to give helpful failure messages), and code transformers all read and walk the AST. Knowing bytecode explains performance details, like why local variables are faster than globals (different instructions).</p>
<h3>Never eval untrusted input</h3>
<p><code>eval(user_text)</code> runs <em>any</em> code, including code that deletes your files. If you need to evaluate maths from users, parse it to an AST and only allow safe node types. That's this lesson's task.</p>
<p>Other Python implementations exist: <strong>PyPy</strong> (a JIT-compiling Python that's often much faster), <strong>MicroPython</strong> (for microcontrollers), and <strong>Pyodide</strong>, CPython compiled to WebAssembly, which is what's running on this page.</p>`,
ex:R`import ast, dis

source = "total = price * qty + 5"
tree = ast.parse(source)
print(ast.dump(tree.body[0], indent=2))

def add_tax(price):
    rate = 0.0925
    return price * (1 + rate)

dis.dis(add_tax)

code = compile("print(6 * 7)", "<demo>", "exec")
print(type(code).__name__, code.co_names)
exec(code)

names = [n.id for n in ast.walk(ast.parse("x = a + b * c")) if isinstance(n, ast.Name)]
print(names)`,
task:`<p>Write <code>safe_eval(expr)</code>, a calculator that's safe to expose to users. Parse with <code>ast.parse(expr, mode="eval")</code> and evaluate the tree yourself, recursively, allowing only:</p><ul><li>number constants (int or float, not bool)</li><li>binary operators <code>+ - * / // % **</code></li><li>unary <code>+</code> and <code>-</code></li><li>names from the dict <code>SAFE_NAMES</code> (<code>pi</code>, <code>e</code>, <code>tau</code>)</li></ul><p>Anything else (function calls, attribute access, strings, other names) must raise <code>ValueError</code>. Also raise <code>ValueError</code> for <code>**</code> with an exponent above 100, to prevent denial-of-service. Do <strong>not</strong> use <code>eval</code> or <code>exec</code>.</p>`,
st:R`import ast, math, operator

SAFE_NAMES = {"pi": math.pi, "e": math.e, "tau": math.tau}
BIN_OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul,
           ast.Div: operator.truediv, ast.FloorDiv: operator.floordiv,
           ast.Mod: operator.mod, ast.Pow: operator.pow}

def safe_eval(expr):
    pass

print(safe_eval("2 + 3 * (4 - 1) ** 2"))
`,
ck:R`import math
se = g["safe_eval"]
assert se("2 + 3 * (4 - 1) ** 2") == 29, "2 + 3 * (4 - 1) ** 2 should be 29"
assert se("-(7 // 2) + 10 % 4") == -1 and se("+5 / 2") == 2.5, "Unary operators, //, % and / should work"
assert abs(se("2 * pi") - math.tau) < 1e-12, "Names in SAFE_NAMES should work"
for bad in ("__import__('os')", "open('x')", "(1).real", "'a' * 3", "x + 1", "True + 1", "[1, 2]", "2 ** 1000", "lambda: 1"):
    try:
        se(bad); raise AssertionError(f"safe_eval({bad!r}) should raise ValueError")
    except ValueError: pass
    except SyntaxError: pass
body = src.split("def safe_eval", 1)[1]
assert "eval(" not in body.replace("safe_eval(", "").replace("_eval(", "") and "exec(" not in body, "Don't use eval or exec"`,
h:`def walk(node): if isinstance(node, ast.Expression): return walk(node.body). Constant: check type(node.value) in (int, float). BinOp: op = BIN_OPS.get(type(node.op)); evaluate left and right; check the Pow limit. UnaryOp: USub/UAdd. Name: SAFE_NAMES lookup. Otherwise raise ValueError.`,
s:R`import ast, math, operator

SAFE_NAMES = {"pi": math.pi, "e": math.e, "tau": math.tau}
BIN_OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul,
           ast.Div: operator.truediv, ast.FloorDiv: operator.floordiv,
           ast.Mod: operator.mod, ast.Pow: operator.pow}

def _walk(node):
    if isinstance(node, ast.Expression):
        return _walk(node.body)
    if isinstance(node, ast.Constant) and type(node.value) in (int, float):
        return node.value
    if isinstance(node, ast.BinOp) and type(node.op) in BIN_OPS:
        left, right = _walk(node.left), _walk(node.right)
        if isinstance(node.op, ast.Pow) and abs(right) > 100:
            raise ValueError("exponent too large")
        return BIN_OPS[type(node.op)](left, right)
    if isinstance(node, ast.UnaryOp) and isinstance(node.op, (ast.UAdd, ast.USub)):
        value = _walk(node.operand)
        return -value if isinstance(node.op, ast.USub) else +value
    if isinstance(node, ast.Name) and node.id in SAFE_NAMES:
        return SAFE_NAMES[node.id]
    raise ValueError(f"not allowed: {type(node).__name__}")

def safe_eval(expr):
    return _walk(ast.parse(expr, mode="eval"))

print(safe_eval("2 + 3 * (4 - 1) ** 2"))`},

{t:"Names, objects and mutability",m:28,
b:`<p>The single most important mental model in Python: <strong>variables are names that point to objects</strong>. They are labels, not boxes. Assignment never copies; it attaches another label to the same object.</p>
<pre>a = [1, 2]
b = a          # b points to the SAME list
b.append(3)
print(a)       # [1, 2, 3]</pre>
<h3>Identity vs equality</h3>
<ul><li><code>==</code> asks "equal value?" (calls <code>__eq__</code>). <code>is</code> asks "the very same object?" (same <code>id()</code>).</li><li>Use <code>is</code> only for singletons: <code>x is None</code>, <code>x is True</code>. Never for numbers or strings: small ints and some strings are cached, so <code>is</code> sometimes "works" by accident and then fails mysteriously.</li></ul>
<h3>Mutable vs immutable</h3>
<p>Immutable: int, float, str, tuple, frozenset, bytes. Mutable: list, dict, set, most objects. "Changing" an immutable value (<code>s += "x"</code>) creates a new object and moves the label. A tuple is immutable, but if it <em>contains</em> a list, that list can still change.</p>
<h3>Function arguments: "pass by object reference"</h3>
<p>A function receives a label to the same object. Mutating it (<code>lst.append</code>) is visible to the caller; reassigning the parameter (<code>lst = []</code>) isn't.</p>
<h3>The mutable default argument trap</h3>
<p>Default values are created <strong>once</strong>, when the <code>def</code> runs, not on each call. So <code>def add(x, items=[])</code> shares one list across every call. The fix: <code>items=None</code>, then <code>if items is None: items = []</code>.</p>
<h3>Copying</h3>
<p><code>copy.copy(x)</code> (or <code>lst[:]</code>, <code>dict(d)</code>) is a <strong>shallow</strong> copy: a new outer container holding the <em>same</em> inner objects. <code>copy.deepcopy(x)</code> copies all the way down. <code>[[0] * 3] * 3</code> is a famous trap: three references to one inner list.</p>
<h3>Hashability</h3>
<p>Dict keys and set members must be <strong>hashable</strong>: their hash can never change, which in practice means immutable. That's why lists can't be keys but tuples of immutable things can.</p>`,
ex:R`import copy

a = [1, 2]
b = a
b.append(3)
print(a, a is b, id(a) == id(b))

grid = [[0] * 3] * 3
grid[0][0] = 9
print(grid)                     # all rows changed!
grid = [[0] * 3 for _ in range(3)]
grid[0][0] = 9
print(grid)

def bad_add(x, items=[]):
    items.append(x)
    return items
print(bad_add(1), bad_add(2))   # the same list both times

nested = {"lifts": ["squat"]}
shallow, deep = copy.copy(nested), copy.deepcopy(nested)
nested["lifts"].append("bench")
print(shallow, deep)

t = (1, [2])
t[1].append(3)
print(t)
try:
    hash(t)
except TypeError as e:
    print("unhashable:", e)`,
task:`<ol><li>Fix <code>add_reading(value, readings=[])</code> so each call without a list starts fresh, while a list that's passed in is still appended to and returned.</li><li>Write <code>freeze(obj)</code> that converts a nested structure into a hashable equivalent, recursively: lists and tuples → tuples, sets → frozensets, dicts → a tuple of <code>(key, frozen_value)</code> pairs <strong>sorted by key</strong>. Other values are returned unchanged.</li><li>Write <code>safe_update(config, changes)</code> that returns a <strong>new</strong> dict with changes applied, without modifying <code>config</code> or anything nested inside it (use <code>copy.deepcopy</code>). Nested dicts in changes merge into nested dicts in config rather than replacing them.</li></ol>`,
st:R`import copy

def add_reading(value, readings=[]):
    readings.append(value)
    return readings

def freeze(obj):
    pass

def safe_update(config, changes):
    pass
`,
ck:R`ar = g["add_reading"]; fr = g["freeze"]; su = g["safe_update"]
assert ar(1) == [1] and ar(2) == [2], "Each call without a list should start a fresh list"
mine = [0]; assert ar(5, mine) is mine and mine == [0, 5], "A passed-in list should be appended to and returned"
f = fr({"b": [1, {2, 3}], "a": {"x": (4, [5])}})
assert f == (("a", (("x", (4, (5,))),)), ("b", (1, frozenset({2, 3})))), f"freeze result is wrong: {f}"
hash(f)
assert fr({"k": 1}) == fr({"k": 1}) and fr(7) == 7, "freeze should be deterministic and leave plain values alone"
cfg = {"theme": "dark", "limits": {"daily": 5, "weekly": 20}, "tags": ["a"]}
new = su(cfg, {"limits": {"daily": 8}, "beta": True})
assert new == {"theme": "dark", "limits": {"daily": 8, "weekly": 20}, "tags": ["a"], "beta": True}, f"safe_update result is wrong: {new}"
assert cfg == {"theme": "dark", "limits": {"daily": 5, "weekly": 20}, "tags": ["a"]}, "config must not be modified"
new["tags"].append("b"); assert cfg["tags"] == ["a"], "The new dict must not share nested objects with config"`,
h:`freeze: isinstance checks in order: dict → tuple(sorted((k, freeze(v)) for k, v in obj.items())); list/tuple → tuple(freeze(x) for x in obj); set → frozenset(freeze(x) ...). safe_update: result = copy.deepcopy(config), then a recursive merge.`,
s:R`import copy

def add_reading(value, readings=None):
    if readings is None:
        readings = []
    readings.append(value)
    return readings

def freeze(obj):
    if isinstance(obj, dict):
        return tuple(sorted((k, freeze(v)) for k, v in obj.items()))
    if isinstance(obj, (list, tuple)):
        return tuple(freeze(x) for x in obj)
    if isinstance(obj, (set, frozenset)):
        return frozenset(freeze(x) for x in obj)
    return obj

def _merge(target, changes):
    for key, value in changes.items():
        if isinstance(value, dict) and isinstance(target.get(key), dict):
            _merge(target[key], value)
        else:
            target[key] = copy.deepcopy(value)

def safe_update(config, changes):
    result = copy.deepcopy(config)
    _merge(result, changes)
    return result`},

{t:"Memory and garbage collection",m:28,
b:`<p>Python manages memory for you, but experts know how, because it explains memory leaks, performance and some surprising behaviour.</p>
<h3>Reference counting</h3>
<p>Every object keeps a count of how many references point to it. Assigning a name, putting it in a list or passing it to a function increases the count; <code>del</code>, reassignment or a name going out of scope decreases it. When the count reaches <strong>zero, the object is freed immediately</strong>. <code>sys.getrefcount(x)</code> shows the count (it's one higher than you'd expect, because passing x to the function adds a temporary reference).</p>
<h3>The cycle collector</h3>
<p>Reference counting can't free <strong>cycles</strong>: if A points to B and B points to A, both counts stay above zero even when nothing else can reach them. CPython's <strong>generational garbage collector</strong> (the <code>gc</code> module) periodically finds and frees such unreachable cycles. New objects are checked often; objects that survive are checked less, since most objects die young.</p>
<h3>Weak references</h3>
<p>A <code>weakref</code> points to an object <em>without</em> keeping it alive. Caches and registries often use <code>weakref.WeakValueDictionary</code> so that objects disappear from the cache once nothing else uses them, instead of leaking memory forever.</p>
<h3>Making objects smaller</h3>
<p>Normally each object stores its attributes in a per-instance dict. <code>__slots__ = ("x", "y")</code> replaces that with fixed slots: less memory per object and slightly faster attribute access, at the cost of not being able to add new attributes. It matters when you create millions of objects. <code>sys.getsizeof</code> reports an object's own size (not the things it refers to); <code>tracemalloc</code> tracks where memory is allocated.</p>
<h3>Common leaks in real programs</h3>
<p>Ever-growing global caches or lists, unremoved event listeners, references held by long-lived objects, and closures capturing large data. Use bounded caches (<code>lru_cache(maxsize=...)</code>) and weak references where appropriate.</p>`,
ex:R`import sys, gc, weakref

class Node:
    def __init__(self, name):
        self.name = name
        self.other = None
    def __del__(self):
        print(f"freed {self.name}")

a = Node("a")
print("refcount:", sys.getrefcount(a))
del a                                   # count hits 0: freed immediately

x, y = Node("x"), Node("y")
x.other, y.other = y, x                 # a cycle
del x, y
print("cycle still alive... collecting:")
gc.collect()

class Big:
    pass
obj = Big()
ref = weakref.ref(obj)
print(ref() is obj)
del obj
print(ref())                            # None: the weak ref didn't keep it alive

class P:  pass
class S:
    __slots__ = ("x", "y")
p, s = P(), S()
p.x = s.x = 1
print(sys.getsizeof(p) + sys.getsizeof(p.__dict__), "vs", sys.getsizeof(s), "bytes")
try:
    s.z = 3
except AttributeError as e:
    print(e)`,
task:`<ol><li>Write a class <code>Pixel</code> with <code>__slots__</code> for <code>x</code>, <code>y</code> and <code>color</code>, an <code>__init__</code> setting them, and no <code>__dict__</code>.</li><li>Write a class <code>Registry</code> that tracks live objects by name <strong>without keeping them alive</strong>: <code>register(name, obj)</code>, <code>get(name)</code> (returns the object or <code>None</code>), and <code>__len__</code> (the number of objects still alive). Use <code>weakref.WeakValueDictionary</code>.</li><li>Write <code>make_cycle()</code> that creates two objects referencing each other and returns a <code>weakref.ref</code> to one of them (and keeps no other references). After <code>gc.collect()</code>, the weak ref should return None.</li></ol>`,
st:R`import gc, weakref

class Pixel:
    pass

class Registry:
    pass

def make_cycle():
    pass
`,
ck:R`import gc, weakref
Px = g["Pixel"]; Rg = g["Registry"]; mc = g["make_cycle"]
p = Px(1, 2, "red")
assert (p.x, p.y, p.color) == (1, 2, "red"), "Pixel should store x, y, color"
assert not hasattr(p, "__dict__"), "Pixel should use __slots__ (no __dict__)"
try:
    p.alpha = 1; raise AssertionError("Pixel shouldn't accept new attributes")
except AttributeError: pass
class Thing: pass
r = Rg(); t1, t2 = Thing(), Thing()
r.register("a", t1); r.register("b", t2)
assert len(r) == 2 and r.get("a") is t1 and r.get("zzz") is None, "register/get/len should work"
del t1; gc.collect()
assert len(r) == 1 and r.get("a") is None, "Registry must not keep objects alive"
ref = mc()
assert isinstance(ref, weakref.ref), "make_cycle should return a weakref.ref"
gc.collect()
assert ref() is None, "After gc.collect(), the cycle should be freed"`,
h:`Registry: self._items = weakref.WeakValueDictionary(); len(self._items). make_cycle: a, b = Obj(), Obj(); a.other = b; b.other = a; return weakref.ref(a). The class needs to support weak refs (normal classes do).`,
s:R`import gc, weakref

class Pixel:
    __slots__ = ("x", "y", "color")

    def __init__(self, x, y, color):
        self.x, self.y, self.color = x, y, color

class Registry:
    def __init__(self):
        self._items = weakref.WeakValueDictionary()

    def register(self, name, obj):
        self._items[name] = obj

    def get(self, name):
        return self._items.get(name)

    def __len__(self):
        return len(self._items)

class _Node:
    pass

def make_cycle():
    a, b = _Node(), _Node()
    a.other, b.other = b, a
    return weakref.ref(a)`},

{t:"Descriptors and attribute lookup",m:30,
b:`<p>What actually happens when you write <code>obj.name</code>? The answer explains properties, methods, <code>classmethod</code>, <code>__slots__</code>, and how ORMs like Django's make <code>model.field</code> magic.</p>
<h3>The lookup order</h3>
<ol><li>Python calls <code>type(obj).__getattribute__(obj, "name")</code>.</li><li>It searches the class and its parents, in <strong>MRO</strong> order (Method Resolution Order, <code>Cls.__mro__</code>), for "name". If it finds a <strong>data descriptor</strong> (an object with <code>__get__</code> and <code>__set__</code>), that wins.</li><li>Otherwise it checks the instance's own <code>__dict__</code>.</li><li>Otherwise it uses a non-data descriptor (only <code>__get__</code>; functions are these) or a plain class attribute.</li><li>If all of that fails, <code>__getattr__</code> is called, if defined. Then AttributeError.</li></ol>
<h3>Descriptors</h3>
<p>A descriptor is an object, stored as a class attribute, that controls access to an attribute:</p>
<ul><li><code>__get__(self, obj, objtype)</code>: called on read. <code>obj</code> is None when accessed on the class itself.</li><li><code>__set__(self, obj, value)</code>: called on write.</li><li><code>__set_name__(self, owner, name)</code>: called once when the class is created, telling the descriptor its attribute name.</li></ul>
<p><code>property</code> is just a built-in descriptor. <strong>Methods</strong> are too: functions have a <code>__get__</code> that binds them to the instance, and that's where <code>self</code> comes from. Reusable descriptors let you write validation once (like "must be a positive number") and apply it to any number of attributes in any number of classes.</p>
<h3>__getattr__ vs __getattribute__</h3>
<p><code>__getattr__</code> runs only when normal lookup <em>fails</em>: safe and useful for proxies, wrappers and dynamic attributes. <code>__getattribute__</code> runs for <em>every</em> access: powerful and easy to break with infinite recursion. You'll rarely need it.</p>
<h3>MRO and multiple inheritance</h3>
<p>With several parents, Python orders classes using the <strong>C3 linearization</strong> algorithm, so each class appears once and before its parents. <code>super()</code> means "the next class in the MRO", not simply "my parent". That's what makes cooperative <strong>mixins</strong> work.</p>`,
ex:R`class Positive:
    def __set_name__(self, owner, name):
        self.name = "_" + name
    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        return getattr(obj, self.name)
    def __set__(self, obj, value):
        if value <= 0:
            raise ValueError(f"{self.name[1:]} must be positive, got {value}")
        setattr(obj, self.name, value)

class Product:
    price = Positive()
    qty = Positive()
    def __init__(self, price, qty):
        self.price, self.qty = price, qty

p = Product(9.99, 3)
print(p.price, p.__dict__)
try:
    p.qty = 0
except ValueError as e:
    print(e)

class Proxy:
    def __init__(self, target):
        self._target = target
    def __getattr__(self, name):        # only when normal lookup fails
        print(f"(forwarding .{name})")
        return getattr(self._target, name)
print(Proxy("hello").upper())

class A:
    def hi(self): return "A"
class B(A):
    def hi(self): return "B>" + super().hi()
class C(A):
    def hi(self): return "C>" + super().hi()
class D(B, C):
    def hi(self): return "D>" + super().hi()
print(D().hi(), [k.__name__ for k in D.__mro__])
print(Product.price, type(Product.__dict__["__init__"]).__name__)`,
task:`<ol><li>Write a descriptor <code>Typed(kind, *, min_value=None)</code> that stores values in the instance's <code>__dict__</code> under the attribute's own name (use <code>__set_name__</code>), raises <code>TypeError</code> if a value isn't an instance of <code>kind</code>, and raises <code>ValueError</code> if <code>min_value</code> is given and the value is smaller. Reading it on the class returns the descriptor itself.</li><li>Use it in a class <code>Lift</code> with <code>name = Typed(str)</code>, <code>weight = Typed((int, float), min_value=0)</code>, <code>reps = Typed(int, min_value=1)</code>, and an <code>__init__</code>.</li><li>Write <code>class Settings</code> whose <code>__init__(self, **values)</code> stores them, where reading a missing attribute returns <code>None</code> instead of raising (use <code>__getattr__</code>), but names starting with <code>_</code> still raise <code>AttributeError</code>.</li></ol>`,
st:``,
ck:R`T = g["Typed"]; L = g["Lift"]; St = g["Settings"]
l = L("squat", 225, 5)
assert (l.name, l.weight, l.reps) == ("squat", 225, 5), "Lift should store its values"
assert l.__dict__ == {"name": "squat", "weight": 225, "reps": 5}, f"Store values in the instance __dict__ under the attribute's own name; got {l.__dict__}"
assert isinstance(L.weight, T), "Reading on the class should return the descriptor"
l.weight = 227.5
for bad, exc in ((lambda: setattr(l, "reps", 2.5), TypeError), (lambda: setattr(l, "reps", 0), ValueError), (lambda: setattr(l, "name", 7), TypeError), (lambda: setattr(l, "weight", -5), ValueError)):
    try:
        bad(); raise AssertionError(f"Expected {exc.__name__}")
    except exc: pass
s = St(theme="dark", units="lb")
assert s.theme == "dark" and s.missing is None, "Missing settings should read as None"
try:
    s._secret; raise AssertionError("Names starting with _ should still raise AttributeError")
except AttributeError: pass`,
h:`Because Typed defines __set__, it's a data descriptor, so it wins even though the value sits in obj.__dict__[self.name]. In __get__: if obj is None: return self; return obj.__dict__[self.name]. Settings.__getattr__: if name.startswith("_"): raise AttributeError(name); return None.`,
s:R`class Typed:
    def __init__(self, kind, *, min_value=None):
        self.kind, self.min_value = kind, min_value

    def __set_name__(self, owner, name):
        self.name = name

    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        return obj.__dict__[self.name]

    def __set__(self, obj, value):
        if not isinstance(value, self.kind):
            raise TypeError(f"{self.name} must be {self.kind}, got {type(value).__name__}")
        if self.min_value is not None and value < self.min_value:
            raise ValueError(f"{self.name} must be >= {self.min_value}")
        obj.__dict__[self.name] = value

class Lift:
    name = Typed(str)
    weight = Typed((int, float), min_value=0)
    reps = Typed(int, min_value=1)

    def __init__(self, name, weight, reps):
        self.name, self.weight, self.reps = name, weight, reps

class Settings:
    def __init__(self, **values):
        self.__dict__.update(values)

    def __getattr__(self, name):
        if name.startswith("_"):
            raise AttributeError(name)
        return None`},

{t:"Metaprogramming: code that writes code",m:30,
b:`<p><strong>Metaprogramming</strong> means code that creates or modifies other code (classes and functions) while the program runs. Frameworks use it heavily: Django models, dataclasses, SQLAlchemy, Pydantic and pytest all rely on it. Used well, it removes huge amounts of repetitive code. Used carelessly, it creates magic nobody can debug.</p>
<h3>Classes are objects too</h3>
<p>A class is created at runtime by calling its <strong>metaclass</strong>, which is <code>type</code> by default. <code>type("Dog", (Animal,), {"sound": "woof"})</code> builds a class exactly like a <code>class</code> statement would. So code can create classes from data.</p>
<h3>The tools, simplest first</h3>
<ol><li><strong>Decorators</strong> on functions (Level 3).</li><li><strong>Class decorators:</strong> a function that receives a class, modifies or registers it, and returns it. <code>@dataclass</code> is one: it reads your annotations and generates methods.</li><li><strong><code>__init_subclass__</code></strong>: a classmethod on a base class that runs whenever a subclass is defined. Perfect for <strong>plugin registries</strong> and enforcing rules on subclasses. This covers most cases that used to need metaclasses.</li><li><strong>Metaclasses</strong> (<code>class Base(metaclass=Meta)</code>): customize class creation itself through <code>__new__</code>, <code>__init__</code> or <code>__prepare__</code>. Rarely needed. As Tim Peters put it: "if you wonder whether you need them, you don't".</li></ol>
<h3>Introspection</h3>
<p>Programs can examine themselves: <code>type()</code>, <code>isinstance</code>, <code>getattr</code>/<code>setattr</code>/<code>hasattr</code>, <code>vars()</code>, <code>dir()</code>, <code>__annotations__</code>, and the <code>inspect</code> module (function signatures, source code, the call stack). FastAPI reads your function signatures with <code>inspect</code> to know which parameters to fill from the URL.</p>`,
ex:R`import inspect

class Exporter:
    registry = {}
    def __init_subclass__(cls, fmt=None, **kwargs):
        super().__init_subclass__(**kwargs)
        if fmt is None:
            raise TypeError(f"{cls.__name__} must declare fmt=")
        Exporter.registry[fmt] = cls

class CsvExporter(Exporter, fmt="csv"):
    def export(self, rows): return "\n".join(",".join(map(str, r)) for r in rows)

class JsonExporter(Exporter, fmt="json"):
    def export(self, rows): return str(rows)

print(Exporter.registry)
print(Exporter.registry["csv"]().export([(1, 2), (3, 4)]))

def auto_repr(cls):                      # a class decorator
    fields = list(inspect.signature(cls.__init__).parameters)[1:]
    def __repr__(self):
        args = ", ".join(f"{f}={getattr(self, f)!r}" for f in fields)
        return f"{cls.__name__}({args})"
    cls.__repr__ = __repr__
    return cls

@auto_repr
class Meal:
    def __init__(self, name, protein):
        self.name, self.protein = name, protein
print(Meal("chicken bowl", 52))

Dog = type("Dog", (), {"sound": "woof", "speak": lambda self: self.sound})
print(Dog().speak(), type(Dog), type(type))`,
task:`<ol><li>Write a base class <code>Command</code> using <code>__init_subclass__</code> so that every subclass is registered in <code>Command.commands</code> under a name: the <code>name=</code> class keyword if given, otherwise the class name lowercased. Raise <code>TypeError</code> at class creation if a subclass doesn't define a <code>run</code> method, or if the name is already taken.</li><li>Write <code>dispatch(line)</code>: split the line into words, look up the first word in the registry, create an instance, and return <code>instance.run(*rest)</code>. Unknown commands return <code>"unknown command: X"</code>.</li><li>Write a class decorator <code>validated</code> that wraps <code>__init__</code> so that any argument whose annotation (from the original <code>__init__</code>) is a type is checked with <code>isinstance</code>, raising <code>TypeError</code> if it fails.</li></ol>`,
st:R`import functools, inspect

class Command:
    commands = {}

def dispatch(line):
    pass

def validated(cls):
    pass
`,
ck:R`C = g["Command"]; d = g["dispatch"]; v = g["validated"]
class Greet(C):
    def run(self, name="there"): return f"hi {name}"
class Add(C, name="plus"):
    def run(self, *nums): return sum(int(n) for n in nums)
assert C.commands.get("greet") is Greet and C.commands.get("plus") is Add, "Subclasses should register by name (keyword or lowercased class name)"
assert d("greet Nigel") == "hi Nigel" and d("plus 2 3 5") == 10 and d("nope x") == "unknown command: nope", "dispatch should run commands"
for make in (lambda: type("NoRun", (C,), {}), lambda: type("Dup", (C,), {"run": lambda self: 1}, name="plus")):
    try:
        make(); raise AssertionError("Missing run, or a duplicate name, should raise TypeError")
    except TypeError: pass
@v
class Set_:
    def __init__(self, lift: str, reps: int, note=None):
        self.lift, self.reps, self.note = lift, reps, note
s = Set_("squat", 5, note=3)
assert (s.lift, s.reps, s.note) == ("squat", 5, 3), "validated should keep __init__ working (unannotated args unchecked)"
for bad in (lambda: Set_(5, 5), lambda: Set_("squat", reps="5")):
    try:
        bad(); raise AssertionError("Wrong types should raise TypeError")
    except TypeError: pass`,
h:`__init_subclass__(cls, name=None, **kw): key = name or cls.__name__.lower(); check callable(getattr(cls, "run", None)) and key not in Command.commands. validated: sig = inspect.signature(orig); in the wrapper, bound = sig.bind(self, *args, **kwargs), then check each annotation that is a type. Careful: unannotated parameters have the annotation inspect.Parameter.empty, which is itself a class, so skip it.`,
s:R`import functools, inspect

class Command:
    commands = {}

    def __init_subclass__(cls, name=None, **kwargs):
        super().__init_subclass__(**kwargs)
        key = name or cls.__name__.lower()
        if not callable(getattr(cls, "run", None)):
            raise TypeError(f"{cls.__name__} must define run()")
        if key in Command.commands:
            raise TypeError(f"command {key!r} already exists")
        Command.commands[key] = cls

def dispatch(line):
    word, *rest = line.split()
    cls = Command.commands.get(word)
    if cls is None:
        return f"unknown command: {word}"
    return cls().run(*rest)

def validated(cls):
    original = cls.__init__
    sig = inspect.signature(original)

    @functools.wraps(original)
    def __init__(self, *args, **kwargs):
        bound = sig.bind(self, *args, **kwargs)
        for name, value in bound.arguments.items():
            ann = sig.parameters[name].annotation
            if ann is inspect.Parameter.empty or not isinstance(ann, type):
                continue
            if not isinstance(value, ann):
                raise TypeError(f"{name} must be {ann.__name__}, got {type(value).__name__}")
        original(self, *args, **kwargs)

    cls.__init__ = __init__
    return cls`},

{t:"Structural pattern matching",m:25,
b:`<p>Python 3.10 added <code>match</code>/<code>case</code>: <strong>structural pattern matching</strong>. It's far more than a "switch" statement: it matches the <em>shape</em> of data and pulls values out of it in one step, which makes code that handles commands, messages, JSON and syntax trees dramatically clearer.</p>
<pre>match command.split():
    case ["go", direction]:
        move(direction)
    case ["drop", *items]:
        drop(items)
    case ["quit" | "exit"]:
        quit()
    case _:
        print("unknown")</pre>
<h3>Kinds of patterns</h3>
<table>
<tr><td>Literal</td><td><code>case 404:</code>, <code>case "quit":</code>, <code>case None:</code></td></tr>
<tr><td>Capture</td><td><code>case [x, y]:</code> binds x and y</td></tr>
<tr><td>Wildcard</td><td><code>case _:</code> matches anything (the default case)</td></tr>
<tr><td>Sequence</td><td><code>case [first, *rest]:</code></td></tr>
<tr><td>Mapping</td><td><code>case {"type": "order", "id": oid}:</code> matches dicts with these keys (extra keys allowed)</td></tr>
<tr><td>Class</td><td><code>case Point(x=0, y=y):</code>; with dataclasses, <code>case Point(0, y):</code> works by position</td></tr>
<tr><td>OR</td><td><code>case "y" | "yes":</code></td></tr>
<tr><td>Guard</td><td><code>case [x, y] if x == y:</code></td></tr>
<tr><td>Type check</td><td><code>case int(n) | float(n):</code></td></tr>
<tr><td>Capture a whole sub-pattern</td><td><code>case {"items": [*_] as items}:</code></td></tr>
</table>
<p>Plain names in a pattern <em>capture</em>, they don't compare: <code>case RED:</code> would match anything and bind it to RED. To compare with a constant, use a dotted name like <code>case Color.RED:</code>.</p>
<h3>The walrus operator</h3>
<p>Also modern: <code>:=</code> assigns inside an expression: <code>if (n := len(items)) &gt; 10: print(f"{n} is too many")</code>, or <code>while (line := f.readline()):</code>. Use it to avoid computing something twice, not to cram code onto one line.</p>`,
ex:R`from dataclasses import dataclass

@dataclass
class Point:
    x: float
    y: float

def describe(p):
    match p:
        case Point(0, 0):
            return "origin"
        case Point(0, y):
            return f"on the y-axis at {y}"
        case Point(x, y) if x == y:
            return "on the diagonal"
        case Point():
            return "somewhere else"
        case _:
            return "not a point"

for p in [Point(0, 0), Point(0, 5), Point(3, 3), Point(1, 2), "hi"]:
    print(describe(p))

def handle(event):
    match event:
        case {"type": "order", "items": [_, *_] as items, "total": float(t) | int(t)}:
            return f"order of {len(items)} items, ${"$"}{t}"
        case {"type": "refund", "id": rid}:
            return f"refund {rid}"
        case {"type": str(kind)}:
            return f"ignored {kind}"
    return "invalid"

print(handle({"type": "order", "items": ["cable", "case"], "total": 24.99}))
print(handle({"type": "refund", "id": 42, "extra": True}), handle({"type": "ping"}), handle(5))
if (n := len("walrus")) > 3:
    print(n)`,
task:`<p>Write <code>interpret(cmd)</code> for a workout-logging chat bot, using <code>match</code>. <code>cmd</code> is a string; match on <code>cmd.lower().split()</code>:</p>
<table>
<tr><td><code>log squat 225x5</code></td><td>return <code>("log", "squat", 225, 5)</code>: the third word must be <code>weight</code>x<code>reps</code> (both whole numbers); otherwise it's invalid</td></tr>
<tr><td><code>log squat 225 5</code></td><td>the same result</td></tr>
<tr><td><code>show</code> or <code>show squat</code></td><td><code>("show", None)</code> or <code>("show", "squat")</code></td></tr>
<tr><td><code>undo</code>, <code>undo 3</code></td><td><code>("undo", 1)</code> or <code>("undo", 3)</code>; the count must be a positive number</td></tr>
<tr><td><code>help</code>, <code>?</code> or <code>h</code></td><td><code>("help",)</code></td></tr>
<tr><td>anything else, including an empty string</td><td><code>("error", cmd)</code> with the original text</td></tr>
</table>`,
st:R`def interpret(cmd):
    match cmd.lower().split():
        case _:
            return ("error", cmd)
`,
ck:R`it = g["interpret"]
cases = {
    "log squat 225x5": ("log", "squat", 225, 5), "LOG Bench 135 10": ("log", "bench", 135, 10),
    "show": ("show", None), "show squat": ("show", "squat"), "undo": ("undo", 1), "undo 3": ("undo", 3),
    "help": ("help",), "?": ("help",), "h": ("help",),
    "log squat heavy": ("error", "log squat heavy"), "log squat 225x": ("error", "log squat 225x"),
    "undo 0": ("error", "undo 0"), "undo two": ("error", "undo two"), "": ("error", ""), "dance": ("error", "dance"),
    "show a b": ("error", "show a b"),
}
for c, want in cases.items():
    assert it(c) == want, f"interpret({c!r}) should be {want}, got {it(c)}"
assert src.count("case ") >= 5, "Use match/case patterns"`,
h:R`case ["log", lift, sets] if re.fullmatch(r"\d+x\d+", sets): w, r = sets.split("x") ... case ["log", lift, w, r] if w.isdigit() and r.isdigit(): ... case ["undo", n] if n.isdigit() and int(n) > 0: ... case ["help" | "?" | "h"]:`,
s:R`import re

def interpret(cmd):
    match cmd.lower().split():
        case ["log", lift, sets] if re.fullmatch(r"\d+x\d+", sets):
            weight, reps = sets.split("x")
            return ("log", lift, int(weight), int(reps))
        case ["log", lift, weight, reps] if weight.isdigit() and reps.isdigit():
            return ("log", lift, int(weight), int(reps))
        case ["show"]:
            return ("show", None)
        case ["show", lift]:
            return ("show", lift)
        case ["undo"]:
            return ("undo", 1)
        case ["undo", n] if n.isdigit() and int(n) > 0:
            return ("undo", int(n))
        case ["help" | "?" | "h"]:
            return ("help",)
        case _:
            return ("error", cmd)`},

{t:"Design patterns, the Pythonic way",m:30,
b:`<p><strong>Design patterns</strong> are named, proven solutions to recurring design problems. The classic catalogue (the "Gang of Four" book, 1994) was written for languages like Java and C++. In Python, many patterns shrink to a few lines, because functions are objects and classes are flexible. Knowing the names lets you discuss designs with other engineers in one word.</p>
<table>
<tr><th>Pattern</th><th>Problem</th><th>Pythonic form</th></tr>
<tr><td><strong>Strategy</strong></td><td>swap an algorithm at runtime</td><td>pass a function (<code>key=</code> in sorted is a strategy)</td></tr>
<tr><td><strong>Observer / pub-sub</strong></td><td>notify many listeners when something happens</td><td>a dict of event → list of callbacks</td></tr>
<tr><td><strong>Factory</strong></td><td>create the right class from data</td><td>a dict mapping names to classes; <code>@classmethod</code> constructors</td></tr>
<tr><td><strong>Singleton</strong></td><td>exactly one shared instance</td><td>just use a module: modules are imported once</td></tr>
<tr><td><strong>Decorator</strong></td><td>add behaviour around an object</td><td>Python decorators, or a wrapper class with <code>__getattr__</code></td></tr>
<tr><td><strong>Adapter</strong></td><td>make an incompatible interface fit</td><td>a small wrapper class</td></tr>
<tr><td><strong>Iterator</strong></td><td>traverse a collection</td><td>built into the language (generators)</td></tr>
<tr><td><strong>Command</strong></td><td>represent actions as objects (undo/redo, queues)</td><td>objects with <code>execute()</code>/<code>undo()</code>, or closures</td></tr>
<tr><td><strong>Template method</strong></td><td>fixed steps, customizable parts</td><td>a base class calling overridable hooks</td></tr>
<tr><td><strong>Dependency injection</strong></td><td>don't hard-wire what a class depends on</td><td>pass dependencies in as arguments</td></tr>
</table>
<h3>Principles behind them</h3>
<p><strong>SOLID</strong>: Single responsibility (one reason to change); Open/closed (extend without editing existing code); Liskov substitution (subclasses must work wherever the parent does); Interface segregation (small, focused interfaces); Dependency inversion (depend on abstractions, not concrete details). Plus: composition over inheritance, and YAGNI ("You Aren't Gonna Need It"): don't add a pattern until a real problem calls for it.</p>`,
ex:R`# Strategy: functions as interchangeable algorithms
PRICING = {
    "regular": lambda total: total,
    "member": lambda total: total * 0.9,
    "employee": lambda total: total * 0.7,
}
print({k: round(f(100), 2) for k, f in PRICING.items()})

# Command with undo
class Cart:
    def __init__(self):
        self.items, self.history = [], []
    def execute(self, do, undo):
        do(); self.history.append(undo)
    def add(self, item):
        self.execute(lambda: self.items.append(item), lambda: self.items.remove(item))
    def undo(self):
        if self.history:
            self.history.pop()()

c = Cart()
c.add("cable"); c.add("case")
c.undo()
print(c.items)

# Adapter: make an old API look like the new one
class OldScale:
    def weight_kg(self): return 84.0
class ScaleAdapter:
    def __init__(self, old): self.old = old
    def weight_lb(self): return round(self.old.weight_kg() * 2.20462, 1)
print(ScaleAdapter(OldScale()).weight_lb())`,
task:`<p>Build an <code>EventBus</code> (the observer pattern) for an app:</p><ul><li><code>subscribe(event, callback)</code>: registers a callback and returns an <strong>unsubscribe function</strong> that removes exactly that subscription.</li><li><code>on(event)</code>: a decorator version of subscribe that returns the original function.</li><li><code>publish(event, **data)</code>: calls every callback for that event, in subscription order, with <code>**data</code>, and returns a list of their return values. If a callback raises, the others still run; the exception is collected and the list contains the exception object in that position.</li><li>Subscribing to <code>"*"</code> receives every event, called with <code>event=</code> name plus the data, <em>after</em> the specific subscribers.</li></ul>`,
st:R`class EventBus:
    pass

bus = EventBus()

@bus.on("workout_logged")
def update_streak(lift, weight):
    return f"streak updated for {lift}"

print(bus.publish("workout_logged", lift="squat", weight=225))
`,
ck:R`EB = g["EventBus"]
bus = EB(); seen = []
@bus.on("pr")
def a(lift, weight): seen.append(("a", lift)); return weight + 1
assert a(lift="x", weight=1) == 2, "on() should return the original function"
unsub_b = bus.subscribe("pr", lambda lift, weight: "b")
bus.subscribe("pr", lambda **kw: 1 / 0)
bus.subscribe("*", lambda event, **kw: f"logged {event}")
r = bus.publish("pr", lift="squat", weight=315)
assert r[:2] == [316, "b"] and isinstance(r[2], ZeroDivisionError) and r[3] == "logged pr", f"publish result is wrong: {r}"
unsub_b()
r2 = bus.publish("pr", lift="bench", weight=225)
assert r2[0] == 226 and "b" not in r2 and len(r2) == 3, "Unsubscribe should remove exactly that callback"
unsub_b()
assert bus.publish("nothing") == ["logged nothing"], "Unknown events still reach '*' subscribers"
assert EB().publish("x") == [], "A new bus has no subscribers"`,
h:`self._subs = defaultdict(list). subscribe appends and returns a closure that removes that callback if it's still there. publish: for cb in list(self._subs[event]) then the "*" ones with event=event, each in try/except Exception as e: results.append(e).`,
s:R`from collections import defaultdict

class EventBus:
    def __init__(self):
        self._subs = defaultdict(list)

    def subscribe(self, event, callback):
        self._subs[event].append(callback)
        def unsubscribe():
            if callback in self._subs[event]:
                self._subs[event].remove(callback)
        return unsubscribe

    def on(self, event):
        def decorator(func):
            self.subscribe(event, func)
            return func
        return decorator

    def _call(self, callback, **data):
        try:
            return callback(**data)
        except Exception as exc:
            return exc

    def publish(self, event, **data):
        results = [self._call(cb, **data) for cb in list(self._subs[event])]
        if event != "*":
            results += [self._call(cb, event=event, **data) for cb in list(self._subs["*"])]
        return results

bus = EventBus()

@bus.on("workout_logged")
def update_streak(lift, weight):
    return f"streak updated for {lift}"

print(bus.publish("workout_logged", lift="squat", weight=225))`},

{t:"Software architecture",m:32,
b:`<p>Patterns organize a few classes. <strong>Architecture</strong> organizes a whole system, so it stays understandable, testable and changeable as it grows from 500 lines to 500,000. The biggest cost in software isn't writing code; it's changing it later.</p>
<h3>Layers and separation of concerns</h3>
<p>Keep different kinds of code apart:</p>
<ul><li><strong>Domain / core:</strong> your business rules (an order can't ship before it's paid; protein targets are 0.8 g per lb). Pure Python, with no framework, database or web code.</li><li><strong>Application / services:</strong> use cases that coordinate the domain: "log a workout", "generate the weekly report".</li><li><strong>Adapters / infrastructure:</strong> the outside world: databases, web frameworks, email, payment APIs, the clock.</li></ul>
<p>Dependencies point <strong>inward</strong>: the core knows nothing about FastAPI or PostgreSQL. This idea goes by several names: hexagonal architecture, ports and adapters, clean architecture.</p>
<h3>The Repository pattern</h3>
<p>Define what storage your core needs as an interface (a <code>Protocol</code>: <code>add</code>, <code>get</code>, <code>list</code>), and implement it separately: <code>SqlWorkoutRepo</code> for production and <code>InMemoryWorkoutRepo</code> for tests. Services receive a repository through their constructor (<strong>dependency injection</strong>), so swapping storage, or testing without a database, requires no changes to business logic.</p>
<h3>Inject the things that vary</h3>
<p>Time (<code>datetime.now()</code>), randomness, network calls and configuration should be passed in, not called directly deep inside your code. Then tests can supply a fixed clock and get repeatable results.</p>
<h3>Bigger-picture decisions</h3>
<ul><li><strong>Monolith first.</strong> One well-structured application is far simpler to build, deploy and debug. Split into <strong>microservices</strong> only when separate teams or very different scaling needs truly require it.</li><li><strong>Caching</strong> (Redis) for expensive reads; <strong>queues</strong> (Celery, RQ) for slow background jobs like sending emails; <strong>observability</strong>: logs, metrics and tracing, so you know what's happening in production.</li><li>Write down important decisions and their reasons (Architecture Decision Records). Future you will need them.</li></ul>`,
ex:R`from dataclasses import dataclass
from datetime import date
from typing import Protocol

@dataclass
class Workout:                       # domain
    id: int
    lift: str
    weight: float
    day: date

class WorkoutRepo(Protocol):         # port: what the core needs
    def add(self, w: Workout) -> None: ...
    def all(self) -> list[Workout]: ...

class InMemoryRepo:                  # adapter (a SqlRepo would be another)
    def __init__(self): self._rows = []
    def add(self, w): self._rows.append(w)
    def all(self): return list(self._rows)

class WorkoutService:                # application: depends on the port, not a database
    def __init__(self, repo: WorkoutRepo, today=date.today):
        self.repo, self.today = repo, today
    def log(self, lift, weight):
        w = Workout(len(self.repo.all()) + 1, lift, weight, self.today())
        self.repo.add(w)
        return w

svc = WorkoutService(InMemoryRepo(), today=lambda: date(2026, 11, 29))   # injected clock
print(svc.log("squat", 225))
print(svc.repo.all())`,
task:`<p>Build a small, well-layered personal-record (PR) system:</p><ol><li>A frozen dataclass <code>Entry(user: str, lift: str, weight: float, day: date)</code>.</li><li>A <code>Protocol</code> called <code>EntryRepo</code> with <code>add(entry)</code> and <code>for_user(user) -&gt; list[Entry]</code>, plus <code>InMemoryEntryRepo</code> implementing it.</li><li>A <code>Notifier</code> protocol with <code>send(user: str, message: str)</code>.</li><li><code>PRService(repo, notifier, clock)</code> where <code>clock</code> is a function returning today's date. Method <code>log(user, lift, weight)</code> stores an Entry dated <code>clock()</code>; if it beats that user's previous best for that lift (strictly heavier, and there was a previous entry), it calls <code>notifier.send(user, "New squat PR: 245 (was 235)")</code>, formatting weights with <code>:g</code>. It returns <code>True</code> if it was a PR. Method <code>bests(user)</code> returns a dict of lift → best weight.</li></ol><p>The checker uses its own fake notifier and clock, so your service must use the injected ones.</p>`,
st:R`from dataclasses import dataclass
from datetime import date
from typing import Protocol, Callable
`,
ck:R`from datetime import date
E = g["Entry"]; R_ = g["InMemoryEntryRepo"]; S = g["PRService"]
class FakeNotifier:
    def __init__(self): self.sent = []
    def send(self, user, message): self.sent.append((user, message))
days = iter([date(2026, 11, d) for d in range(1, 30)])
repo, note = R_(), FakeNotifier()
svc = S(repo, note, lambda: next(days))
assert svc.log("nigel", "squat", 235) is False, "The first entry isn't a PR (nothing to beat)"
assert svc.log("nigel", "squat", 225) is False and svc.log("ana", "squat", 300) is False, "Lighter lifts and other users aren't PRs"
assert svc.log("nigel", "squat", 245) is True, "245 beats 235: PR"
assert note.sent == [("nigel", "New squat PR: 245 (was 235)")], f"Notification text is wrong: {note.sent}"
assert svc.log("nigel", "squat", 245) is False, "Equal weight is not a PR"
svc.log("nigel", "bench", 155.5)
assert svc.bests("nigel") == {"squat": 245, "bench": 155.5} and svc.bests("zed") == {}, "bests() is wrong"
es = repo.for_user("nigel")
assert all(isinstance(e, E) for e in es) and es[0].day == date(2026, 11, 1) and es[-1].day == date(2026, 11, 6), "Entries must be stored with the injected clock's dates"
try:
    es[0].weight = 1; raise AssertionError("Entry should be frozen")
except Exception as ex:
    assert type(ex).__name__ == "FrozenInstanceError", "Entry should be a frozen dataclass"`,
h:`In log: previous = [e.weight for e in self.repo.for_user(user) if e.lift == lift]; best = max(previous, default=None). Add the entry. is_pr = best is not None and weight > best. Message: f"New {lift} PR: {weight:g} (was {best:g})".`,
s:R`from dataclasses import dataclass
from datetime import date
from typing import Protocol, Callable

@dataclass(frozen=True)
class Entry:
    user: str
    lift: str
    weight: float
    day: date

class EntryRepo(Protocol):
    def add(self, entry: Entry) -> None: ...
    def for_user(self, user: str) -> list[Entry]: ...

class Notifier(Protocol):
    def send(self, user: str, message: str) -> None: ...

class InMemoryEntryRepo:
    def __init__(self) -> None:
        self._entries: list[Entry] = []

    def add(self, entry: Entry) -> None:
        self._entries.append(entry)

    def for_user(self, user: str) -> list[Entry]:
        return [e for e in self._entries if e.user == user]

class PRService:
    def __init__(self, repo: EntryRepo, notifier: Notifier, clock: Callable[[], date]) -> None:
        self.repo, self.notifier, self.clock = repo, notifier, clock

    def log(self, user: str, lift: str, weight: float) -> bool:
        previous = [e.weight for e in self.repo.for_user(user) if e.lift == lift]
        best = max(previous, default=None)
        self.repo.add(Entry(user, lift, weight, self.clock()))
        is_pr = best is not None and weight > best
        if is_pr:
            self.notifier.send(user, f"New {lift} PR: {weight:g} (was {best:g})")
        return is_pr

    def bests(self, user: str) -> dict[str, float]:
        result: dict[str, float] = {}
        for e in self.repo.for_user(user):
            result[e.lift] = max(result.get(e.lift, e.weight), e.weight)
        return result`},

{t:"Extending Python with C and Rust",m:25,
b:`<p>Python is often called slow, yet it runs some of the world's most performance-critical systems. The trick: Python is the <em>control layer</em>, and the heavy lifting happens in compiled code. NumPy, pandas, PyTorch, cryptography and Pydantic's core are written in C, C++ or Rust and called from Python.</p>
<h3>Your options, easiest first</h3>
<table>
<tr><td><strong>Better algorithm / NumPy</strong></td><td>Always try this first (Level 5's performance lesson).</td></tr>
<tr><td><strong>Numba</strong></td><td>Add <code>@numba.njit</code> to a numeric function and it's compiled to machine code. Often a 10–100× speedup on loops with no other changes.</td></tr>
<tr><td><strong>Cython</strong></td><td>Python-like code with optional C type declarations, compiled to a C extension. Long used in the scientific stack.</td></tr>
<tr><td><strong>ctypes / cffi</strong></td><td>Call functions in an existing C library (<code>.dylib</code> on a Mac) directly from Python, without writing C extensions.</td></tr>
<tr><td><strong>Rust + PyO3 + maturin</strong></td><td>The modern favourite for new extensions: Rust's speed with memory safety. Ruff, uv, Pydantic v2, Polars and the tokenizers library are built this way.</td></tr>
<tr><td><strong>The CPython C API</strong></td><td>Writing extensions in raw C. The most control and the most effort; it's what everything else is built on.</td></tr>
</table>
<h3>What crosses the boundary</h3>
<p>Every call from Python into compiled code has an overhead for converting values. So the winning design is <strong>few calls that each do lots of work</strong> (process a whole array), not millions of tiny calls. Compiled code can also release the GIL, which is how NumPy runs in parallel threads.</p>
<h3>Other directions</h3>
<p>You can also embed Python inside other programs (Blender, many games and tools use Python for scripting), and compile Python to WebAssembly, as Pyodide does for this page.</p>`,
mac:`<ol><li><strong>ctypes:</strong> run this in python3 on your Mac to call the C standard library directly:<pre>import ctypes, ctypes.util
libc = ctypes.CDLL(ctypes.util.find_library("c"))
print(libc.abs(-42))
libc.printf(b"Hello from C, %d\\n", 2026)</pre></li><li><strong>Numba:</strong> <code>pip install numba</code>, write a plain-Python nested-loop function (sum of i * j for i, j up to 3,000), time it, add <code>@numba.njit</code>, and time it again (the first call includes compiling).</li><li><strong>Rust (optional, advanced):</strong> install Rust from rustup.rs, then <code>pip install maturin</code>, <code>maturin new --bindings pyo3 fastmath</code>, <code>cd fastmath</code>, <code>maturin develop</code>, and <code>import fastmath</code> in Python. Read the generated <code>src/lib.rs</code>: it's a Rust function exposed to Python.</li></ol>`},

{t:"Open source and lifelong expertise",m:20,
b:`<p>There's no final level in programming. Experts aren't people who know everything; they're people who know how to learn anything quickly and who keep doing it. Here's how professionals keep growing.</p>
<h3>Read great code</h3>
<p>Reading high-quality code teaches more than any tutorial. Start with the Python standard library itself: <code>collections/__init__.py</code>, <code>functools.py</code> and <code>dataclasses.py</code> are written by experts and readable. In VS Code, ⌘-click any name to jump to its source. Then read popular, well-maintained projects such as <code>requests</code>, <code>httpx</code>, <code>rich</code> or <code>fastapi</code>.</p>
<h3>The authoritative sources</h3>
<ul><li><strong>docs.python.org:</strong> the tutorial, the Library Reference, and "What's New in Python 3.x" for every release.</li><li><strong>PEPs</strong> (Python Enhancement Proposals): the design documents behind every feature, at peps.python.org. PEP 8 (style), PEP 20 (the Zen), PEP 484 (type hints) and PEP 634–636 (pattern matching) are classics.</li><li>Books: <em>Fluent Python</em> (Luciano Ramalho) is the definitive deep dive; <em>Effective Python</em> (Brett Slatkin); <em>Architecture Patterns with Python</em> (Percival &amp; Gregory) for this level's architecture topics.</li><li>Talks from PyCon (free on YouTube).</li></ul>
<h3>Contribute to open source</h3>
<ol><li>Use a project, notice something missing or confusing.</li><li>Look for issues labelled "good first issue" or "documentation".</li><li>Read <code>CONTRIBUTING.md</code>, then fork the repository, create a branch, make the change, add tests, and open a pull request.</li><li>Respond to review feedback graciously. Code review is how you learn fastest.</li></ol>
<p>Even documentation fixes count, and they're valued. CPython itself (github.com/python/cpython) welcomes contributors through its Developer's Guide.</p>
<h3>Build things</h3>
<p>The most effective learning loop: build something you actually want (your Recomp Tracker, your niece's science app), hit a wall, learn exactly what you need, and repeat. Ship it, share it, get feedback. Teach what you learn: explaining a concept is the surest test that you understand it.</p>
<h3>Where to go next</h3>
<p>A second language widens how you think: JavaScript/TypeScript for web frontends, Swift for iOS, SQL in depth, Rust for systems, Go for services. Learn data structures and algorithms more deeply for interviews (NeetCode, LeetCode). And learn to work well with AI coding tools: they're most useful to people who can read, judge and direct the code they produce, which is exactly what this course has trained.</p>`,
mac:`<ol><li>Open <code>python3 -c "import collections; print(collections.__file__)"</code> in Terminal, open that file in VS Code, and read the <code>Counter</code> class. You now understand every technique it uses.</li><li>Browse "What's New In Python" for the newest version on docs.python.org and try three features you didn't know.</li><li>Find a project you've used (rich, httpx, or a FastAPI plugin) on GitHub, filter its issues by "good first issue", and read three of them and their discussions.</li><li>Put every project from this course on your GitHub with a clear README. That's your portfolio.</li></ol>`},

{t:"Final project: build your own programming language",m:90,project:true,
b:`<p>The capstone. You'll build an <strong>interpreter</strong>: a program that runs programs. It's the same architecture as CPython itself (Lesson 1 of this level), and it uses nearly everything in the course: classes and dataclasses, recursion, error handling, dicts, pattern matching and clean design.</p>
<p>Your language, <strong>Calc</strong>, supports numbers, variables, the operators <code>+ - * / ^</code> (power), unary minus, and parentheses. A program is several lines:</p>
<pre>let base = 225
let reps = 5
base * (1 + reps / 30)</pre>
<h3>The three stages</h3>
<ol><li><strong>Tokenizer (lexer):</strong> text → a list of tokens: numbers, names, operators, parentheses, <code>let</code>, <code>=</code>.</li><li><strong>Parser:</strong> tokens → a tree, using <strong>recursive descent</strong>. Each precedence level gets its own function, and each calls the next-higher level:
<pre>statement  → "let" NAME "=" expr | expr
expr       → term (("+" | "-") term)*
term       → unary (("*" | "/") unary)*
unary      → "-" unary | power
power      → atom ("^" unary)?        # right-associative: 2^3^2 = 2^9
atom       → NUMBER | NAME | "(" expr ")"</pre></li><li><strong>Evaluator:</strong> walk the tree recursively, keeping variables in an environment dict.</li></ol>
<p>Take it one stage at a time, testing each before starting the next. This is how real language implementations are built.</p>`,
task:`<p>Write <code>run(program)</code> that executes a multi-line Calc program and returns the value of the <strong>last expression line</strong> (or <code>None</code> if the last line is a <code>let</code>). Blank lines and anything after <code>#</code> are ignored. Variables persist across lines.</p><p>Errors: raise <code>CalcError</code> (your own exception class) with a helpful message for unknown characters, undefined variables, division by zero, unbalanced parentheses, and anything that doesn't parse (like <code>2 +</code> or <code>let = 5</code>). Whole-number results should be returned as <code>int</code> (so <code>6 / 2</code> → <code>3</code>), others as float. Don't use <code>eval</code>, <code>exec</code> or <code>ast</code>.</p>`,
st:R`import re
from dataclasses import dataclass

class CalcError(Exception):
    pass

def tokenize(line):
    pass

def run(program):
    pass

print(run("""
let base = 225
let reps = 5
base * (1 + reps / 30)   # Epley one-rep max
"""))
`,
ck:R`run = g["run"]; CE = g["CalcError"]
assert issubclass(CE, Exception), "CalcError should be an Exception"
cases = {
    "1 + 2 * 3": 7, "(1 + 2) * 3": 9, "2 ^ 3 ^ 2": 512, "-2 ^ 2": -4, "(-2) ^ 2": 4, "10 - 4 - 3": 3,
    "8 / 4 / 2": 1, "6 / 4": 1.5, "--5": 5, "3.5 * 2": 7, "let x = 4\nx * x": 16,
    "let a = 2\nlet b = a ^ 3\n\n# comment\nb - a  # trailing": 6, "let z = 1": None,
    "let base = 225\nlet reps = 5\nbase * (1 + reps / 30)": 262.5,
}
for prog, want in cases.items():
    got = run(prog)
    assert got == want and type(got) is type(want), f"run({prog!r}) should be {want!r}, got {got!r}"
for bad in ("2 +", "1 / 0", "(1 + 2", "1 + 2)", "y * 2", "let = 5", "3 $ 4", "let x 5", "2 3"):
    try:
        run(bad); raise AssertionError(f"run({bad!r}) should raise CalcError")
    except CE: pass
for banned in ("eval(", "exec(", "import ast"):
    assert banned not in src, f"Don't use {banned}"`,
h:R`Tokenize with re.findall(r"\s*(?:(\d+\.?\d*)|([A-Za-z_]\w*)|(.))", line) or a loop. Keep tokens and a position in a Parser class with peek(), take(expected=None). Each grammar rule is a method returning a nested tuple like ("bin", op, left, right); evaluate with match/case. After parsing a statement, check you've consumed every token.`,
s:R`import re
from dataclasses import dataclass

class CalcError(Exception):
    pass

TOKEN = re.compile(r"\s*(?:(\d+(?:\.\d+)?)|([A-Za-z_]\w*)|(\S))")

def tokenize(line):
    tokens, pos = [], 0
    line = line.rstrip()
    while pos < len(line):
        m = TOKEN.match(line, pos)
        if not m or m.end() == pos:
            break
        num, name, sym = m.groups()
        if num:
            tokens.append(("num", float(num)))
        elif name:
            tokens.append(("let", name) if name == "let" else ("name", name))
        elif sym:
            if sym not in "+-*/^()=":
                raise CalcError(f"unknown character {sym!r}")
            tokens.append(("op", sym))
        pos = m.end()
    return tokens

class Parser:
    def __init__(self, tokens):
        self.tokens, self.i = tokens, 0

    def peek(self):
        return self.tokens[self.i] if self.i < len(self.tokens) else ("end", None)

    def take(self, kind=None, value=None):
        tok = self.peek()
        if tok[0] == "end" or (kind and tok[0] != kind) or (value and tok[1] != value):
            raise CalcError(f"expected {value or kind}, found {tok[1] or 'end of line'}")
        self.i += 1
        return tok

    def statement(self):
        if self.peek()[0] == "let":
            self.take("let")
            name = self.take("name")[1]
            self.take("op", "=")
            node = ("let", name, self.expr())
        else:
            node = self.expr()
        if self.peek()[0] != "end":
            raise CalcError(f"unexpected {self.peek()[1]!r}")
        return node

    def expr(self):
        node = self.term()
        while self.peek() in (("op", "+"), ("op", "-")):
            op = self.take()[1]
            node = ("bin", op, node, self.term())
        return node

    def term(self):
        node = self.unary()
        while self.peek() in (("op", "*"), ("op", "/")):
            op = self.take()[1]
            node = ("bin", op, node, self.unary())
        return node

    def unary(self):
        if self.peek() == ("op", "-"):
            self.take()
            return ("neg", self.unary())
        return self.power()

    def power(self):
        base = self.atom()
        if self.peek() == ("op", "^"):
            self.take()
            return ("bin", "^", base, self.unary())
        return base

    def atom(self):
        kind, value = self.peek()
        if kind == "num":
            self.take(); return ("num", value)
        if kind == "name":
            self.take(); return ("var", value)
        if (kind, value) == ("op", "("):
            self.take()
            node = self.expr()
            self.take("op", ")")
            return node
        raise CalcError(f"expected a value, found {value or 'end of line'}")

def evaluate(node, env):
    match node:
        case ("num", v):
            return v
        case ("var", name):
            if name not in env:
                raise CalcError(f"undefined variable {name!r}")
            return env[name]
        case ("neg", inner):
            return -evaluate(inner, env)
        case ("let", name, inner):
            env[name] = evaluate(inner, env)
            return None
        case ("bin", op, left, right):
            a, b = evaluate(left, env), evaluate(right, env)
            if op == "+": return a + b
            if op == "-": return a - b
            if op == "*": return a * b
            if op == "^": return a ** b
            if b == 0:
                raise CalcError("division by zero")
            return a / b
    raise CalcError(f"bad node {node}")

def run(program):
    env, result = {}, None
    for raw in program.splitlines():
        line = raw.split("#", 1)[0].strip()
        if not line:
            continue
        result = evaluate(Parser(tokenize(line)).statement(), env)
    if isinstance(result, float) and result.is_integer():
        return int(result)
    return result

print(run("""
let base = 225
let reps = 5
base * (1 + reps / 30)   # Epley one-rep max
"""))`,
mac:`<p>Turn Calc into a real tool: a <strong>REPL</strong> (read-eval-print loop) with <code>input("calc&gt; ")</code> in a loop that keeps variables between lines and prints errors without crashing. Then extend the language: functions like <code>sqrt(x)</code>, comparison operators, <code>if</code> expressions, and user-defined functions (<code>def f(x) = x * 2</code>). To go much deeper, read <em>Crafting Interpreters</em> by Robert Nystrom, free online. Put it on GitHub: it's a standout portfolio project.</p>`}
],
predict:[
{c:'a = [1, 2]\nb = a\nb += [3]\nprint(a)',a:"[1, 2, 3]",o:["[1, 2]","[1, 2, 3]","Error"],why:"+= on a list mutates it in place, and a and b are the same list."},
{c:'a = (1, 2)\nb = a\nb += (3,)\nprint(a)',a:"(1, 2)",o:["(1, 2)","(1, 2, 3)","Error"],why:"Tuples are immutable, so += creates a new tuple for b."},
{c:'def f(x=[]):\n    x.append(1)\n    return len(x)\nf()\nprint(f())',a:"2",o:["1","2","Error"],why:"The default list is created once and shared between calls."},
{c:'grid = [[0] * 2] * 2\ngrid[0][0] = 1\nprint(grid)',a:"[[1, 0], [1, 0]]",o:["[[1, 0], [0, 0]]","[[1, 0], [1, 0]]","Error"],why:"Both rows are the same inner list."},
{c:'match [1, 2, 3]:\n    case [first, *rest]:\n        print(rest)',a:"[2, 3]",o:["[2, 3]","(2, 3)","3"],why:"*rest captures the remaining items as a list."},
{c:'class A:\n    def who(self): return "A"\nclass B(A): pass\nclass C(A):\n    def who(self): return "C"\nclass D(B, C): pass\nprint(D().who())',a:"C",o:["A","C","Error"],why:"MRO is D, B, C, A: C comes before A."},
{c:'x = 256\ny = 256\nprint(x == y, type(x) is type(y))',a:"True True",o:["True True","True False","False True"],why:"Same value and same type. (Only use 'is' for None, True and False.)"},
{c:'print(type(type).__name__)',a:"type",o:["type","object","class"],why:"type is its own metaclass."},
{c:'if (n := 3 * 4) > 10:\n    print(n)',a:"12",o:["12","True","Error"],why:"The walrus assigns n inside the condition."}
],
bugs:[
{c:'def add(item, cart=[]):\n    cart.append(item)\n    return cart\nadd("a")\nprint(add("b"))',o:"['b']",tip:"The default list is shared across calls. Use None as the default."},
{c:'import copy\nconfig = {"limits": [1, 2]}\nbackup = copy.copy(config)\nconfig["limits"].append(3)\nprint(backup)',o:"{'limits': [1, 2]}",tip:"A shallow copy shares the inner list. Copy all the way down."},
{c:'RED = "red"\ncolor = "blue"\nmatch color:\n    case RED:\n        print("stop")\n    case _:\n        print("go")',o:"go",tip:"A bare name in a case captures instead of comparing. Compare with a literal or a dotted name."},
{c:'class Saved:\n    def __set_name__(self, owner, name):\n        self.name = name\n    def __get__(self, obj, objtype=None):\n        return obj.__dict__["name"]\n    def __set__(self, obj, value):\n        obj.__dict__[self.name] = value\nclass P:\n    x = Saved()\np = P()\np.x = 5\nprint(p.x)',o:"5",tip:"Look closely at the key __get__ uses compared with the one __set__ uses."}
]});
