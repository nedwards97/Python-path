ADD(5, "Functional programming tools",
{t:"Callable objects, class decorators and subclassing built-ins",m:25,
b:`<h3>Callable objects</h3>
<p>Anything with a <code>__call__</code> method can be called like a function: <code>obj(args)</code> runs <code>obj.__call__(args)</code>. A callable object is "a function with memory": it can keep state between calls and has a readable repr and methods. <code>callable(x)</code> checks whether something can be called.</p>
<h3>Class-based decorators</h3>
<p>Since a decorator is just "something called with a function that returns something callable", a class works: <code>__init__</code> receives the function and <code>__call__</code> runs on each call. That gives a natural place to keep state (call counts, caches, rate limits). A <strong>class decorator</strong> is different: a function that receives a <em>class</em> and returns it (modified or registered), the way <code>@dataclass</code> works. Decorators <strong>stack</strong> bottom-up: in <code>@a</code> over <code>@b</code>, b wraps the function first, then a wraps the result.</p>
<h3>Subclassing built-in types</h3>
<p>You can inherit from <code>list</code>, <code>dict</code>, <code>str</code>, <code>int</code> and friends to get all their behaviour plus your own additions. One trap: built-in methods don't always call your overrides. <code>dict.update()</code> and the <code>dict(...)</code> constructor skip your <code>__setitem__</code>, for example. So for custom containers, the <code>collections</code> module provides <code>UserDict</code>, <code>UserList</code> and <code>UserString</code>, which route everything through your overrides, and <code>collections.abc</code> base classes (<code>MutableMapping</code>, <code>Sequence</code>...) fill in dozens of methods once you implement a few core ones.</p>
<h3>Customizing isinstance</h3>
<p>The ABC machinery even lets a class decide what counts as an instance (<code>__instancecheck__</code> and <code>__subclasshook__</code>). That's how <code>isinstance(x, collections.abc.Iterable)</code> recognizes any class with <code>__iter__</code>, inheritance or not.</p>`,
ex:R`import functools
from collections import UserDict
from collections.abc import Iterable

class RateLimiter:
    """A class-based decorator: allows at most limit calls."""
    def __init__(self, func, limit=3):
        functools.update_wrapper(self, func)
        self.func, self.limit, self.calls = func, limit, 0
    def __call__(self, *args, **kwargs):
        if self.calls >= self.limit:
            raise RuntimeError(f"{self.func.__name__}: limit of {self.limit} calls reached")
        self.calls += 1
        return self.func(*args, **kwargs)

@RateLimiter
def fetch(item):
    return f"fetched {item}"

print(fetch("a"), fetch("b"), fetch.calls, fetch.__name__, callable(fetch))

class LowerDict(UserDict):                 # keys always stored lowercase
    def __setitem__(self, key, value):
        super().__setitem__(key.lower(), value)

d = LowerDict({"Squat": 225})
d["BENCH"] = 155
print(d, "squat" in d)

class Bad(dict):
    def __setitem__(self, key, value):
        super().__setitem__(key.lower(), value)
print(Bad({"Squat": 225}))                 # dict's constructor skipped the override

class Countdown:
    def __iter__(self):
        return iter([3, 2, 1])
print(isinstance(Countdown(), Iterable))`,
task:`<ol><li>Write a class decorator <code>memoize</code> (a class with <code>__init__</code> and <code>__call__</code>) that caches results by positional arguments in a dict <code>self.cache</code>, counts real computations in <code>self.misses</code>, and keeps the wrapped function's name with <code>functools.update_wrapper</code>.</li><li>Write <code>class Tally(UserDict)</code>: setting a value adds to the existing count instead of replacing it (<code>t["a"] = 2; t["a"] = 3</code> → 5), including through <code>update()</code> and the constructor. Missing keys read as 0 (define <code>__missing__</code>).</li><li>Write <code>register(cls)</code>, a class decorator that adds the class to the dict <code>REGISTRY</code> under its name and returns the class unchanged.</li></ol>`,
st:R`import functools
from collections import UserDict

REGISTRY = {}

class memoize:
    pass

class Tally(UserDict):
    pass

def register(cls):
    pass
`,
ck:R`m = g["memoize"]; T = g["Tally"]; reg = g["register"]; R_ = g["REGISTRY"]
@m
def slow_square(n):
    "squares"
    return n * n
assert [slow_square(4), slow_square(4), slow_square(5)] == [16, 16, 25], "memoize must return the right results"
assert slow_square.misses == 2 and slow_square.cache == {(4,): 16, (5,): 25}, f"cache/misses are wrong: {slow_square.cache}, {getattr(slow_square, 'misses', None)}"
assert slow_square.__name__ == "slow_square" and slow_square.__doc__ == "squares", "Use functools.update_wrapper"
t = T({"a": 1}); t["a"] = 2; t.update({"a": 3, "b": 1})
assert dict(t) == {"a": 6, "b": 1} and t["zzz"] == 0, f"Tally is wrong: {dict(t)}"
@reg
class Squat: pass
assert R_.get("Squat") is Squat and isinstance(Squat(), Squat), "register should store the class and return it unchanged"`,
h:`memoize.__call__: if args not in self.cache: self.misses += 1; self.cache[args] = self.func(*args). Tally: __setitem__ calls super().__setitem__(key, self.data.get(key, 0) + value); __missing__ returns 0.`,
s:R`import functools
from collections import UserDict

REGISTRY = {}

class memoize:
    def __init__(self, func):
        functools.update_wrapper(self, func)
        self.func, self.cache, self.misses = func, {}, 0

    def __call__(self, *args):
        if args not in self.cache:
            self.misses += 1
            self.cache[args] = self.func(*args)
        return self.cache[args]

class Tally(UserDict):
    def __setitem__(self, key, value):
        super().__setitem__(key, self.data.get(key, 0) + value)

    def __missing__(self, key):
        return 0

def register(cls):
    REGISTRY[cls.__name__] = cls
    return cls`}
);

