DETAIL("Type hints", {
deeper:`<p>Type hints arrived with PEP 484 (Python 3.5) and have grown into a rich system. Static checkers like mypy and pyright analyse your code without running it, following types through every function call. In large codebases, they catch a big share of bugs before tests even run, and they make editors' autocomplete dramatically better.</p>
<p>Adopt them <strong>gradually</strong>: annotate function signatures first, especially public ones, and let checkers infer local variables. <code>Any</code> is an escape hatch that switches off checking for a value, so it spreads silently; prefer precise types or <code>object</code> ("any value, but you must check its type before using it").</p>
<p>Type narrowing makes Optional types safe: after <code>if user is None: return</code>, checkers know <code>user</code> isn't None below. <code>isinstance</code> checks narrow too. <code>typing.cast</code> overrides the checker when you know better, and <code>TYPE_CHECKING</code> imports avoid circular imports used only for hints.</p>`,
terms:[["type hint","An annotation documenting the expected type of a value."],["static type checker","A tool like mypy that checks types without running code."],["Optional / X | None","A value that may be None."],["Protocol","A structural type: anything with the listed methods."],["TypedDict","A dict type with known keys and value types."],["generic","A type with a parameter, like list[int] or a function def first[T]."]],
mistakes:["Expecting hints to be enforced at runtime. They aren't.","Overusing Any, which hides real type errors.","Writing list instead of list[str], which loses the useful information."],
recap:["Annotate parameters and return types.","X | None means the value may be None.","Accept abstract types (Iterable); return concrete ones (list).","Use mypy or pyright to check; Pydantic to validate at runtime."],
qs:[
{q:"What does this print?",c:"def double(x: int) -> int:\n    return x * 2\nprint(double(\"ab\"))",a:"abab",p:1,w:"Hints aren't enforced at runtime; a checker would flag this call."},
{q:"What does this print?",c:"def f(a: int, b: str = \"x\") -> bool:\n    return True\nprint(f.__annotations__[\"b\"].__name__, f.__annotations__[\"return\"].__name__)",a:"str bool",p:1,w:"Annotations are stored on the function."},
{q:"How do you annotate a value that is an int or None (modern syntax)?",o:["int?","int | None","Optional(int)"],a:1,w:"X | None (Python 3.10+), or Optional[int] in older code."},
{q:"Which type should a function parameter use to accept any iterable of strings?",o:["list[str]","Iterable[str]","Any"],a:1,w:"Accept abstract types to be flexible."},
{q:"Name the popular static type checker for Python that starts with 'my'.",a:["mypy"],w:"pyright is the other major one."},
{q:"What kind of type describes 'any object with an area() method', checked without inheritance?",a:["Protocol","typing.Protocol","a protocol"],w:"Protocols formalize duck typing."}
]});

DETAIL("Dataclasses and enums", {
deeper:`<p>Field order rules: fields without defaults must come before fields with defaults, just like function parameters (or use <code>kw_only=True</code>). <code>field(init=False)</code> excludes a field from <code>__init__</code>, which is useful for values computed in <code>__post_init__</code>; <code>field(repr=False)</code> hides sensitive values like passwords from the repr.</p>
<p>Inheritance works: a dataclass can extend another, adding fields. <code>@dataclass(eq=True)</code> is the default; <code>order=True</code> compares fields as tuples in declaration order. Frozen dataclasses are hashable and work as dict keys, but remember they're only shallowly immutable.</p>
<p>Enums guard against invalid states. <code>@enum.unique</code> forbids duplicate values, <code>Flag</code> and <code>IntFlag</code> combine with <code>|</code> (permissions like READ | WRITE), and enum members are singletons, so compare with <code>is</code> or <code>==</code>. In databases and JSON, store <code>.value</code>, and convert back with <code>Status(value)</code>.</p>`,
terms:[["@dataclass","Generates __init__, __repr__ and __eq__ from annotated fields."],["field(default_factory=...)","Creates a fresh mutable default for each instance."],["frozen","Instances can't be modified after creation."],["__post_init__","Runs after the generated __init__ for validation or derived fields."],["Enum","A set of named constant members."],["StrEnum","An enum whose members are also strings."]],
mistakes:["Using a mutable default like tags: list = [] (dataclasses raise ValueError).","Putting fields with defaults before fields without.","Comparing enum members to raw strings when using a plain Enum (Status.PAID == \"paid\" is False)."],
recap:["@dataclass removes boilerplate for data-holding classes.","frozen=True makes immutable, hashable records.","Use field(default_factory=list) for mutable defaults.","Enums replace fragile magic strings."],
qs:[
{q:"What does this print?",c:"from dataclasses import dataclass\n@dataclass\nclass P:\n    x: int\n    y: int = 0\nprint(P(1) == P(1, 0), P(2))",a:"True P(x=2, y=0)",p:1,w:"Dataclasses compare by value and have a readable repr."},
{q:"What does this print?",c:"from enum import Enum\nclass C(Enum):\n    RED = 1\n    BLUE = 2\nprint(C(2).name, C[\"RED\"].value)",a:"BLUE 1",p:1,w:"C(value) looks up by value; C[name] by name."},
{q:"What does this print?",c:"from enum import Enum, StrEnum, auto\nclass S(StrEnum):\n    PAID = auto()\nclass E(Enum):\n    PAID = \"paid\"\nprint(S.PAID == \"paid\", E.PAID == \"paid\")",a:"True False",p:1,w:"StrEnum members are strings; plain Enum members aren't."},
{q:"What does this print?",c:"from dataclasses import dataclass, replace\n@dataclass(frozen=True)\nclass V:\n    major: int\n    minor: int\nv = V(1, 2)\nprint(replace(v, minor=3), v)",a:"V(major=1, minor=3) V(major=1, minor=2)",p:1,w:"replace makes a modified copy of a frozen instance."},
{q:"How should a dataclass declare a list field that each instance gets its own copy of?",o:["tags: list = []","tags: list = field(default_factory=list)","tags = list"],a:1,w:"default_factory creates a new list per instance."},
{q:"Which method runs right after a dataclass's generated __init__?",o:["__init_subclass__","__post_init__","__new__"],a:1,w:"Use it for validation and derived fields."}
]});

