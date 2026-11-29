DETAIL("How Python runs your code", {
deeper:`<p>CPython runs your code in stages: the <strong>tokenizer</strong> splits source into tokens, the <strong>parser</strong> builds an abstract syntax tree (AST), the <strong>compiler</strong> turns the AST into <strong>bytecode</strong>, and the <strong>interpreter loop</strong> (ceval) executes the bytecode on a stack machine. Compiled bytecode for imported modules is cached in <code>__pycache__/*.pyc</code> files so later imports skip the first stages.</p>
<p>You can watch every stage: <code>tokenize</code>, <code>ast.parse(src)</code> with <code>ast.dump</code>, <code>compile()</code>, and <code>dis.dis(func)</code> to read bytecode. Since 3.11, the interpreter is <strong>specializing</strong> (PEP 659): instructions that keep seeing the same types are swapped for faster specialized versions, which is a big reason 3.11+ is much faster. 3.13 adds an experimental JIT and a free-threaded build.</p>
<p>Other implementations exist: <strong>PyPy</strong> (a tracing JIT, often several times faster for pure-Python loops), MicroPython (microcontrollers), and Pyodide, which is CPython compiled to WebAssembly and is what runs the code in this app.</p>`,
terms:[["bytecode","Low-level instructions for the Python virtual machine."],["AST","Abstract syntax tree: the parsed structure of code."],["interpreter","The program that executes bytecode."],["CPython","The reference implementation of Python, written in C."],[".pyc","A cached compiled bytecode file."],["dis","The module that disassembles bytecode."]],
mistakes:["Thinking Python is purely interpreted line by line; it compiles to bytecode first.","Committing __pycache__ folders to Git.","Assuming bytecode is stable across Python versions; it isn't."],
recap:["Source → tokens → AST → bytecode → interpreter.","dis shows bytecode; ast shows structure.","3.11+ specializes hot instructions for speed.","Pyodide is CPython running in WebAssembly."],
qs:[
{q:"What does this print?",c:"import ast\ntree = ast.parse(\"x = 1 + 2\")\nprint(type(tree.body[0]).__name__, type(tree.body[0].value).__name__)",a:"Assign BinOp",p:1,w:"The statement is an Assign whose value is a binary operation."},
{q:"What does this print?",c:"code = compile(\"a * 2\", \"<s>\", \"eval\")\nprint(eval(code, {\"a\": 21}), code.co_names)",a:"42 ('a',)",p:1,w:"compile produces a code object with the names it uses."},
{q:"What's the correct order of CPython's stages?",o:["Bytecode → AST → tokens","Tokens → AST → bytecode → interpreter","AST → tokens → machine code"],a:1,w:"Parse, compile, then execute."},
{q:"Which module disassembles a function into bytecode instructions?",o:["ast","dis","inspect"],a:1,w:"dis.dis(func) prints the bytecode."},
{q:"What's the name of the reference Python implementation written in C?",a:["CPython"],w:"PyPy, MicroPython and others are alternatives."},
{q:"What folder holds cached .pyc files? Type its name.",a:["__pycache__"],w:"Add it to .gitignore."}
]});

DETAIL("Names, objects and mutability", {
deeper:`<p>Python variables are <strong>names bound to objects</strong>, not boxes holding values. Assignment never copies; it binds another name to the same object. Every object has an identity (<code>id()</code>), a type, and a value. <code>is</code> compares identity; <code>==</code> compares value.</p>
<p>Function arguments are passed by <strong>assignment</strong> ("call by sharing"): the parameter becomes another name for the caller's object. Mutating it (<code>lst.append</code>) is visible to the caller; rebinding it (<code>lst = []</code>) isn't. This explains the mutable-default-argument trap: defaults are evaluated once, when the <code>def</code> runs, so one list is shared by every call.</p>
<p>Copies: <code>list(x)</code>, <code>x[:]</code> and <code>copy.copy</code> are <strong>shallow</strong> (new outer container, same inner objects); <code>copy.deepcopy</code> recursively copies everything. <code>[[0] * 3] * 3</code> creates three references to one inner list, the classic grid bug. CPython caches small ints (−5 to 256) and some strings, so <code>is</code> may seem to work on them; never rely on it.</p>`,
terms:[["name binding","Attaching a name to an object."],["identity","An object's unique id; compared with is."],["mutable / immutable","Can / can't be changed in place."],["aliasing","Two names referring to the same object."],["shallow copy","A new container holding the same inner objects."],["deep copy","A fully independent recursive copy."]],
mistakes:["Using is to compare values (except with None).","Mutable default arguments like def f(x=[]).","Building grids with [[0] * n] * n."],
recap:["Names point to objects; assignment never copies.","is = identity, == = equality.","Mutation is visible through every alias.","Shallow vs deep copy matters for nested data."],
qs:[
{q:"What does this print?",c:"a = [1, 2]\nb = a\nb.append(3)\nprint(a, a is b)",a:"[1, 2, 3] True",p:1,w:"a and b name the same list."},
{q:"What does this print?",c:"def f(x=[]):\n    x.append(1)\n    return x\nf()\nprint(f())",a:"[1, 1]",p:1,w:"The default list is created once and shared."},
{q:"What does this print?",c:"g = [[0] * 2] * 2\ng[0][0] = 9\nprint(g)",o:["[[9, 0], [0, 0]]","[[9, 0], [9, 0]]","Error"],a:1,p:1,w:"Both rows are the same inner list."},
{q:"What does this print?",c:"import copy\na = [[1], [2]]\ns = copy.copy(a)\nd = copy.deepcopy(a)\na[0].append(9)\nprint(s[0], d[0])",a:"[1, 9] [1]",p:1,w:"The shallow copy shares inner lists; the deep copy doesn't."},
{q:"What does this print?",c:"def g(lst):\n    lst = [0]\nx = [5]\ng(x)\nprint(x)",a:"[5]",p:1,w:"Rebinding the parameter doesn't affect the caller."},
{q:"Which operator compares identity rather than value?",o:["==","is","==="],a:1,w:"Use is for None checks."}
]});

