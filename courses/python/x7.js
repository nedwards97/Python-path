ADD(7, "Names, objects and mutability",
{t:"Immutability by design",m:25,
b:`<p>An <strong>immutable</strong> object can never change after it's created. Experienced engineers reach for immutability deliberately, because it removes whole classes of bugs.</p>
<h3>Why immutability helps</h3>
<ul><li><strong>No surprise changes:</strong> pass an immutable object anywhere, and nothing can alter it behind your back (the aliasing bugs from the previous lesson disappear).</li><li><strong>Hashable:</strong> usable as dict keys and set members, and safe to cache.</li><li><strong>Thread-safe:</strong> several threads can read it at once with no locks.</li><li><strong>Easier reasoning:</strong> a value means the same thing everywhere in the program. To "change" it, you create a new one.</li></ul>
<h3>Python's immutable toolkit</h3>
<table>
<tr><td><code>int</code>, <code>float</code>, <code>str</code>, <code>bytes</code>, <code>tuple</code>, <code>frozenset</code></td><td>built-in immutable types; <code>frozenset</code> is a set that can be a dict key or live inside another set</td></tr>
<tr><td><code>types.MappingProxyType(d)</code></td><td>a <em>read-only view</em> of a dict: lookups work, assignment raises TypeError. The original dict can still change underneath, so keep it private.</td></tr>
<tr><td><code>@dataclass(frozen=True)</code>, <code>typing.NamedTuple</code></td><td>immutable records; <code>dataclasses.replace()</code> / <code>._replace()</code> make modified copies</td></tr>
<tr><td>a custom class with <code>__slots__</code> and a <code>__setattr__</code> that raises</td><td>full control</td></tr>
</table>
<h3>The shallow-immutability trap</h3>
<p>Immutability is only skin-deep: a tuple or frozen dataclass that <em>contains</em> a list still has a mutable list inside. <code>frozen.items.append(x)</code> works fine, and an object containing a list can't be hashed. Truly immutable data uses immutable parts all the way down: tuples instead of lists, frozensets instead of sets, read-only mappings instead of dicts.</p>
<h3>Immutable data and secure code</h3>
<p>Treat configuration, permissions and anything security-related as immutable after startup, so no other code path can quietly change them. The same instinct applies to <strong>dynamic code</strong>: never feed untrusted text into <code>eval</code>, <code>exec</code>, f-string-style templates or SQL. Use parsing (<code>ast</code> for maths, as in this level's first lesson), <code>string.Template</code> for user-written templates, and placeholders for SQL.</p>`,
ex:R`from types import MappingProxyType
from dataclasses import dataclass, field, replace, FrozenInstanceError
from typing import NamedTuple

tags = frozenset({"push", "legs"})
print({tags: "week 1"}, tags | {"pull"})

_settings = {"currency": "USD", "tax": 0.0925}
SETTINGS = MappingProxyType(_settings)
print(SETTINGS["tax"])
try:
    SETTINGS["tax"] = 0
except TypeError as e:
    print("read-only:", e)

class Lift(NamedTuple):
    name: str
    weight: float
squat = Lift("squat", 225)
print(squat._replace(weight=235), squat)

@dataclass(frozen=True)
class Plan:
    name: str
    days: list = field(default_factory=list)
p = Plan("PPL", ["push"])
try:
    p.name = "x"
except FrozenInstanceError:
    print("can't reassign fields")
p.days.append("pull")                    # ...but the list inside still changes!
print(p, replace(p, name="Upper/Lower"))
try:
    hash(p)
except TypeError as e:
    print("not hashable:", e)`,
task:`<ol><li>Write <code>deep_freeze(obj)</code>: return an immutable version of nested data: dicts → <code>MappingProxyType</code> of a new dict with frozen values; lists and tuples → tuples of frozen items; sets → frozensets of frozen items; other values unchanged.</li><li>Write a class <code>Money</code> that is immutable: <code>__slots__ = ("cents", "currency")</code>; <code>__init__</code> sets them using <code>object.__setattr__(self, ...)</code>; <code>__setattr__</code> and <code>__delattr__</code> raise <code>AttributeError</code>; <code>__eq__</code> and <code>__hash__</code> are based on (cents, currency); <code>__add__</code> returns a <em>new</em> Money (raise ValueError if the currencies differ); <code>__repr__</code> → <code>Money(1999, 'USD')</code>.</li></ol>`,
st:R`from types import MappingProxyType

def deep_freeze(obj):
    pass

class Money:
    pass
`,
ck:R`from types import MappingProxyType
df = g["deep_freeze"]; M = g["Money"]
f = df({"lifts": ["squat", {"sets": [5, 5]}], "tags": {"a"}, "n": 1})
assert isinstance(f, MappingProxyType) and f["lifts"][1]["sets"] == (5, 5) and f["tags"] == frozenset({"a"}) and f["n"] == 1, "deep_freeze result is wrong"
def _set_n(): f["n"] = 2
def _set_inner(): f["lifts"][1]["sets"] = 1
for attempt in (_set_n, _set_inner):
    try:
        attempt(); raise AssertionError("Frozen mappings must reject assignment")
    except TypeError: pass
assert isinstance(f["lifts"], tuple), "Lists should become tuples"
a, b = M(1999, "USD"), M(1, "USD")
c = a + b
assert repr(c) == "Money(2000, 'USD')" and repr(a) == "Money(1999, 'USD')", "+ should return a new Money and leave the originals alone"
assert a == M(1999, "USD") and len({a, M(1999, "USD")}) == 1, "Equal Money values should be equal and hash the same"
for attempt in (lambda: setattr(a, "cents", 5), lambda: delattr(a, "cents"), lambda: setattr(a, "extra", 1)):
    try:
        attempt(); raise AssertionError("Money must be immutable")
    except AttributeError: pass
try:
    a + M(1, "EUR"); raise AssertionError("Adding different currencies should raise ValueError")
except ValueError: pass`,
h:`deep_freeze: if isinstance(obj, dict): return MappingProxyType({k: deep_freeze(v) for k, v in obj.items()}). Money.__setattr__(self, name, value): raise AttributeError("Money is immutable"). In __init__, object.__setattr__(self, "cents", cents).`,
s:R`from types import MappingProxyType

def deep_freeze(obj):
    if isinstance(obj, dict):
        return MappingProxyType({k: deep_freeze(v) for k, v in obj.items()})
    if isinstance(obj, (list, tuple)):
        return tuple(deep_freeze(x) for x in obj)
    if isinstance(obj, (set, frozenset)):
        return frozenset(deep_freeze(x) for x in obj)
    return obj

class Money:
    __slots__ = ("cents", "currency")

    def __init__(self, cents, currency):
        object.__setattr__(self, "cents", cents)
        object.__setattr__(self, "currency", currency)

    def __setattr__(self, name, value):
        raise AttributeError("Money is immutable")

    def __delattr__(self, name):
        raise AttributeError("Money is immutable")

    def __eq__(self, other):
        return isinstance(other, Money) and (self.cents, self.currency) == (other.cents, other.currency)

    def __hash__(self):
        return hash((self.cents, self.currency))

    def __add__(self, other):
        if other.currency != self.currency:
            raise ValueError("currency mismatch")
        return Money(self.cents + other.cents, self.currency)

    def __repr__(self):
        return f"Money({self.cents}, {self.currency!r})"`}
);