DETAIL("Functional programming tools", {
deeper:`<p>Functional style shines for <strong>data transformations</strong>: a pipeline of small pure functions, each taking data and returning new data. Because pure functions don't change anything outside themselves, they're trivially testable and safe to run in parallel.</p>
<p><code>operator</code> provides functions for operators, so you rarely need small lambdas: <code>operator.add</code>, <code>operator.mul</code>, <code>operator.itemgetter("price")</code>, <code>operator.attrgetter("name")</code>, <code>operator.methodcaller("strip")</code>. They're faster and more readable: <code>sorted(items, key=itemgetter("price"))</code>.</p>
<p><code>functools.cached_property</code>, <code>functools.total_ordering</code> and <code>functools.cache</code> (an unbounded lru_cache) round out the toolbox. Closures capture variables, not values, which causes the classic loop trap: <code>[lambda: i for i in range(3)]</code> makes three functions that all return 2. Fix it with a default argument: <code>lambda i=i: i</code>.</p>`,
terms:[["pure function","Output depends only on inputs; no side effects."],["higher-order function","A function that takes or returns functions."],["lambda","A small anonymous single-expression function."],["reduce","Folds a sequence into one value with a two-argument function."],["partial","Creates a new function with some arguments pre-filled."],["nonlocal","Lets an inner function rebind a variable in its enclosing function."]],
mistakes:["Writing long, complex lambdas; use a named function.","Closures in loops capturing the variable, not its value.","Using map and filter where a comprehension is clearer."],
recap:["map, filter and reduce transform, select and fold.","partial pre-fills arguments; lru_cache memoizes.","Use nonlocal to update enclosing variables in closures.","/ marks positional-only and * keyword-only parameters."],
qs:[
{q:"What does this print?",c:"from functools import reduce\nprint(reduce(lambda a, b: a * 10 + b, [1, 2, 3]))",a:"123",p:1,w:"((1 × 10 + 2) × 10 + 3)."},
{q:"What does this print?",c:"from functools import partial\npow2 = partial(pow, exp=2)\nprint(pow2(9))",a:"81",p:1,w:"partial pre-fills exp=2."},
{q:"What does this print?",c:"fs = [lambda: i for i in range(3)]\nprint([f() for f in fs])",o:["[0, 1, 2]","[2, 2, 2]","Error"],a:1,p:1,w:"Each lambda looks up i when called, after the loop ended at 2."},
{q:"What does this print?",c:"from operator import itemgetter\nrows = [{\"n\": \"b\", \"p\": 2}, {\"n\": \"a\", \"p\": 1}]\nprint([r[\"n\"] for r in sorted(rows, key=itemgetter(\"p\"))])",a:"['a', 'b']",p:1,w:"itemgetter(\"p\") is a fast key function."},
{q:"Which keyword lets an inner function reassign a variable of its enclosing function?",o:["global","nonlocal","outer"],a:1,w:"nonlocal binds to the enclosing scope."},
{q:"In def f(a, /, b, *, c), how must c be passed?",a:["by keyword","keyword","as a keyword argument"],w:"Everything after * is keyword-only."}
]});