DETAIL("Immutability by design", {
deeper:`<p>Immutable data can't change behind your back, which eliminates whole classes of bugs: no surprise mutation through aliases, safe sharing between threads, and the ability to use values as dict keys and set members (only hashable objects can be). Functional languages make immutability the default; in Python, you opt in.</p>
<p>The toolkit: <code>tuple</code> and <code>frozenset</code> instead of list and set; <code>@dataclass(frozen=True)</code> or <code>NamedTuple</code> for records; <code>types.MappingProxyType</code> for a read-only view of a dict; and <code>typing.Final</code> to tell type checkers a name shouldn't be rebound. Update by creating new values: <code>dataclasses.replace</code>, <code>{**old, "key": new}</code>, <code>tuple + (item,)</code>.</p>
<p>Immutability in Python is <strong>shallow</strong>: a frozen dataclass holding a list can still have that list mutated, and a tuple containing a list isn't hashable. For true value objects, make every field immutable too. The cost is more allocation, but for most application code, clarity wins.</p>`,
terms:[["immutable","Cannot be changed after creation."],["hashable","Has a stable hash, so it can be a dict key or set member."],["frozenset","An immutable set."],["MappingProxyType","A read-only view of a dict."],["value object","An object defined by its value, not its identity."],["Final","A typing marker saying a name shouldn't be reassigned."]],
mistakes:["Assuming a frozen dataclass protects the lists inside it.","Trying to use a list or dict as a dict key.","Mutating shared configuration instead of creating updated copies."],
recap:["Immutable values are safe to share and hash.","tuple, frozenset, frozen dataclasses, MappingProxyType.","Immutability is shallow in Python.","Update by building new values."],
qs:[
{q:"What does this print?",c:"t = (1, [2])\nt[1].append(3)\nprint(t)",a:"(1, [2, 3])",p:1,w:"The tuple is immutable but the list inside isn't."},
{q:"What does this print?",c:"try:\n    hash((1, [2]))\nexcept TypeError:\n    print(\"unhashable\")",a:"unhashable",p:1,w:"A tuple is only hashable if everything inside is."},
{q:"What does this print?",c:"from types import MappingProxyType\nd = {\"a\": 1}\nro = MappingProxyType(d)\nd[\"a\"] = 2\nprint(ro[\"a\"])",a:"2",p:1,w:"It's a read-only view, so it reflects changes to the original."},
{q:"What does this print?",c:"s = frozenset({1, 2})\nprint({s: \"ok\"}[frozenset({2, 1})])",a:"ok",p:1,w:"frozensets are hashable and compare by value."},
{q:"Which can be used as a dict key?",o:["[1, 2]","{1, 2}","(1, 2)"],a:2,w:"Tuples of immutables are hashable."},
{q:"Which typing marker says a name shouldn't be reassigned?",o:["Const","Final","Frozen"],a:1,w:"MAX: Final = 10."}
]});

