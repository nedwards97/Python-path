ADD(3, "Designing classes: properties and class methods",
{t:"Encapsulation and introspection",m:22,
b:`<h3>The four pillars of OOP</h3>
<ul><li><strong>Abstraction:</strong> expose what an object does, hide how. You call <code>inventory.sell(sku, 2)</code> without knowing how stock is stored.</li><li><strong>Encapsulation:</strong> keep an object's data and the code that protects it together, so outside code can't put it into an invalid state.</li><li><strong>Inheritance:</strong> build specialized classes from general ones.</li><li><strong>Polymorphism:</strong> different classes answer the same method call in their own way.</li></ul>
<h3>Instance attributes hide class attributes</h3>
<p>Python looks up <code>obj.x</code> in the instance first, then the class. So assigning <code>obj.x = 5</code> creates an instance attribute that <em>hides</em> the class attribute for that one object, while other instances still see the class value. Change a shared value through the class: <code>Cls.x = 5</code>.</p>
<h3>Name mangling</h3>
<p>One underscore (<code>_balance</code>) means "internal" by convention only. Two leading underscores (<code>__pin</code>) trigger <strong>name mangling</strong>: inside class <code>Card</code>, Python renames it to <code>_Card__pin</code>. Its real purpose is to stop subclasses accidentally overwriting a parent's internal attribute. It is <em>not</em> security: <code>card._Card__pin</code> still works.</p>
<h3>Introspection: objects describing themselves</h3>
<table>
<tr><td><code>obj.__dict__</code> / <code>vars(obj)</code></td><td>an object's own attributes, as a dict</td></tr>
<tr><td><code>type(obj)</code>, <code>obj.__class__</code></td><td>its class</td></tr>
<tr><td><code>Cls.__name__</code>, <code>Cls.__module__</code>, <code>Cls.__bases__</code></td><td>class name, the module it's defined in, and its direct parent classes</td></tr>
<tr><td><code>hasattr(obj, "x")</code>, <code>getattr(obj, "x", default)</code>, <code>setattr(obj, "x", v)</code>, <code>delattr</code></td><td>work with attributes whose names are only known while the program runs</td></tr>
<tr><td><code>isinstance(obj, Cls)</code>, <code>issubclass(Sub, Cls)</code></td><td>type checks that respect inheritance</td></tr>
<tr><td><code>dir(obj)</code></td><td>every attribute name, inherited ones included</td></tr>
</table>
<p><code>getattr</code> lookups follow the class hierarchy just like dot access. Introspection is how debuggers, serializers and test frameworks work with objects they've never seen before.</p>
<h3>is vs ==</h3>
<p><code>==</code> compares values (it calls <code>__eq__</code>); <code>is</code> asks whether two names refer to the very same object. Use <code>is</code> only with <code>None</code>, <code>True</code> and <code>False</code>.</p>`,
ex:R`class Card:
    fee = 2.5                         # class attribute
    def __init__(self, owner, pin):
        self.owner = owner
        self._balance = 0             # internal by convention
        self.__pin = pin              # mangled to _Card__pin

a, b = Card("Ana", 1234), Card("Ben", 9999)
a.fee = 0                             # hides the class attribute for a only
print(a.fee, b.fee, Card.fee)
print(a.__dict__)
print(a._Card__pin)                   # mangling isn't security

print(type(a).__name__, Card.__module__, Card.__bases__, a.__class__ is Card)
print(hasattr(a, "owner"), getattr(a, "nickname", "none"))
setattr(a, "nickname", "A")
print(vars(a)["nickname"], isinstance(a, Card), issubclass(bool, int))
x = [1, 2]; y = [1, 2]
print(x == y, x is y, None is None)`,
task:`<ol><li>Write <code>describe(obj)</code> returning a string like <code>"Card(owner='Ana', limit=500)"</code>: the class name, then the object's own attributes from <code>__dict__</code> in their stored order, skipping any whose name starts with an underscore, formatted with <code>!r</code>.</li><li>Write <code>apply_settings(obj, settings)</code> that sets each key/value from a dict onto the object with <code>setattr</code>, but raises <code>AttributeError</code> for any key the object doesn't already have (check with <code>hasattr</code>), without setting anything if one key is bad.</li><li>Write <code>class_chain(cls)</code> returning the list of class names from <code>cls</code> up through its first parent each time (using <code>__bases__[0]</code>) until <code>object</code>, inclusive.</li></ol>`,
st:R`def describe(obj):
    pass

def apply_settings(obj, settings):
    pass

def class_chain(cls):
    pass
`,
ck:R`de = g["describe"]; ap = g["apply_settings"]; cc = g["class_chain"]
class Card:
    def __init__(self):
        self.owner = "Ana"; self._secret = 1; self.limit = 500; self.__pin = 4
c = Card()
assert de(c) == "Card(owner='Ana', limit=500)", f"describe gave {de(c)!r}"
ap(c, {"owner": "Ben", "limit": 900})
assert (c.owner, c.limit) == ("Ben", 900), "apply_settings should set existing attributes"
try:
    ap(c, {"limit": 1, "colour": "red"}); raise AssertionError("Unknown keys should raise AttributeError")
except AttributeError: pass
assert c.limit == 900, "Nothing should be set if any key is invalid"
class A: pass
class B(A): pass
class C(B): pass
assert cc(C) == ["C", "B", "A", "object"] and cc(object) == ["object"], f"class_chain(C) gave {cc(C)}"
assert cc(bool) == ["bool", "int", "object"], "class_chain(bool) should be ['bool', 'int', 'object']"`,
h:`describe: parts = [f"{k}={v!r}" for k, v in vars(obj).items() if not k.startswith("_")]; return f"{type(obj).__name__}({', '.join(parts)})". Mangled names start with _ too. class_chain: loop while cls is not object, then append "object".`,
s:R`def describe(obj):
    parts = [f"{k}={v!r}" for k, v in vars(obj).items() if not k.startswith("_")]
    return f"{type(obj).__name__}({', '.join(parts)})"

def apply_settings(obj, settings):
    for key in settings:
        if not hasattr(obj, key):
            raise AttributeError(f"{type(obj).__name__} has no attribute {key!r}")
    for key, value in settings.items():
        setattr(obj, key, value)

def class_chain(cls):
    names = []
    while cls is not object:
        names.append(cls.__name__)
        cls = cls.__bases__[0]
    names.append("object")
    return names`}
);