DETAIL("Callable objects, class decorators and subclassing built-ins", {
deeper:`<p>Functions themselves are objects of class <code>function</code> with a <code>__call__</code>. Classes are callable too (calling a class creates an instance), and so are bound methods. "Callable" is the general idea, and Python's APIs (like <code>sorted(key=...)</code> or <code>threading.Thread(target=...)</code>) accept any callable, not just functions.</p>
<p>Class-based decorators have one wrinkle: when used on <em>methods</em>, they don't automatically bind <code>self</code>, because binding comes from the descriptor protocol (Level 7). Function-based decorators handle methods naturally, so prefer them unless you need rich state.</p>
<p>When subclassing built-ins, the C implementations of methods like <code>dict.update</code>, <code>dict.get</code> and <code>list.extend</code> don't call your overridden <code>__setitem__</code> or <code>append</code>. That's a performance decision in CPython, and the reason <code>UserDict</code>/<code>UserList</code> exist: they're written in Python and route everything through the methods you override.</p>`,
terms:[["callable","Anything that can be called with ()."],["__call__","The method that makes instances callable."],["class-based decorator","A class whose instances wrap and replace a function."],["class decorator","A function that receives a class and returns it (possibly modified)."],["UserDict / UserList","Base classes for custom containers that respect your overrides."],["collections.abc","Abstract base classes that fill in container methods for you."]],
mistakes:["Subclassing dict and expecting update() to use your __setitem__.","Forgetting functools.update_wrapper in class-based decorators.","Using a class-based decorator on methods without handling self."],
recap:["__call__ makes objects callable.","Class-based decorators keep state between calls.","Class decorators modify or register classes.","Use UserDict/UserList or collections.abc for custom containers."],
qs:[
{q:"What does this print?",c:"class Counter:\n    def __init__(self): self.n = 0\n    def __call__(self):\n        self.n += 1\n        return self.n\nc = Counter()\nc(); c()\nprint(c(), callable(c))",a:"3 True",p:1,w:"Instances with __call__ are callable and keep state."},
{q:"What does this print?",c:"class Up(dict):\n    def __setitem__(self, k, v):\n        super().__setitem__(k.upper(), v)\nd = Up()\nd[\"a\"] = 1\nd.update({\"b\": 2})\nprint(sorted(d))",a:"['A', 'b']",p:1,w:"dict.update bypasses the overridden __setitem__."},
{q:"What does this print?",c:"from collections import UserDict\nclass Up(UserDict):\n    def __setitem__(self, k, v):\n        super().__setitem__(k.upper(), v)\nd = Up()\nd.update({\"b\": 2})\nprint(list(d))",a:"['B']",p:1,w:"UserDict routes update through __setitem__."},
{q:"Which method makes an instance callable like a function?",o:["__init__","__call__","__invoke__"],a:1,w:"obj() runs obj.__call__()."},
{q:"With decorators stacked as @a then @b above a function, which wraps the function first?",o:["a","b"],a:1,w:"The decorator closest to def is applied first."},
{q:"Which built-in checks whether something can be called? Type its name.",a:["callable","callable()"],w:"callable(x) returns True or False."}
]});

DETAIL("Power tools: collections and itertools", {
deeper:`<p>These tools encode common patterns that are easy to get subtly wrong by hand. <code>groupby</code> only groups <em>adjacent</em> items (sort by the same key first), and each group is an iterator that's consumed when you move to the next group, so convert it with <code>list()</code> if you need it later.</p>
<p><code>Counter</code> supports arithmetic: <code>c1 + c2</code> adds counts, <code>c1 - c2</code> subtracts (dropping zero and negative counts), <code>&amp;</code> and <code>|</code> take minimum and maximum. <code>Counter(words).most_common(10)</code> is a one-line word-frequency report. <code>ChainMap(user_settings, defaults)</code> looks up keys in several dicts in order, perfect for layered configuration.</p>
<p>The itertools documentation ends with a "recipes" section (and the <code>more-itertools</code> package implements them): <code>chunked</code>, <code>windowed</code>, <code>unique_everseen</code>, <code>roundrobin</code> and more. When you're about to write a fiddly loop over sequences, check there first.</p>`,
terms:[["defaultdict","A dict that creates a default value for missing keys."],["namedtuple","An immutable tuple with named fields."],["deque","A double-ended queue; maxlen keeps only the last n items."],["groupby","Groups consecutive items that share a key."],["accumulate","Running totals (or any running operation)."],["product / combinations / permutations","Combinatorics: all pairings, selections, orderings."]],
mistakes:["Using groupby without sorting first.","Reusing a groupby group after moving to the next one.","Calling list() on an infinite iterator like count() or cycle()."],
recap:["Counter, defaultdict, deque and namedtuple solve everyday problems.","itertools builds lazy pipelines.","groupby needs sorted input.","Check the itertools recipes before writing fiddly loops."],
qs:[
{q:"What does this print?",c:"from collections import defaultdict\nd = defaultdict(list)\nfor k, v in [(\"a\", 1), (\"b\", 2), (\"a\", 3)]:\n    d[k].append(v)\nprint(dict(d))",a:"{'a': [1, 3], 'b': [2]}",p:1,w:"Missing keys get a fresh list automatically."},
{q:"What does this print?",c:"from itertools import accumulate\nprint(list(accumulate([3, 1, 4], max)))",a:"[3, 3, 4]",p:1,w:"accumulate with max gives the running maximum."},
{q:"What does this print?",c:"from itertools import combinations\nprint(len(list(combinations(\"ABCD\", 2))))",a:"6",p:1,w:"4 choose 2 = 6."},
{q:"What does this print?",c:"from collections import Counter\nprint(Counter(\"aab\") + Counter(\"abc\"))",o:["Counter({'a': 3, 'b': 2, 'c': 1})","Counter({'a': 2, 'b': 1})","Error"],a:0,p:1,w:"Counters add counts key by key."},
{q:"What must you do before itertools.groupby to group all equal keys together?",o:["Reverse the data","Sort by the same key","Convert to a set"],a:1,w:"groupby only groups adjacent items."},
{q:"What does this print?",c:"from itertools import pairwise\nprint([b - a for a, b in pairwise([1, 4, 9, 16])])",a:"[3, 5, 7]",p:1,w:"pairwise yields consecutive pairs."}
]});