DETAIL("Memory and garbage collection", {
deeper:`<p>CPython's primary memory manager is <strong>reference counting</strong>: each object counts the references to it, and when the count reaches zero it's freed immediately. That's why files closed by dropping their last reference close promptly in CPython (though you should still use <code>with</code>, since other implementations differ).</p>
<p>Reference counting can't free <strong>cycles</strong> (objects referring to each other), so a <strong>cyclic garbage collector</strong> (<code>gc</code>) runs periodically to find unreachable groups. It's generational: new objects are checked often, survivors less often, because most objects die young.</p>
<p>Memory tools: <code>sys.getsizeof</code> (shallow size of one object), <code>tracemalloc</code> (where allocations happen, and snapshot diffs to find leaks), and <code>weakref</code> (references that don't keep objects alive, for caches and observers). Common "leaks" in Python are really objects kept alive accidentally: ever-growing caches or lists, global registries, or closures holding big objects. <code>__slots__</code> shrinks objects when you have millions.</p>`,
terms:[["reference counting","Freeing an object when nothing refers to it."],["reference cycle","Objects referring to each other in a loop."],["garbage collector","Finds and frees unreachable cycles."],["generational GC","Checking young objects more often than old ones."],["weak reference","A reference that doesn't keep its object alive."],["tracemalloc","A module that traces memory allocations."]],
mistakes:["Thinking del deletes an object; it removes a name (the object goes when its count hits zero).","Unbounded caches that grow forever.","Relying on __del__ for cleanup instead of context managers."],
recap:["Reference counting frees most objects immediately.","The gc module collects cycles.","weakref avoids keeping objects alive.","tracemalloc finds where memory goes."],
qs:[
{q:"What does this print?",c:"import sys\na = []\nbase = sys.getrefcount(a)\nb = a\nprint(sys.getrefcount(a) - base)",a:"1",p:1,w:"Binding b adds one reference."},
{q:"What does this print?",c:"import weakref\nclass C: pass\nc = C()\nr = weakref.ref(c)\nprint(r() is c)\ndel c\nprint(r())",a:"True\nNone",p:1,w:"A weak reference doesn't keep the object alive."},
{q:"What does this print?",c:"import gc\nclass N: pass\na, b = N(), N()\na.other, b.other = b, a\ndel a, b\nprint(gc.collect() >= 2)",a:"True",p:1,w:"The cycle collector frees the two objects."},
{q:"What does del x do?",o:["Immediately destroys the object","Removes the name x; the object is freed if no references remain","Clears the object's contents"],a:1,w:"del unbinds a name."},
{q:"What problem does the cyclic garbage collector solve?",o:["Reference cycles that reference counting can't free","Slow imports","Integer overflow"],a:0,w:"Objects in a loop never reach a count of zero."},
{q:"Which module traces memory allocations to find leaks? Type its name.",a:["tracemalloc"],w:"Take snapshots and compare them."}
]});

DETAIL("Descriptors and attribute lookup", {
deeper:`<p>A <strong>descriptor</strong> is any object whose class defines <code>__get__</code>, <code>__set__</code> or <code>__delete__</code>, stored as a class attribute. When you access <code>obj.attr</code>, Python's <code>object.__getattribute__</code> follows a precise order: <strong>data descriptors</strong> (with <code>__set__</code>) on the class win first, then the instance <code>__dict__</code>, then <strong>non-data descriptors</strong> and plain class attributes, and finally <code>__getattr__</code> if nothing was found.</p>
<p>Descriptors power much of Python itself: <code>property</code> is a data descriptor; functions are non-data descriptors whose <code>__get__</code> returns a bound method (that's how <code>self</code> gets passed); <code>classmethod</code>, <code>staticmethod</code>, <code>functools.cached_property</code> and <code>__slots__</code> are all descriptors.</p>
<p><code>__set_name__</code> (3.6+) tells a descriptor the attribute name it was assigned to, which makes reusable validators easy: one <code>Positive()</code> descriptor class can guard many fields. ORMs like Django and SQLAlchemy use descriptors for model fields.</p>`,
terms:[["descriptor","An object with __get__/__set__/__delete__ that controls attribute access."],["data descriptor","Defines __set__ or __delete__; takes priority over the instance dict."],["non-data descriptor","Only __get__; the instance dict can override it."],["__set_name__","Called with the attribute name when the class is created."],["__getattr__","Called only when normal lookup fails."],["bound method","A function with its instance already attached."]],
mistakes:["Storing per-instance data on the descriptor itself, so all instances share it.","Confusing __getattr__ (fallback) with __getattribute__ (every access).","Infinite recursion by accessing self.attr inside __getattribute__."],
recap:["Descriptors customize attribute access at the class level.","Lookup: data descriptor → instance dict → non-data descriptor → __getattr__.","property, methods, classmethod are descriptors.","__set_name__ enables reusable validators."],
qs:[
{q:"What does this print?",c:"class Positive:\n    def __set_name__(self, owner, name):\n        self.name = \"_\" + name\n    def __get__(self, obj, objtype=None):\n        return getattr(obj, self.name)\n    def __set__(self, obj, value):\n        if value <= 0: raise ValueError(\"must be positive\")\n        setattr(obj, self.name, value)\nclass Item:\n    price = Positive()\ni = Item()\ni.price = 5\ntry:\n    i.price = -1\nexcept ValueError as e:\n    print(i.price, e)",a:"5 must be positive",p:1,w:"The descriptor validates every assignment."},
{q:"What does this print?",c:"class A:\n    def __getattr__(self, name):\n        return name.upper()\na = A()\na.x = 1\nprint(a.x, a.y)",a:"1 Y",p:1,w:"__getattr__ only runs when normal lookup fails."},
{q:"What does this print?",c:"class C:\n    def m(self): return 1\nc = C()\nprint(type(C.__dict__[\"m\"]).__name__, type(c.m).__name__)",a:"function method",p:1,w:"A function's __get__ turns it into a bound method."},
{q:"Which wins in attribute lookup?",o:["The instance __dict__ over a data descriptor","A data descriptor over the instance __dict__","Whichever was defined last"],a:1,w:"Data descriptors take priority."},
{q:"Which built-in is a data descriptor you've used since Level 3?",o:["property","len","range"],a:0,w:"property defines __get__ and __set__."},
{q:"Which method lets a descriptor learn the attribute name it was assigned to? Type it.",a:["__set_name__"],w:"Called when the owning class is created."}
]});

