LEVELS.push({n:5,title:"Advanced Python",
blurb:"Type hints, dataclasses and enums, functional tools, the collections and itertools power-ups, async/await, concurrency, packaging, performance, and writing clean, professional code.",
lessons:[
{t:"Type hints",m:22,
b:`<p>Python is <strong>dynamically typed</strong>: variables don't declare a type. That makes it quick to write, but in large codebases you lose track of what a function expects and returns. <strong>Type hints</strong> are optional labels that document types. Python ignores them at runtime, but your editor and tools like <strong>mypy</strong> and <strong>pyright</strong> check them before you run anything, catching whole categories of bugs.</p>
<pre>def total(prices: list[float], tax: float = 0.0925) -&gt; float:
    return round(sum(prices) * (1 + tax), 2)</pre>
<h3>The vocabulary</h3>
<table>
<tr><td><code>int</code>, <code>str</code>, <code>float</code>, <code>bool</code>, <code>None</code></td><td>basic types</td></tr>
<tr><td><code>list[int]</code>, <code>dict[str, float]</code>, <code>set[str]</code>, <code>tuple[int, str]</code>, <code>tuple[int, ...]</code></td><td>containers (with what's inside)</td></tr>
<tr><td><code>int | None</code></td><td>either. "Optional": may be None</td></tr>
<tr><td><code>Callable[[int], str]</code></td><td>a function taking an int and returning a str (from <code>collections.abc</code>)</td></tr>
<tr><td><code>Iterable[str]</code>, <code>Sequence[int]</code>, <code>Mapping[str, int]</code></td><td>accept anything that behaves that way, not just lists and dicts</td></tr>
<tr><td><code>Any</code></td><td>opt out of checking (use sparingly)</td></tr>
<tr><td><code>TypedDict</code></td><td>a dict with known keys and value types (great for JSON)</td></tr>
<tr><td><code>Protocol</code></td><td>"anything with these methods": duck typing, checked</td></tr>
<tr><td><code>Literal["asc", "desc"]</code></td><td>only these exact values</td></tr>
<tr><td><code>def first[T](items: list[T]) -&gt; T</code></td><td>generics: the return type matches the input type (Python 3.12+ syntax; older code uses <code>TypeVar</code>)</td></tr>
</table>
<h3>Guidelines</h3>
<ul><li>Annotate function parameters and return types. Local variables are usually inferred.</li><li>Accept general types (<code>Iterable</code>), return specific ones (<code>list</code>).</li><li>Hints are checked by tools, not enforced by Python. For validating untrusted data at runtime (like API input), use a library such as <strong>Pydantic</strong>, which FastAPI is built on.</li></ul>`,
ex:R`from typing import TypedDict, Protocol, Literal, get_type_hints
from collections.abc import Iterable, Callable

class Order(TypedDict):
    id: int
    total: float
    status: Literal["paid", "refunded"]

def revenue(orders: Iterable[Order]) -> float:
    return round(sum(o["total"] for o in orders if o["status"] == "paid"), 2)

class HasArea(Protocol):
    def area(self) -> float: ...

class Square:
    def __init__(self, s: float) -> None:
        self.s = s
    def area(self) -> float:
        return self.s ** 2

def total_area(shapes: Iterable[HasArea]) -> float:
    return sum(s.area() for s in shapes)

def apply(f: Callable[[int], int], x: int) -> int:
    return f(x)

def first[T](items: list[T]) -> T:
    return items[0]

print(revenue([{"id": 1, "total": 20.0, "status": "paid"}, {"id": 2, "total": 5.0, "status": "refunded"}]))
print(total_area([Square(2), Square(3)]), apply(lambda n: n * 10, 4), first(["a", "b"]))
print(get_type_hints(revenue))
print(revenue.__annotations__)`,
task:`<p>Add complete, accurate type hints to all three functions, then make them work:</p><ul><li><code>parse_prices(text: str) -&gt; list[float]</code>: split on commas, convert each to float, skipping blanks.</li><li><code>find_user(users: dict[int, str], user_id: int) -&gt; str | None</code>: return the name or None.</li><li><code>make_multiplier(factor: float) -&gt; Callable[[float], float]</code>: return a function that multiplies by factor.</li></ul><p>The checker reads your annotations with <code>get_type_hints</code> as well as testing behaviour.</p>`,
st:R`from collections.abc import Callable

def parse_prices(text):
    pass

def find_user(users, user_id):
    pass

def make_multiplier(factor):
    pass
`,
ck:R`from typing import get_type_hints
from collections.abc import Callable
pp = g["parse_prices"]; fu = g["find_user"]; mm = g["make_multiplier"]
assert pp("9.99, 15,, 24.5") == [9.99, 15.0, 24.5], "parse_prices('9.99, 15,, 24.5') should be [9.99, 15.0, 24.5]"
assert fu({1: "Ana"}, 1) == "Ana" and fu({1: "Ana"}, 2) is None, "find_user should return the name or None"
assert mm(3)(2.5) == 7.5, "make_multiplier(3)(2.5) should be 7.5"
h1, h2, h3 = get_type_hints(pp), get_type_hints(fu), get_type_hints(mm)
assert h1 == {"text": str, "return": list[float]}, f"parse_prices hints should be text: str -> list[float]; got {h1}"
assert h2 == {"users": dict[int, str], "user_id": int, "return": str | None}, f"find_user hints should be (dict[int, str], int) -> str | None; got {h2}"
assert h3.get("factor") is float and h3.get("return") == Callable[[float], float], f"make_multiplier hints should be factor: float -> Callable[[float], float]; got {h3}"`,
h:`def parse_prices(text: str) -> list[float]: return [float(p) for p in text.split(",") if p.strip()]. make_multiplier returns an inner function (a closure).`,
s:R`from collections.abc import Callable

def parse_prices(text: str) -> list[float]:
    return [float(p) for p in text.split(",") if p.strip()]

def find_user(users: dict[int, str], user_id: int) -> str | None:
    return users.get(user_id)

def make_multiplier(factor: float) -> Callable[[float], float]:
    def multiply(x: float) -> float:
        return x * factor
    return multiply`,
mac:`<p>In a project venv: <code>python -m pip install mypy</code>. Write a function with hints, then call it wrongly on purpose, like <code>parse_prices(42)</code>. Run <code>mypy yourfile.py</code> and read the error it finds without running the code. In VS Code, set "Python › Analysis: Type Checking Mode" to "basic" to see these errors as you type.</p>`},

{t:"Dataclasses and enums",m:22,
b:`<h3>Dataclasses</h3>
<p>Many classes exist mostly to hold data, and writing <code>__init__</code>, <code>__repr__</code> and <code>__eq__</code> by hand for each one is repetitive. <code>@dataclass</code> generates them from type-annotated fields:</p>
<pre>@dataclass
class Product:
    name: str
    price: float
    qty: int = 0</pre>
<ul><li><code>field(default_factory=list)</code> for mutable defaults. Never write <code>tags: list = []</code>: every instance would share one list (dataclasses refuse it for that reason).</li><li><code>@dataclass(frozen=True)</code> makes instances immutable and hashable, so they can go in sets and be dict keys.</li><li><code>@dataclass(order=True)</code> adds <code>&lt;</code>, <code>&gt;</code>, etc., comparing fields in order.</li><li><code>__post_init__</code> runs after the generated <code>__init__</code>: use it to validate or compute derived fields.</li><li><code>slots=True</code> uses less memory and blocks typo'd attribute names.</li><li><code>kw_only=True</code> requires every field to be passed by keyword, so long constructors can't be called with values in the wrong order. Combining <code>frozen=True</code> with <code>slots=True</code> gives small, fast, immutable records.</li><li><code>field(metadata={...})</code> attaches extra information to a field for other tools to read.</li><li><code>dataclasses.asdict(obj)</code> converts to a dict (great for JSON); <code>dataclasses.replace(obj, qty=5)</code> copies with changes.</li></ul>
<p><strong>Dataclass vs NamedTuple vs Pydantic:</strong> <code>typing.NamedTuple</code> is an immutable tuple with named fields (lightweight, unpackable, hashable). A dataclass is a normal class with generated methods (mutable by default, extendable with methods). A <strong>Pydantic</strong> model (third-party) validates and converts data at runtime, which is ideal for untrusted input like API requests; dataclasses don't check types at all.</p>
<h3>Enums</h3>
<p>An <strong>enum</strong> is a fixed set of named constants. Instead of passing around fragile strings like <code>"shipped"</code> (and misspelling it as <code>"shiped"</code> somewhere), use <code>Status.SHIPPED</code>. Typos become errors right away, and your editor autocompletes the options.</p>
<ul><li><code>Status.SHIPPED.name</code> → "SHIPPED", <code>.value</code> → whatever you assigned.</li><li><code>Status("shipped")</code> looks up by value; <code>Status["SHIPPED"]</code> by name.</li><li><code>StrEnum</code> members behave like strings (handy for JSON and databases); <code>auto()</code> picks values for you.</li><li>Enums pair perfectly with <code>match</code> statements (Level 7) and state machines.</li></ul>`,
ex:R`from dataclasses import dataclass, field, asdict, replace
from enum import Enum, StrEnum, auto

class Status(StrEnum):
    PENDING = auto()
    SHIPPED = auto()
    DELIVERED = auto()

@dataclass
class Order:
    id: int
    items: list[str] = field(default_factory=list)
    status: Status = Status.PENDING

    def __post_init__(self):
        if self.id <= 0:
            raise ValueError("id must be positive")

@dataclass(frozen=True, order=True)
class Version:
    major: int
    minor: int

o = Order(1, ["cable"])
o2 = replace(o, status=Status.SHIPPED)
print(o, o2.status, o2.status == "shipped")
print(asdict(o2))
print(sorted([Version(1, 10), Version(1, 2)]), {Version(1, 0), Version(1, 0)})
print(Status("delivered"), [s.name for s in Status])
try:
    o2.statsu = "x"     # typo creates a new attribute... unless slots=True
    print("typo accepted silently:", o2.statsu)
except AttributeError as e:
    print(e)`,
task:`<ol><li>Write <code>class Size(Enum)</code> with <code>SMALL = 8</code>, <code>MEDIUM = 12</code>, <code>LARGE = 16</code> (ounces).</li><li>Write a frozen dataclass <code>Drink</code> with <code>name: str</code>, <code>size: Size</code>, <code>base_price: float</code>, and <code>extras: tuple[str, ...] = ()</code>. Add a <code>price</code> property: base price × (size ounces / 12), plus 0.75 per extra, rounded to 2.</li><li>In <code>__post_init__</code>, raise <code>ValueError</code> if base_price is negative.</li></ol>`,
st:R`from dataclasses import dataclass
from enum import Enum
`,
ck:R`from dataclasses import is_dataclass, FrozenInstanceError
S = g["Size"]; D = g["Drink"]
assert S.MEDIUM.value == 12 and S(16) is S.LARGE, "Size members should be SMALL=8, MEDIUM=12, LARGE=16"
assert is_dataclass(D), "Drink should be a dataclass"
d = D("latte", S.LARGE, 4.5, ("oat", "vanilla"))
assert d.price == 7.5, f"A large latte at 4.50 with 2 extras should cost 7.5, got {d.price}"
assert D("tea", S.SMALL, 3.0).price == 2.0, "A small 3.00 tea should cost 2.0"
assert D("tea", S.SMALL, 3.0) == D("tea", S.SMALL, 3.0), "Dataclasses should compare by value"
try:
    d.name = "x"; raise AssertionError("Drink should be frozen")
except FrozenInstanceError: pass
assert len({d, D("latte", S.LARGE, 4.5, ("oat", "vanilla"))}) == 1, "Frozen dataclasses are hashable"
try:
    D("bad", S.SMALL, -1); raise AssertionError("A negative base_price should raise ValueError")
except ValueError: pass`,
h:`@dataclass(frozen=True) above class Drink. @property def price(self): return round(self.base_price * self.size.value / 12 + 0.75 * len(self.extras), 2).`,
s:R`from dataclasses import dataclass
from enum import Enum

class Size(Enum):
    SMALL = 8
    MEDIUM = 12
    LARGE = 16

@dataclass(frozen=True)
class Drink:
    name: str
    size: Size
    base_price: float
    extras: tuple[str, ...] = ()

    def __post_init__(self):
        if self.base_price < 0:
            raise ValueError("base_price can't be negative")

    @property
    def price(self) -> float:
        return round(self.base_price * self.size.value / 12 + 0.75 * len(self.extras), 2)

print(Drink("latte", Size.LARGE, 4.5, ("oat",)).price)`},

{t:"Functional programming tools",m:22,
b:`<p><strong>Functional programming</strong> means building programs from small, pure functions that take inputs and return outputs without changing anything else. Python isn't a purely functional language, but it borrows the best ideas.</p>
<h3>Lambdas, map and filter</h3>
<p><code>lambda x: x * 2</code> is a one-expression function with no name. <code>map(f, items)</code> applies f to each item; <code>filter(f, items)</code> keeps items where f is True. Both are lazy. In modern Python, comprehensions are usually clearer, but you'll see map and filter everywhere.</p>
<h3>functools</h3>
<ul><li><code>reduce(f, items, start)</code> folds a list into one value by applying f repeatedly: a running total, a combined dict.</li><li><code>partial(f, x)</code> pre-fills arguments, making a new function: <code>partial(round, ndigits=2)</code>.</li><li><code>lru_cache</code> / <code>cache</code> memoize results.</li><li><code>wraps</code> for decorators; <code>singledispatch</code> picks an implementation based on the argument's type; <code>cached_property</code> computes a property once.</li></ul>
<h3>Closures and nonlocal</h3>
<p>An inner function can read the enclosing function's variables. To <em>assign</em> to one, declare it <code>nonlocal</code>. That's how you can build a counter or accumulator without a class.</p>
<h3>Argument rules, precisely</h3>
<pre>def f(pos_only, /, normal, *, kw_only): ...</pre>
<p>Parameters before <code>/</code> must be passed by position; after <code>*</code>, by keyword. Keyword-only arguments make calls self-documenting (<code>connect(timeout=5)</code>, never a mystery <code>connect(5)</code>), and library authors use positional-only to keep the freedom to rename parameters.</p>
<h3>Immutability</h3>
<p>Prefer returning new values over modifying inputs. A function that secretly changes the list you passed in causes some of the hardest bugs to find.</p>`,
ex:R`from functools import reduce, partial, singledispatch

nums = [3, 8, 1, 9, 4]
print(list(map(lambda n: n * n, nums)), list(filter(lambda n: n > 3, nums)))
print(reduce(lambda acc, n: acc + n, nums, 0))
print(reduce(lambda a, b: a if a > b else b, nums))

money = partial(round, ndigits=2)
print(money(3.14159))

def make_counter():
    count = 0
    def increment():
        nonlocal count
        count += 1
        return count
    return increment
c = make_counter()
print(c(), c(), c())

@singledispatch
def describe(x):
    return f"something: {x}"
@describe.register
def _(x: int):
    return f"an int: {x}"
@describe.register
def _(x: list):
    return f"a list of {len(x)}"
print(describe(5), describe([1, 2]), describe("hi"))

def connect(host, /, port=443, *, timeout):
    return f"{host}:{port} (timeout {timeout}s)"
print(connect("example.com", timeout=5))`,
task:`<ol><li><code>compose(*funcs)</code>: return a function that applies the functions <strong>right to left</strong>: <code>compose(f, g)(x)</code> == <code>f(g(x))</code>. With no functions, return the input unchanged. Use <code>functools.reduce</code>.</li><li><code>make_running_average()</code>: return a function that, each time it's called with a number, returns the average of all numbers so far. Use a closure with <code>nonlocal</code>, no class and no global.</li><li><code>clamp(value, /, *, low, high)</code>: return value limited to the range, where value is positional-only and low/high are keyword-only.</li></ol>`,
st:R`from functools import reduce
`,
ck:R`import inspect
co = g["compose"]; mr = g["make_running_average"]; cl = g["clamp"]
inc = lambda x: x + 1; dbl = lambda x: x * 2
assert co(inc, dbl)(5) == 11 and co(dbl, inc)(5) == 12, "compose(inc, dbl)(5) should be 11 (double first, then add 1)"
assert co()(7) == 7, "compose() with no functions should return the input"
assert "reduce" in src, "Use functools.reduce in compose"
avg = mr(); assert [avg(10), avg(20), avg(0)] == [10, 15, 10], "Running average of 10, 20, 0 should give 10, 15, 10"
avg2 = mr(); assert avg2(4) == 4, "Each running average should be independent"
assert "nonlocal" in src and "global" not in src.replace("nonlocal", ""), "Use nonlocal, not global"
assert cl(15, low=0, high=10) == 10 and cl(-3, low=0, high=10) == 0 and cl(5, low=0, high=10) == 5, "clamp should limit to [low, high]"
ps = inspect.signature(cl).parameters
kinds = [p.kind for p in ps.values()]
assert kinds == [inspect.Parameter.POSITIONAL_ONLY, inspect.Parameter.KEYWORD_ONLY, inspect.Parameter.KEYWORD_ONLY], "clamp's signature should be (value, /, *, low, high)"`,
h:`compose: return lambda x: reduce(lambda acc, f: f(acc), reversed(funcs), x). Running average: keep total and count, both nonlocal.`,
s:R`from functools import reduce

def compose(*funcs):
    return lambda x: reduce(lambda acc, f: f(acc), reversed(funcs), x)

def make_running_average():
    total = 0
    count = 0
    def add(n):
        nonlocal total, count
        total += n
        count += 1
        return total / count
    return add

def clamp(value, /, *, low, high):
    return max(low, min(value, high))`},

{t:"Power tools: collections and itertools",m:22,
b:`<p>The standard library hides two modules that turn ten-line loops into one clear line. Knowing them is a mark of an experienced Python developer.</p>
<h3>collections</h3>
<table>
<tr><td><code>Counter</code></td><td>counting; <code>most_common(n)</code>, and you can add and subtract counters</td></tr>
<tr><td><code>defaultdict(list)</code></td><td>a dict that creates a default value for a missing key: perfect for grouping, <code>groups[key].append(x)</code></td></tr>
<tr><td><code>deque</code></td><td>fast at both ends; <code>deque(maxlen=5)</code> keeps only the last 5 items</td></tr>
<tr><td><code>namedtuple</code></td><td>a lightweight immutable record with named fields</td></tr>
<tr><td><code>OrderedDict</code>, <code>ChainMap</code></td><td>specialist dicts (LRU tricks; layered settings lookups)</td></tr>
</table>
<h3>itertools</h3>
<table>
<tr><td><code>count</code>, <code>cycle</code>, <code>repeat</code></td><td>infinite iterators</td></tr>
<tr><td><code>islice</code>, <code>takewhile</code>, <code>dropwhile</code></td><td>take part of an iterator</td></tr>
<tr><td><code>chain</code>, <code>chain.from_iterable</code></td><td>join iterables end to end</td></tr>
<tr><td><code>groupby</code></td><td>group <em>consecutive</em> items with the same key (sort first!)</td></tr>
<tr><td><code>accumulate</code></td><td>running totals (or running max, etc.)</td></tr>
<tr><td><code>pairwise</code></td><td>(a, b), (b, c), (c, d)...: day-over-day changes</td></tr>
<tr><td><code>batched</code></td><td>chunks of n (Python 3.12+)</td></tr>
<tr><td><code>product</code>, <code>permutations</code>, <code>combinations</code></td><td>combinatorics: every pairing, ordering or selection</td></tr>
<tr><td><code>zip_longest</code>, <code>starmap</code>, <code>tee</code></td><td>zip without truncating; map over argument tuples; split one iterator in two</td></tr>
</table>`,
ex:R`from collections import Counter, defaultdict, deque, namedtuple
from itertools import groupby, accumulate, pairwise, combinations, product, chain, islice, count, batched

sales = [("Mon", "cable"), ("Mon", "case"), ("Tue", "cable"), ("Wed", "cable"), ("Wed", "case")]
by_day = defaultdict(list)
for day, item in sales:
    by_day[day].append(item)
print(dict(by_day))
print(Counter(item for _, item in sales).most_common(1))

recent = deque(maxlen=3)
for n in range(6):
    recent.append(n)
print(list(recent))

Point = namedtuple("Point", "x y")
p = Point(3, 4)
print(p.x, p, p._replace(y=9))

daily = [120, 95, 140, 160, 90]
print(list(accumulate(daily)), list(accumulate(daily, max)))
print([b - a for a, b in pairwise(daily)])
for day, group in groupby(sorted(sales), key=lambda s: s[0]):
    print(day, len(list(group)))
print(list(combinations("ABC", 2)), len(list(product(range(3), repeat=2))))
print(list(islice(count(10, 5), 4)), list(chain([1], [2, 3])), list(batched(range(7), 3)))`,
task:`<p>Using <code>collections</code> and <code>itertools</code> (no manual counting loops):</p><ol><li><code>group_by_length(words)</code>: a dict mapping length → list of words in original order (use <code>defaultdict</code>; return a normal dict).</li><li><code>biggest_jump(values)</code>: the largest increase between consecutive values (use <code>pairwise</code>), or 0 if there's no increase.</li><li><code>running_balance(transactions, start)</code>: a list of balances after each transaction (use <code>accumulate</code> with <code>initial=start</code>, then drop the first).</li><li><code>outfits(shirts, pants)</code>: every combination as <code>"shirt + pants"</code> strings (use <code>product</code>).</li></ol>`,
st:R`from collections import defaultdict
from itertools import pairwise, accumulate, product
`,
ck:R`gl = g["group_by_length"]; bj = g["biggest_jump"]; rb = g["running_balance"]; of = g["outfits"]
r = gl(["hi", "cat", "yo", "dog", "a"])
assert r == {2: ["hi", "yo"], 3: ["cat", "dog"], 1: ["a"]} and type(r) is dict, "group_by_length should return a plain dict of length -> words"
assert bj([5, 3, 9, 10, 2, 8]) == 6, "biggest_jump([5,3,9,10,2,8]) should be 6"
assert bj([5, 4, 3]) == 0 and bj([1]) == 0, "No increases should give 0"
assert rb([20, -5, -30], 100) == [120, 115, 85], "running_balance([20,-5,-30], 100) should be [120, 115, 85]"
assert of(["red", "blue"], ["jeans", "khakis"]) == ["red + jeans", "red + khakis", "blue + jeans", "blue + khakis"], "outfits should list every pairing in order"
for name in ("defaultdict", "pairwise", "accumulate", "product"):
    assert name + "(" in src, f"Use {name}"`,
h:`biggest_jump: max((b - a for a, b in pairwise(values)), default=0), then max(that, 0). running_balance: list(accumulate(transactions, initial=start))[1:].`,
s:R`from collections import defaultdict
from itertools import pairwise, accumulate, product

def group_by_length(words):
    groups = defaultdict(list)
    for w in words:
        groups[len(w)].append(w)
    return dict(groups)

def biggest_jump(values):
    return max(max((b - a for a, b in pairwise(values)), default=0), 0)

def running_balance(transactions, start):
    return list(accumulate(transactions, initial=start))[1:]

def outfits(shirts, pants):
    return [f"{s} + {p}" for s, p in product(shirts, pants)]`},

{t:"Async and await",m:30,
b:`<p>Most programs spend their time <strong>waiting</strong>: for a web server to reply, a database to answer, a file to download. Normal code waits one thing at a time. <strong>Asynchronous</strong> code starts many waits and works on whatever finishes first, using a single thread. A server can handle thousands of connections this way.</p>
<h3>The pieces</h3>
<ul><li><code>async def fetch():</code> defines a <strong>coroutine function</strong>. Calling it doesn't run it; it returns a coroutine object, a paused task (much like a generator).</li><li><code>await something</code> means "pause me here until this is ready, and let other tasks run meanwhile". You can only use <code>await</code> inside an <code>async def</code>.</li><li>The <strong>event loop</strong> is the scheduler. It keeps a list of paused tasks and resumes each one when what it's waiting for is ready.</li><li><code>asyncio.run(main())</code> starts the loop. <code>asyncio.gather(a(), b(), c())</code> runs coroutines <em>concurrently</em> and collects their results. <code>asyncio.create_task()</code> schedules one in the background. <code>asyncio.TaskGroup</code> (3.11+) is the modern, safer way to manage a group of tasks.</li></ul>
<h3>The key insight</h3>
<p>Three downloads taking 2 seconds each take <strong>6 seconds</strong> one after another, but about <strong>2 seconds</strong> with gather, because the waiting overlaps. Async doesn't make computing faster; it stops time being wasted on waiting.</p>
<h3>Rules</h3>
<ul><li>Never call a blocking function like <code>time.sleep()</code> or <code>requests.get()</code> inside async code: it freezes the whole loop. Use <code>await asyncio.sleep()</code>, and async libraries like <strong>httpx</strong> or <strong>aiohttp</strong>.</li><li>Async is for I/O-bound work (network, disk). For CPU-heavy work, see the next lesson.</li><li>Async code "spreads": a function that awaits must itself be async.</li></ul>
<p>This page already runs inside the browser's own event loop, so <code>asyncio.run</code> can't start a second one here. Instead, the example builds a tiny event loop from scratch with a fake clock, which shows exactly what asyncio does under the hood. The Mac mission uses real asyncio.</p>`,
ex:R`import heapq

# ---- a tiny event loop with a fake clock: what asyncio does inside ----
class Sleep:
    def __init__(self, seconds):
        self.seconds = seconds
    def __await__(self):
        yield self                     # pause and hand ourselves to the loop

def run_all(coros):
    clock, results, queue = 0.0, {}, []
    for i, c in enumerate(coros):
        heapq.heappush(queue, (0.0, i, c))
    while queue:
        clock, i, coro = heapq.heappop(queue)   # wake the earliest task
        try:
            request = coro.send(None)            # run it until its next await
            heapq.heappush(queue, (clock + request.seconds, i, coro))
        except StopIteration as done:
            results[i] = done.value
    return [results[i] for i in range(len(coros))], clock

async def download(name, seconds):
    print(f"start {name}")
    await Sleep(seconds)
    print(f"done  {name}")
    return f"{name} ({seconds}s)"

results, elapsed = run_all([download("menu.json", 2), download("photo.jpg", 3), download("prices.csv", 1)])
print(results)
print("total time:", elapsed, "seconds, not", 2 + 3 + 1)

async def sequential():
    a = await download("a", 2)          # awaiting inside a coroutine waits in order
    b = await download("b", 2)
    return [a, b]
print(run_all([sequential()]))`,
task:`<p>Use the tiny loop from the example (it's in the starter code). Write:</p><ol><li><code>async def fetch_price(item)</code>: awaits <code>Sleep(DELAYS[item])</code>, then returns <code>PRICES[item]</code>.</li><li><code>async def cart_total(items)</code>: fetches each item's price <strong>one after another</strong> and returns the rounded total.</li><li><code>fast_prices(items)</code>: a normal function that uses <code>run_all</code> to fetch all prices <strong>concurrently</strong> and returns <code>(prices_list, elapsed)</code>.</li></ol><p>For <code>["cable", "case", "charger"]</code> the sequential version takes 6 seconds of fake time; the concurrent one takes 3.</p>`,
st:R`import heapq

class Sleep:
    def __init__(self, seconds):
        self.seconds = seconds
    def __await__(self):
        yield self

def run_all(coros):
    clock, results, queue = 0.0, {}, []
    for i, c in enumerate(coros):
        heapq.heappush(queue, (0.0, i, c))
    while queue:
        clock, i, coro = heapq.heappop(queue)
        try:
            request = coro.send(None)
            heapq.heappush(queue, (clock + request.seconds, i, coro))
        except StopIteration as done:
            results[i] = done.value
    return [results[i] for i in range(len(coros))], clock

PRICES = {"cable": 9.99, "case": 15.0, "charger": 24.5}
DELAYS = {"cable": 1, "case": 2, "charger": 3}

async def fetch_price(item):
    pass

async def cart_total(items):
    pass

def fast_prices(items):
    pass

print(run_all([cart_total(["cable", "case", "charger"])]))
print(fast_prices(["cable", "case", "charger"]))
`,
ck:R`import inspect
ra = g["run_all"]; fp = g["fetch_price"]; ct = g["cart_total"]; fast = g["fast_prices"]
assert inspect.iscoroutinefunction(fp) and inspect.iscoroutinefunction(ct), "fetch_price and cart_total must be async def"
assert ra([fp("case")]) == ([15.0], 2.0), "fetch_price('case') should take 2 fake seconds and return 15.0"
assert ra([ct(["cable", "case", "charger"])]) == ([49.49], 6.0), "cart_total should await in order: total 49.49 after 6 seconds"
assert fast(["cable", "case", "charger"]) == ([9.99, 15.0, 24.5], 3.0), "fast_prices should run concurrently: ([9.99, 15.0, 24.5], 3.0)"`,
h:`fetch_price: await Sleep(DELAYS[item]); return PRICES[item]. cart_total: total += await fetch_price(item) in a loop. fast_prices: return run_all([fetch_price(i) for i in items]).`,
s:R`import heapq

class Sleep:
    def __init__(self, seconds):
        self.seconds = seconds
    def __await__(self):
        yield self

def run_all(coros):
    clock, results, queue = 0.0, {}, []
    for i, c in enumerate(coros):
        heapq.heappush(queue, (0.0, i, c))
    while queue:
        clock, i, coro = heapq.heappop(queue)
        try:
            request = coro.send(None)
            heapq.heappush(queue, (clock + request.seconds, i, coro))
        except StopIteration as done:
            results[i] = done.value
    return [results[i] for i in range(len(coros))], clock

PRICES = {"cable": 9.99, "case": 15.0, "charger": 24.5}
DELAYS = {"cable": 1, "case": 2, "charger": 3}

async def fetch_price(item):
    await Sleep(DELAYS[item])
    return PRICES[item]

async def cart_total(items):
    total = 0
    for item in items:
        total += await fetch_price(item)
    return round(total, 2)

def fast_prices(items):
    return run_all([fetch_price(i) for i in items])

print(run_all([cart_total(["cable", "case", "charger"])]))
print(fast_prices(["cable", "case", "charger"]))`,
mac:`<p>Run this with real asyncio and real time:</p><pre>import asyncio, time

async def download(name, seconds):
    await asyncio.sleep(seconds)
    return name

async def main():
    start = time.perf_counter()
    results = await asyncio.gather(download("a", 2), download("b", 3), download("c", 1))
    print(results, round(time.perf_counter() - start, 1), "seconds")

asyncio.run(main())</pre><p>Then <code>pip install httpx</code> and fetch five web pages concurrently with <code>httpx.AsyncClient</code>, timing it against fetching them one by one.</p>`},

{t:"Concurrency: threads and processes",m:25,
b:`<p>There are three ways to do several things at once in Python, and choosing correctly depends on what kind of work you're doing.</p>
<table>
<tr><th>Tool</th><th>Best for</th><th>How it works</th></tr>
<tr><td><code>asyncio</code></td><td>lots of I/O waits (network)</td><td>one thread, tasks take turns at each <code>await</code></td></tr>
<tr><td><code>threading</code> / <code>ThreadPoolExecutor</code></td><td>I/O waits with ordinary (blocking) libraries</td><td>several threads in one process, sharing memory</td></tr>
<tr><td><code>multiprocessing</code> / <code>ProcessPoolExecutor</code></td><td>CPU-heavy work (number crunching, image processing)</td><td>several separate Python processes, each on its own CPU core</td></tr>
</table>
<h3>The GIL</h3>
<p>In standard CPython, the <strong>Global Interpreter Lock</strong> lets only one thread run Python code at a time. Threads still help with I/O (a thread waiting on the network releases the lock), but they don't speed up pure-Python CPU work. That's why CPU-bound work uses processes. Python 3.13 introduced an experimental "free-threaded" build without the GIL; it's becoming more practical, but the default Python you install still has one.</p>
<h3>concurrent.futures</h3>
<p>The simplest high-level API. Both executors share one interface:</p>
<pre>with ThreadPoolExecutor(max_workers=8) as pool:
    results = list(pool.map(download, urls))</pre>
<p>Swap in <code>ProcessPoolExecutor</code> for CPU work. Functions sent to processes must be defined at the top level of a module, and process code must sit under <code>if __name__ == "__main__":</code>.</p>
<h3>The dangers of shared state</h3>
<p>Threads share memory, so two threads updating the same variable can interleave and lose updates: a <strong>race condition</strong>. Protect shared data with a <code>threading.Lock</code>, or better, avoid sharing: give each worker its own piece of data and combine the results at the end (the "map, then reduce" pattern in this lesson's task). <strong>Deadlocks</strong> happen when two threads each wait for a lock the other holds.</p>
<p>This page can't create threads or processes, so the task practises the design and the Mac mission measures real speedups.</p>`,
ex:R`# Splitting work so workers never share state: map, then reduce.
def count_primes_in(lo, hi):
    def is_prime(n):
        if n < 2:
            return False
        for d in range(2, int(n ** 0.5) + 1):
            if n % d == 0:
                return False
        return True
    return sum(1 for n in range(lo, hi) if is_prime(n))

N, WORKERS = 2000, 4
step = N // WORKERS
ranges = [(i * step, (i + 1) * step) for i in range(WORKERS)]
print("work units:", ranges)
partials = [count_primes_in(lo, hi) for lo, hi in ranges]   # on a Mac: pool.map
print("partial counts:", partials, "-> total:", sum(partials))`,
task:`<ol><li><code>split_ranges(n, workers)</code>: split 0..n into <code>workers</code> half-open ranges <code>(start, end)</code> that cover every number exactly once, as evenly as possible (sizes differ by at most 1; earlier ranges get the extras).</li><li><code>parallel_sum_squares(n, workers, mapper=map)</code>: compute the sum of squares of 0..n-1 by splitting the work with <code>split_ranges</code>, running a top-level function <code>sum_squares_range(bounds)</code> on each piece via <code>mapper</code>, and adding the partial results. (On your Mac, you'd pass <code>pool.map</code> as the mapper.)</li></ol>`,
st:R`def split_ranges(n, workers):
    pass

def sum_squares_range(bounds):
    pass

def parallel_sum_squares(n, workers, mapper=map):
    pass

print(split_ranges(10, 3))
print(parallel_sum_squares(1000, 4), sum(i * i for i in range(1000)))
`,
ck:R`sr = g["split_ranges"]; ps = g["parallel_sum_squares"]
assert sr(10, 3) == [(0, 4), (4, 7), (7, 10)], f"split_ranges(10, 3) should be [(0, 4), (4, 7), (7, 10)], got {sr(10, 3)}"
assert sr(4, 4) == [(0, 1), (1, 2), (2, 3), (3, 4)], "split_ranges(4, 4) is wrong"
for n, w in ((100, 7), (5, 2), (1, 1), (0, 3)):
    r = sr(n, w)
    assert len(r) == w and sum(b - a for a, b in r) == n and all(r[i][1] == r[i + 1][0] for i in range(w - 1)), f"split_ranges({n}, {w}) must give {w} touching ranges covering 0..{n}"
    sizes = [b - a for a, b in r]; assert max(sizes) - min(sizes) <= 1, "Range sizes should differ by at most 1"
calls = []
def spy(f, items):
    items = list(items); calls.append(items); return map(f, items)
assert ps(1000, 4, mapper=spy) == sum(i * i for i in range(1000)), "parallel_sum_squares(1000, 4) is wrong"
assert calls and len(calls[0]) == 4, "Use the mapper on the 4 ranges"`,
h:`size, extra = divmod(n, workers). For i in range(workers): end = start + size + (1 if i < extra else 0). sum_squares_range: lo, hi = bounds; return sum(i * i for i in range(lo, hi)).`,
s:R`def split_ranges(n, workers):
    size, extra = divmod(n, workers)
    ranges, start = [], 0
    for i in range(workers):
        end = start + size + (1 if i < extra else 0)
        ranges.append((start, end))
        start = end
    return ranges

def sum_squares_range(bounds):
    lo, hi = bounds
    return sum(i * i for i in range(lo, hi))

def parallel_sum_squares(n, workers, mapper=map):
    return sum(mapper(sum_squares_range, split_ranges(n, workers)))

print(split_ranges(10, 3))
print(parallel_sum_squares(1000, 4), sum(i * i for i in range(1000)))`,
mac:`<p>Save your solution as <code>work.py</code> and add:</p><pre>import time
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor

if __name__ == "__main__":
    n = 30_000_000
    for name, Pool in [("threads", ThreadPoolExecutor), ("processes", ProcessPoolExecutor)]:
        start = time.perf_counter()
        with Pool(max_workers=8) as pool:
            parallel_sum_squares(n, 8, pool.map)
        print(name, round(time.perf_counter() - start, 2), "s")
    start = time.perf_counter(); parallel_sum_squares(n, 1)
    print("single", round(time.perf_counter() - start, 2), "s")</pre><p>On a multi-core Mac, processes should win clearly and threads should be no faster than single. That's the GIL in action.</p>`},

{t:"Packaging and distributing code",m:22,
b:`<p>Eventually you'll want others to install your code with one command, or reuse your own code across projects. That means making it a <strong>package</strong>.</p>
<h3>pyproject.toml</h3>
<p>The single standard file describing a Python project:</p>
<pre>[project]
name = "tipcalc-nigel"
version = "0.1.0"
description = "Split bills with tip from the command line"
requires-python = "&gt;=3.11"
dependencies = ["rich&gt;=13"]

[project.scripts]
tip = "tipcalc.cli:main"      # creates a 'tip' command

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"</pre>
<h3>Layout</h3>
<p>Use the <strong>src layout</strong>: <code>src/tipcalc/__init__.py</code>, <code>src/tipcalc/cli.py</code>, plus <code>tests/</code>, <code>README.md</code> and <code>LICENSE</code>. It stops tests accidentally importing your local files instead of the installed package.</p>
<h3>The workflow</h3>
<ol><li><code>pip install -e .</code>: install your package in "editable" mode while developing, so code changes apply immediately.</li><li><code>python -m build</code>: create distributable files in <code>dist/</code>: a <strong>wheel</strong> (<code>.whl</code>, ready to install) and an sdist (source).</li><li><code>python -m twine upload --repository testpypi dist/*</code>: publish to TestPyPI first to practise, then to the real PyPI.</li></ol>
<h3>Versions</h3>
<p><strong>Semantic versioning</strong>: MAJOR.MINOR.PATCH. Bump PATCH for bug fixes, MINOR for new features that don't break anything, MAJOR for breaking changes. In dependencies, <code>&gt;=13,&lt;14</code> allows compatible updates without surprises. Applications pin exact versions with a <strong>lock file</strong> for reproducibility; libraries specify ranges.</p>
<p><strong>uv</strong> handles all of this with fewer steps (<code>uv init --package</code>, <code>uv build</code>, <code>uv publish</code>). Learn what each step does once, then use whichever tool your team uses.</p>`,
mac:`<ol><li>Turn your tip calculator from Level 4 into a package: create the src layout above with <code>main()</code> in <code>cli.py</code>, and a <code>pyproject.toml</code> like the one shown.</li><li>In a fresh venv, run <code>pip install -e .</code>, then type <code>tip 84.50 -t 20 -s 3</code> as a real command.</li><li><code>pip install build</code>, then <code>python -m build</code>, and look inside <code>dist/</code>.</li><li>Optional: make a TestPyPI account and publish it with twine. Use a unique name, since package names are global.</li></ol>`},

{t:"Performance and profiling",m:25,
b:`<p>"Premature optimization is the root of all evil" (Donald Knuth). First make code correct and clear. Then, only if it's too slow, <strong>measure</strong> to find where the time actually goes. Programmers' guesses about bottlenecks are wrong surprisingly often.</p>
<h3>Measure</h3>
<ul><li><code>time.perf_counter()</code> before and after: quick and simple.</li><li><code>timeit</code>: runs a snippet many times for a reliable small-scale comparison.</li><li><code>cProfile</code>: shows how much time is spent in <em>every</em> function. On your Mac: <code>python -m cProfile -s cumtime script.py</code>.</li><li><code>tracemalloc</code> measures memory; <strong>py-spy</strong> and <strong>scalene</strong> are excellent third-party profilers.</li></ul>
<h3>Then optimize, biggest wins first</h3>
<ol><li><strong>A better algorithm or data structure.</strong> O(n²) → O(n) beats every micro-trick. Sets and dicts for lookups.</li><li><strong>Avoid repeated work:</strong> hoist calculations out of loops, cache results (<code>lru_cache</code>), and precompute.</li><li><strong>Use built-ins and the standard library.</strong> <code>sum</code>, <code>sorted</code>, <code>str.join</code>, <code>collections</code> and <code>itertools</code> run in C and are far faster than equivalent Python loops.</li><li><strong>Vectorize</strong> numeric work with NumPy (Level 6): one operation on a whole array instead of a Python loop.</li><li><strong>Go lower:</strong> Cython, Numba, Rust extensions via PyO3 (Level 7).</li></ol>
<h3>Classic slow patterns</h3>
<p>Building a string with <code>+=</code> in a loop (use <code>"".join</code>); <code>x in list</code> inside a loop; repeated <code>list.insert(0, ...)</code> (use a deque); reading a file repeatedly; recomputing the same value on every call.</p>`,
ex:R`import timeit, cProfile, pstats, io

def join_plus(n):
    s = ""
    for i in range(n):
        s += str(i)
    return s

def join_fast(n):
    return "".join(str(i) for i in range(n))

for f in (join_plus, join_fast):
    print(f.__name__, round(timeit.timeit(lambda: f(2000), number=20) * 1000, 1), "ms")

def slow_report():
    data = list(range(3000))
    targets = list(range(0, 3000, 7))
    return sum(1 for t in targets if t in data)    # list membership: O(n)

pr = cProfile.Profile()
pr.enable(); slow_report(); pr.disable()
out = io.StringIO()
pstats.Stats(pr, stream=out).sort_stats("cumulative").print_stats(4)
print(out.getvalue()[:900])`,
task:`<p><code>count_primes_slow(n)</code> (in the starter) tests every number by trial division. Write <code>count_primes(n)</code>, returning how many primes are <strong>below</strong> n, using the <strong>Sieve of Eratosthenes</strong>:</p><ol><li>Make a list of <code>True</code> values of length n, and mark 0 and 1 False.</li><li>For each <code>i</code> from 2 while <code>i * i &lt; n</code>: if <code>i</code> is still True, mark every multiple from <code>i * i</code> up as False. Slice assignment makes this fast: <code>is_p[i*i::i] = [False] * len(range(i*i, n, i))</code>.</li><li>Return how many True values remain.</li></ol><p>It must count the primes below 2,000,000 in well under a second.</p>`,
st:R`def count_primes_slow(n):
    count = 0
    for k in range(2, n):
        if all(k % d for d in range(2, int(k ** 0.5) + 1)):
            count += 1
    return count

def count_primes(n):
    pass

print(count_primes_slow(10_000), count_primes(10_000))
`,
ck:R`import time
cp = g["count_primes"]
for n, want in ((0, 0), (2, 0), (3, 1), (10, 4), (100, 25), (10_000, 1229)):
    assert cp(n) == want, f"count_primes({n}) should be {want}"
t = time.perf_counter(); r = cp(2_000_000); t = time.perf_counter() - t
assert r == 148933, "count_primes(2_000_000) should be 148933"
assert t < 1.5, f"Correct but slow ({t:.2f}s). Use slice assignment to mark multiples."`,
h:`if n < 3: return 0. is_p = [True] * n; is_p[0] = is_p[1] = False. i = 2; while i * i < n: if is_p[i]: is_p[i*i::i] = [False] * len(range(i*i, n, i)); i += 1. return sum(is_p).`,
s:R`def count_primes_slow(n):
    count = 0
    for k in range(2, n):
        if all(k % d for d in range(2, int(k ** 0.5) + 1)):
            count += 1
    return count

def count_primes(n):
    if n < 3:
        return 0
    is_p = [True] * n
    is_p[0] = is_p[1] = False
    i = 2
    while i * i < n:
        if is_p[i]:
            is_p[i * i::i] = [False] * len(range(i * i, n, i))
        i += 1
    return sum(is_p)

print(count_primes_slow(10_000), count_primes(10_000))`},

{t:"Clean code and refactoring",m:25,
b:`<p>Code is read far more often than it's written: by teammates, and by you in six months. Professional code is judged first on <strong>clarity</strong>.</p>
<h3>Style: PEP 8</h3>
<p>Python's official style guide. <code>snake_case</code> for functions and variables, <code>CapWords</code> for classes, <code>UPPER_CASE</code> for constants, 4-space indents, spaces around operators, about 88–100 characters per line. Don't memorize it: let a tool enforce it. <strong>Ruff</strong> is the modern standard; it lints (finds problems) and formats your code in milliseconds. Many teams also use <strong>Black</strong>-style formatting so style is never debated.</p>
<h3>Principles</h3>
<ul><li><strong>Names reveal intent.</strong> <code>days_since_last_order</code>, not <code>d</code>. Functions are verbs, booleans read as questions (<code>is_active</code>, <code>has_stock</code>).</li><li><strong>Small functions that do one thing.</strong> If you need "and" to describe it, split it.</li><li><strong>Guard clauses beat deep nesting.</strong> Handle the special cases first and return early, so the main logic isn't buried five levels deep.</li><li><strong>No magic numbers.</strong> <code>FREE_SHIPPING_THRESHOLD = 50</code> instead of a bare 50 in the code.</li><li><strong>DRY</strong> (Don't Repeat Yourself), but don't force unrelated code together just because it looks similar.</li><li><strong>Comments explain why</strong>, not what. If code needs a comment to explain what it does, try renaming things first.</li><li>Explicit beats clever. <code>import this</code> prints the Zen of Python, the language's philosophy in 19 lines.</li></ul>
<h3>Refactoring</h3>
<p>Refactoring means improving structure <em>without changing behaviour</em>. The safe way: have tests first, then make small changes, running the tests after each one. If behaviour changed, the tests tell you immediately.</p>`,
ex:R`# Before: nested, magic numbers, unclear names
def calc(o):
    if o:
        if o["t"] > 0:
            if o["m"]:
                return o["t"] * 0.9
            else:
                return o["t"]
    return 0

# After: guard clauses, named constants, clear names
MEMBER_DISCOUNT = 0.10

def order_total(order: dict) -> float:
    if not order or order["total"] <= 0:
        return 0
    if order["is_member"]:
        return order["total"] * (1 - MEMBER_DISCOUNT)
    return order["total"]

print(calc({"t": 100, "m": True}), order_total({"total": 100, "is_member": True}))
import this`,
task:`<p>Refactor the messy function <code>p</code> into a clean function named <code>shipping_cost(weight_lb, subtotal, express=False, zone="domestic")</code> with <strong>exactly the same behaviour</strong>. Use named constants, guard clauses and clear names. Keep <code>p</code> in the file; the checker compares your function with it on hundreds of inputs.</p><p>Requirements: no line nested deeper than 2 indentation levels inside your function (8 spaces past its <code>def</code>), and no bare number literals other than 0 inside its body (put them in constants).</p>`,
st:R`def p(w, s, e=False, z="domestic"):
    if z == "domestic":
        if s >= 50:
            if e:
                return 9.99
            else:
                return 0
        else:
            if w <= 1:
                c = 4.99
            else:
                c = 4.99 + (w - 1) * 1.5
            if e:
                c = c + 9.99
            return round(c, 2)
    else:
        c = 19.99 + w * 3
        if e:
            c = c * 1.5
        return round(c, 2)

# Your clean version:
`,
ck:R`import itertools, re
p = g["p"]; sc = g.get("shipping_cost")
assert callable(sc), "Define shipping_cost"
for w, s, e, z in itertools.product([0, 0.5, 1, 1.01, 2, 7.3, 20], [0, 10, 49.99, 50, 120], [False, True], ["domestic", "international"]):
    assert sc(w, s, e, z) == p(w, s, e, z), f"Different result for weight={w}, subtotal={s}, express={e}, zone={z}"
    assert sc(weight_lb=w, subtotal=s, express=e, zone=z) == p(w, s, e, z), "Use the parameter names weight_lb, subtotal, express, zone"
body = src.split("def shipping_cost", 1)[1].split("\ndef ", 1)[0]
lines = body.splitlines()[1:]
deep = [l for l in lines if l.strip() and len(l) - len(l.lstrip()) > 12]
assert not deep, "Too much nesting: use guard clauses (return early)"
nums = [n for n in re.findall(r"(?<![\w.])\d+\.?\d*", "\n".join(lines)) if n not in ("0",)]
assert not nums, f"Move these numbers into named constants: {sorted(set(nums))}"`,
h:`Constants like FREE_SHIPPING_MIN = 50, BASE_RATE = 4.99, EXTRA_PER_LB = 1.5, EXPRESS_FEE = 9.99, INTL_BASE = 19.99, INTL_PER_LB = 3, INTL_EXPRESS_MULTIPLIER = 1.5. Handle international first and return; then the free-shipping case; then the normal case.`,
s:R`def p(w, s, e=False, z="domestic"):
    if z == "domestic":
        if s >= 50:
            if e:
                return 9.99
            else:
                return 0
        else:
            if w <= 1:
                c = 4.99
            else:
                c = 4.99 + (w - 1) * 1.5
            if e:
                c = c + 9.99
            return round(c, 2)
    else:
        c = 19.99 + w * 3
        if e:
            c = c * 1.5
        return round(c, 2)

FREE_SHIPPING_MIN = 50
BASE_RATE = 4.99
BASE_WEIGHT_LB = 1
EXTRA_PER_LB = 1.5
EXPRESS_FEE = 9.99
INTL_BASE = 19.99
INTL_PER_LB = 3
INTL_EXPRESS_MULTIPLIER = 1.5
CENTS = 2

def shipping_cost(weight_lb, subtotal, express=False, zone="domestic"):
    if zone != "domestic":
        cost = INTL_BASE + weight_lb * INTL_PER_LB
        if express:
            cost *= INTL_EXPRESS_MULTIPLIER
        return round(cost, CENTS)
    if subtotal >= FREE_SHIPPING_MIN:
        return EXPRESS_FEE if express else 0
    extra_weight = max(weight_lb - BASE_WEIGHT_LB, 0)
    cost = BASE_RATE + extra_weight * EXTRA_PER_LB
    if express:
        cost += EXPRESS_FEE
    return round(cost, CENTS)`,
mac:`<p>In a venv: <code>pip install ruff</code>. Run <code>ruff check .</code> on one of your earlier projects and fix what it reports, then <code>ruff format .</code> to auto-format everything. Install the Ruff extension in VS Code and turn on "format on save".</p>`},

{t:"Level project: typed order pipeline",m:50,project:true,
b:`<p>Professional backend code looks like this project: typed data models, enums for states, validation at the boundary, pure functions for business rules, and clear errors. It's the core of what an order system (or your Recomp Tracker's backend) actually does.</p>
<p>A key idea here is a <strong>state machine</strong>: an order can only move between certain states. Encoding the allowed transitions as data (a dict) rather than scattered if-statements makes the rules visible and easy to change.</p>`,
task:`<p>Build, with full type hints:</p>
<ol>
<li><code>class Status(StrEnum)</code>: <code>NEW</code>, <code>PAID</code>, <code>SHIPPED</code>, <code>DELIVERED</code>, <code>CANCELLED</code>, using <code>auto()</code> (so values are lowercase names).</li>
<li><code>TRANSITIONS: dict[Status, set[Status]]</code>: NEW → {PAID, CANCELLED}; PAID → {SHIPPED, CANCELLED}; SHIPPED → {DELIVERED}; DELIVERED and CANCELLED → nothing.</li>
<li><code>@dataclass(frozen=True) class LineItem</code>: <code>sku: str</code>, <code>price: float</code>, <code>qty: int</code>; validate in <code>__post_init__</code> (price ≥ 0, qty ≥ 1, else <code>ValueError</code>); property <code>subtotal</code>.</li>
<li><code>@dataclass class Order</code>: <code>id: int</code>, <code>items: list[LineItem] = field(default_factory=list)</code>, <code>status: Status = Status.NEW</code>, <code>history: list[Status]</code> (default factory, starting empty).<br>Methods: <code>total(self, discount: float = 0) -&gt; float</code> (subtotal sum × (1 − discount), rounded to 2) and <code>move_to(self, new: Status) -&gt; None</code>, which raises <code>InvalidTransition</code> (your own exception) if not allowed, otherwise appends the old status to history and updates it.</li>
<li><code>revenue_by_status(orders: Iterable[Order]) -&gt; dict[Status, float]</code> using <code>defaultdict(float)</code>, totals rounded to 2, returned as a plain dict.</li>
</ol>`,
st:R`from __future__ import annotations
from collections import defaultdict
from collections.abc import Iterable
from dataclasses import dataclass, field
from enum import StrEnum, auto
`,
ck:R`from dataclasses import FrozenInstanceError
S = g["Status"]; T = g["TRANSITIONS"]; LI = g["LineItem"]; O = g["Order"]; IT = g["InvalidTransition"]; rbs = g["revenue_by_status"]
assert S.PAID == "paid" and len(S) == 5, "Status should have 5 members with lowercase values"
assert T[S.NEW] == {S.PAID, S.CANCELLED} and T[S.SHIPPED] == {S.DELIVERED} and T[S.DELIVERED] == set() and T[S.CANCELLED] == set(), "TRANSITIONS is wrong"
li = LI("A1", 9.99, 3)
assert li.subtotal == 29.97, "LineItem subtotal should be price * qty"
try:
    li.qty = 5; raise AssertionError("LineItem should be frozen")
except FrozenInstanceError: pass
for bad in ((-1, 1), (5, 0)):
    try:
        LI("X", *bad); raise AssertionError(f"LineItem with price/qty {bad} should raise ValueError")
    except ValueError: pass
o = O(1, [li, LI("B2", 20.0, 1)])
assert o.status == S.NEW and o.history == [], "A new order starts NEW with empty history"
assert o.total() == 49.97 and o.total(0.1) == 44.97, "total() should be 49.97, and 44.97 with 10% off"
o.move_to(S.PAID); o.move_to(S.SHIPPED)
assert o.status == S.SHIPPED and o.history == [S.NEW, S.PAID], "move_to should update status and record history"
try:
    o.move_to(S.CANCELLED); raise AssertionError("SHIPPED -> CANCELLED should raise InvalidTransition")
except IT: pass
assert issubclass(IT, Exception), "InvalidTransition should be an Exception"
o2 = O(2, [LI("C3", 5.0, 2)]); o3 = O(3, [LI("D4", 1.25, 4)]); o3.move_to(S.CANCELLED)
r = rbs([o, o2, o3])
assert r == {S.SHIPPED: 49.97, S.NEW: 10.0, S.CANCELLED: 5.0} and type(r) is dict, f"revenue_by_status is wrong: {r}"
o4 = O(4); o5 = O(5)
o4.items.append(li)
assert o5.items == [], "Each order needs its own items list (default_factory)"`,
h:`class InvalidTransition(Exception): pass. In move_to: if new not in TRANSITIONS[self.status]: raise InvalidTransition(f"{self.status} -> {new}"). Then self.history.append(self.status); self.status = new.`,
s:R`from __future__ import annotations
from collections import defaultdict
from collections.abc import Iterable
from dataclasses import dataclass, field
from enum import StrEnum, auto

class Status(StrEnum):
    NEW = auto()
    PAID = auto()
    SHIPPED = auto()
    DELIVERED = auto()
    CANCELLED = auto()

TRANSITIONS: dict[Status, set[Status]] = {
    Status.NEW: {Status.PAID, Status.CANCELLED},
    Status.PAID: {Status.SHIPPED, Status.CANCELLED},
    Status.SHIPPED: {Status.DELIVERED},
    Status.DELIVERED: set(),
    Status.CANCELLED: set(),
}

class InvalidTransition(Exception):
    pass

@dataclass(frozen=True)
class LineItem:
    sku: str
    price: float
    qty: int

    def __post_init__(self) -> None:
        if self.price < 0:
            raise ValueError("price must be >= 0")
        if self.qty < 1:
            raise ValueError("qty must be >= 1")

    @property
    def subtotal(self) -> float:
        return round(self.price * self.qty, 2)

@dataclass
class Order:
    id: int
    items: list[LineItem] = field(default_factory=list)
    status: Status = Status.NEW
    history: list[Status] = field(default_factory=list)

    def total(self, discount: float = 0) -> float:
        return round(sum(i.subtotal for i in self.items) * (1 - discount), 2)

    def move_to(self, new: Status) -> None:
        if new not in TRANSITIONS[self.status]:
            raise InvalidTransition(f"can't go from {self.status} to {new}")
        self.history.append(self.status)
        self.status = new

def revenue_by_status(orders: Iterable[Order]) -> dict[Status, float]:
    totals: defaultdict[Status, float] = defaultdict(float)
    for o in orders:
        totals[o.status] += o.total()
    return {k: round(v, 2) for k, v in totals.items()}`,
mac:`<p>Make it a proper package with the src layout, run <code>mypy --strict</code> until it's clean, run <code>ruff check</code> and <code>ruff format</code>, write pytest tests for every transition (including the invalid ones), and push it to GitHub. This is portfolio-quality code.</p>`}
],
predict:[
{c:'from dataclasses import dataclass\n@dataclass\nclass P:\n    x: int\n    y: int = 0\nprint(P(1))',a:"P(x=1, y=0)",o:["P(x=1, y=0)","P(1)","<P object>"],why:"Dataclasses generate a readable __repr__."},
{c:'from enum import Enum\nclass C(Enum):\n    RED = 1\nprint(C(1).name)',a:"RED",o:["RED","1","C.RED"],why:"C(1) looks up by value; .name is the member's name."},
{c:'from functools import reduce\nprint(reduce(lambda a, b: a * b, [1, 2, 3, 4]))',a:"24",o:["10","24","[1, 2, 6, 24]"],why:"reduce folds the list: ((1*2)*3)*4."},
{c:'from itertools import accumulate\nprint(list(accumulate([1, 2, 3])))',a:"[1, 3, 6]",o:["6","[1, 3, 6]","[1, 2, 3]"],why:"Running totals."},
{c:'from collections import defaultdict\nd = defaultdict(int)\nd["x"] += 1\nprint(dict(d))',a:"{'x': 1}",o:["KeyError","{'x': 1}","{'x': 0}"],why:"defaultdict(int) creates 0 for missing keys."},
{c:'def f(a, /, *, b):\n    return a + b\nprint(f(1, b=2))',a:"3",o:["3","Error","12"],why:"a is positional-only, b is keyword-only, and the call respects both."},
{c:'async def f():\n    return 5\nc = f()\nprint(type(c).__name__)\nc.close()',a:"coroutine",o:["int","coroutine","function"],why:"Calling an async function returns a coroutine; it doesn't run it."},
{c:'def make():\n    n = 0\n    def inc():\n        nonlocal n\n        n += 1\n        return n\n    return inc\ni = make()\ni(); i()\nprint(i())',a:"3",o:["1","3","Error"],why:"The closure keeps n between calls."},
{c:'from itertools import groupby\nprint([k for k, _ in groupby("aabbaa")])',a:"['a', 'b', 'a']",o:["['a', 'b']","['a', 'b', 'a']","['a', 'a', 'b', 'b', 'a', 'a']"],why:"groupby groups consecutive items only."}
],
bugs:[
{c:'from dataclasses import dataclass\n@dataclass\nclass Cart:\n    items: list = []\nprint(Cart().items)',o:"[]",tip:"Mutable defaults need field(default_factory=list)."},
{c:'from enum import Enum\nclass S(Enum):\n    ON = "on"\nprint(S("ON").value)',o:"on",tip:"S(...) looks up by VALUE. Use S[...] to look up by name."},
{c:'def counter():\n    n = 0\n    def inc():\n        n += 1\n        return n\n    return inc\nc = counter()\nprint(c())',o:"1",tip:"Assigning to an enclosing variable needs a declaration."},
{c:'from itertools import groupby\nwords = ["apple", "bean", "avocado"]\nprint({k: len(list(g)) for k, g in groupby(words, key=lambda w: w[0])})',o:"{'a': 2, 'b': 1}",tip:"groupby only groups consecutive items. Sort first."}
]});