DETAIL("Exact numbers: decimal and fractions", {
deeper:`<p>Decimal arithmetic follows a <strong>context</strong>: precision (significant digits), rounding mode, and which conditions raise errors. <code>decimal.localcontext()</code> changes the context temporarily inside a with block. Financial systems often enable traps so that inexact results raise exceptions rather than rounding silently.</p>
<p>Rounding modes matter legally in finance: tax authorities and banks specify how to round (half up, half even, always down). Python's <code>quantize</code> lets you apply exactly the required rule, and the "largest remainder" technique from the bill-splitting exercise guarantees shares add up exactly, which is how payroll and invoice-splitting systems avoid lost pennies.</p>
<p><code>Decimal</code> is slower than float (implemented carefully in C, but still more work), so scientific code uses floats, and money code uses Decimal or integer cents. Fractions grow large denominators quickly in long calculations, so they're best for exact small computations rather than heavy numeric work.</p>`,
terms:[["Decimal","An exact base-10 number type for money and accounting."],["quantize","Rounding a Decimal to a fixed exponent, such as cents."],["rounding mode","The rule for rounding, like ROUND_HALF_UP or ROUND_HALF_EVEN."],["Fraction","An exact rational number: numerator over denominator."],["context","Decimal's precision and rounding settings."]],
mistakes:["Creating Decimals from floats: Decimal(0.1) copies the float's error.","Mixing Decimal and float in arithmetic (TypeError).","Rounding at every step instead of once at the end, which accumulates error."],
recap:["Use Decimal (from strings) or integer cents for money.","quantize(Decimal(\"0.01\"), rounding=...) rounds to cents.","Fraction keeps exact ratios.","Floats are for science and graphics, not money."],
qs:[
{q:"What does this print?",c:"from decimal import Decimal\nprint(Decimal(\"1.10\") + Decimal(\"2.20\"))",a:"3.30",p:1,w:"Decimal keeps exact base-10 digits."},
{q:"What does this print?",c:"from decimal import Decimal, ROUND_HALF_UP\nprint(Decimal(\"2.675\").quantize(Decimal(\"0.01\"), rounding=ROUND_HALF_UP))",a:"2.68",p:1,w:"Exact 2.675 rounds half up to 2.68 (the float round(2.675, 2) gives 2.67)."},
{q:"What does this print?",c:"from fractions import Fraction\nprint(Fraction(1, 3) * 3, Fraction(6, 8))",a:"1 3/4",p:1,w:"Fractions are exact and reduced."},
{q:"Which is the correct way to create the Decimal 0.1?",o:["Decimal(0.1)","Decimal(\"0.1\")","Decimal.from_float(0.1)"],a:1,w:"Strings preserve exactly what you wrote."},
{q:"What happens with Decimal(\"1.5\") * 2.0?",o:["3.0","Decimal('3.0')","TypeError"],a:2,w:"Decimals refuse to mix with floats."},
{q:"Which rounding mode sends exact halves to the nearest even digit? Type it.",a:["ROUND_HALF_EVEN","round_half_even","banker's rounding"],w:"It's the default, also called banker's rounding."}
]});

DETAIL("Advanced generators and coroutines", {
deeper:`<p>A generator is a <strong>state machine</strong> the language writes for you: each <code>yield</code> is a state, and <code>send()</code> moves it forward with input. Before generators gained <code>send()</code> (PEP 342) and <code>yield from</code> (PEP 380), the same logic needed classes with explicit state variables. Async/await (PEP 492) is the same mechanism with dedicated syntax.</p>
<p>Pipelines compose: each stage is small, testable and reusable, and memory stays constant however much data flows through. Python's own <code>csv.reader</code>, <code>open()</code> and <code>itertools</code> are all lazy, so a pipeline like <code>sum(float(r["amount"]) for r in csv.DictReader(open(path)))</code> totals a gigabyte file using almost no memory.</p>
<p>Generators can also clean up: a <code>finally</code> block in a generator runs when it's exhausted, closed, or garbage-collected. And <code>yield from</code> passes <code>send()</code> and <code>throw()</code> straight through to the sub-generator, which is what makes delegation transparent.</p>`,
terms:[["pipeline","Chained generators where data flows through stages lazily."],["yield from","Delegates to a sub-generator, passing everything through."],["send()","Resumes a generator and gives the paused yield a value."],["coroutine","A function that can pause and resume, exchanging data with its caller."],["priming","Advancing a fresh generator to its first yield with next()."]],
mistakes:["Calling send(value) on a fresh generator without priming it (TypeError).","Forgetting that each stage of a pipeline is consumed once.","Using return value in a generator and expecting next() to give it back; it arrives in StopIteration.value."],
recap:["Chain generators into memory-efficient pipelines.","yield from delegates to another generator.","x = yield y lets a generator receive values via send().","close() triggers GeneratorExit and runs finally blocks."],
qs:[
{q:"What does this print?",c:"def g():\n    total = 0\n    while True:\n        x = yield total\n        total += x\nc = g()\nnext(c)\nc.send(5)\nprint(c.send(10))",a:"15",p:1,w:"Each send adds to the running total."},
{q:"What does this print?",c:"def a():\n    yield 1\n    return \"done\"\ndef b():\n    r = yield from a()\n    yield r\nprint(list(b()))",a:"[1, 'done']",p:1,w:"yield from returns the sub-generator's return value."},
{q:"What does this print?",c:"def evens(nums):\n    for n in nums:\n        if n % 2 == 0: yield n\ndef squares(nums):\n    for n in nums: yield n * n\nprint(list(squares(evens(range(7)))))",a:"[0, 4, 16, 36]",p:1,w:"Data flows through both stages lazily."},
{q:"What must you do before the first send(value) to a new generator?",o:["Nothing","Prime it with next() or send(None)","Call close()"],a:1,w:"The generator must be paused at a yield to receive a value."},
{q:"Which exception is raised inside a generator when close() is called?",o:["StopIteration","GeneratorExit","KeyboardInterrupt"],a:1,w:"GeneratorExit lets finally blocks clean up."},
{q:"Which two-word construct delegates to a sub-generator?",a:["yield from"],w:"yield from passes values, send() and throw() through."}
]});