DETAIL("Metaprogramming: code that writes code", {
deeper:`<p>Metaprogramming tools, from gentlest to most powerful: <strong>decorators</strong> (wrap functions), <strong>class decorators</strong> (modify classes), <code>__init_subclass__</code> (hook subclass creation), <strong>descriptors</strong> (attribute access), <code>type()</code> (create classes dynamically), <strong>metaclasses</strong> (customize class creation itself), and AST manipulation or <code>exec</code> (generate code).</p>
<p>Classes are objects created by their metaclass, normally <code>type</code>: <code>type("Point", (), {"x": 0})</code> builds a class just like a class statement does. A custom metaclass (subclass of <code>type</code>) can modify the namespace, register classes or enforce rules. But <code>__init_subclass__</code> and class decorators cover almost every use case more simply. As Tim Peters said, if you wonder whether you need metaclasses, you don't.</p>
<p>Use metaprogramming to remove real repetition, as dataclasses, Django models, pytest fixtures and Pydantic do. It makes code harder to read, debug and type-check, so keep it inside libraries with clear documentation, and keep application code plain.</p>`,
terms:[["metaprogramming","Code that inspects, modifies or generates code."],["metaclass","The class of a class; normally type."],["type()","With three arguments, creates a new class dynamically."],["__init_subclass__","A hook called when a class is subclassed."],["introspection","Examining objects at runtime (type, dir, getattr, inspect)."],["exec / eval","Running code from strings; dangerous with untrusted input."]],
mistakes:["Reaching for metaclasses when a decorator or __init_subclass__ would do.","Using exec or eval on untrusted input.","Magic that confuses type checkers and new readers."],
recap:["Classes are objects made by type.","type(name, bases, dict) builds classes dynamically.","Prefer decorators and __init_subclass__ over metaclasses.","Use magic in libraries, not everyday app code."],
qs:[
{q:"What does this print?",c:"P = type(\"P\", (), {\"x\": 1, \"hi\": lambda self: \"hi\"})\nprint(P.__name__, P().x, P().hi())",a:"P 1 hi",p:1,w:"type() with three arguments creates a class."},
{q:"What does this print?",c:"class Plugin:\n    registry = []\n    def __init_subclass__(cls, **kw):\n        super().__init_subclass__(**kw)\n        Plugin.registry.append(cls.__name__)\nclass A(Plugin): pass\nclass B(Plugin): pass\nprint(Plugin.registry)",a:"['A', 'B']",p:1,w:"The hook runs as each subclass is created."},
{q:"What does this print?",c:"class Meta(type):\n    def __new__(mcls, name, bases, ns):\n        ns[\"tag\"] = name.lower()\n        return super().__new__(mcls, name, bases, ns)\nclass Widget(metaclass=Meta): pass\nprint(Widget.tag, type(Widget).__name__)",a:"widget Meta",p:1,w:"The metaclass modifies the namespace during class creation."},
{q:"What is the default metaclass of every class?",o:["object","type","class"],a:1,w:"type(int) is type."},
{q:"Which is usually the simplest tool for registering every subclass?",o:["A metaclass","__init_subclass__","exec"],a:1,w:"It needs no metaclass at all."},
{q:"What does this print?",c:"print(type(type), type(int))",a:"<class 'type'> <class 'type'>",p:1,w:"type is its own metaclass."}
]});