ADD(3, "Inheritance and composition",
{t:"Exceptions in depth",m:28,
b:`<h3>The exception hierarchy</h3>
<p>Exceptions are classes arranged in a family tree. At the top is <code>BaseException</code>. Under it are <code>SystemExit</code>, <code>KeyboardInterrupt</code> (Ctrl+C) and <code>GeneratorExit</code>, which normally should <em>not</em> be caught, and <code>Exception</code>, the parent of everything else: <code>ArithmeticError</code> (with <code>ZeroDivisionError</code> under it), <code>LookupError</code> (with <code>IndexError</code> and <code>KeyError</code>), <code>ValueError</code>, <code>TypeError</code>, <code>OSError</code> (with <code>FileNotFoundError</code>)... That's why <code>except Exception:</code> is the widest catch you should normally write.</p>
<h3>Matching rules</h3>
<ul><li>An <code>except</code> matches the named class <strong>and its subclasses</strong>: <code>except LookupError</code> catches KeyError too.</li><li>Branches are checked top to bottom, and only the first match runs. Put specific exceptions <em>before</em> general ones, or the general one swallows everything.</li><li><code>except (KeyError, ValueError) as e:</code> catches several; <code>e.args</code> is the tuple of arguments the exception was created with.</li></ul>
<h3>Raising, re-raising and propagation</h3>
<p>An unhandled exception <strong>propagates</strong>: it leaves the current function and travels up the call stack until some caller handles it, or the program stops. Inside an except block, a bare <code>raise</code> re-raises the current exception unchanged (to log it and pass it on). <code>raise e</code> works too but adds the current line to the traceback.</p>
<h3>Custom exceptions</h3>
<p>Define your own by inheriting from <code>Exception</code>, often with a base class for your whole app so callers can catch all your errors at once: <code>class StoreError(Exception)</code>, then <code>class OutOfStock(StoreError)</code>. Store useful data on them in <code>__init__</code> and call <code>super().__init__(message)</code>.</p>
<h3>Chaining</h3>
<p>Raising a new exception while handling another links them: the traceback shows "During handling of the above exception, another exception occurred" (implicit chaining, stored in <code>__context__</code>). <code>raise ConfigError("bad port") from e</code> marks the original as the deliberate cause (<code>__cause__</code>): "The above exception was the direct cause". <code>raise ... from None</code> hides the original. <code>e.add_note("extra detail")</code> attaches context, and <code>e.__traceback__</code> holds the stack.</p>
<h3>Exception groups (3.11+)</h3>
<p>When several things fail at once (parallel tasks, validating many fields), raise them together: <code>raise ExceptionGroup("validation failed", [ValueError(...), TypeError(...)])</code>. Handle them with <code>except*</code>, which can match <em>part</em> of a group: <code>except* ValueError as eg:</code> receives just the ValueErrors, and other branches handle the rest.</p>
<h3>assert vs raise</h3>
<p><code>assert</code> is for internal sanity checks ("this should be impossible"), and Python skips asserts entirely when run with <code>-O</code>. Validate user input and external data with real exceptions.</p>`,
ex:R`class StoreError(Exception):
    """Base class for every error in the store app."""

class OutOfStock(StoreError):
    def __init__(self, sku, wanted, available):
        super().__init__(f"{sku}: wanted {wanted}, only {available}")
        self.sku, self.wanted, self.available = sku, wanted, available

def sell(sku, n):
    raise OutOfStock(sku, n, 2)

try:
    sell("A1", 5)
except LookupError:
    print("never runs")
except StoreError as e:                       # catches the subclass
    print(type(e).__name__, e.args, e.available)

def load_port(text):
    try:
        return int(text)
    except ValueError as e:
        err = RuntimeError(f"invalid port {text!r}")
        err.add_note("check settings.ini")
        raise err from e

try:
    load_port("eighty")
except RuntimeError as e:
    print(e, "| cause:", repr(e.__cause__), "| notes:", e.__notes__)

try:
    raise ExceptionGroup("form invalid", [ValueError("bad age"), TypeError("name missing"), ValueError("bad zip")])
except* ValueError as eg:
    print("value problems:", [str(x) for x in eg.exceptions])
except* TypeError as eg:
    print("type problems:", [str(x) for x in eg.exceptions])
print(issubclass(KeyError, LookupError), issubclass(KeyboardInterrupt, Exception))`,
task:`<ol><li>Create a hierarchy: <code>AppError(Exception)</code>; <code>ValidationError(AppError)</code> whose <code>__init__(self, field, message)</code> stores <code>field</code> and passes <code>f"{field}: {message}"</code> to <code>super().__init__</code>; and <code>NotFound(AppError)</code>.</li><li><code>parse_age(text)</code>: return an int from 0 to 130. If <code>int()</code> fails, raise <code>ValidationError("age", "not a number")</code> <strong>chained from</strong> the original ValueError. Out of range: <code>ValidationError("age", "out of range")</code>.</li><li><code>validate_signup(form)</code>: check <code>form["name"]</code> (must be non-blank, else <code>ValidationError("name", "required")</code>) and the age (via parse_age). Collect <strong>all</strong> the errors; if there are any, raise <code>ExceptionGroup("signup invalid", errors)</code>; otherwise return <code>(name, age)</code>.</li><li><code>safe_lookup(d, key)</code>: return <code>d[key]</code>, translating a KeyError into <code>NotFound(key)</code> with <code>from None</code>.</li></ol>`,
st:R`class AppError(Exception):
    pass

def parse_age(text):
    pass

def validate_signup(form):
    pass

def safe_lookup(d, key):
    pass
`,
ck:R`AE = g["AppError"]; VE = g["ValidationError"]; NF = g["NotFound"]; pa = g["parse_age"]; vs = g["validate_signup"]; sl = g["safe_lookup"]
assert issubclass(VE, AE) and issubclass(NF, AE) and issubclass(AE, Exception), "Build the hierarchy AppError -> ValidationError / NotFound"
e = VE("zip", "bad"); assert e.field == "zip" and str(e) == "zip: bad", "ValidationError should store field and format the message"
assert pa(" 42 ") == 42, "parse_age(' 42 ') should be 42"
try:
    pa("old"); raise AssertionError("parse_age('old') should raise ValidationError")
except VE as err:
    assert err.field == "age" and str(err) == "age: not a number" and isinstance(err.__cause__, ValueError), "Chain from the ValueError with raise ... from e"
try:
    pa("200"); raise AssertionError("200 should be out of range")
except VE as err:
    assert str(err) == "age: out of range", "Use the message 'out of range'"
assert vs({"name": "Ana", "age": "30"}) == ("Ana", 30), "A valid form returns (name, age)"
try:
    vs({"name": "  ", "age": "x"}); raise AssertionError("Invalid forms should raise an ExceptionGroup")
except ExceptionGroup as eg:
    assert sorted(x.field for x in eg.exceptions) == ["age", "name"], "Collect both errors in the group"
assert sl({"a": 1}, "a") == 1, "safe_lookup returns the value"
try:
    sl({}, "zz"); raise AssertionError("A missing key should raise NotFound")
except NF as err:
    assert err.__cause__ is None and err.__suppress_context__, "Use raise NotFound(key) from None"`,
h:`parse_age: try: n = int(text) except ValueError as e: raise ValidationError("age", "not a number") from e. validate_signup: errors = []; try each check in its own try/except ValidationError as e: errors.append(e).`,
s:R`class AppError(Exception):
    pass

class ValidationError(AppError):
    def __init__(self, field, message):
        super().__init__(f"{field}: {message}")
        self.field = field

class NotFound(AppError):
    pass

def parse_age(text):
    try:
        n = int(text)
    except ValueError as e:
        raise ValidationError("age", "not a number") from e
    if not 0 <= n <= 130:
        raise ValidationError("age", "out of range")
    return n

def validate_signup(form):
    errors, name, age = [], form.get("name", "").strip(), None
    if not name:
        errors.append(ValidationError("name", "required"))
    try:
        age = parse_age(form.get("age", ""))
    except ValidationError as e:
        errors.append(e)
    if errors:
        raise ExceptionGroup("signup invalid", errors)
    return name, age

def safe_lookup(d, key):
    try:
        return d[key]
    except KeyError:
        raise NotFound(key) from None`}
);