DETAIL("Async and await", {
deeper:`<p>Async is <strong>cooperative</strong> multitasking: tasks only switch at <code>await</code> points. That makes reasoning easier than with threads (no surprise interruptions between two lines), but one task that never awaits (a long CPU loop, or a blocking call like <code>time.sleep</code> or <code>requests.get</code>) freezes every other task.</p>
<p>Key tools in asyncio: <code>asyncio.gather(*coros)</code> runs coroutines concurrently and collects results; <code>asyncio.create_task()</code> starts one in the background; <code>async with asyncio.TaskGroup() as tg:</code> (3.11+) manages a group safely, cancelling the others if one fails; <code>asyncio.wait_for(coro, timeout)</code> or <code>asyncio.timeout()</code> adds deadlines; <code>asyncio.Semaphore(10)</code> limits how many requests run at once, to avoid overwhelming a server.</p>
<p>Async has its own syntax family: <code>async with</code> (async context managers, like HTTP sessions and database connections), <code>async for</code> (async iterators, like streaming responses) and async comprehensions. To call blocking code from async code, use <code>await asyncio.to_thread(func, args)</code>.</p>`,
terms:[["coroutine","A function defined with async def; calling it returns a coroutine object."],["await","Pauses the current coroutine until the awaited thing is done."],["event loop","The scheduler that runs coroutines and resumes them when ready."],["asyncio.gather","Runs several coroutines concurrently and collects their results."],["I/O-bound","Work that mostly waits on network or disk."],["blocking call","A call that halts the thread, freezing an async program."]],
mistakes:["Calling time.sleep() or requests.get() inside async code.","Calling an async function without awaiting it (nothing runs; you get a warning).","Using async for CPU-heavy work, which it doesn't speed up."],
recap:["async def makes coroutines; await pauses for results.","gather runs waits concurrently: total time ≈ the longest wait.","Never block the event loop.","Use async libraries such as httpx and aiohttp."],
qs:[
{q:"What does this print?",c:"import asyncio\nasync def f(x):\n    await asyncio.sleep(0)\n    return x * 2\nasync def main():\n    return await asyncio.gather(f(1), f(2), f(3))\nprint(asyncio.run(main()))",a:"[2, 4, 6]",p:1,w:"gather returns results in the order given."},
{q:"Three network requests take 2, 3 and 1 seconds. Roughly how long do they take with asyncio.gather?",o:["6 seconds","3 seconds","1 second"],a:1,w:"The waits overlap, so it's about the longest one."},
{q:"What does calling an async def function (without await) return?",o:["Its result","A coroutine object","None"],a:1,w:"The body doesn't run until awaited or scheduled."},
{q:"Which call should you NOT use inside async code?",o:["await asyncio.sleep(1)","time.sleep(1)","await asyncio.gather()"],a:1,w:"time.sleep blocks the whole event loop."},
{q:"Which function starts the event loop and runs a main coroutine? Type it as asyncio.<name>.",a:["asyncio.run","run","asyncio.run()"],w:"asyncio.run(main())."},
{q:"Is async best for CPU-bound or I/O-bound work? Type one word.",a:["I/O-bound","io-bound","I/O","io","i/o-bound","i/o"],w:"Async overlaps waiting; it doesn't speed up computation."}
]});