DETAIL("Structural pattern matching", {
deeper:`<p><code>match</code> (PEP 634, Python 3.10) matches the <strong>structure</strong> of data, not just values, and binds names as it goes. Patterns include literals, captures (<code>case x:</code>), the wildcard <code>_</code>, sequences (<code>[first, *rest]</code>), mappings (<code>{"type": "click", "pos": (x, y)}</code>), class patterns (<code>Point(x=0, y=y)</code>), alternatives (<code>1 | 2 | 3</code>), <code>as</code> bindings, and guards (<code>case n if n &lt; 0:</code>).</p>
<p>The big trap: a bare name in a pattern <strong>captures</strong>, it doesn't compare. <code>case RED:</code> matches anything and binds it to <code>RED</code>. To match a constant, use a dotted name like <code>Color.RED</code> or a literal. Mapping patterns match if the listed keys exist (extra keys are fine); sequence patterns don't match strings.</p>
<p>Class patterns with positional arguments use <code>__match_args__</code>, which dataclasses generate automatically. Pattern matching shines for parsing commands, handling JSON-shaped messages and walking trees like ASTs; for simple value checks, a dict lookup or if/elif is still clearer.</p>`,
terms:[["match / case","Statements for structural pattern matching."],["capture pattern","A bare name that binds whatever it matches."],["wildcard _","Matches anything without binding."],["guard","An if condition attached to a case."],["class pattern","Matches by type and attributes, like Point(x=0)."],["__match_args__","Positional attribute order for class patterns."]],
mistakes:["Writing case RED: expecting a comparison; it captures everything.","Putting a broad case before specific ones (cases are tried in order).","Using match for simple value lookups where a dict is clearer."],
recap:["match destructures sequences, mappings and objects.","Bare names capture; dotted names and literals compare.","Guards add conditions; | gives alternatives.","Dataclasses support positional class patterns."],
qs:[
{q:"What does this print?",c:"def f(cmd):\n    match cmd.split():\n        case [\"go\", direction]:\n            return \"moving \" + direction\n        case [\"quit\"]:\n            return \"bye\"\n        case _:\n            return \"?\"\nprint(f(\"go north\"), f(\"quit\"), f(\"dance now\"))",a:"moving north bye ?",p:1,w:"Sequence patterns match and bind the parts."},
{q:"What does this print?",c:"def kind(n):\n    match n:\n        case 0: return \"zero\"\n        case int(x) if x < 0: return \"neg\"\n        case int(): return \"pos\"\nprint(kind(-3), kind(0), kind(7))",a:"neg zero pos",p:1,w:"Guards add conditions to a case."},
{q:"What does this print?",c:"from dataclasses import dataclass\n@dataclass\nclass Pt:\n    x: int\n    y: int\nmatch Pt(0, 5):\n    case Pt(0, y): print(\"on y-axis at\", y)\n    case _: print(\"elsewhere\")",a:"on y-axis at 5",p:1,w:"Dataclasses provide __match_args__."},
{q:"What does this print?",c:"msg = {\"type\": \"click\", \"pos\": [3, 4], \"extra\": 1}\nmatch msg:\n    case {\"type\": \"click\", \"pos\": [x, y]}:\n        print(x + y)",a:"7",p:1,w:"Mapping patterns ignore extra keys."},
{q:"In case RED: (RED a plain name), what happens?",o:["It compares the subject to RED","It matches anything and binds it to RED","SyntaxError"],a:1,w:"Use Color.RED to compare against a constant."},
{q:"Which Python version introduced match?",o:["3.8","3.10","3.12"],a:1,w:"PEP 634, released in October 2021."}
]});