ADD(5, "Power tools: collections and itertools",
{t:"Exact numbers: decimal and fractions",m:20,
b:`<p>Floats are fast but approximate (Level 0). When exactness matters, Python has two standard-library types.</p>
<h3>decimal: base-10 arithmetic for money</h3>
<p><code>Decimal</code> stores numbers in base 10 exactly as you write them, so <code>Decimal("0.1") + Decimal("0.2") == Decimal("0.3")</code> is True. It's the right tool for money, prices, tax and accounting.</p>
<ul><li><strong>Always create from strings</strong> (<code>Decimal("19.99")</code>), never from floats. <code>Decimal(0.1)</code> faithfully copies the float's error: 0.1000000000000000055511151231257827...</li><li><code>.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)</code> rounds to cents using the rule you choose. ROUND_HALF_UP is what most people expect from school; ROUND_HALF_EVEN (banker's rounding) is the default and is common in finance because it doesn't bias totals upward.</li><li>The <strong>context</strong> (<code>decimal.getcontext()</code>) sets precision (28 significant digits by default) and the rounding mode.</li><li>Decimals mix with ints but not floats (<code>Decimal("1.5") * 2</code> works; <code>* 2.0</code> raises TypeError), which stops float errors sneaking back in.</li></ul>
<p>Many systems simply store money as an integer number of <strong>cents</strong>, which is also exact. Either way: never use a float for money.</p>
<h3>fractions: exact rational numbers</h3>
<p><code>Fraction(1, 3)</code> is exactly one third, and arithmetic stays exact: <code>Fraction(1, 3) + Fraction(1, 6)</code> → <code>Fraction(1, 2)</code>, always reduced to lowest terms. It's useful for probability, music theory, ratios and recipe scaling. <code>Fraction("0.75")</code> → 3/4, and <code>.limit_denominator(n)</code> finds the closest simple fraction to a float.</p>
<p>For complex numbers, Python has the built-in type <code>complex</code> (<code>3 + 4j</code>) and the <code>cmath</code> module, used in engineering and signal processing.</p>`,
ex:R`from decimal import Decimal, ROUND_HALF_UP, ROUND_HALF_EVEN, getcontext
from fractions import Fraction

print(0.1 + 0.2, Decimal("0.1") + Decimal("0.2"))
print(Decimal(0.1))
price = Decimal("19.99")
tax = (price * Decimal("0.0925")).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
print(tax, price + tax)
for x in ("2.345", "2.355"):
    d = Decimal(x)
    print(x, d.quantize(Decimal("0.01"), ROUND_HALF_UP), d.quantize(Decimal("0.01"), ROUND_HALF_EVEN))
print(getcontext().prec, Decimal(1) / Decimal(7))
try:
    price * 1.5
except TypeError as e:
    print("blocked:", e)

print(Fraction(1, 3) + Fraction(1, 6), Fraction("0.75"), Fraction(3.14159).limit_denominator(10))
print(Fraction(2, 3) * 3, float(Fraction(1, 8)), (3 + 4j).real, abs(3 + 4j))`,
task:`<ol><li><code>split_bill(total, people)</code>: split a bill given as a string (like <code>"100.00"</code>) into a list of <code>Decimal</code> shares, one per person, that add up <strong>exactly</strong> to the total. Each share is the total divided evenly and rounded <em>down</em> to the cent (<code>ROUND_DOWN</code>); the leftover cents go one each to the first people. <code>split_bill("100.00", 3)</code> → <code>[Decimal("33.34"), Decimal("33.33"), Decimal("33.33")]</code>.</li><li><code>invoice_total(lines, tax_rate)</code>: <code>lines</code> is a list of <code>(price_string, qty)</code>; tax_rate is a string like <code>"0.0925"</code>. Return the total including tax as a Decimal rounded to cents with <code>ROUND_HALF_UP</code> (round once, at the end).</li><li><code>scale_recipe(amounts, factor)</code>: return each amount (given as strings like <code>"1/3"</code> or <code>"2"</code>) multiplied by the factor (a string like <code>"3/2"</code>), as exact <code>Fraction</code>s.</li></ol>`,
st:R`from decimal import Decimal, ROUND_DOWN, ROUND_HALF_UP
from fractions import Fraction

def split_bill(total, people):
    pass

def invoice_total(lines, tax_rate):
    pass

def scale_recipe(amounts, factor):
    pass
`,
ck:R`from decimal import Decimal
from fractions import Fraction
sb = g["split_bill"]; it = g["invoice_total"]; sr = g["scale_recipe"]
assert sb("100.00", 3) == [Decimal("33.34"), Decimal("33.33"), Decimal("33.33")], f"Got {sb('100.00', 3)}"
for total, n in (("100.00", 3), ("0.05", 3), ("1234.57", 7), ("10", 4)):
    parts = sb(total, n)
    assert sum(parts) == Decimal(total) and len(parts) == n and all(isinstance(p, Decimal) for p in parts), f"Shares of {total} must be {n} Decimals adding up exactly"
    assert max(parts) - min(parts) <= Decimal("0.01"), "Shares should differ by at most one cent"
assert it([("19.99", 2), ("5.00", 1)], "0.0925") == Decimal("49.14"), f"Got {it([('19.99', 2), ('5.00', 1)], '0.0925')}"
assert it([("0.10", 3)], "0") == Decimal("0.30") and str(it([("0.10", 3)], "0")) == "0.30", "Keep two decimal places"
assert sr(["1/3", "2", "3/4"], "3/2") == [Fraction(1, 2), Fraction(3), Fraction(9, 8)], "scale_recipe is wrong"
assert "float(" not in src, "Don't convert to float"`,
h:`split_bill: total = Decimal(total); share = (total / people).quantize(Decimal("0.01"), rounding=ROUND_DOWN); leftover = int((total - share * people) / Decimal("0.01")); then add 0.01 to the first leftover shares.`,
s:R`from decimal import Decimal, ROUND_DOWN, ROUND_HALF_UP
from fractions import Fraction

CENT = Decimal("0.01")

def split_bill(total, people):
    total = Decimal(total)
    share = (total / people).quantize(CENT, rounding=ROUND_DOWN)
    leftover = int((total - share * people) / CENT)
    return [share + CENT if i < leftover else share for i in range(people)]

def invoice_total(lines, tax_rate):
    subtotal = sum(Decimal(price) * qty for price, qty in lines)
    return (subtotal * (1 + Decimal(tax_rate))).quantize(CENT, rounding=ROUND_HALF_UP)

def scale_recipe(amounts, factor):
    f = Fraction(factor)
    return [Fraction(a) * f for a in amounts]`},
{t:"Advanced generators and coroutines",m:22,
b:`<p>In Level 3, generators produced values. They can also <em>receive</em> values, delegate to other generators, and be chained into pipelines. These ideas are the foundation that Python's async/await was built on.</p>
<h3>Generator pipelines</h3>
<p>Chain generators so data flows through stages one item at a time, like an assembly line: read lines → parse → filter → summarize. Nothing is computed until the final stage asks for it, so a pipeline can process a 50 GB log file using almost no memory. Unix pipes (<code>cat log | grep ERROR | wc -l</code>) work the same way.</p>
<h3>yield from</h3>
<p><code>yield from sub_generator</code> passes through everything the sub-generator yields (and returns its final <code>return</code> value). It's how you split a big generator into smaller ones, or walk recursive structures lazily.</p>
<h3>send(), throw() and close()</h3>
<ul><li><code>value = yield result</code>: a generator can receive a value. <code>gen.send(x)</code> resumes it, making the paused <code>yield</code> expression evaluate to x. Prime a fresh generator with <code>next(gen)</code> (or <code>send(None)</code>) to run it to its first yield.</li><li><code>gen.throw(exc)</code> raises an exception inside the generator at the paused point.</li><li><code>gen.close()</code> raises <code>GeneratorExit</code> inside it, so <code>finally</code> blocks run cleanup.</li><li>A generator that <code>return</code>s a value delivers it as <code>StopIteration.value</code>.</li></ul>
<p>A generator that receives values with <code>send()</code> is a <strong>coroutine</strong> in the classic sense: a function that pauses and resumes, exchanging data with its caller. The tiny event loop in the async lesson worked exactly this way, through <code>__await__</code> and <code>send()</code>.</p>
<h3>Generator-based context managers</h3>
<p>You've used <code>@contextmanager</code>; now you know how it works. It runs the generator to its yield on entry, then resumes it (or <code>throw</code>s the exception in) on exit.</p>`,
ex:R`def read_lines(lines):
    for line in lines:
        yield line.strip()

def parse(lines):
    for line in lines:
        if line and not line.startswith("#"):
            lift, weight = line.split(",")
            yield lift, int(weight)

def heavy(records, minimum):
    for lift, w in records:
        if w >= minimum:
            yield lift, w

raw = ["# log", "squat,225", "bench,155", "", "deadlift,315", "row,135"]
print(list(heavy(parse(read_lines(raw)), 200)))

def walk(tree):
    yield tree["name"]
    for child in tree.get("children", []):
        yield from walk(child)
print(list(walk({"name": "root", "children": [{"name": "a", "children": [{"name": "a1"}]}, {"name": "b"}]})))

def running_average():
    total = count = 0
    average = None
    try:
        while True:
            value = yield average
            total += value; count += 1
            average = total / count
    finally:
        print("(cleaned up)")

avg = running_average()
next(avg)
print(avg.send(10), avg.send(20), avg.send(0))
avg.close()`,
task:`<ol><li>Build a pipeline of three generators: <code>numbers(lines)</code> yields each line converted to a float, skipping lines that aren't numbers; <code>moving_average(values, n)</code> yields the average of the last n values once it has n of them (use <code>collections.deque(maxlen=n)</code>); <code>above(values, limit)</code> yields values greater than limit.</li><li>Write <code>flatten(nested)</code> as a generator that uses <code>yield from</code> to flatten lists nested to any depth.</li><li>Write a coroutine <code>accumulator()</code>: after priming with <code>next()</code>, each <code>send(x)</code> returns the running total; sending <code>None</code> resets the total to 0 and returns 0.</li></ol>`,
st:R`from collections import deque

def numbers(lines):
    pass

def moving_average(values, n):
    pass

def above(values, limit):
    pass

def flatten(nested):
    pass

def accumulator():
    pass
`,
ck:R`import types
nu = g["numbers"]; ma = g["moving_average"]; ab = g["above"]; fl = g["flatten"]; ac = g["accumulator"]
for f, args in ((nu, ([],)), (ma, ([], 2)), (ab, ([], 1)), (fl, ([],)), (ac, ())):
    assert isinstance(f(*args), types.GeneratorType), f"{f.__name__} should be a generator (use yield)"
lines = ["10", "x", "20", "", "30", "40", "oops", "50"]
assert list(nu(lines)) == [10.0, 20.0, 30.0, 40.0, 50.0], "numbers should skip non-numeric lines"
assert list(ma(nu(lines), 3)) == [20.0, 30.0, 40.0], "moving_average(..., 3) should give 20, 30, 40"
assert list(ab(ma(nu(lines), 2), 30)) == [35.0, 45.0], "The pipeline numbers -> moving_average(2) -> above(30) should give [35.0, 45.0]"
assert list(fl([1, [2, [3, [4, []]]], 5])) == [1, 2, 3, 4, 5], "flatten is wrong"
assert "yield from" in src, "Use yield from in flatten"
a = ac(); next(a)
assert [a.send(5), a.send(10), a.send(None), a.send(3)] == [5, 15, 0, 3], "accumulator should keep a running total and reset on None"`,
h:`moving_average: window = deque(maxlen=n); for v in values: window.append(v); if len(window) == n: yield sum(window) / n. accumulator: total = 0; while True: x = yield total; total = 0 if x is None else total + x.`,
s:R`from collections import deque

def numbers(lines):
    for line in lines:
        try:
            yield float(line)
        except ValueError:
            continue

def moving_average(values, n):
    window = deque(maxlen=n)
    for v in values:
        window.append(v)
        if len(window) == n:
            yield sum(window) / n

def above(values, limit):
    for v in values:
        if v > limit:
            yield v

def flatten(nested):
    for x in nested:
        if isinstance(x, list):
            yield from flatten(x)
        else:
            yield x

def accumulator():
    total = 0
    while True:
        x = yield total
        total = 0 if x is None else total + x`}
);