DETAIL("Concurrency: threads and processes", {
deeper:`<p><strong>Concurrency</strong> means dealing with several things at once (interleaving them); <strong>parallelism</strong> means doing several things at the same instant on different CPU cores. Async and threads (in standard CPython) give concurrency; processes give true parallelism.</p>
<p>Race conditions happen because operations that look atomic often aren't: <code>count += 1</code> is a read, an add and a write, and another thread can run in between. Protect shared state with a <code>threading.Lock</code> (<code>with lock: count += 1</code>), or avoid sharing entirely: give each worker its own data and combine results, or pass messages through a thread-safe <code>queue.Queue</code>.</p>
<p>Processes don't share memory, so arguments and results are pickled and sent between them, which has overhead. Send big chunks of work, not millions of tiny tasks. Python 3.13's experimental free-threaded build (PEP 703) removes the GIL, which may change these trade-offs over the coming years, but the default build still has it.</p>`,
terms:[["thread","A separate flow of execution sharing the same memory."],["process","A separate running program with its own memory."],["GIL","The Global Interpreter Lock: one thread runs Python bytecode at a time in CPython."],["race condition","A bug where the result depends on thread timing."],["lock","A tool ensuring only one thread runs a section at a time."],["ThreadPoolExecutor / ProcessPoolExecutor","High-level pools from concurrent.futures."]],
mistakes:["Using threads to speed up CPU-heavy pure-Python code (the GIL prevents it).","Sharing mutable data between threads without a lock.","Forgetting if __name__ == \"__main__\": when using processes."],
recap:["I/O-bound: asyncio or threads. CPU-bound: processes.","The GIL limits threads for Python computation.","concurrent.futures gives a simple pool.map interface.","Avoid shared state; split work and combine results."],
qs:[
{q:"What does this print?",c:"from concurrent.futures import ThreadPoolExecutor\nwith ThreadPoolExecutor(max_workers=3) as pool:\n    print(list(pool.map(lambda x: x * x, [1, 2, 3])))",a:"[1, 4, 9]",p:1,w:"pool.map returns results in input order."},
{q:"Which tool speeds up CPU-heavy pure-Python work on several cores?",o:["threading","asyncio","multiprocessing / ProcessPoolExecutor"],a:2,w:"Separate processes each have their own GIL."},
{q:"What is a race condition?",o:["A speed contest between algorithms","A bug where results depend on the timing of threads","An infinite loop"],a:1,w:"Unprotected shared state causes them."},
{q:"What does this print?",c:"import threading\ncount = 0\nlock = threading.Lock()\ndef work():\n    global count\n    for _ in range(1000):\n        with lock:\n            count += 1\nts = [threading.Thread(target=work) for _ in range(4)]\nfor t in ts: t.start()\nfor t in ts: t.join()\nprint(count)",a:"4000",p:1,w:"The lock makes each increment safe."},
{q:"What is the abbreviation for CPython's Global Interpreter Lock?",a:["GIL"],w:"It lets one thread run Python bytecode at a time."},
{q:"Which standard-library module provides ThreadPoolExecutor and ProcessPoolExecutor? Type it.",a:["concurrent.futures"],w:"Both executors share one interface."}
]});

DETAIL("Packaging and distributing code", {
deeper:`<p>A <strong>wheel</strong> (<code>.whl</code>) is a zip file with a standard layout that pip can install without running any build code, which makes installs fast and safe. Packages with C or Rust extensions publish a wheel per platform (macOS ARM, Linux x86, Windows) so users don't need compilers.</p>
<p>Versioning: follow <strong>semantic versioning</strong> and keep a <code>CHANGELOG.md</code>. Breaking changes deserve a major version bump and a deprecation period first: warn with <code>warnings.warn("...", DeprecationWarning)</code> for a release or two before removing something.</p>
<p>Supply-chain security matters: publish with <strong>trusted publishing</strong> (PyPI accepts uploads directly from GitHub Actions, with no long-lived password), enable two-factor authentication, and be wary of <em>typosquatting</em> (packages named like popular ones, e.g. "reqeusts"). Tools like <code>pip-audit</code> check your dependencies for known vulnerabilities.</p>`,
terms:[["package","A distributable bundle of Python code."],["pyproject.toml","The standard configuration file for a Python project."],["wheel","A pre-built .whl package that installs quickly."],["entry point","A command created on install that runs your function."],["semantic versioning","MAJOR.MINOR.PATCH: breaking, feature, fix."],["editable install","pip install -e . installs a project you're still developing."]],
mistakes:["Choosing a package name that already exists on PyPI.","Forgetting to bump the version before publishing again.","Publishing straight to PyPI without testing on TestPyPI first."],
recap:["pyproject.toml describes the project and its dependencies.","Use the src layout and an editable install while developing.","python -m build makes a wheel; twine (or uv) publishes it.","Semantic versioning tells users what changed."],
qs:[
{q:"In semantic versioning, which number changes for a backwards-incompatible change?",o:["MAJOR","MINOR","PATCH"],a:0,w:"MAJOR.MINOR.PATCH: breaking, feature, fix."},
{q:"What file extension does a wheel have?",o:[".egg",".whl",".pyz"],a:1,w:"Wheels are .whl files."},
{q:"Which command installs a project you're developing so code changes apply immediately?",o:["pip install .","pip install -e .","pip build"],a:1,w:"-e means editable."},
{q:"What's the standard configuration file for a Python project? Type its name.",a:["pyproject.toml"],w:"It holds metadata, dependencies and tool settings."},
{q:"A package goes from 2.4.1 to 2.5.0. What kind of change does that signal?",o:["A bug fix","A new backwards-compatible feature","A breaking change"],a:1,w:"MINOR bumps mean new features without breaking changes."},
{q:"Which test version of PyPI should you publish to first? Type its name.",a:["TestPyPI","test.pypi.org"],w:"Practise there before the real thing."}
]});