DETAIL("Design patterns, the Pythonic way", {
deeper:`<p>The 1994 "Gang of Four" book catalogued 23 patterns for object-oriented languages like C++ and Java. Many disappear or shrink in Python because functions are first-class objects: <strong>Strategy</strong> is just passing a function, <strong>Command</strong> is a callable, <strong>Iterator</strong> is a generator, <strong>Decorator</strong> is built into the language, and <strong>Singleton</strong> is usually just a module (modules are imported once).</p>
<p>Patterns that remain valuable: <strong>Factory</strong> (a function or classmethod that picks what to create), <strong>Adapter</strong> (wrap an incompatible interface), <strong>Observer</strong> (subscribers notified of events, like callbacks or signals), <strong>Template method</strong> (a base class defines the steps, subclasses fill them in), and <strong>Dependency injection</strong> (pass collaborators in instead of creating them inside, which makes testing easy).</p>
<p>Patterns are vocabulary, not goals. Apply one when you feel the pain it solves (duplicated conditionals, untestable hard-coded dependencies), not in advance. "Composition over inheritance" remains the most broadly useful principle.</p>`,
terms:[["design pattern","A named, reusable solution to a common design problem."],["Strategy","Swappable algorithms; in Python, usually a function argument."],["Factory","Code that decides which object to create."],["Observer","Subscribers notified when something happens."],["Adapter","A wrapper making one interface look like another."],["dependency injection","Passing collaborators in rather than constructing them inside."]],
mistakes:["Writing Java-style class hierarchies where a function would do.","Singletons via metaclasses when a module-level instance works.","Applying patterns before there's a problem to solve."],
recap:["First-class functions simplify many classic patterns.","Factory, Adapter, Observer and DI remain useful.","Prefer composition over inheritance.","Use patterns to solve real pain, not as decoration."],
qs:[
{q:"What does this print?",c:"def apply(nums, strategy):\n    return [strategy(n) for n in nums]\nprint(apply([1, 2, 3], lambda n: n * 10))",a:"[10, 20, 30]",p:1,w:"Strategy is just passing a function."},
{q:"What does this print?",c:"subs = []\ndef on(f): subs.append(f); return f\n@on\ndef log(e): print(\"log:\", e)\n@on\ndef alert(e): print(\"alert:\", e)\nfor s in subs: s(\"saved\")",a:"log: saved\nalert: saved",p:1,w:"A tiny Observer: subscribers are called on each event."},
{q:"In Python, what's usually the simplest way to get a Singleton?",o:["A metaclass","A module-level object","A class with a private constructor"],a:1,w:"Modules are imported once and shared."},
{q:"Which pattern wraps an object to give it the interface another piece of code expects?",o:["Adapter","Observer","Factory"],a:0,w:"Like a travel plug adapter."},
{q:"Passing a database object into a class instead of creating it inside is called what? (two words)",a:["dependency injection","DI"],w:"It makes swapping in test fakes easy."},
{q:"What's the nickname of the four authors of the 1994 Design Patterns book? (three words)",a:["Gang of Four","GoF","the gang of four"],w:"Gamma, Helm, Johnson and Vlissides."}
]});

DETAIL("Software architecture", {
deeper:`<p>Architecture is about managing <strong>dependencies and change</strong>. The core idea behind layered, hexagonal ("ports and adapters") and clean architecture is the same: keep business rules at the centre, independent of frameworks, databases and UIs, and make outer layers depend inward. Your domain logic should be testable without a web server or database.</p>
<p>Common structures: a <strong>layered</strong> app (presentation → services → domain → data access); a <strong>modular monolith</strong> (one deployable split into well-bounded modules); and <strong>microservices</strong> (separately deployed services communicating over the network). Microservices bring independent scaling and deployment at a large cost in complexity, so most teams should start with a well-structured monolith.</p>
<p>Principles: SOLID (single responsibility, open/closed, Liskov substitution, interface segregation, dependency inversion), high cohesion and low coupling, and recording big decisions in short ADRs (architecture decision records) so future you knows <em>why</em>. Good architecture keeps options open and makes the common changes cheap.</p>`,
terms:[["coupling","How much one part depends on another's details."],["cohesion","How closely related the things inside one module are."],["layered architecture","Code organized into layers with dependencies pointing one way."],["hexagonal architecture","Domain at the centre; ports and adapters connect the outside world."],["microservices","An app split into independently deployed services."],["ADR","Architecture decision record: a short note explaining a decision."]],
mistakes:["Starting with microservices before the domain is understood.","Business logic tangled into web handlers and SQL.","Circular dependencies between modules."],
recap:["Keep business rules independent of frameworks and databases.","Aim for high cohesion and low coupling.","Start with a modular monolith.","Record decisions in ADRs."],
qs:[
{q:"Which should most new projects start with?",o:["Microservices","A well-structured monolith","Serverless functions for every endpoint"],a:1,w:"Split later, when boundaries are clear."},
{q:"Good architecture aims for…",o:["High coupling, low cohesion","Low coupling, high cohesion","High coupling, high cohesion"],a:1,w:"Related things together; few dependencies between modules."},
{q:"In hexagonal architecture, what sits at the centre?",o:["The database","The domain / business logic","The web framework"],a:1,w:"Adapters plug the outside world into it."},
{q:"What does this print?",c:"class FakeRepo:\n    def __init__(self): self.saved = []\n    def save(self, x): self.saved.append(x)\ndef register(name, repo):\n    if not name: raise ValueError(\"name\")\n    repo.save(name)\nr = FakeRepo()\nregister(\"ann\", r)\nprint(r.saved)",a:"['ann']",p:1,w:"Domain logic tested with a fake repository, no database needed."},
{q:"What does the S in SOLID stand for? (two words)",a:["single responsibility","single responsibility principle","single-responsibility"],w:"A module should have one reason to change."},
{q:"What's the three-letter name for a short document recording an architecture decision?",a:["ADR"],w:"Architecture decision record."}
]});