ADD(3, "Testing your code",
{t:"Mocking, fixtures and coverage",m:25,
b:`<p>Real code talks to things tests shouldn't touch: payment APIs, email, the clock, random numbers, databases. Good tests replace those with stand-ins so they run fast, offline, and give the same result every time.</p>
<h3>unittest.mock</h3>
<ul><li><code>Mock()</code> is an object that accepts any attribute or call and <em>records</em> what happened. <code>m.send("hi")</code> works, and afterwards <code>m.send.assert_called_once_with("hi")</code> verifies it.</li><li><code>m.get.return_value = {...}</code> sets what a call returns; <code>side_effect</code> can raise an exception or return a different value on each call.</li><li><code>m.call_count</code>, <code>m.call_args</code>, <code>m.assert_not_called()</code>.</li><li><code>patch("module.name")</code> temporarily replaces something inside another module, used as a decorator or <code>with</code> block. Patch where the name is <em>looked up</em>, not where it was defined.</li></ul>
<p>The cleanest alternative to patching is <strong>dependency injection</strong>: pass the API client or clock in as an argument, so a test can simply pass a Mock. You'll see this again in Level 7.</p>
<h3>pytest fixtures and parametrize</h3>
<pre>import pytest

@pytest.fixture
def inventory():                      # fresh setup for each test that asks for it
    inv = Inventory()
    inv.add(Product("A1", "cable", 9.99, 4))
    return inv

def test_sell(inventory):             # pytest passes the fixture in by name
    assert inventory.sell("A1", 1) == 9.99

@pytest.mark.parametrize("price, pct, expected", [(100, 25, 75), (50, 0, 50), (80, 100, 0)])
def test_discount(price, pct, expected):
    assert discount(price, pct) == expected</pre>
<p><strong>Test isolation:</strong> every test must pass alone and in any order. Never let one test depend on what another left behind. Fixtures give each test its own fresh state.</p>
<h3>Coverage</h3>
<p><code>coverage run -m pytest</code>, then <code>coverage report -m</code>, shows which lines and branches your tests never executed. Untested lines are where bugs hide; lines that can never run are <strong>dead code</strong> to delete. 100% coverage doesn't prove code is correct, but low coverage proves parts are untested. A <strong>regression test</strong> is one written for a bug you fixed, so it can never quietly return.</p>`,
ex:R`from unittest.mock import Mock

def checkout(cart_total, payments, email):
    if cart_total <= 0:
        raise ValueError("empty cart")
    receipt = payments.charge(amount=cart_total)
    email.send(to="customer", subject=f"Receipt {receipt['id']}")
    return receipt["id"]

payments, email = Mock(), Mock()
payments.charge.return_value = {"id": "R-77"}
print(checkout(49.99, payments, email))
payments.charge.assert_called_once_with(amount=49.99)
email.send.assert_called_once_with(to="customer", subject="Receipt R-77")
print("calls:", payments.charge.call_count, email.send.call_args)

payments.charge.side_effect = ConnectionError("card network down")
try:
    checkout(10, payments, email)
except ConnectionError as e:
    print("handled:", e, "| emails sent:", email.send.call_count)`,
task:`<p>Write <code>run_tests(send_reminder)</code> that tests the function using <code>Mock</code> objects (no real clock or SMS). The rules for a correct <code>send_reminder(user, clock, sms)</code>:</p><ul><li>If <code>clock.hour()</code> is between 8 and 20 inclusive, call <code>sms.send(user["phone"], f"Hi {user['name']}, time to train!")</code> exactly once and return True.</li><li>Outside those hours, send nothing and return False.</li><li>If <code>user</code> has no <code>"phone"</code>, send nothing and return False.</li><li>If <code>sms.send</code> raises <code>ConnectionError</code>, return False instead of crashing.</li></ul><p>The checker runs your tests against a correct version (all must pass) and five broken versions (your tests must catch each one).</p>`,
st:R`from unittest.mock import Mock

def run_tests(send_reminder):
    clock, sms = Mock(), Mock()
    clock.hour.return_value = 9
    assert send_reminder({"name": "Ana", "phone": "555"}, clock, sms) is True
    # add more tests

# a correct version to try your tests on
def good(user, clock, sms):
    if "phone" not in user or not 8 <= clock.hour() <= 20:
        return False
    try:
        sms.send(user["phone"], f"Hi {user['name']}, time to train!")
    except ConnectionError:
        return False
    return True

run_tests(good)
print("all tests passed")
`,
ck:R`rt = g["run_tests"]
def good(user, clock, sms):
    if "phone" not in user or not 8 <= clock.hour() <= 20:
        return False
    try:
        sms.send(user["phone"], f"Hi {user['name']}, time to train!")
    except ConnectionError:
        return False
    return True
rt(good)
def b_hours(user, clock, sms):
    if "phone" not in user or not 8 <= clock.hour() < 20: return False
    try: sms.send(user["phone"], f"Hi {user['name']}, time to train!")
    except ConnectionError: return False
    return True
def b_message(user, clock, sms):
    if "phone" not in user or not 8 <= clock.hour() <= 20: return False
    try: sms.send(user["phone"], "Time to train!")
    except ConnectionError: return False
    return True
def b_twice(user, clock, sms):
    if "phone" not in user or not 8 <= clock.hour() <= 20: return False
    try:
        sms.send(user["phone"], f"Hi {user['name']}, time to train!"); sms.send(user["phone"], f"Hi {user['name']}, time to train!")
    except ConnectionError: return False
    return True
def b_nophone(user, clock, sms):
    if not 8 <= clock.hour() <= 20: return False
    try: sms.send(user.get("phone"), f"Hi {user['name']}, time to train!")
    except ConnectionError: return False
    return True
def b_crash(user, clock, sms):
    if "phone" not in user or not 8 <= clock.hour() <= 20: return False
    sms.send(user["phone"], f"Hi {user['name']}, time to train!")
    return True
for name, f in (("the hour range (20 excluded)", b_hours), ("the message text", b_message), ("sending twice", b_twice), ("a missing phone", b_nophone), ("ConnectionError handling", b_crash)):
    try:
        rt(f)
    except Exception:
        continue
    raise AssertionError(f"Your tests didn't catch a version that gets {name} wrong")`,
h:`Use assert_called_once_with to pin the exact phone and message; test hours 7, 8, 20 and 21; test a user dict without "phone" and assert_not_called(); set sms.send.side_effect = ConnectionError() and check it returns False. Make a fresh Mock for each scenario.`,
s:R`from unittest.mock import Mock

def run_tests(send_reminder):
    def fresh(hour):
        clock, sms = Mock(), Mock()
        clock.hour.return_value = hour
        return clock, sms
    ana = {"name": "Ana", "phone": "555"}
    for hour in (8, 14, 20):
        clock, sms = fresh(hour)
        assert send_reminder(ana, clock, sms) is True
        sms.send.assert_called_once_with("555", "Hi Ana, time to train!")
    for hour in (7, 21, 0):
        clock, sms = fresh(hour)
        assert send_reminder(ana, clock, sms) is False
        sms.send.assert_not_called()
    clock, sms = fresh(10)
    assert send_reminder({"name": "Ben"}, clock, sms) is False
    sms.send.assert_not_called()
    clock, sms = fresh(10)
    sms.send.side_effect = ConnectionError("down")
    assert send_reminder(ana, clock, sms) is False

def good(user, clock, sms):
    if "phone" not in user or not 8 <= clock.hour() <= 20:
        return False
    try:
        sms.send(user["phone"], f"Hi {user['name']}, time to train!")
    except ConnectionError:
        return False
    return True

run_tests(good)
print("all tests passed")`,
mac:`<p>In your inventory project: <code>pip install pytest coverage</code>. Convert your tests to use a fixture and <code>@pytest.mark.parametrize</code>. Then run <code>coverage run -m pytest</code> and <code>coverage report -m</code>; the "Missing" column lists untested lines. Write tests until every branch of <code>sell</code> and <code>receive</code> is covered. <code>coverage html</code> makes a browsable report.</p>`}
);