DETAIL("Performance and profiling", {
deeper:`<p>Measure properly: run timings several times (<code>timeit</code> does this) because one run is noisy; warm up caches; and measure realistic inputs. A function that's slow on 10 items may be irrelevant if it's called once, while a fast function called a million times can dominate. Profilers tell you which.</p>
<p>Read cProfile output by two columns: <strong>tottime</strong> (time in the function itself) points to slow code; <strong>cumtime</strong> (including the functions it calls) points to slow paths. Visual tools like <code>snakeviz</code> draw the profile as a chart, and <code>py-spy</code> can profile a running program without changing it.</p>
<p>Python-specific speedups: local variables are faster than globals (hoist lookups out of hot loops), built-ins and comprehensions beat explicit loops, <code>str.join</code> beats repeated <code>+=</code>, and <code>__slots__</code> saves memory for millions of objects. But the big wins almost always come from a better algorithm or data structure, or from moving numeric work into NumPy.</p>`,
terms:[["profiling","Measuring where a program spends its time."],["bottleneck","The part of a program that limits overall speed."],["timeit","A module for timing small snippets reliably."],["cProfile","The built-in profiler that times every function."],["memoization","Caching function results to avoid repeated work."],["premature optimization","Optimizing before measuring; usually wasted effort."]],
mistakes:["Optimizing without measuring first.","Micro-optimizing while an O(n²) algorithm remains.","Timing a single run and trusting the number."],
recap:["Make it work, make it right, then make it fast.","Profile to find the real bottleneck.","Better algorithms beat micro-optimizations.","Built-ins, caching, NumPy, then compiled extensions."],
qs:[
{q:"What does this print?",c:"from functools import lru_cache\ncalls = 0\n@lru_cache(maxsize=None)\ndef sq(n):\n    global calls\n    calls += 1\n    return n * n\nfor _ in range(5): sq(4)\nprint(calls)",a:"1",p:1,w:"After the first call, results come from the cache."},
{q:"What should you do before optimizing code?",o:["Rewrite it in C","Profile it to find the bottleneck","Add more comments"],a:1,w:"Measure first; guesses are often wrong."},
{q:"Which is usually the biggest performance win?",o:["Shorter variable names","A better algorithm or data structure","Removing comments"],a:1,w:"O(n²) → O(n) beats any micro-trick."},
{q:"Why is s = \"\"; for p in parts: s += p slow for many parts?",o:["Strings are immutable, so each += can copy the whole string","+= is deprecated","It isn't slow"],a:0,w:"Use \"\".join(parts) instead."},
{q:"Which built-in module profiles every function call? Type its name.",a:["cProfile","cprofile"],w:"python -m cProfile -s cumtime script.py."},
{q:"What does this print?",c:"import timeit\nt = timeit.timeit(\"sum(range(100))\", number=1000)\nprint(t > 0)",a:"True",p:1,w:"timeit returns total seconds for all runs."}
]});

DETAIL("Clean code and refactoring", {
deeper:`<p>Code smells are hints that a refactor would help: long functions, long parameter lists, duplicated code, deep nesting, vague names (<code>data</code>, <code>temp</code>, <code>do_stuff</code>), comments explaining confusing code, and flag arguments that make a function do two different things (<code>process(order, True)</code>).</p>
<p>Classic refactorings, each small and safe with tests: <strong>Extract Function</strong> (name a chunk of code), <strong>Rename</strong>, <strong>Introduce Constant</strong>, <strong>Replace Nested Conditional with Guard Clauses</strong>, <strong>Replace Magic String with Enum</strong>, and <strong>Introduce Parameter Object</strong> (group related arguments into a dataclass). Martin Fowler's book <em>Refactoring</em> catalogues dozens more.</p>
<p>Consistency beats personal preference: a codebase that follows one style, enforced by a formatter, is easier for everyone. Leave code a little better than you found it (the "boy scout rule"), but keep refactors in separate commits from behaviour changes so reviews stay clear.</p>`,
terms:[["PEP 8","Python's official style guide."],["refactoring","Improving structure without changing behaviour."],["guard clause","An early return that handles a special case first."],["code smell","A surface sign of a deeper design problem."],["DRY","Don't Repeat Yourself."],["linter","A tool that flags bugs and style problems without running code."]],
mistakes:["Refactoring without tests, so behaviour changes unnoticed.","Mixing big refactors with new features in one commit.","Over-abstracting: adding layers for flexibility that's never needed."],
recap:["Readable names, small functions and guard clauses.","Named constants replace magic numbers.","Refactor in small steps with tests passing.","Let a formatter and linter enforce style."],
qs:[
{q:"What does PEP 8 recommend for function names?",o:["camelCase","snake_case","PascalCase"],a:1,w:"Functions and variables use snake_case; classes use CapWords."},
{q:"What is a guard clause?",o:["A security check for passwords","An early return that handles a special case first","A comment explaining risky code"],a:1,w:"Guard clauses reduce nesting."},
{q:"What does this print?",c:"def label(score):\n    if score < 0:\n        return \"invalid\"\n    if score >= 90:\n        return \"A\"\n    return \"other\"\nprint(label(95), label(-1))",a:"A invalid",p:1,w:"Guard clauses handle each case and return early."},
{q:"Which is a code smell?",o:["A function with a clear verb name","A 200-line function with five levels of nesting","A named constant"],a:1,w:"Long, deeply nested functions are hard to read and test."},
{q:"What does DRY stand for?",a:["don't repeat yourself","do not repeat yourself"],w:"Avoid duplicating knowledge in code."},
{q:"What command prints the Zen of Python? Type it.",a:["import this"],w:"PEP 20, nineteen aphorisms."}
]});