DETAIL("Extending Python with C and Rust", {
deeper:`<p>Why extend Python? Speed for hot loops, access to existing C/C++/Rust libraries, and releasing the GIL for true parallelism. NumPy, pandas, Pydantic v2 (Rust), Polars (Rust), cryptography (Rust) and Ruff are all native code with Python interfaces.</p>
<p>Options from easiest to hardest: <code>ctypes</code> or <code>cffi</code> (call an existing shared library without compiling anything Python-specific); <strong>Cython</strong> (Python-like code with type declarations, compiled to C); <strong>pybind11</strong> or <strong>nanobind</strong> (C++); <strong>PyO3</strong> with <strong>maturin</strong> (Rust, very popular for new projects thanks to memory safety); and the raw CPython C API (full control, lots of boilerplate and reference-counting care).</p>
<p>Before writing native code, try: a better algorithm, NumPy vectorization, <strong>Numba</strong> (a JIT for numeric functions via a decorator) or PyPy. Native extensions add build complexity and per-platform wheels, so reach for them when profiling shows a hot spot nothing else fixes.</p>`,
terms:[["extension module","A compiled module importable from Python."],["ctypes","Standard-library module for calling C shared libraries."],["Cython","A Python superset compiled to C."],["PyO3","Rust bindings for writing Python extensions."],["maturin","A build tool for Rust-based Python packages."],["FFI","Foreign function interface: calling code in another language."]],
mistakes:["Writing native code before profiling.","Crossing the Python–native boundary in a tight loop, losing the gains.","Mismanaging reference counts in the raw C API, causing leaks or crashes."],
recap:["Native code for hot spots, existing libraries and parallelism.","ctypes/cffi call existing libraries; Cython, pybind11 and PyO3 build new ones.","Rust + PyO3 + maturin is the modern favourite.","Try algorithms, NumPy and Numba first."],
qs:[
{q:"Which standard-library module calls functions in C shared libraries without compiling?",o:["ctypes","cython","ffi"],a:0,w:"ctypes ships with Python."},
{q:"Which Rust library is used to write Python extensions?",o:["PyO3","Tokio","Serde"],a:0,w:"Paired with maturin for building."},
{q:"What should you try before writing a C or Rust extension?",o:["Better algorithms, NumPy or Numba","Rewriting the whole app","Adding threads"],a:0,w:"Native code adds build complexity."},
{q:"Why can calling a native function millions of times from a Python loop be slow?",o:["Each boundary crossing has overhead","Native code is slower than Python","The GIL blocks native code"],a:0,w:"Move the whole loop into native code."},
{q:"What's the name of the Python superset that compiles to C? Type it.",a:["Cython"],w:"Add type declarations for big speedups."},
{q:"Which build tool packages Rust-based Python extensions? Type its name.",a:["maturin"],w:"maturin develop builds and installs locally."}
]});