ADD(5, "Clean code and refactoring",
{t:"Documentation and code-quality tools",m:22,
b:`<h3>PEPs and the Python philosophy</h3>
<p><strong>PEPs</strong> (Python Enhancement Proposals) are the design documents for Python itself. <strong>PEP 1</strong> explains how PEPs work: someone proposes a change with its motivation, specification and rationale; the community discusses it; and it's accepted or rejected. Key PEPs every Python developer knows: <strong>PEP 8</strong> (style guide), <strong>PEP 20</strong> (the Zen of Python, <code>import this</code>: "Readability counts", "Explicit is better than implicit", "There should be one obvious way to do it"), and <strong>PEP 257</strong> (docstrings).</p>
<h3>PEP 8 beyond names</h3>
<p>4-space indents; continuation lines aligned inside brackets or with a hanging indent; lines up to 79 characters (many teams use 88–100); two blank lines around top-level functions and classes, one between methods; spaces around operators but not inside brackets; imports at the top, grouped standard library → third-party → your own, one per line; consistent quotes; trailing commas in multi-line collections; <code>is None</code> rather than <code>== None</code>; and "a foolish consistency is the hobgoblin of little minds": match the surrounding code when the guide conflicts with it.</p>
<h3>PEP 257 docstrings</h3>
<p>A <strong>docstring</strong> is the string literal on the first line of a module, class, function or method. Unlike a comment, it's stored on the object (<code>func.__doc__</code>), shown by <code>help()</code> and your editor, and can be turned into websites by tools like Sphinx and MkDocs.</p>
<ul><li>Use triple double quotes, even for one line: <code>"""Return the total price including tax."""</code></li><li>The first line is a short summary in the imperative mood ending with a period. For more detail, add a blank line, then the description: arguments, return value, exceptions raised, examples. Common layouts are Google style and NumPy style.</li><li>Comments explain <em>why</em> next to tricky code; docstrings explain <em>what</em> and <em>how to use</em>. Block comments sit on their own lines above code; inline comments go two spaces after code, sparingly.</li></ul>
<h3>doctest</h3>
<p>Examples in a docstring written as <code>&gt;&gt;&gt; total([1, 2])</code> followed by the expected output can be <em>run</em> as tests with <code>doctest</code>, which keeps documentation honest.</p>
<h3>The quality toolbox</h3>
<table>
<tr><td><strong>Linters</strong> (Ruff, Flake8, Pylint)</td><td>static analysis: find bugs, unused imports and variables, style problems, risky patterns, without running code</td></tr>
<tr><td><strong>Formatters</strong> (Ruff format, Black; isort for imports)</td><td>rewrite layout automatically so style is never debated</td></tr>
<tr><td><strong>Fixers</strong> (<code>ruff check --fix</code>)</td><td>automatically repair safe issues</td></tr>
<tr><td><strong>Type checkers</strong> (mypy, pyright)</td><td>check type hints</td></tr>
<tr><td><strong>Coverage</strong></td><td>find untested and dead code</td></tr>
</table>
<p>When a rule is genuinely wrong for one line, suppress it narrowly with a reason: <code># noqa: E501</code> (Ruff/Flake8) or <code># pylint: disable=too-many-arguments</code>. Suppress per line first, per file or in config only for a whole category. Fix rather than suppress whenever you reasonably can.</p>`,
ex:R`"""Pricing helpers for the store app."""

import doctest


def total(prices, tax_rate=0.0925):
    """Return the total of prices including tax, rounded to cents.

    Args:
        prices: An iterable of item prices.
        tax_rate: Tax as a fraction, e.g. 0.0925 for 9.25%.

    Returns:
        The rounded total as a float.

    Raises:
        ValueError: If any price is negative.

    >>> total([10, 20])
    32.78
    >>> total([])
    0.0
    >>> total([-1])
    Traceback (most recent call last):
    ...
    ValueError: negative price
    """
    prices = list(prices)
    if any(p < 0 for p in prices):
        raise ValueError("negative price")
    return round(sum(prices) * (1 + tax_rate), 2)


print(total.__doc__.splitlines()[0])
print(doctest.testmod(verbose=False))`,
task:`<p>Write a function <code>check_docstrings(source)</code> that audits Python source code (a string) the way a linter would. Parse it with <code>ast.parse</code> and return a sorted list of problem strings for every function, method and class (use <code>ast.walk</code> and check for <code>ast.FunctionDef</code>, <code>ast.AsyncFunctionDef</code> and <code>ast.ClassDef</code>):</p><ul><li><code>"NAME: missing docstring"</code> if it has none (<code>ast.get_docstring(node)</code> returns None)</li><li><code>"NAME: summary should end with a period"</code> if the first line doesn't end with <code>.</code></li><li><code>"NAME: summary should be one line"</code> if the docstring has more than one line but the second line isn't blank</li></ul><p>Names starting with <code>_</code> (private helpers) are skipped. Then write a docstring for <code>check_docstrings</code> itself that would pass your own checker, including a doctest that passes.</p>`,
st:R`import ast

def check_docstrings(source):
    pass
`,
ck:R`import ast, doctest
cd = g["check_docstrings"]
code = '''
def good():
    """Do a thing."""

def no_doc():
    pass

def bad_period():
    """Do a thing"""

class Cart:
    """A cart.

    More detail here.
    """
    def add(self):
        """Add an item.
        No blank line after the summary."""
    def _helper(self):
        pass

async def fetch():
    pass
'''
assert cd(code) == ["add: summary should be one line", "bad_period: summary should end with a period", "fetch: missing docstring", "no_doc: missing docstring"], f"Got {cd(code)}"
assert cd("x = 1") == [], "No functions or classes means no problems"
assert cd(src) == [], f"Your own code should pass your checker: {cd(src)}"
assert cd.__doc__ and ">>>" in cd.__doc__, "Add a docstring with a doctest to check_docstrings"
fails = doctest.run_docstring_examples(cd, {"check_docstrings": cd, "ast": ast}, verbose=False)
import io, contextlib
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    doctest.run_docstring_examples(cd, {"check_docstrings": cd, "ast": ast})
assert "Failed" not in buf.getvalue(), "Your doctest fails:\n" + buf.getvalue()[:400]`,
h:R`for node in ast.walk(tree): if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)) and not node.name.startswith("_"): doc = ast.get_docstring(node); lines = doc.splitlines(). For your own docstring, start it with r""" (a raw docstring) so a doctest example like check_docstrings("def f():
    pass") keeps its 
.`,
s:R`import ast

def check_docstrings(source):
    r"""Return a sorted list of docstring problems found in source.

    >>> check_docstrings("def f():\n    pass")
    ['f: missing docstring']
    """
    problems = []
    for node in ast.walk(ast.parse(source)):
        if not isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            continue
        if node.name.startswith("_"):
            continue
        doc = ast.get_docstring(node)
        if doc is None:
            problems.append(f"{node.name}: missing docstring")
            continue
        lines = doc.splitlines()
        if not lines[0].rstrip().endswith("."):
            problems.append(f"{node.name}: summary should end with a period")
        if len(lines) > 1 and lines[1].strip():
            problems.append(f"{node.name}: summary should be one line")
    return sorted(problems)`,
mac:`<ol><li><code>pip install ruff pylint coverage</code> in a project venv. Run <code>ruff check .</code>, <code>ruff check --fix .</code>, <code>ruff format .</code> and <code>pylint yourmodule</code>, and compare what each finds.</li><li>Add a <code>[tool.ruff]</code> section to <code>pyproject.toml</code> with <code>line-length = 100</code> and <code>select = ["E", "F", "I", "B", "D"]</code> (D = docstring rules), then fix what it reports.</li><li>Add doctests to two functions and run <code>python -m doctest -v yourmodule.py</code>.</li><li>Optional: <code>pip install mkdocs mkdocstrings[python]</code> and generate a documentation site from your docstrings.</li></ol>`}
);