DETAIL("Documentation and code-quality tools", {
deeper:`<p>Good documentation has layers: a <strong>README</strong> (what it is, how to install, a quick example), <strong>docstrings</strong> (how to use each function), <strong>tutorials</strong> (learning by doing), <strong>how-to guides</strong> (solving specific problems), and <strong>reference</strong> docs (complete details). The Diátaxis framework describes these four kinds, and many major projects, Python's own docs included, follow a similar split.</p>
<p>Tools turn docstrings into websites: <strong>Sphinx</strong> (with autodoc) powers docs.python.org and most big projects; <strong>MkDocs</strong> with mkdocstrings is a lighter, Markdown-based alternative. Read the Docs hosts them for free.</p>
<p><strong>Pre-commit hooks</strong> run formatters and linters automatically before each commit (the <code>pre-commit</code> framework configures them in <code>.pre-commit-config.yaml</code>), so badly formatted code never even reaches a pull request. Combined with the same checks in CI, style debates disappear from code review.</p>`,
terms:[["PEP","Python Enhancement Proposal: a design document for Python."],["docstring","A string literal documenting a module, class or function."],["doctest","Examples in docstrings that run as tests."],["linter","Static analysis for bugs and style issues."],["formatter","A tool that rewrites code layout automatically."],["noqa","A comment suppressing a linter warning on one line."]],
mistakes:["Docstrings that repeat the function name instead of explaining behaviour.","Suppressing warnings broadly instead of fixing them or suppressing one line.","Documentation that goes stale because nobody checks it (doctests help)."],
recap:["PEP 8 for style, PEP 257 for docstrings, PEP 20 for philosophy.","Docstrings: one-line summary, blank line, details.","Ruff lints and formats; mypy checks types; coverage finds gaps.","Suppress narrowly, with a reason."],
qs:[
{q:"What does this print?",c:"def area(r):\n    \"\"\"Return the area of a circle of radius r.\"\"\"\n    return 3.14159 * r * r\nprint(area.__doc__)",a:"Return the area of a circle of radius r.",p:1,w:"Docstrings are stored on the object."},
{q:"Which PEP is the docstring convention?",o:["PEP 8","PEP 20","PEP 257"],a:2,w:"PEP 257 covers docstrings."},
{q:"What does PEP 20 contain?",o:["The style guide","The Zen of Python","The type hint specification"],a:1,w:"import this prints it."},
{q:"Which tool both lints and formats Python very quickly?",o:["Ruff","Sphinx","coverage"],a:0,w:"Ruff replaces Flake8, isort and Black-style formatting."},
{q:"Which comment suppresses a linter warning on one line? Type it (with the #).",a:["# noqa","#noqa"],w:"Add the rule code too, like # noqa: E501."},
{q:"What are docstring examples that run as tests called?",a:["doctests","doctest"],w:"Run them with python -m doctest."}
]});

DETAIL("Level project: typed order pipeline", {
deeper:`<p>State machines are everywhere in real software: orders, deliveries (assigned → picked up → delivered), user accounts (pending → active → suspended), and payments. Encoding transitions as data makes them easy to visualize, test exhaustively (loop over every pair of states), and change without hunting through if-statements.</p>
<p>Recording <code>history</code> is a small taste of <strong>event sourcing</strong>: storing every change as an event, so you can rebuild state at any point in time and audit what happened. Banks, accounting systems and many large apps use it.</p>
<p>Notice how every piece is typed and validated at its boundary: <code>LineItem</code> rejects bad prices in <code>__post_init__</code>, <code>move_to</code> rejects illegal transitions, and the aggregate function only reads valid objects. Invalid states are unrepresentable, so the rest of the code never needs defensive checks.</p>`,
terms:[["state machine","A model with fixed states and allowed transitions between them."],["transition","A move from one state to another."],["event sourcing","Storing every change as an event to rebuild state and audit history."],["validation at the boundary","Checking data when it enters the system, so inner code can trust it."]],
mistakes:["Scattering transition rules across many if-statements.","Allowing direct assignment to status, bypassing move_to's checks.","Rounding at every line item instead of once per total."],
recap:["Enums for states, a dict for allowed transitions.","Frozen dataclasses for values; regular dataclasses for entities.","Custom exceptions for rule violations.","Validate at the boundary and keep invalid states unrepresentable."],
qs:[
{q:"What does this print?",c:"T = {\"new\": {\"paid\", \"cancelled\"}, \"paid\": {\"shipped\"}, \"shipped\": set()}\nprint(\"shipped\" in T[\"new\"], sorted(T[\"new\"]))",a:"False ['cancelled', 'paid']",p:1,w:"An order can't jump from new straight to shipped."},
{q:"Why encode allowed transitions in a dict instead of if-statements?",o:["Dicts are faster to type","The rules become visible, testable data in one place","Python requires it"],a:1,w:"Data-driven rules are easier to change and check."},
{q:"What does this print?",c:"from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Item:\n    price: float\n    qty: int\n    def __post_init__(self):\n        if self.qty < 1: raise ValueError(\"qty\")\ntry:\n    Item(5.0, 0)\nexcept ValueError as e:\n    print(\"rejected\", e)",a:"rejected qty",p:1,w:"__post_init__ validates at the boundary."},
{q:"What's the name for storing every change as an event so history can be replayed? (two words)",a:["event sourcing"],w:"Used in banking and audit-heavy systems."},
{q:"Why should status be changed only through move_to() rather than by assigning order.status directly?",o:["Assignment is slower","move_to() checks the transition is allowed and records history","Python forbids assigning attributes"],a:1,w:"One guarded entry point keeps invalid states out."},
{q:"What does this print?",c:"from collections import defaultdict\nt = defaultdict(float)\nfor status, amt in [(\"paid\", 10.5), (\"new\", 2), (\"paid\", 4.5)]:\n    t[status] += amt\nprint(dict(t))",a:"{'paid': 15.0, 'new': 2.0}",p:1,w:"defaultdict(float) starts each total at 0.0."}
]});