DETAIL("Open source and lifelong expertise", {
deeper:`<p>Contributing to open source follows a standard flow: find an issue (look for "good first issue" labels), read <code>CONTRIBUTING.md</code>, fork the repo, create a branch, make a focused change with tests, run the project's checks, and open a pull request explaining the why. Be patient and gracious with review; maintainers are often volunteers. Docs fixes and bug reproductions are valuable first contributions.</p>
<p>Licences matter: <strong>MIT</strong>, <strong>BSD</strong> and <strong>Apache 2.0</strong> are permissive (use freely, keep the notice; Apache adds a patent grant); <strong>GPL</strong> is copyleft (distributed derivatives must also be GPL). Code without a licence is all rights reserved, so you can't legally reuse it.</p>
<p>Lifelong expertise comes from <strong>deliberate practice</strong>: build real projects slightly beyond your comfort zone, read excellent code (the standard library, requests, FastAPI), follow PEPs and release notes, teach what you learn, and revisit fundamentals. Expertise is less about memorizing everything and more about knowing how to find, test and reason your way to answers.</p>`,
terms:[["fork","Your own copy of someone else's repository."],["pull request","A proposal to merge your changes into a project."],["permissive licence","MIT, BSD, Apache: reuse with attribution."],["copyleft","Licences like GPL requiring derivatives to stay open."],["maintainer","A person responsible for reviewing and releasing a project."],["deliberate practice","Focused practice at the edge of your ability, with feedback."]],
mistakes:["Opening huge PRs without discussing them first.","Reusing code from a repo with no licence.","Collecting tutorials instead of building projects."],
recap:["Fork, branch, test, PR, respond to review.","Permissive vs copyleft licences.","No licence means no permission.","Build, read, teach and keep practising deliberately."],
qs:[
{q:"Which licence requires distributed derivative works to use the same licence?",o:["MIT","GPL","BSD"],a:1,w:"GPL is copyleft."},
{q:"You find useful code on GitHub with no LICENSE file. Can you freely reuse it?",o:["Yes, it's public","No, without a licence all rights are reserved","Only for school"],a:1,w:"Ask the author or find licensed alternatives."},
{q:"What's a good first open-source contribution?",o:["Rewriting the core architecture","A documentation fix or a well-reproduced bug report","Changing the code style everywhere"],a:1,w:"Small, focused and genuinely useful."},
{q:"Which licence adds an explicit patent grant to permissive terms?",o:["Apache 2.0","MIT","GPL"],a:0,w:"Apache 2.0 includes patent rights."},
{q:"What file usually explains how to contribute to a project? Type its name.",a:["CONTRIBUTING.md","CONTRIBUTING"],w:"Read it before opening a PR."},
{q:"What's your own copy of someone else's GitHub repository called?",a:["fork","a fork"],w:"Changes go back through a pull request."}
]});

DETAIL("Final project: build your own programming language", {
deeper:`<p>Every language implementation, CPython included, follows the pipeline you built: a <strong>lexer</strong> turns characters into tokens, a <strong>parser</strong> turns tokens into a tree that encodes precedence, and an <strong>evaluator</strong> walks the tree (or a compiler turns it into bytecode). Recursive descent parsers, with one function per grammar rule, are how CPython's old parser and many production parsers work.</p>
<p>Precedence comes from the grammar's layering: <code>expr → term (("+"|"-") term)*</code>, <code>term → factor (("*"|"/") factor)*</code>, <code>factor → NUMBER | "(" expr ")"</code>. Lower rules bind tighter, so <code>2 + 3 * 4</code> parses as <code>2 + (3 * 4)</code>. Variables add an <strong>environment</strong> (a dict of names to values); functions add nested environments, which is exactly how scopes and closures work in Python.</p>
<p>Where to go next: Robert Nystrom's free book <em>Crafting Interpreters</em>, adding functions and closures, compiling to your own bytecode with a stack VM, or using Python's <code>ast</code> module to transform Python itself. Building a language demystifies every other one you'll learn.</p>`,
terms:[["lexer / tokenizer","Turns source text into tokens."],["parser","Builds a syntax tree from tokens."],["recursive descent","A parser with one function per grammar rule."],["grammar","Rules defining a language's valid structure."],["evaluator","Walks the tree and computes results."],["environment","A mapping from variable names to values."]],
mistakes:["Getting precedence wrong by parsing left to right without grammar layers.","Not reporting the position of syntax errors.","Mixing lexing, parsing and evaluation in one function."],
recap:["Lexer → parser → tree → evaluator.","Grammar layers encode precedence.","Environments hold variables; nested ones give scopes.","Every language you'll use works this way."],
qs:[
{q:"What does this print?",c:"import re\nprint(re.findall(r\"\\d+|[-+*/()]\", \"12+(3*4)\"))",a:"['12', '+', '(', '3', '*', '4', ')']",p:1,w:"A tiny lexer splits text into tokens."},
{q:"What does this print?",c:"def ev(t):\n    if isinstance(t, int): return t\n    op, a, b = t\n    a, b = ev(a), ev(b)\n    return a + b if op == \"+\" else a * b\nprint(ev((\"+\", 2, (\"*\", 3, 4))))",a:"14",p:1,w:"Evaluating the tree respects precedence."},
{q:"Which stage turns source text into tokens?",o:["Lexer","Evaluator","Optimizer"],a:0,w:"Then the parser builds a tree."},
{q:"In the grammar expr → term (+ term)*, term → factor (* factor)*, why does * bind tighter than +?",o:["* appears in a lower grammar rule","Python evaluates * first anyway","Alphabetical order"],a:0,w:"Lower rules are parsed as complete units first."},
{q:"What's the name for a parser with one function per grammar rule? (two words)",a:["recursive descent","recursive-descent"],w:"Simple, readable and widely used."},
{q:"What data structure maps variable names to values in an interpreter?",a:["environment","an environment","dict","dictionary","symbol table"],w:"Nested environments create scopes."}
]});