ADD(3, "Virtual environments, pip and project structure",
{t:"Packages and the import system",m:25,
b:`<h3>Import forms and namespaces</h3>
<p>Each module has its own <strong>namespace</strong>: its own set of names. <code>import math</code> adds just the name <code>math</code> to yours, and you reach inside with the <strong>fully qualified name</strong> <code>math.sqrt</code>. <code>from math import sqrt</code> copies one name in. <code>import numpy as np</code> gives an alias. <code>from x import *</code> dumps everything in, which can silently overwrite your own names (a <strong>name collision</strong>). <code>dir(module)</code> lists a module's names.</p>
<h3>How Python finds modules</h3>
<p><code>import shop</code> searches, in order: modules already loaded (<code>sys.modules</code>, so a module's code runs only once per program), built-in modules, then each folder in <code>sys.path</code>: the script's own folder first, then <code>PYTHONPATH</code>, then the standard library, then <code>site-packages</code> (where pip installs things). The first match wins, so a file named <code>random.py</code> in your folder <em>shadows</em> the real random module, a classic confusing bug. You can append folders to <code>sys.path</code> at runtime, though a proper package install is cleaner.</p>
<h3>Bytecode cache</h3>
<p>The first import compiles a module to bytecode and saves it in <code>__pycache__/name.cpython-3XX.pyc</code>, so later runs start faster. It's safe to delete, and belongs in <code>.gitignore</code>.</p>
<h3>Packages</h3>
<p>A <strong>package</strong> is a folder of modules. A regular package contains <code>__init__.py</code>, which runs when the package is first imported. Use it to set up the package's public face, for example <code>from .pricing import total</code> so users can write <code>shop.total</code>. Inside a package, <strong>relative imports</strong> refer to siblings: <code>from . import pricing</code>, <code>from ..utils import helper</code>. Packages can nest: <code>shop/payments/cards.py</code> is imported as <code>shop.payments.cards</code>.</p>
<h3>Public and private names</h3>
<p>Names starting with <code>_</code> are internal by convention and are skipped by <code>import *</code>. A module can list exactly what <code>import *</code> exports in <code>__all__ = ["total", "Cart"]</code>.</p>
<h3>Circular imports</h3>
<p>If <code>a.py</code> imports <code>b</code> and <code>b.py</code> imports <code>a</code>, one of them will see the other half-loaded, causing <code>ImportError</code> or <code>AttributeError</code>. Fix it by moving shared code into a third module, or importing inside the function that needs it.</p>
<h3>pip, completed</h3>
<p><code>python -m pip install pkg</code>, <code>pip install "pkg==2.1"</code>, <code>pip list</code>, <code>pip show pkg</code>, <code>pip uninstall pkg</code>, <code>pip install -U pkg</code> to upgrade, <code>pip freeze &gt; requirements.txt</code> and <code>pip install -r requirements.txt</code>. Using <code>python -m pip</code> guarantees pip installs into the same Python you're running.</p>`,
ex:R`import sys, math
from math import sqrt as root

print(root(81), math.floor(2.7))
print([p for p in sys.path][:3])
print("math" in sys.modules, len(sys.modules), "modules loaded")
print([n for n in dir(math) if not n.startswith("_")][:8])

import json as first
import json as second
print(first is second)        # imported once, cached in sys.modules`,
task:`<p>Build a real package on this page's file system, then import it:</p><ol><li>Using <code>pathlib</code>, create the folder <code>pkgs/shop</code> containing:<ul><li><code>pricing.py</code> defining <code>TAX = 0.0925</code>, <code>def total(prices): return round(sum(prices) * (1 + TAX), 2)</code>, and a private helper <code>def _cents(x): return round(x * 100)</code></li><li><code>__init__.py</code> that does <code>from .pricing import total</code> and sets <code>__all__ = ["total"]</code></li></ul></li><li>Add <code>pkgs</code> to <code>sys.path</code>, call <code>importlib.invalidate_caches()</code>, and import the package as <code>shop</code>.</li><li>Print <code>shop.total([10, 30])</code> (→ 43.7).</li></ol><p>The starter removes any old copy from <code>sys.modules</code> so re-running picks up your changes.</p>`,
st:R`import sys, importlib
from pathlib import Path

for name in [m for m in sys.modules if m == "shop" or m.startswith("shop.")]:
    del sys.modules[name]

`,
ck:R`import sys
shop = g.get("shop")
assert shop is not None and getattr(shop, "__name__", "") == "shop", "Import the package as shop"
assert hasattr(shop, "__path__"), "shop should be a package (a folder with __init__.py)"
assert shop.total([10, 30]) == 43.7, "shop.total([10, 30]) should be 43.7"
assert shop.__all__ == ["total"], "__init__.py should set __all__ = ['total']"
assert hasattr(shop, "pricing") and shop.pricing._cents(1.5) == 150 and shop.pricing.TAX == 0.0925, "pricing.py should define TAX, total and _cents"
assert "from .pricing import total" in open(shop.__file__).read(), "Use the relative import from .pricing import total in __init__.py"
assert out.strip().endswith("43.7"), "Print shop.total([10, 30])"`,
h:`base = Path("pkgs/shop"); base.mkdir(parents=True, exist_ok=True); (base / "pricing.py").write_text("TAX = 0.0925\n..."). Then sys.path.insert(0, str(Path("pkgs").resolve())); importlib.invalidate_caches(); import shop.`,
s:R`import sys, importlib
from pathlib import Path

for name in [m for m in sys.modules if m == "shop" or m.startswith("shop.")]:
    del sys.modules[name]

base = Path("pkgs/shop")
base.mkdir(parents=True, exist_ok=True)
(base / "pricing.py").write_text(
    "TAX = 0.0925\n\n"
    "def total(prices):\n"
    "    return round(sum(prices) * (1 + TAX), 2)\n\n"
    "def _cents(x):\n"
    "    return round(x * 100)\n"
)
(base / "__init__.py").write_text('from .pricing import total\n\n__all__ = ["total"]\n')

sys.path.insert(0, str(Path("pkgs").resolve()))
importlib.invalidate_caches()
import shop

print(shop.total([10, 30]))`,
mac:`<p>In a new folder, make <code>shop/__init__.py</code>, <code>shop/pricing.py</code> and <code>main.py</code> (which does <code>from shop import total</code>). Run <code>python3 main.py</code> and look inside the new <code>shop/__pycache__</code> folder. Then create a file called <code>random.py</code> next to main.py, add <code>import random; print(random.randint(1, 6))</code> to main.py and watch it break: that's shadowing. Delete random.py afterwards.</p>`}
);

MORE(3, {
predict:[
{c:'class A:\n    x = 1\na = A()\na.x = 2\nprint(A.x, a.x)',a:"1 2",o:["2 2","1 2","1 1"],why:"Assigning on the instance hides the class attribute only for that instance."},
{c:'class C:\n    def __init__(self):\n        self.__p = 1\nprint(list(vars(C()).keys()))',a:"['_C__p']",o:["['__p']","['_C__p']","[]"],why:"Double-underscore names are mangled with the class name."},
{c:'try:\n    {}["k"]\nexcept LookupError:\n    print("lookup")\nexcept KeyError:\n    print("key")',a:"lookup",o:["lookup","key","lookup\nkey"],why:"KeyError is a subclass of LookupError, and the first matching branch wins."},
{c:'e = ValueError("bad", 42)\nprint(e.args)',a:"('bad', 42)",o:["('bad', 42)","bad","['bad', 42]"],why:"args holds every argument the exception was created with."}
],
bugs:[
{c:'try:\n    int("x")\nexcept Exception:\n    print("general")\nexcept ValueError:\n    print("value")',o:"value",tip:"Order matters: put specific exceptions before general ones."}
]});
