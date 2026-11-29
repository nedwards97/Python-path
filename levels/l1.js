LEVELS.push({n:1,title:"Core Python",
blurb:"Lists, tuples, dictionaries and sets, string tools, your own functions, errors, files and modules. After this level you can write genuinely useful programs.",
lessons:[
{t:"Lists: storing many things",m:15,
b:`<p>So far every variable held one value. A <strong>list</strong> holds many, in order, inside square brackets: <code>lifts = ["squat", "bench", "deadlift"]</code>.</p>
<h3>Positions (indexes)</h3>
<p>Every item has a position number called an <strong>index</strong>, and counting starts at <strong>0</strong>. So <code>lifts[0]</code> is "squat" and <code>lifts[2]</code> is "deadlift". Negative indexes count from the end: <code>lifts[-1]</code> is the last item, whatever the length.</p>
<h3>Slicing</h3>
<p><code>lifts[0:2]</code> gives a new list from index 0 up to, but not including, index 2. Leave a side blank to mean "from the start" or "to the end": <code>lifts[1:]</code>, <code>lifts[:2]</code>. A third number is a step: <code>nums[::2]</code> takes every other item, and <code>nums[::-1]</code> reverses.</p>
<h3>Changing a list</h3>
<p>Lists are <strong>mutable</strong>, which means you can change them after creating them:</p>
<ul><li><code>lifts.append("row")</code> adds to the end</li><li><code>lifts.insert(0, "warmup")</code> inserts at a position</li><li><code>lifts.remove("bench")</code> removes the first matching value</li><li><code>lifts.pop()</code> removes and <em>returns</em> the last item (<code>pop(0)</code> removes the first)</li><li><code>lifts[1] = "front squat"</code> replaces an item</li><li><code>"squat" in lifts</code> → <code>True</code> or <code>False</code></li><li><code>len(lifts)</code> → how many items</li></ul>
<p>Lists can hold any type, even a mix, and even other lists: <code>[[1, 2], [3, 4]]</code>.</p>`,
ex:R`lifts = ["squat", "bench", "deadlift"]
print(lifts[0], lifts[-1])
print(lifts[0:2])
lifts.append("row")
lifts.insert(0, "warmup")
print(lifts)
last = lifts.pop()
print("popped:", last, "->", lifts)
print("bench" in lifts, len(lifts))
nums = [10, 20, 30, 40, 50]
print(nums[::2], nums[::-1])`,
task:`<p>Start with the <code>week</code> list. Then:</p><ol><li>Append <code>"Sun"</code> to the end.</li><li>Replace <code>"Wed"</code> with <code>"Rest"</code> using its index (not by typing the whole list again).</li><li>Print a slice containing only the first three days.</li></ol><p>Expected output: <code>['Mon', 'Tue', 'Rest']</code>.</p>`,
st:R`week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
`,
ck:R`assert g["week"] == ["Mon","Tue","Rest","Thu","Fri","Sat","Sun"], "week should end up as Mon, Tue, Rest, Thu, Fri, Sat, Sun"
assert out.strip() == "['Mon', 'Tue', 'Rest']", "Print the slice of the first three days"
assert "append" in src, "Use append to add Sun"
assert "[2]" in src.replace(" ", ""), "Replace Wed using its index, week[2]"`,
h:`week.append("Sun"), then week[2] = "Rest", then print(week[:3]).`,
s:R`week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
week.append("Sun")
week[2] = "Rest"
print(week[:3])`},

{t:"Working with lists",m:15,
b:`<p>Python has a set of built-in tools that make lists powerful.</p>
<h3>Numbers in lists</h3>
<p><code>sum(nums)</code>, <code>min(nums)</code>, <code>max(nums)</code> and <code>len(nums)</code> do what they say. The average is <code>sum(nums) / len(nums)</code>.</p>
<h3>Sorting</h3>
<ul><li><code>nums.sort()</code> sorts the list <em>in place</em>: it changes the list and returns <code>None</code>.</li><li><code>sorted(nums)</code> returns a <em>new</em> sorted list and leaves the original alone.</li><li>Both accept <code>reverse=True</code>.</li></ul>
<p>A classic bug: <code>nums = nums.sort()</code> sets nums to <code>None</code>. Use one style or the other.</p>
<h3>Looping with positions</h3>
<p><code>for item in lst:</code> gives each item. When you also need the position, use <code>enumerate</code>: <code>for i, item in enumerate(lst, start=1):</code>.</p>
<h3>Strings ↔ lists</h3>
<p><code>"a,b,c".split(",")</code> → <code>['a', 'b', 'c']</code>. Going the other way, <code>", ".join(["a", "b"])</code> → <code>"a, b"</code>. With no argument, <code>split()</code> splits on any whitespace.</p>`,
ex:R`weights = [185, 205, 195, 225, 215]
print("total:", sum(weights), "best:", max(weights))
print("average:", sum(weights) / len(weights))
print(sorted(weights))
print(weights)            # unchanged
weights.sort(reverse=True)
print(weights)            # changed in place
for i, w in enumerate(weights, start=1):
    print(f"#{i}: {w}")
words = "squat bench row".split()
print(words, " | ".join(words))`,
task:`<p><code>scores</code> holds quiz results as one string. Write code that:</p><ol><li>Splits it into a list and converts each item to an int (a loop that builds a new list works).</li><li>Prints the highest score.</li><li>Prints the average rounded to 1 decimal place with <code>round(x, 1)</code>.</li></ol><p>Expected: <code>98</code> then <code>84.2</code>.</p>`,
st:R`scores = "88 72 98 79 84"
`,
ck:R`assert lines == ["98", "84.2"], "Expected 98 on the first line and 84.2 on the second"
assert "split" in src, "Split the string into a list first"
assert "print(98" not in src.replace(" ", "") and "84.2" not in src, "Calculate the answers with code"`,
h:`nums = [] then for s in scores.split(): nums.append(int(s)). Then max(nums), and round(sum(nums) / len(nums), 1).`,
s:R`scores = "88 72 98 79 84"
nums = []
for s in scores.split():
    nums.append(int(s))
print(max(nums))
print(round(sum(nums) / len(nums), 1))`},

{t:"Tuples and unpacking",m:12,
b:`<p>A <strong>tuple</strong> is like a list that can't be changed (it's <strong>immutable</strong>). It uses round brackets: <code>point = (3, 4)</code>. Use a tuple for a fixed group of values that belong together, like coordinates, an RGB colour, or a (name, price) pair.</p>
<p>Why would you want something that can't change? Safety: no other part of the program can accidentally modify it. Tuples can also be dictionary keys, which lists can't (you'll see why in the next lesson).</p>
<h3>Unpacking</h3>
<p>You can split a tuple (or list) into separate variables in one line: <code>x, y = point</code>. This lets you write some neat tricks:</p>
<ul><li>Swap two variables: <code>a, b = b, a</code></li><li>Loop over pairs: <code>for name, price in items:</code></li><li>Grab the first and the rest: <code>first, *rest = [1, 2, 3, 4]</code></li></ul>
<h3>zip</h3>
<p><code>zip(a, b)</code> pairs up two lists item by item: <code>zip(["a","b"], [1, 2])</code> gives <code>("a", 1)</code> then <code>("b", 2)</code>. It stops at the shorter list.</p>
<p>One quirk: a one-item tuple needs a trailing comma, <code>(5,)</code>, because <code>(5)</code> is just the number 5 in brackets.</p>`,
ex:R`point = (3, 4)
x, y = point
print(x, y)
a, b = 1, 2
a, b = b, a
print(a, b)
items = [("protein", 2.5), ("oats", 1.25)]
for name, price in items:
    print(f"{name}: ${"$"}{price}")
first, *rest = [10, 20, 30, 40]
print(first, rest)
for day, miles in zip(["Mon", "Tue", "Wed"], [3, 5, 2]):
    print(day, miles)`,
task:`<p>Use <code>zip</code> to pair <code>names</code> with <code>prices</code>, and print each pair as <code>name costs $price</code>. Then use unpacking to swap the values of <code>low</code> and <code>high</code> in one line, and print them.</p><p>Expected last line: <code>5 9</code>.</p>`,
st:R`names = ["shaker", "belt", "straps"]
prices = [12, 45, 18]
low, high = 9, 5
`,
ck:R`assert lines[:3] == ["shaker costs $12", "belt costs $45", "straps costs $18"], "First three lines should be like: shaker costs $12"
assert lines[-1] == "5 9", "Swap low and high, then print(low, high)"
assert "zip" in src, "Use zip"
assert "low, high = high, low" in src or "high, low = low, high" in src, "Swap in one line with unpacking"`,
h:`for name, price in zip(names, prices): print(f"{name} costs ${"$"}{price}"). Then low, high = high, low.`,
s:R`names = ["shaker", "belt", "straps"]
prices = [12, 45, 18]
low, high = 9, 5
for name, price in zip(names, prices):
    print(f"{name} costs ${"$"}{price}")
low, high = high, low
print(low, high)`},

{t:"Dictionaries: looking things up",m:18,
b:`<p>A <strong>dictionary</strong> (dict) stores <strong>key → value</strong> pairs, like a real dictionary maps a word to its meaning. You look things up by key instead of by position.</p>
<pre>macros = {"protein": 180, "carbs": 250, "fat": 70}</pre>
<ul><li><code>macros["protein"]</code> → 180. A missing key raises a <code>KeyError</code>.</li><li><code>macros.get("fiber")</code> → <code>None</code> instead of crashing; <code>macros.get("fiber", 0)</code> → 0, a default.</li><li><code>macros["fiber"] = 30</code> adds a key, or replaces its value if it already exists.</li><li><code>del macros["fat"]</code> removes a key; <code>macros.pop("fat")</code> removes it and returns the value.</li><li><code>"carbs" in macros</code> checks <em>keys</em>.</li></ul>
<h3>Looping</h3>
<p><code>for k in d:</code> loops over keys. <code>for k, v in d.items():</code> gives both, which is what you'll use most. <code>d.keys()</code> and <code>d.values()</code> give each side separately.</p>
<h3>Rules</h3>
<p>Keys must be unique and <strong>immutable</strong>: strings, numbers and tuples are fine, but lists aren't. Values can be anything, including lists and other dicts. Since Python 3.7, dicts remember insertion order.</p>
<h3>Nesting</h3>
<p>Real data is usually dicts inside lists inside dicts. <code>user["workouts"][0]["lift"]</code> reads left to right: the user's workouts, the first one, its lift.</p>`,
ex:R`macros = {"protein": 180, "carbs": 250, "fat": 70}
print(macros["protein"])
print(macros.get("fiber", 0))
macros["fiber"] = 30
macros["carbs"] = 230
for name, grams in macros.items():
    print(f"{name:>8}: {grams} g")
calories = macros["protein"] * 4 + macros["carbs"] * 4 + macros["fat"] * 9
print("calories:", calories)
user = {"name": "Nigel", "workouts": [{"lift": "squat", "top": 225}]}
print(user["workouts"][0]["lift"])`,
task:`<p>Build a dict called <code>stock</code> from the two lists (product → quantity) using a loop or <code>zip</code>. Then:</p><ol><li>Add 10 to the quantity of <code>"chargers"</code> (a delivery just came in).</li><li>Add a new product <code>"cases"</code> with quantity 25.</li><li>Print every product whose quantity is below 20, one per line, as <code>LOW: name (qty)</code>.</li></ol>`,
st:R`products = ["chargers", "earbuds", "screen guards", "cables"]
qty = [4, 30, 12, 50]
`,
ck:R`assert isinstance(g.get("stock"), dict), "Create a dict called stock"
assert g["stock"] == {"chargers": 14, "earbuds": 30, "screen guards": 12, "cables": 50, "cases": 25}, "stock should have chargers 14, earbuds 30, screen guards 12, cables 50, cases 25"
assert lines == ["LOW: chargers (14)", "LOW: screen guards (12)"], "Print only products under 20, like: LOW: chargers (14)"`,
h:`stock = dict(zip(products, qty)) builds it in one go. stock["chargers"] += 10. Then loop with .items() and an if.`,
s:R`products = ["chargers", "earbuds", "screen guards", "cables"]
qty = [4, 30, 12, 50]
stock = dict(zip(products, qty))
stock["chargers"] += 10
stock["cases"] = 25
for name, q in stock.items():
    if q < 20:
        print(f"LOW: {name} ({q})")`},

{t:"Sets and the counting pattern",m:14,
b:`<p>A <strong>set</strong> is an unordered collection with <strong>no duplicates</strong>: <code>{1, 2, 3}</code>. Make an empty one with <code>set()</code>, because <code>{}</code> is an empty dict.</p>
<ul><li><code>set(["a", "a", "b"])</code> → <code>{'a', 'b'}</code>, the fastest way to remove duplicates.</li><li><code>a | b</code> union (in either), <code>a &amp; b</code> intersection (in both), <code>a - b</code> difference (in a, not b).</li><li><code>x in s</code> is extremely fast, even with millions of items. A list has to check item by item; a set jumps straight to the answer. You'll learn why in Level 2.</li></ul>
<h3>The counting pattern</h3>
<p>Counting how often things appear is one of the most common jobs in programming. The manual pattern:</p>
<pre>counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1</pre>
<p>Python also ships a ready-made tool: <code>from collections import Counter</code>. <code>Counter(words)</code> does the same counting, and <code>.most_common(3)</code> gives the top three. Learn the manual pattern first so you understand what Counter does for you.</p>`,
ex:R`a = {"squat", "bench", "row"}
b = {"bench", "press", "row"}
print(sorted(a | b))
print(sorted(a & b))
print(sorted(a - b))
orders = ["latte", "mocha", "latte", "tea", "latte", "mocha"]
counts = {}
for o in orders:
    counts[o] = counts.get(o, 0) + 1
print(counts)
from collections import Counter
print(Counter(orders).most_common(2))`,
task:`<p>Using <code>log</code> (each entry is a customer ID from a day of orders):</p><ol><li>Print how many <em>unique</em> customers there were.</li><li>Build a dict <code>visits</code> counting each customer's orders <strong>using the manual .get() pattern</strong>, not Counter.</li><li>Print the IDs of customers who ordered more than once, sorted, as a list.</li></ol><p>Expected: <code>5</code> then <code>['A12', 'C7']</code>.</p>`,
st:R`log = ["A12", "B3", "A12", "C7", "D9", "C7", "E1", "A12"]
`,
ck:R`assert lines == ["5", "['A12', 'C7']"], "Expected 5 then ['A12', 'C7']"
assert g.get("visits") == {"A12": 3, "B3": 1, "C7": 2, "D9": 1, "E1": 1}, "visits should count each ID"
assert ".get(" in src and "Counter" not in src, "Use the manual .get() counting pattern"`,
h:`len(set(log)). Then the counting loop. Then sorted([k for k ... ]) or a loop that appends IDs with count > 1.`,
s:R`log = ["A12", "B3", "A12", "C7", "D9", "C7", "E1", "A12"]
print(len(set(log)))
visits = {}
for cid in log:
    visits[cid] = visits.get(cid, 0) + 1
repeat = []
for cid, n in visits.items():
    if n > 1:
        repeat.append(cid)
print(sorted(repeat))`},

{t:"String methods",m:15,
b:`<p>Strings come with dozens of built-in <strong>methods</strong>: functions attached to the value, called with a dot. Strings are <strong>immutable</strong>, so methods never change the original. They return a new string, and you must store it: <code>name = name.strip()</code>.</p>
<table>
<tr><td><code>s.lower()</code> / <code>s.upper()</code> / <code>s.title()</code></td><td>change case</td></tr>
<tr><td><code>s.strip()</code></td><td>remove spaces (and newlines) from both ends; <code>lstrip</code>/<code>rstrip</code> for one side</td></tr>
<tr><td><code>s.replace("a", "b")</code></td><td>replace every match</td></tr>
<tr><td><code>s.split(",")</code> / <code>",".join(lst)</code></td><td>to a list and back</td></tr>
<tr><td><code>s.startswith("x")</code> / <code>s.endswith(".py")</code></td><td>True / False</td></tr>
<tr><td><code>s.find("x")</code></td><td>index of first match, or -1</td></tr>
<tr><td><code>s.count("x")</code></td><td>how many times it appears</td></tr>
<tr><td><code>s.isdigit()</code> / <code>s.isalpha()</code></td><td>only digits? only letters?</td></tr>
</table>
<p>Strings also index and slice exactly like lists: <code>"Python"[0]</code> → "P", <code>"Python"[-3:]</code> → "hon".</p>
<p>Methods can be <strong>chained</strong>: <code>"  HeLLo ".strip().lower()</code> → "hello". Each one runs on the result of the one before.</p>
<h3>f-string formatting</h3>
<p>Inside the braces, a colon adds formatting: <code>{price:.2f}</code> shows 2 decimals, <code>{n:,}</code> adds thousands separators, <code>{name:&gt;10}</code> right-aligns in 10 characters, and <code>{pct:.0%}</code> shows a percentage.</p>`,
ex:R`raw = "   nigel ROMERO  "
clean = raw.strip().title()
print(f"[{clean}]")
email = "Shift.Lead@Store.com"
print(email.lower(), email.endswith(".com"), email.find("@"))
sku = "SKU-0042-BLK"
parts = sku.split("-")
print(parts, parts[1].isdigit())
print("Python"[-3:], "banana".count("a"))
price, units, rate = 1234.5, 1500000, 0.237
print(f"${"$"}{price:,.2f} | {units:,} | {rate:.0%} | {'right':>10}|")`,
task:`<p><code>raw_names</code> holds messy customer names typed at the register. Build a list <code>clean</code> where each name is stripped of spaces and in Title Case, skipping any empty entries. Then print the names joined with <code>", "</code>.</p><p>Expected: <code>Ana Ruiz, Ben Cho, Dee Park</code></p>`,
st:R`raw_names = ["  ana ruiz", "BEN CHO  ", "   ", "dee park"]
`,
ck:R`assert g.get("clean") == ["Ana Ruiz", "Ben Cho", "Dee Park"], "clean should be ['Ana Ruiz', 'Ben Cho', 'Dee Park']"
assert out.strip() == "Ana Ruiz, Ben Cho, Dee Park", "Print the names joined with comma-space"
assert "join" in src, "Use join to combine them"`,
h:`Loop: n = name.strip(); if n: clean.append(n.title()). An empty string counts as False in an if.`,
s:R`raw_names = ["  ana ruiz", "BEN CHO  ", "   ", "dee park"]
clean = []
for name in raw_names:
    n = name.strip()
    if n:
        clean.append(n.title())
print(", ".join(clean))`},

{t:"Functions: writing your own",m:20,
b:`<p>A <strong>function</strong> is a named, reusable block of code. You've used many (<code>print</code>, <code>len</code>, <code>sorted</code>); now you'll write your own. Functions are the single most important tool for organising programs.</p>
<pre>def volume(weight, reps, sets):
    return weight * reps * sets</pre>
<ul><li><code>def</code> starts the definition, followed by the name and <strong>parameters</strong> in brackets, then a colon.</li><li>The indented body runs only when the function is <strong>called</strong>: <code>volume(225, 5, 3)</code>. The values you pass are called <strong>arguments</strong>.</li><li><code>return</code> sends a value back to whoever called it and ends the function immediately. With no return, a function gives back <code>None</code>.</li></ul>
<h3>print vs return</h3>
<p>This is the most important beginner distinction. <code>print</code> shows something on screen for a human. <code>return</code> hands a value back to the program so it can keep using it: store it, add it, pass it to another function. Functions should usually <em>return</em>, and let the caller decide whether to print.</p>
<h3>Flexible parameters</h3>
<ul><li><strong>Defaults:</strong> <code>def volume(weight, reps, sets=3):</code> means sets is optional.</li><li><strong>Keyword arguments:</strong> <code>volume(reps=5, weight=225)</code> names each argument, so order doesn't matter and the call reads clearly.</li></ul>
<h3>Docstrings</h3>
<p>A string on the first line of the body documents what the function does. <code>help(volume)</code> shows it, and editors show it as you type.</p>
<p>Good functions do <strong>one job</strong>, have a name that's a verb describing that job, and are short enough to read in one glance.</p>`,
ex:R`def volume(weight, reps, sets=3):
    """Return total training volume for one exercise."""
    return weight * reps * sets

print(volume(225, 5))
print(volume(135, 10, 4))
print(volume(reps=8, weight=185))
total = volume(225, 5) + volume(135, 10)
print("total:", total)

def greet(name):
    print(f"Hi {name}")   # prints, returns None

result = greet("Nigel")
print(result)`,
task:`<p>Write a function <code>price_after_discount(price, percent=10)</code> that <strong>returns</strong> the price after the discount, rounded to 2 decimals. Then write <code>is_free_shipping(total)</code> that returns <code>True</code> when the total is 50 or more.</p><p>Test them with a few prints of your own. The checker calls your functions directly with its own values.</p>`,
st:R`def price_after_discount(price, percent=10):
    # your code
    pass

def is_free_shipping(total):
    pass
`,
ck:R`f = g.get("price_after_discount"); s = g.get("is_free_shipping")
assert callable(f) and callable(s), "Define both functions"
assert f(100) == 90, "price_after_discount(100) should return 90 (10% off by default)"
assert f(80, 25) == 60, "price_after_discount(80, 25) should return 60"
assert f(19.99, 15) == 16.99, "price_after_discount(19.99, 15) should return 16.99 (round to 2 decimals)"
assert s(50) is True and s(49.99) is False and s(120) is True, "is_free_shipping should return True for 50 or more"
assert "return" in src, "Use return, not print"`,
h:`return round(price * (1 - percent / 100), 2). For shipping: return total >= 50 (a comparison already is True or False).`,
s:R`def price_after_discount(price, percent=10):
    """Return price with percent taken off, rounded to cents."""
    return round(price * (1 - percent / 100), 2)

def is_free_shipping(total):
    return total >= 50

print(price_after_discount(100), is_free_shipping(price_after_discount(55)))`},

{t:"Scope and better functions",m:18,
b:`<h3>Scope: where names live</h3>
<p>Variables created inside a function are <strong>local</strong>: they exist only while the function runs and are invisible outside it. Variables created at the top level are <strong>global</strong>. A function can <em>read</em> globals, but assigning to a name inside a function creates a new local, unless you declare <code>global name</code>, which you should almost never do. Pass values in as arguments and return results out. That way each function is self-contained and testable.</p>
<p>Python looks names up in this order, called <strong>LEGB</strong>: Local → Enclosing function → Global → Built-in.</p>
<h3>Pure functions</h3>
<p>A <strong>pure</strong> function's output depends only on its inputs, and it changes nothing outside itself. Pure functions are easy to test, reuse and reason about. Aim for them by default.</p>
<h3>Returning several values</h3>
<p><code>return low, high</code> actually returns a tuple, which the caller can unpack: <code>lo, hi = min_max(nums)</code>.</p>
<h3>*args and **kwargs</h3>
<ul><li><code>def total(*nums):</code> accepts any number of positional arguments, collected into a tuple.</li><li><code>def tag(**info):</code> accepts any keyword arguments, collected into a dict.</li><li>The reverse works at call sites too: <code>f(*my_list)</code> spreads a list into arguments, and <code>f(**my_dict)</code> spreads a dict into keyword arguments.</li></ul>
<h3>Functions are values</h3>
<p>A function can be stored in a variable, put in a list, or passed into another function: <code>sorted(words, key=len)</code> passes the <code>len</code> function itself (no brackets) so sorted can call it on each item. This idea powers much of advanced Python.</p>`,
ex:R`count = 0
def bump():
    count = 99        # a NEW local, the global is untouched
    return count
print(bump(), count)

def min_max(nums):
    return min(nums), max(nums)
lo, hi = min_max([4, 9, 1, 7])
print(lo, hi)

def total(*nums):
    return sum(nums)
print(total(1, 2, 3), total(*[10, 20]))

def describe(**info):
    for k, v in info.items():
        print(f"{k} = {v}")
describe(lift="squat", top=225)

print(sorted(["kiwi", "fig", "banana"], key=len))`,
task:`<p>Write <code>stats(*nums)</code> that returns three values: the smallest, the largest, and the average rounded to 1 decimal. Then write <code>apply_all(func, items)</code> that returns a new list with <code>func</code> applied to every item.</p><p>Example: <code>stats(3, 9, 6)</code> → <code>(3, 9, 6.0)</code>, and <code>apply_all(len, ["a", "abc"])</code> → <code>[1, 3]</code>.</p>`,
st:``,
ck:R`st = g.get("stats"); ap = g.get("apply_all")
assert callable(st), "Define stats"
assert st(3, 9, 6) == (3, 9, 6.0), "stats(3, 9, 6) should return (3, 9, 6.0)"
assert st(1, 2) == (1, 2, 1.5), "stats(1, 2) should return (1, 2, 1.5)"
assert callable(ap), "Define apply_all"
assert ap(len, ["a", "abc"]) == [1, 3], "apply_all(len, ['a','abc']) should be [1, 3]"
assert ap(str.upper, ["x"]) == ["X"], "apply_all should work with any function"`,
h:`def stats(*nums): return min(nums), max(nums), round(sum(nums)/len(nums), 1). apply_all: build a list with result.append(func(item)).`,
s:R`def stats(*nums):
    return min(nums), max(nums), round(sum(nums) / len(nums), 1)

def apply_all(func, items):
    result = []
    for item in items:
        result.append(func(item))
    return result

print(stats(3, 9, 6), apply_all(len, ["a", "abc"]))`},

{t:"Errors and exceptions",m:18,
b:`<p>When something goes wrong at runtime, Python <strong>raises an exception</strong>. Unhandled, it stops the program. With <code>try/except</code>, you catch it and decide what happens instead.</p>
<pre>try:
    qty = int(text)
except ValueError:
    qty = 0
else:
    print("converted fine")   # only if no exception
finally:
    print("always runs")      # cleanup, no matter what</pre>
<h3>Rules for good error handling</h3>
<ul><li><strong>Catch specific exceptions.</strong> <code>except ValueError:</code>, never a bare <code>except:</code>, which also swallows typos and bugs you need to see.</li><li><strong>Keep the try block small</strong>, around just the line that can fail.</li><li><code>except (KeyError, IndexError) as e:</code> catches several types and gives you the exception object, so <code>str(e)</code> is the message.</li><li>Only catch what you can actually handle. Otherwise let it crash loudly; that's a feature.</li></ul>
<h3>Raising your own</h3>
<p><code>raise ValueError("quantity can't be negative")</code> stops bad data at the door. Raise early when a function gets input it can't work with, rather than returning a wrong answer quietly.</p>
<h3>The common built-in exceptions</h3>
<p><code>ValueError</code> (right type, bad value), <code>TypeError</code> (wrong type), <code>KeyError</code>, <code>IndexError</code>, <code>ZeroDivisionError</code>, <code>FileNotFoundError</code>, <code>AttributeError</code>, <code>NameError</code>. They're arranged in a family tree: all of these inherit from <code>Exception</code>.</p>
<h3>EAFP vs LBYL</h3>
<p>Python style prefers "Easier to Ask Forgiveness than Permission": try the operation and handle failure, rather than checking every condition first ("Look Before You Leap"). Both are valid; EAFP is often cleaner and avoids race conditions.</p>`,
ex:R`def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(safe_divide(10, 2), safe_divide(1, 0))

for text in ["12", "abc", "7"]:
    try:
        n = int(text)
    except ValueError as e:
        print("skip:", e)
    else:
        print("ok:", n)

def set_qty(q):
    if q < 0:
        raise ValueError("quantity can't be negative")
    return q

try:
    set_qty(-3)
except ValueError as e:
    print("caught:", e)`,
task:`<p>Write <code>parse_qty(text)</code>:</p><ul><li>Returns the text as an int (it may have spaces around it).</li><li>Returns <code>0</code> if the text isn't a valid whole number.</li><li><strong>Raises</strong> <code>ValueError("negative")</code> if the number is below zero. Careful: don't let your own except swallow that one.</li></ul>`,
st:R`def parse_qty(text):
    pass
`,
ck:R`f = g.get("parse_qty")
assert callable(f), "Define parse_qty"
assert f(" 12 ") == 12, "parse_qty(' 12 ') should return 12"
assert f("abc") == 0 and f("") == 0 and f("3.5") == 0, "Invalid text should return 0"
try:
    f("-4")
    raise AssertionError("parse_qty('-4') should raise ValueError")
except ValueError:
    pass
assert "except:" not in src.replace(" ", ""), "Catch a specific exception, not a bare except"`,
h:`Do the int() conversion inside try/except ValueError (return 0 there). After the try block, check if n < 0 and raise.`,
s:R`def parse_qty(text):
    try:
        n = int(text.strip())
    except ValueError:
        return 0
    if n < 0:
        raise ValueError("negative")
    return n`},

{t:"Files: reading and writing",m:18,
b:`<p>Programs become truly useful when they save data and read it back. Python opens files with <code>open(path, mode)</code>, and you should always use it inside a <code>with</code> block, which closes the file automatically, even if an error happens.</p>
<pre>with open("log.txt", "w") as f:
    f.write("squat 225\\n")</pre>
<h3>Modes</h3>
<table><tr><td><code>"r"</code></td><td>read (the default). Error if the file doesn't exist.</td></tr><tr><td><code>"w"</code></td><td>write. Creates the file, or <strong>erases</strong> an existing one.</td></tr><tr><td><code>"a"</code></td><td>append to the end.</td></tr><tr><td><code>"x"</code></td><td>create only; error if it already exists.</td></tr><tr><td><code>"b"</code> added</td><td>binary, for images and other non-text files: <code>"rb"</code>, <code>"wb"</code>.</td></tr></table>
<h3>Reading</h3>
<ul><li><code>f.read()</code> gives the whole file as one string.</li><li><code>for line in f:</code> reads one line at a time. This is the memory-efficient way for big files.</li><li>Each line ends with <code>"\\n"</code> (a newline character). <code>line.strip()</code> removes it.</li></ul>
<h3>Paths and encodings</h3>
<p>Pass <code>encoding="utf-8"</code> when working with text so emoji and accented letters behave the same on every computer. For building paths, the modern tool is <code>pathlib.Path</code> (covered in Level 4).</p>
<p>This page has a small pretend file system, so file code really works here. Files vanish when you reload.</p>`,
ex:R`with open("log.txt", "w", encoding="utf-8") as f:
    f.write("squat,225\n")
    f.write("bench,155\n")

with open("log.txt", "a", encoding="utf-8") as f:
    f.write("row,135\n")

with open("log.txt", encoding="utf-8") as f:
    for line in f:
        lift, weight = line.strip().split(",")
        print(f"{lift}: {int(weight)} lb")

with open("log.txt") as f:
    print(repr(f.read()))`,
task:`<p>Write the <code>sales</code> list to a file called <code>sales.txt</code>, one number per line. Then, in a <strong>separate</strong> <code>with</code> block, read the file back, add up the numbers, and print <code>Total: 412.75</code>.</p>`,
st:R`sales = [120.5, 89.25, 203.0]
`,
ck:R`import os
assert os.path.exists("sales.txt"), "Create sales.txt"
assert open("sales.txt").read().split() == ["120.5", "89.25", "203.0"], "sales.txt should have one number per line"
assert out.strip().endswith("Total: 412.75"), "Print Total: 412.75"
assert src.count("open(") >= 2, "Write and then read in separate with blocks"`,
h:`Write: for s in sales: f.write(f"{s}\\n"). Read: total += float(line) for each line.`,
s:R`sales = [120.5, 89.25, 203.0]
with open("sales.txt", "w", encoding="utf-8") as f:
    for s in sales:
        f.write(f"{s}\n")

total = 0
with open("sales.txt", encoding="utf-8") as f:
    for line in f:
        total += float(line)
print(f"Total: {total}")`},

{t:"Modules and the standard library",m:16,
b:`<p>A <strong>module</strong> is a Python file full of code you can reuse. Python ships with a huge collection called the <strong>standard library</strong>: "batteries included". Before writing something yourself, check whether it exists already.</p>
<h3>Importing</h3>
<ul><li><code>import math</code> then <code>math.sqrt(16)</code></li><li><code>from math import sqrt, pi</code> then <code>sqrt(16)</code></li><li><code>import datetime as dt</code> gives a shorter alias</li><li>Avoid <code>from x import *</code>, which dumps every name in and hides where things came from.</li></ul>
<h3>Modules worth knowing now</h3>
<table><tr><td><code>math</code></td><td><code>sqrt</code>, <code>ceil</code> (round up), <code>floor</code> (round down), <code>trunc</code> (chop toward zero: <code>trunc(-2.7)</code> is −2 while <code>floor(-2.7)</code> is −3), <code>pi</code>, <code>log</code>, <code>isclose</code></td></tr><tr><td><code>random</code></td><td><code>random()</code> (a float from 0 up to 1), <code>randint(a, b)</code> (both ends included), <code>choice(seq)</code>, <code>sample(seq, k)</code> (k <em>different</em> items), <code>shuffle(lst)</code>. <code>random.seed(1)</code> makes results repeatable. (For passwords and tokens, use <code>secrets</code> instead; see Level 6.)</td></tr><tr><td><code>datetime</code></td><td>dates and times (Level 4 goes deep)</td></tr><tr><td><code>collections</code></td><td>Counter, defaultdict, deque</td></tr><tr><td><code>statistics</code></td><td>mean, median, stdev</td></tr><tr><td><code>json</code>, <code>csv</code></td><td>data formats (Level 4)</td></tr><tr><td><code>os</code>, <code>pathlib</code>, <code>sys</code></td><td>files, folders and the system</td></tr></table>
<h3>Your own modules</h3>
<p>Any <code>.py</code> file is a module. If <code>helpers.py</code> sits beside <code>main.py</code>, then <code>import helpers</code> works. A folder of modules with an <code>__init__.py</code> is a <strong>package</strong>.</p>
<h3>if __name__ == "__main__":</h3>
<p>When a file runs directly, its <code>__name__</code> is <code>"__main__"</code>. When it's imported, <code>__name__</code> is the module name. So code under this <code>if</code> runs only when you execute the file, not when someone imports it. Put your "run the program" code there.</p>
<p><code>dir(math)</code> lists everything in a module and <code>help(math.ceil)</code> explains one item. Exploring like this is how professionals learn new libraries.</p>`,
ex:R`import math
import random
from statistics import mean, median

print(math.sqrt(144), math.ceil(4.1), round(math.pi, 4))
random.seed(42)
print(random.randint(1, 6), random.choice(["squat", "bench", "deadlift"]))
times = [31.2, 29.8, 30.5, 33.0]
print(mean(times), median(times))
print([name for name in dir(math) if name.startswith("c")])
print(__name__)`,
task:`<p>Write <code>boxes_needed(items, per_box)</code> that returns how many boxes are needed to ship <code>items</code> when each box holds <code>per_box</code>. Use <code>math.ceil</code> (any leftover needs a whole box). Then write <code>roll_dice(n, seed)</code> that seeds <code>random</code> with <code>seed</code> and returns a list of <code>n</code> rolls from 1 to 6 using <code>random.randint</code>.</p>`,
st:``,
ck:R`import random as _r
b = g.get("boxes_needed"); d = g.get("roll_dice")
assert callable(b) and b(10, 4) == 3 and b(8, 4) == 2 and b(1, 12) == 1, "boxes_needed(10, 4) should be 3, boxes_needed(8, 4) should be 2"
assert "ceil" in src, "Use math.ceil"
assert callable(d), "Define roll_dice"
_r.seed(7); want = [_r.randint(1, 6) for _ in range(5)]
assert d(5, 7) == want, "roll_dice(5, 7) should seed with 7 then roll 5 times with randint(1, 6)"`,
h:`import math, random at the top. boxes: return math.ceil(items / per_box). dice: random.seed(seed), then append random.randint(1, 6) n times.`,
s:R`import math
import random

def boxes_needed(items, per_box):
    return math.ceil(items / per_box)

def roll_dice(n, seed):
    random.seed(seed)
    rolls = []
    for _ in range(n):
        rolls.append(random.randint(1, 6))
    return rolls

if __name__ == "__main__":
    print(boxes_needed(10, 4), roll_dice(3, 1))`,
mac:`<p>Make two files in your <code>python-path</code> folder: <code>shipping.py</code> holding <code>boxes_needed</code>, and <code>main.py</code> that does <code>from shipping import boxes_needed</code> and prints a result. Add a print under <code>if __name__ == "__main__":</code> in shipping.py and notice it runs with <code>python3 shipping.py</code> but not with <code>python3 main.py</code>.</p>`},

{t:"Level project: workout log analyzer",m:35,project:true,
b:`<p>This project brings together lists, dicts, string methods, functions, error handling and files: the core toolkit of every Python program.</p>
<p>You'll write a small library of functions that turns raw workout log lines into a summary. Building it as separate functions, each doing one job, is how real software is organised.</p>
<h3>The data</h3>
<p>Each line looks like <code>squat,225,5</code> (lift, weight, reps). Real data is messy, so some lines have extra spaces, mixed capitals, or are broken entirely and must be skipped.</p>`,
task:`<p>Write these three functions:</p>
<ol>
<li><code>parse_line(line)</code> returns a dict <code>{"lift": "squat", "weight": 225, "reps": 5}</code>. The lift is stripped and lowercase; weight and reps are ints. If the line is malformed (wrong number of parts, or numbers that aren't numbers), return <code>None</code>.</li>
<li><code>summarize(lines)</code> parses every line, skips the <code>None</code>s, and returns a dict mapping each lift to its total volume (weight × reps, added up across sets).</li>
<li><code>top_lift(summary)</code> returns the name of the lift with the highest volume (or <code>None</code> for an empty dict).</li>
</ol>`,
st:R`log = [
    "squat,225,5", " Squat , 225 , 5", "bench,155,8",
    "bench,155,7", "deadlift,315,3", "oops", "row,abc,10",
]

def parse_line(line):
    pass

def summarize(lines):
    pass

def top_lift(summary):
    pass

print(summarize(log))
print(top_lift(summarize(log)))
`,
ck:R`p = g["parse_line"]; s = g["summarize"]; t = g["top_lift"]
assert p("squat,225,5") == {"lift": "squat", "weight": 225, "reps": 5}, "parse_line('squat,225,5') should give the dict"
assert p(" Squat , 225 , 5") == {"lift": "squat", "weight": 225, "reps": 5}, "parse_line should strip spaces and lowercase the lift"
assert p("oops") is None and p("row,abc,10") is None and p("a,1,2,3") is None, "Malformed lines should return None"
log = g["log"]
assert s(log) == {"squat": 2250, "bench": 2325, "deadlift": 945}, "summarize(log) should be {'squat': 2250, 'bench': 2325, 'deadlift': 945}"
assert t(s(log)) == "bench" and t({}) is None, "top_lift should return 'bench' here, and None for {}"`,
h:`parse_line: parts = line.split(","); if len(parts) != 3 return None; then try int() inside try/except ValueError. top_lift: max(summary, key=summary.get) — guard empty first.`,
s:R`log = [
    "squat,225,5", " Squat , 225 , 5", "bench,155,8",
    "bench,155,7", "deadlift,315,3", "oops", "row,abc,10",
]

def parse_line(line):
    parts = line.split(",")
    if len(parts) != 3:
        return None
    lift, weight, reps = (p.strip() for p in parts)
    try:
        return {"lift": lift.lower(), "weight": int(weight), "reps": int(reps)}
    except ValueError:
        return None

def summarize(lines):
    totals = {}
    for line in lines:
        entry = parse_line(line)
        if entry is None:
            continue
        vol = entry["weight"] * entry["reps"]
        totals[entry["lift"]] = totals.get(entry["lift"], 0) + vol
    return totals

def top_lift(summary):
    if not summary:
        return None
    return max(summary, key=summary.get)

print(summarize(log))
print(top_lift(summarize(log)))`,
mac:`<p>On your Mac, save real log lines in <code>log.txt</code>, then make the program read that file, print the summary sorted by volume, and <strong>append</strong> a dated summary line to <code>history.txt</code> each time it runs (<code>from datetime import date</code>, <code>date.today()</code>).</p>`}
],
predict:[
{c:'x = [1, 2, 3]\nprint(x[-1])',a:"3",o:["1","3","Error"],why:"-1 is the last item."},
{c:'x = [10, 20, 30, 40]\nprint(x[1:3])',a:"[20, 30]",o:["[10, 20, 30]","[20, 30]","[20, 30, 40]"],why:"Slices stop before the end index."},
{c:'nums = [3, 1, 2]\nresult = nums.sort()\nprint(result)',a:"None",o:["[1, 2, 3]","None","[3, 1, 2]"],why:".sort() changes the list in place and returns None."},
{c:'d = {"a": 1}\nd["a"] = 5\nprint(d)',a:"{'a': 5}",o:["{'a': 1}","{'a': 5}","{'a': 1, 'a': 5}"],why:"Keys are unique, so assigning replaces the value."},
{c:'d = {"a": 1}\nprint(d.get("b", 0))',a:"0",o:["None","0","KeyError"],why:".get returns the default for a missing key."},
{c:'print(len({1, 1, 2, 2, 3}))',a:"3",o:["5","3","2"],why:"Sets drop duplicates."},
{c:'s = "hello"\ns.upper()\nprint(s)',a:"hello",o:["HELLO","hello","Hello"],why:"Strings are immutable; the result of upper() wasn't stored."},
{c:'def f(x):\n    x * 2\nprint(f(4))',a:"None",o:["8","None","4"],why:"There's no return, so the function returns None."},
{c:'a, b = 1, 2\na, b = b, a\nprint(a, b)',a:"2 1",o:["1 2","2 1","2 2"],why:"Tuple unpacking swaps both at once."},
{c:'print("-".join(["a", "b", "c"]))',a:"a-b-c",o:["abc","a-b-c","-a-b-c"],why:"join puts the separator between items."},
{c:'def f(a, b=2):\n    return a + b\nprint(f(1), f(1, 5))',a:"3 6",o:["3 6","3 3","Error"],why:"b defaults to 2 unless given."},
{c:'try:\n    int("x")\nexcept ValueError:\n    print("bad")\nelse:\n    print("good")',a:"bad",o:["good","bad","bad\ngood"],why:"else runs only when no exception happened."},
{c:'x = 5\ndef f():\n    x = 1\nf()\nprint(x)',a:"5",o:["1","5","Error"],why:"Assigning inside a function makes a local; the global is untouched."},
{c:'print(list(zip([1, 2, 3], "ab")))',a:"[(1, 'a'), (2, 'b')]",o:["[(1, 'a'), (2, 'b')]","[(1, 'a'), (2, 'b'), (3, None)]","Error"],why:"zip stops at the shorter one."},
{c:'print({1, 2} & {2, 3})',a:"{2}",o:["{1, 2, 3}","{2}","{1, 3}"],why:"& is intersection: items in both."}
],
bugs:[
{c:'lifts = ["squat", "bench"]\nprint(lifts[2])',o:"bench",tip:"Indexes start at 0. Or use -1."},
{c:'d = {"protein": 180}\nprint(d["Protein"])',o:"180",tip:"Dict keys are case-sensitive."},
{c:'def double(x):\n    print(x * 2)\nresult = double(5) + 1\nprint(result)',o:"10\n11",tip:"The function prints but should also hand the value back."},
{c:'nums = [3, 1, 2]\nnums = nums.sort()\nprint(nums)',o:"[1, 2, 3]",tip:".sort() returns None. Don't reassign, or use sorted()."},
{c:'name = "  nigel "\nname.strip().title()\nprint(name)',o:"Nigel",tip:"String methods return a new string. Store it."},
{c:'counts = {}\nfor w in ["a", "b", "a"]:\n    counts[w] = counts[w] + 1\nprint(counts)',o:"{'a': 2, 'b': 1}",tip:"The first time a word appears, it isn't in the dict yet. .get(w, 0) helps."}
]});