MORE(5, {
predict:[
{c:'from decimal import Decimal\nprint(Decimal("0.1") * 3 == Decimal("0.3"))',a:"True",o:["True","False","Error"],why:"Decimal arithmetic is exact in base 10."},
{c:'from fractions import Fraction\nprint(Fraction(2, 4) + Fraction(1, 4))',a:"3/4",o:["3/4","0.75","3/8"],why:"Fractions stay exact and reduced."},
{c:'class Add:\n    def __init__(self, n):\n        self.n = n\n    def __call__(self, x):\n        return x + self.n\nprint(Add(5)(10))',a:"15",o:["15","5","Error"],why:"__call__ makes instances callable."},
{c:'def g():\n    x = yield 1\n    yield x * 2\nit = g()\nprint(next(it), it.send(10))',a:"1 20",o:["1 20","1 2","10 20"],why:"send(10) makes the paused yield evaluate to 10."},
{c:'def inner():\n    yield 1\n    yield 2\ndef outer():\n    yield 0\n    yield from inner()\nprint(list(outer()))',a:"[0, 1, 2]",o:["[0, 1, 2]","[0, <generator>]","[1, 2]"],why:"yield from passes through every value of inner."}
],
bugs:[
{c:'from decimal import Decimal\nprint(Decimal(0.1) + Decimal(0.2) == Decimal("0.3"))',o:"True",tip:"Create Decimals from strings, not floats."}
]});
