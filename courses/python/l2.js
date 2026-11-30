LEVELS.push({n:2,title:"Thinking like a programmer",
blurb:"Breaking problems down, comprehensions, searching and sorting, Big-O speed, recursion, debugging, core data structures and classic problem patterns. This is the level that turns syntax into skill.",
lessons:[
{t:"How to solve any problem",m:18,
b:`<p>Knowing syntax isn't the hard part of programming. The hard part is turning a vague problem into exact steps. Professionals follow a process, and it works for a homework exercise or a whole app:</p>
<ol>
<li><strong>Understand it.</strong> Restate the problem in your own words. What goes in? What should come out? What's the type of each?</li>
<li><strong>Work examples by hand.</strong> Write 3 to 5 input → output pairs, including the weird ones: empty input, a single item, negatives, duplicates, huge values. These <em>edge cases</em> are where bugs live.</li>
<li><strong>Break it down.</strong> Split the problem into smaller steps until each one is obvious. If a step isn't obvious, split it again.</li>
<li><strong>Write pseudocode.</strong> Plain-English steps that look a bit like code. No syntax pressure.</li>
<li><strong>Code it, one step at a time,</strong> running as you go. Don't write 50 lines and then test.</li>
<li><strong>Test against your examples,</strong> especially the edge cases.</li>
<li><strong>Refactor.</strong> Now that it works, make it clear: better names, smaller functions, less repetition.</li>
</ol>
<h3>Worked example: FizzBuzz</h3>
<p>The classic interview warm-up: for numbers 1 to n, say "Fizz" for multiples of 3, "Buzz" for multiples of 5, "FizzBuzz" for both, otherwise the number. Step 2 catches the trap: 15 is a multiple of 3 <em>and</em> 5, so the "both" check has to come first or 15 would wrongly become "Fizz".</p>
<p>When you're stuck, the problem usually isn't Python. It's that a step isn't clear yet. Go back to examples and pseudocode.</p>`,
ex:R`# Pseudocode:
#   for each number from 1 to n:
#       if divisible by both 3 and 5 -> "FizzBuzz"   (check FIRST)
#       elif divisible by 3 -> "Fizz"
#       elif divisible by 5 -> "Buzz"
#       else -> the number as text
def fizzbuzz(n):
    out = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            out.append("FizzBuzz")
        elif i % 3 == 0:
            out.append("Fizz")
        elif i % 5 == 0:
            out.append("Buzz")
        else:
            out.append(str(i))
    return out

print(fizzbuzz(15))
print(fizzbuzz(0))   # edge case: empty`,
task:`<p>Write <code>change_due(paid, cost)</code> for a register. It returns a dict of how many of each bill/coin to give back, using the <strong>fewest pieces</strong>, from these denominations in cents: 2000, 1000, 500, 100, 25, 10, 5, 1. Only include denominations actually used.</p><p>Work in <strong>cents</strong> to avoid decimal problems: <code>round((paid - cost) * 100)</code>. If paid is less than cost, raise <code>ValueError</code>.</p><p>Example: <code>change_due(20, 13.59)</code> → <code>{500: 1, 100: 1, 25: 1, 10: 1, 5: 1, 1: 1}</code> ($6.41).</p>`,
st:R`def change_due(paid, cost):
    # 1. work out change in cents
    # 2. for each denomination, largest first, take as many as fit
    pass
`,
ck:R`f = g["change_due"]
assert f(20, 13.59) == {500: 1, 100: 1, 25: 1, 10: 1, 5: 1, 1: 1}, "change_due(20, 13.59) should be one each of 500, 100, 25, 10, 5, 1"
assert f(50, 9.01) == {2000: 2, 25: 3, 10: 2, 1: 4}, "change_due(50, 9.01) should be {2000: 2, 25: 3, 10: 2, 1: 4}"
assert f(5, 5) == {}, "Exact payment should return {}"
assert f(0.3, 0.1) == {10: 2}, "Floats must be handled: change_due(0.3, 0.1) should be {10: 2}"
try:
    f(1, 2); raise AssertionError("Paying less than the cost should raise ValueError")
except ValueError: pass`,
h:`cents = round((paid - cost) * 100). Loop over the denominations: count = cents // d; if count: result[d] = count; cents -= count * d (or cents %= d).`,
s:R`def change_due(paid, cost):
    if paid < cost:
        raise ValueError("not enough paid")
    cents = round((paid - cost) * 100)
    result = {}
    for d in [2000, 1000, 500, 100, 25, 10, 5, 1]:
        count = cents // d
        if count:
            result[d] = count
            cents -= count * d
    return result

print(change_due(20, 13.59))`},

{t:"Comprehensions",m:16,
b:`<p>Building a new list from an old one is so common that Python has a compact syntax for it, the <strong>list comprehension</strong>:</p>
<pre>squares = [n * n for n in range(5)]</pre>
<p>Read it as "n × n, for each n in range(5)". It does the same job as a 3-line loop with <code>append</code>, and it's usually faster.</p>
<h3>Filtering</h3>
<p>Add an <code>if</code> at the end to keep only some items: <code>[n for n in nums if n % 2 == 0]</code>.</p>
<h3>Transforming conditionally</h3>
<p>To <em>change</em> each item based on a condition, put if/else at the front: <code>["even" if n % 2 == 0 else "odd" for n in nums]</code>. Front = choose a value; end = filter items.</p>
<h3>Other kinds</h3>
<ul><li>Dict: <code>{name: len(name) for name in names}</code></li><li>Set: <code>{w.lower() for w in words}</code></li><li>Generator: <code>sum(n * n for n in nums)</code> — round brackets, computes lazily, no list in memory (Level 3).</li></ul>
<h3>Nested</h3>
<p><code>[(r, c) for r in range(2) for c in range(3)]</code> loops in the same order as nested for loops written top to bottom. Flatten a list of lists with <code>[x for row in grid for x in row]</code>.</p>
<h3>When not to use them</h3>
<p>If a comprehension needs more than one condition and a transform, or doesn't fit on one or two lines, write a normal loop. Readability beats cleverness.</p>`,
ex:R`nums = [4, 7, 10, 13, 16]
print([n * 2 for n in nums])
print([n for n in nums if n > 8])
print(["even" if n % 2 == 0 else "odd" for n in nums])
names = ["ana", "ben", "dee"]
print({n: len(n) for n in names})
print({c for c in "mississippi"})
grid = [[1, 2], [3, 4], [5, 6]]
print([x for row in grid for x in row])
print(sum(n * n for n in nums))`,
task:`<p>Using comprehensions only (no for-loop blocks with append):</p><ol><li><code>prices_with_tax</code>: each price × 1.0925, rounded to 2 decimals.</li><li><code>cheap</code>: the item names whose price is under 10.</li><li><code>lookup</code>: a dict from item name to price.</li></ol>`,
st:R`items = ["cable", "case", "charger", "earbuds"]
prices = [8.99, 15.0, 24.5, 9.5]
`,
ck:R`assert g.get("prices_with_tax") == [9.82, 16.39, 26.77, 10.38], "prices_with_tax should be [9.82, 16.39, 26.77, 10.38]"
assert g.get("cheap") == ["cable", "earbuds"], "cheap should be ['cable', 'earbuds']"
assert g.get("lookup") == dict(zip(g["items"], g["prices"])), "lookup should map each item to its price"
assert ".append" not in src, "Use comprehensions, not append"`,
h:`cheap needs both lists at once: [name for name, p in zip(items, prices) if p < 10].`,
s:R`items = ["cable", "case", "charger", "earbuds"]
prices = [8.99, 15.0, 24.5, 9.5]
prices_with_tax = [round(p * 1.0925, 2) for p in prices]
cheap = [name for name, p in zip(items, prices) if p < 10]
lookup = {name: p for name, p in zip(items, prices)}
print(prices_with_tax, cheap, lookup)`},

{t:"Searching: linear and binary",m:20,
b:`<p>Finding something in a collection is one of the oldest problems in computing, and it's the perfect first lesson in <strong>algorithms</strong>: precise step-by-step methods.</p>
<h3>Linear search</h3>
<p>Check each item from the start until you find it. Simple, works on anything, but in the worst case you check every item. With a million items, that's a million checks.</p>
<h3>Binary search</h3>
<p>If the list is <strong>sorted</strong>, you can do dramatically better. It's how you'd find a word in a paper dictionary: open in the middle, see whether your word comes before or after, and throw away the wrong half. Repeat.</p>
<ol><li>Keep two markers: <code>low = 0</code> and <code>high = len(items) - 1</code>.</li><li>While <code>low &lt;= high</code>: look at the middle, <code>mid = (low + high) // 2</code>.</li><li>If it's the target, done. If the middle is too small, the target must be to the right: <code>low = mid + 1</code>. Too big: <code>high = mid - 1</code>.</li><li>If the markers cross, it isn't there.</li></ol>
<p>Each step halves what's left. A million items takes at most about <strong>20 checks</strong> (2²⁰ ≈ 1,000,000). A billion takes about 30. That gap between "a million" and "twenty" is why algorithms matter.</p>
<p>Off-by-one errors (<code>&lt;</code> vs <code>&lt;=</code>, <code>mid</code> vs <code>mid + 1</code>) are the classic binary search bugs. Trace a 1- and 2-item list by hand to be sure. The standard library also has the <code>bisect</code> module, which does this for you.</p>`,
ex:R`def linear_search(items, target):
    steps = 0
    for i, item in enumerate(items):
        steps += 1
        if item == target:
            return i, steps
    return -1, steps

def binary_search_steps(items, target):
    low, high, steps = 0, len(items) - 1, 0
    while low <= high:
        steps += 1
        mid = (low + high) // 2
        if items[mid] == target:
            return mid, steps
        elif items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1, steps

data = list(range(0, 400_000, 2))   # 200,000 sorted even numbers
print("linear:", linear_search(data, 399_998))
print("binary:", binary_search_steps(data, 399_998))`,
task:`<p>Write <code>binary_search(items, target)</code> that returns the index of <code>target</code> in the sorted list <code>items</code>, or <code>-1</code> if it isn't there. No <code>.index()</code>, <code>in</code>, or <code>bisect</code>: write the algorithm.</p>`,
st:R`def binary_search(items, target):
    pass
`,
ck:R`f = g["binary_search"]
for items in ([], [5], [1, 3], [1, 3, 5, 7, 9, 11], list(range(0, 100, 3))):
    for i, v in enumerate(items):
        assert f(items, v) == i, f"binary_search({items}, {v}) should be {i}"
    for missing in (-1, 2, 4, 1000):
        if missing not in items:
            assert f(items, missing) == -1, f"binary_search({items}, {missing}) should be -1"
assert ".index(" not in src and "bisect" not in src, "Write the algorithm yourself"`,
h:`Copy the shape of binary_search_steps from the example, without the step counter.`,
s:R`def binary_search(items, target):
    low, high = 0, len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        if items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`},

{t:"Sorting: algorithms and keys",m:22,
b:`<p>You'll almost always sort with Python's built-in <code>sorted()</code>, which uses an algorithm called <strong>Timsort</strong>. But implementing a sort yourself teaches how algorithms are built, and interviewers love it.</p>
<h3>Three algorithms</h3>
<ul><li><strong>Bubble sort:</strong> repeatedly swap neighbours that are out of order, so big values "bubble" to the end. Easy, but slow: about n² steps.</li><li><strong>Insertion sort:</strong> build a sorted section on the left. Take the next item and slide it left until it's in place, like sorting cards in your hand. Also about n² in general, but very fast on nearly-sorted data, which is why Timsort uses it for small chunks.</li><li><strong>Merge sort:</strong> split the list in half, sort each half (recursively), then merge the two sorted halves. About n × log n steps, far faster for big lists.</li></ul>
<h3>Sorting real data with key=</h3>
<p>The practical skill is sorting <em>records</em>. <code>key=</code> takes a function that turns each item into the value to sort by:</p>
<ul><li><code>sorted(words, key=len)</code> sorts by length.</li><li><code>sorted(people, key=lambda p: p["age"])</code>. A <strong>lambda</strong> is a tiny unnamed function: <code>lambda p: p["age"]</code> means "given p, return p['age']".</li><li>Sort by several things by returning a tuple: <code>key=lambda p: (p["team"], -p["score"])</code> sorts by team, then highest score first (the minus flips numeric order).</li></ul>
<p>Python's sort is <strong>stable</strong>: items with equal keys keep their original order. That property lets you sort in several passes, too.</p>`,
ex:R`def insertion_sort(items):
    items = items[:]                 # copy, don't modify the caller's list
    for i in range(1, len(items)):
        current = items[i]
        j = i - 1
        while j >= 0 and items[j] > current:
            items[j + 1] = items[j]  # shift bigger item right
            j -= 1
        items[j + 1] = current
    return items

print(insertion_sort([5, 2, 9, 1, 5, 6]))

staff = [
    {"name": "Ana", "shift": "PM", "sales": 1200},
    {"name": "Ben", "shift": "AM", "sales": 950},
    {"name": "Dee", "shift": "AM", "sales": 1400},
    {"name": "Eli", "shift": "PM", "sales": 1200},
]
for p in sorted(staff, key=lambda p: (p["shift"], -p["sales"])):
    print(p["shift"], p["name"], p["sales"])`,
task:`<ol><li>Write <code>merge(a, b)</code> that takes two <strong>already sorted</strong> lists and returns one sorted list, walking through both with two indexes (no <code>sorted()</code> or <code>.sort()</code>).</li><li>Write <code>merge_sort(items)</code>: if the list has 0 or 1 items, return a copy; otherwise split it in half, merge_sort each half, and merge them.</li><li>Write <code>rank(products)</code> that returns the product names sorted by rating (highest first), with ties broken by price (cheapest first). You <em>may</em> use sorted here.</li></ol>`,
st:R`def merge(a, b):
    pass

def merge_sort(items):
    pass

def rank(products):
    pass

products = [("case", 4.5, 15), ("cable", 4.8, 9), ("stand", 4.5, 12), ("charger", 4.1, 20)]
print(rank(products))
`,
ck:R`import random
m = g["merge"]; ms = g["merge_sort"]; rk = g["rank"]
assert m([1, 4, 9], [2, 3, 10, 11]) == [1, 2, 3, 4, 9, 10, 11], "merge([1,4,9],[2,3,10,11]) is wrong"
assert m([], [1]) == [1] and m([2], []) == [2], "merge must handle empty lists"
for n in (0, 1, 2, 7, 50):
    data = [random.randint(-50, 50) for _ in range(n)]
    assert ms(data) == sorted(data), f"merge_sort failed on {data}"
d = [3, 1, 2]; ms(d)
assert d == [3, 1, 2], "merge_sort shouldn't change the original list"
assert rk(g["products"]) == ["cable", "stand", "case", "charger"], "rank should give ['cable', 'stand', 'case', 'charger']"
body = src.split("def merge_sort")[0]
assert "sorted(" not in body and ".sort(" not in body, "merge should not use sorted() or .sort()"`,
h:`merge: i = j = 0; while i < len(a) and j < len(b): append the smaller and advance that index; then extend with a[i:] and b[j:]. rank: key=lambda p: (-p[1], p[2]).`,
s:R`def merge(a, b):
    result, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i]); i += 1
        else:
            result.append(b[j]); j += 1
    result.extend(a[i:])
    result.extend(b[j:])
    return result

def merge_sort(items):
    if len(items) <= 1:
        return items[:]
    mid = len(items) // 2
    return merge(merge_sort(items[:mid]), merge_sort(items[mid:]))

def rank(products):
    return [name for name, rating, price in sorted(products, key=lambda p: (-p[1], p[2]))]

products = [("case", 4.5, 15), ("cable", 4.8, 9), ("stand", 4.5, 12), ("charger", 4.1, 20)]
print(rank(products))`},

{t:"Big-O: how fast is your code?",m:22,
b:`<p><strong>Big-O notation</strong> describes how the work a program does grows as its input grows. It ignores small details and asks: if the input gets 10× bigger, how much slower does it get?</p>
<table>
<tr><th>Big-O</th><th>Name</th><th>Example</th><th>n = 1,000,000</th></tr>
<tr><td>O(1)</td><td>constant</td><td>dict lookup, <code>x in set</code>, list index</td><td>1 step</td></tr>
<tr><td>O(log n)</td><td>logarithmic</td><td>binary search</td><td>~20 steps</td></tr>
<tr><td>O(n)</td><td>linear</td><td>one loop over the data, <code>x in list</code></td><td>1 million</td></tr>
<tr><td>O(n log n)</td><td>linearithmic</td><td>good sorting</td><td>~20 million</td></tr>
<tr><td>O(n²)</td><td>quadratic</td><td>a loop inside a loop over the same data</td><td>1 trillion</td></tr>
<tr><td>O(2ⁿ)</td><td>exponential</td><td>trying every combination</td><td>never finishes</td></tr>
</table>
<p>Strictly, Big-O is an <em>upper bound</em> ("grows no faster than"); <strong>Big-Theta</strong> (Θ) means "grows exactly this fast", and Big-Omega (Ω) is a lower bound. In everyday conversation people say Big-O when they mean Θ. Big-O usually describes the <em>worst case</em>; some algorithms also have very different best and average cases (insertion sort is O(n) on sorted data).</p>
<h3>How to spot it</h3>
<ul><li>One loop over n items: O(n). A loop inside a loop: O(n²). Halving each time: O(log n).</li><li><strong>Hidden loops count.</strong> <code>x in some_list</code>, <code>list.remove()</code>, <code>list.index()</code>, <code>list.insert(0, x)</code> and slicing are all O(n). Put <code>if x in big_list</code> inside a loop and you've written O(n²) without seeing it.</li><li>Dicts and sets use <strong>hashing</strong>: they turn a key into a number that points straight to where the value is stored. That's why lookups are O(1) on average.</li></ul>
<h3>Space</h3>
<p>Big-O also measures memory. Building a new list of n items is O(n) space; a running total is O(1) space. You'll often trade one for the other, like using a set (more memory) to get fast lookups (less time).</p>
<p>This page stops code after a million steps, so in this lesson's exercise a slow O(n²) answer will actually be cut off.</p>`,
ex:R`import time

def has_duplicates_slow(items):      # O(n^2): compares every pair
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False

def has_duplicates_fast(items):      # O(n): one pass with a set
    seen = set()
    for x in items:
        if x in seen:
            return True
        seen.add(x)
    return False

data = list(range(600))
for f in (has_duplicates_slow, has_duplicates_fast):
    start = time.perf_counter()
    f(data)
    print(f.__name__, round((time.perf_counter() - start) * 1000, 2), "ms")`,
task:`<p>Two shifts' customer lists need comparing. The slow version below is O(n × m). Rewrite <code>common_customers(a, b)</code> so it runs in O(n + m) and returns the customers in <strong>both</strong> lists, in the order they appear in <code>a</code>, without duplicates.</p><p>The checker times it on lists of 8,000 customers each. The slow version takes far too long and fails.</p>`,
st:R`def common_customers(a, b):
    result = []
    for x in a:
        if x in b and x not in result:   # two hidden O(n) loops!
            result.append(x)
    return result
`,
ck:R`import time
f = g["common_customers"]
assert f(["a", "b", "c", "b"], ["c", "b", "z"]) == ["b", "c"], "common_customers(['a','b','c','b'], ['c','b','z']) should be ['b', 'c']"
assert f([], ["x"]) == [], "Empty input should return []"
a = [f"c{i}" for i in range(8000)]; b = [f"c{i}" for i in range(4000, 12000)]
t = time.perf_counter(); res = f(a, b); t = time.perf_counter() - t
assert res == a[4000:], "Big-list result is wrong"
assert t < 0.25, f"Correct, but too slow: {t:.2f}s on 8,000-item lists. Turn b (and what you've seen) into sets."`,
h:`b_set = set(b) once, before the loop. Keep a seen set for duplicates too. Append to result only if x in b_set and x not in seen.`,
s:R`def common_customers(a, b):
    b_set = set(b)
    seen = set()
    result = []
    for x in a:
        if x in b_set and x not in seen:
            seen.add(x)
            result.append(x)
    return result`},

{t:"Recursion",m:22,
b:`<p>A <strong>recursive</strong> function solves a problem by calling <em>itself</em> on a smaller version of the same problem. Every recursive function needs two parts:</p>
<ol><li><strong>A base case:</strong> a version so small the answer is obvious, which returns without recursing. Forget it and the function calls itself forever, ending in a <code>RecursionError</code>.</li><li><strong>A recursive case:</strong> break the problem into a smaller piece and trust the function to solve that piece.</li></ol>
<pre>def factorial(n):
    if n &lt;= 1:            # base case
        return 1
    return n * factorial(n - 1)   # smaller problem</pre>
<h3>The call stack</h3>
<p>Each call waits for the call it made to finish. <code>factorial(4)</code> waits on <code>factorial(3)</code>, which waits on <code>factorial(2)</code>... These waiting calls pile up on the <strong>call stack</strong>. Python limits the depth to about 1000 by default (<code>sys.getrecursionlimit()</code>), so very deep recursion should become a loop.</p>
<h3>Where recursion shines</h3>
<p>Anything with a <em>nested, tree-like</em> shape: folders inside folders, comments with replies, JSON data, HTML pages, game moves, and divide-and-conquer algorithms like merge sort. Writing a loop for these is painful; recursion matches the shape of the data.</p>
<h3>Memoization</h3>
<p>Naive Fibonacci (<code>fib(n) = fib(n-1) + fib(n-2)</code>) recomputes the same values exponentially many times. Remember answers you've already worked out, and it becomes O(n). <code>@functools.lru_cache</code> does this with one line (decorators are explained in Level 3).</p>`,
ex:R`from functools import lru_cache

def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)
print(factorial(5))

def countdown(n):
    if n == 0:
        print("Go!")
        return
    print(n)
    countdown(n - 1)
countdown(3)

calls = 0
def fib(n):
    global calls
    calls += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)
print(fib(20), "calls:", calls)

@lru_cache(maxsize=None)
def fast_fib(n):
    return n if n < 2 else fast_fib(n - 1) + fast_fib(n - 2)
print(fast_fib(200))`,
task:`<ol><li>Write <code>flatten(nested)</code> that takes a list that may contain lists (to any depth) and returns a flat list of all the non-list items, in order. Use <code>isinstance(x, list)</code>.</li><li>Write <code>count_files(folder)</code>. A folder is a dict mapping names to either <code>None</code> (a file) or another dict (a subfolder). Return the total number of files at all depths.</li></ol><p>Both must be recursive.</p>`,
st:R`def flatten(nested):
    pass

def count_files(folder):
    pass

drive = {"notes.txt": None, "school": {"chem.pdf": None, "labs": {"lab1.docx": None, "lab2.docx": None}}, "app": {}}
print(flatten([1, [2, [3, [4]], 5]]))
print(count_files(drive))
`,
ck:R`fl = g["flatten"]; cf = g["count_files"]
assert fl([1, [2, [3, [4]], 5]]) == [1, 2, 3, 4, 5], "flatten([1,[2,[3,[4]],5]]) should be [1,2,3,4,5]"
assert fl([]) == [] and fl([[], [[]]]) == [], "flatten of empty lists should be []"
assert fl(["a", ["b"]]) == ["a", "b"], "flatten should keep non-list items like strings"
assert cf(g["drive"]) == 4, "count_files(drive) should be 4"
assert cf({}) == 0, "An empty folder has 0 files"
assert "flatten" in fl.__code__.co_names, "flatten should call itself"`,
h:`flatten: for each x, if it's a list then result.extend(flatten(x)), else result.append(x). count_files: for each value, None adds 1, a dict adds count_files(value).`,
s:R`def flatten(nested):
    result = []
    for x in nested:
        if isinstance(x, list):
            result.extend(flatten(x))
        else:
            result.append(x)
    return result

def count_files(folder):
    total = 0
    for value in folder.values():
        if value is None:
            total += 1
        else:
            total += count_files(value)
    return total

drive = {"notes.txt": None, "school": {"chem.pdf": None, "labs": {"lab1.docx": None, "lab2.docx": None}}, "app": {}}
print(flatten([1, [2, [3, [4]], 5]]))
print(count_files(drive))`},

{t:"Debugging like a professional",m:20,
b:`<p>Professionals spend more time debugging than writing new code. Good debugging isn't guessing; it's a scientific method:</p>
<ol><li><strong>Reproduce it.</strong> Find the exact input that makes it fail, every time.</li><li><strong>Read the error fully</strong>, bottom line first, then the line numbers in the traceback that point into <em>your</em> code.</li><li><strong>Form a hypothesis:</strong> "I think <code>total</code> is wrong after the loop."</li><li><strong>Test it</strong> by looking at actual values. Never assume what a variable holds; check it.</li><li><strong>Fix one thing</strong>, then re-run. Changing three things at once hides which one mattered.</li><li><strong>Shrink the problem.</strong> Cut the failing case down to the smallest input that still fails.</li></ol>
<h3>Tools</h3>
<ul><li><strong>Print debugging:</strong> <code>print(f"{i=} {total=}")</code>. The <code>=</code> inside an f-string prints the name and the value. Fast and surprisingly powerful.</li><li><strong>assert:</strong> <code>assert total &gt;= 0, "total went negative"</code> crashes immediately when an assumption breaks, close to the cause.</li><li><strong>The debugger:</strong> on your Mac, put <code>breakpoint()</code> in your code, or click in VS Code's left margin to set a breakpoint. The program pauses there and you can inspect every variable and step line by line. This is the single biggest debugging upgrade.</li><li><strong>Rubber duck debugging:</strong> explain the code line by line, out loud, to anything, even a rubber duck. You'll often hear the bug as you say it.</li></ul>
<h3>The usual suspects</h3>
<p>Off-by-one ranges, <code>=</code> vs <code>==</code>, wrong indentation (code inside or outside a loop by mistake), modifying a list while looping over it, integer vs string ("5" vs 5), and a variable reset inside a loop instead of before it.</p>`,
ex:R`def average_positive(nums):
    total = 0
    count = 0
    for n in nums:
        if n > 0:
            total += n
            count += 1
        print(f"{n=} {total=} {count=}")   # print debugging
    assert count > 0, "no positive numbers"
    return total / count

print(average_positive([4, -2, 6]))`,
task:`<p><code>longest_streak</code> should return the length of the longest run of consecutive days where sales went <strong>up</strong> compared with the day before. For <code>[5, 6, 7, 3, 4, 9, 10, 2]</code> the answer is 3: sales rose three days in a row from 3 → 4 → 9 → 10 (5 → 6 → 7 is only two rises).</p><p>The function has <strong>two bugs</strong>. Use prints (with the <code>=</code> trick) to find and fix them.</p>`,
st:R`def longest_streak(sales):
    best = 0
    for i in range(len(sales)):
        current = 0
        if sales[i] > sales[i - 1]:
            current += 1
        else:
            current = 0
        best = max(best, current)
    return best

print(longest_streak([5, 6, 7, 3, 4, 9, 10, 2]))   # should be 3
`,
ck:R`f = g["longest_streak"]
assert f([5, 6, 7, 3, 4, 9, 10, 2]) == 3, "longest_streak([5,6,7,3,4,9,10,2]) should be 3"
assert f([1, 2, 3, 4]) == 3, "longest_streak([1,2,3,4]) should be 3"
assert f([4, 3, 2]) == 0 and f([]) == 0 and f([7]) == 0, "No increases should give 0"
assert f([3, 1, 2]) == 1, "longest_streak([3,1,2]) should be 1 (watch index -1!)"`,
h:`Bug 1: current is reset to 0 on every pass, so it can never grow past 1. Move it above the loop. Bug 2: the range starts at 0, so sales[i - 1] compares day 0 with sales[-1], the LAST day. Start at 1.`,
s:R`def longest_streak(sales):
    best = 0
    current = 0
    for i in range(1, len(sales)):
        if sales[i] > sales[i - 1]:
            current += 1
        else:
            current = 0
        best = max(best, current)
    return best

print(longest_streak([5, 6, 7, 3, 4, 9, 10, 2]))`,
mac:`<p>Paste the buggy version into VS Code on your Mac. Click left of the line number on <code>best = max(best, current)</code> to set a red-dot breakpoint, then press F5 and choose "Python File". Use "Step Over" (F10) and watch the Variables panel change. Learning the debugger now will save you hundreds of hours.</p>`},

{t:"Stacks, queues and hash maps",m:20,
b:`<p><strong>Data structures</strong> are ways of organising data so certain operations are fast. Choosing the right one is often the whole solution.</p>
<h3>Stack: last in, first out (LIFO)</h3>
<p>Like a stack of plates: you add to the top and take from the top. In Python, a list is a perfect stack: <code>append()</code> pushes and <code>pop()</code> pops, both O(1). Stacks power undo buttons, the browser back button, the call stack you met in recursion, and checking that brackets match.</p>
<h3>Queue: first in, first out (FIFO)</h3>
<p>Like a line at the register. <code>list.pop(0)</code> works but is O(n), because every other item shifts left. Use <code>collections.deque</code> instead: <code>append()</code> to join the back, <code>popleft()</code> to serve the front, both O(1). Queues handle orders, print jobs, and breadth-first search.</p>
<h3>Hash map (dict) and hash set</h3>
<p>The most useful structure in everyday programming. A hash function turns each key into a number that says where to store it, giving average O(1) insert, lookup and delete. Whenever you think "I need to find X quickly" or "have I seen X before?", reach for a dict or set.</p>
<h3>Others you'll meet</h3>
<p><strong>Heap</strong> (<code>heapq</code>): always gives you the smallest item fast, used for priority queues and "top K" problems. <strong>Linked lists, trees and graphs</strong> model chains, hierarchies and networks; you'll build one with classes in Level 3.</p>`,
ex:R`from collections import deque
import heapq

history = []                  # stack
for page in ["home", "shop", "cart"]:
    history.append(page)
print("back to:", history.pop(), "->", history[-1])

line = deque(["ana", "ben"])  # queue
line.append("dee")
print("serving:", line.popleft(), "| waiting:", list(line))

tasks = []                    # heap / priority queue
heapq.heappush(tasks, (2, "restock"))
heapq.heappush(tasks, (1, "open register"))
heapq.heappush(tasks, (3, "inventory count"))
while tasks:
    print(heapq.heappop(tasks))`,
task:`<p>Write <code>is_balanced(text)</code> that returns <code>True</code> if every bracket in the text is closed in the right order: <code>()</code>, <code>[]</code>, <code>{}</code>. Other characters are ignored. Use a stack.</p><p><code>"(a[b]{c})"</code> → True, <code>"(]"</code> → False, <code>"(("</code> → False, <code>"())"</code> → False.</p>`,
st:R`def is_balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    # your code
`,
ck:R`f = g["is_balanced"]
cases = {"(a[b]{c})": True, "": True, "no brackets": True, "(]": False, "((": False, "())": False, "{[()()]}": True, "([)]": False, "]": False}
for t, want in cases.items():
    assert f(t) is want, f"is_balanced({t!r}) should be {want}"`,
h:`Opening bracket: push it. Closing bracket: if the stack is empty or stack.pop() != pairs[ch], return False. At the end, return len(stack) == 0.`,
s:R`def is_balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack`},

{t:"Problem patterns: two pointers and sliding windows",m:22,
b:`<p>Experienced programmers rarely invent solutions from scratch. They recognise <strong>patterns</strong>. These two turn many O(n²) problems into O(n).</p>
<h3>Two pointers</h3>
<p>Keep two indexes and move them toward each other (or in the same direction) based on what you see. Example: in a <em>sorted</em> list, find two numbers that add up to a target. Put one pointer at each end. If the sum is too small, move the left pointer right (bigger numbers); too big, move the right pointer left. Each step rules out an item, so it's O(n) instead of checking every pair.</p>
<p>Also used for: reversing in place, checking palindromes, removing duplicates from a sorted list, and merging (you did this in merge sort).</p>
<h3>Sliding window</h3>
<p>For questions about <em>consecutive</em> runs ("best 7-day stretch of sales"). Instead of re-adding every window from scratch (O(n × k)), slide the window one step: add the item entering on the right and subtract the item leaving on the left. Each step is O(1), so the whole thing is O(n).</p>
<h3>Other patterns to recognise</h3>
<ul><li><strong>Hash map lookup:</strong> "have I seen the complement before?" (two-sum on unsorted data).</li><li><strong>Prefix sums:</strong> precompute running totals so any range sum is one subtraction.</li><li><strong>Frequency counting:</strong> anagrams, most common items.</li><li><strong>BFS/DFS:</strong> exploring grids, mazes and networks with a queue or a stack.</li></ul>
<p>Practising these on sites like LeetCode or Exercism is the standard path to passing technical interviews.</p>`,
ex:R`def pair_with_sum(sorted_nums, target):
    left, right = 0, len(sorted_nums) - 1
    while left < right:
        s = sorted_nums[left] + sorted_nums[right]
        if s == target:
            return sorted_nums[left], sorted_nums[right]
        if s < target:
            left += 1
        else:
            right -= 1
    return None

print(pair_with_sum([1, 3, 4, 6, 8, 11], 14))

def is_palindrome(s):
    s = [c.lower() for c in s if c.isalnum()]
    i, j = 0, len(s) - 1
    while i < j:
        if s[i] != s[j]:
            return False
        i, j = i + 1, j - 1
    return True

print(is_palindrome("A man, a plan, a canal: Panama"))`,
task:`<p>Write <code>best_window(sales, k)</code> that returns a tuple <code>(start_index, total)</code> for the run of <code>k</code> consecutive days with the highest total sales. If several tie, return the earliest. Use a sliding window: O(n), not re-summing every window.</p><p>The checker times it on a 30,000-day list with k = 3,000, so re-summing every window will be too slow.</p>`,
st:R`def best_window(sales, k):
    pass

print(best_window([3, 8, 2, 7, 9, 1, 4], 3))   # (2, 18): 2 + 7 + 9
`,
ck:R`import sys, random
f = g["best_window"]
assert f([3, 8, 2, 7, 9, 1, 4], 3) == (2, 18), "best_window([3,8,2,7,9,1,4], 3) should be (2, 18)"
assert f([5, 5, 5], 2) == (0, 10), "Ties should return the earliest start"
assert f([4], 1) == (0, 4), "Single-day case"
import time
random.seed(3); big = [random.randint(0, 1000) for _ in range(30000)]
t = time.perf_counter(); res = f(big, 3000); t = time.perf_counter() - t
total = sum(big[:3000]); bt, bi = total, 0
for i in range(3000, len(big)):
    total += big[i] - big[i - 3000]
    if total > bt: bt, bi = total, i - 2999
assert res == (bi, bt), "Big-list answer is wrong"
assert t < 0.25, f"Correct, but too slow ({t:.2f}s). Slide the window: add the new day, subtract the day that left."`,
h:`window = sum(sales[:k]); best = (0, window). For i in range(k, len(sales)): window += sales[i] - sales[i - k]; if window > best[1]: best = (i - k + 1, window).`,
s:R`def best_window(sales, k):
    window = sum(sales[:k])
    best_start, best_total = 0, window
    for i in range(k, len(sales)):
        window += sales[i] - sales[i - k]
        if window > best_total:
            best_start, best_total = i - k + 1, window
    return best_start, best_total

print(best_window([3, 8, 2, 7, 9, 1, 4], 3))`},

{t:"Level project: text analyzer",m:35,project:true,
b:`<p>Word-frequency analysis is a real tool used in search engines, spam filters and data science. It's also a perfect test of everything in this level: breaking a problem down, comprehensions, dicts, sorting with keys, and edge cases.</p>
<p>Before you code, write your examples. What should happen with punctuation? Capital letters? Ties in frequency? An empty text? Deciding those rules <em>is</em> the programming.</p>`,
task:`<p>Write <code>analyze(text, n)</code> returning a dict with:</p>
<ul>
<li><code>"words"</code>: total number of words</li>
<li><code>"unique"</code>: number of distinct words</li>
<li><code>"top"</code>: a list of the <code>n</code> most common words as <code>(word, count)</code> tuples, highest count first, <strong>ties sorted alphabetically</strong></li>
<li><code>"longest"</code>: the longest word (earliest one if tied), or <code>""</code> for empty text</li>
</ul>
<p>Rules: words are compared in lowercase; strip these characters from the ends of each word: <code>.,!?;:"'()</code>; words that end up empty are ignored. Don't use <code>Counter</code> — build the counts yourself.</p>`,
st:R`def analyze(text, n):
    pass

sample = "The squat, the bench, and THE deadlift! Squat heavy; bench smart. (Deadlift?)"
print(analyze(sample, 3))
`,
ck:R`f = g["analyze"]
r = f(g["sample"], 3)
assert r["words"] == 12, f"words should be 12, got {r.get('words')}"
assert r["unique"] == 7, f"unique should be 7, got {r.get('unique')}"
assert r["top"] == [("the", 3), ("bench", 2), ("deadlift", 2)], f"top should be [('the', 3), ('bench', 2), ('deadlift', 2)], got {r.get('top')}"
assert r["longest"] == "deadlift", "longest should be 'deadlift'"
e = f("", 5)
assert e == {"words": 0, "unique": 0, "top": [], "longest": ""}, "Empty text should give zeros, [] and ''"
assert f("a b c", 10)["top"] == [("a", 1), ("b", 1), ("c", 1)], "Asking for more than exist should return all, alphabetically on ties"
assert f("... !!", 2)["words"] == 0, "Words that are only punctuation should be ignored"
assert "Counter" not in src, "Build the counts yourself"`,
h:`words = [w.strip('.,!?;:"\'()').lower() for w in text.split()], then filter out empty ones. top: sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:n]. longest: max(words, key=len) returns the first longest.`,
s:R`def analyze(text, n):
    words = [w.strip(".,!?;:\"'()").lower() for w in text.split()]
    words = [w for w in words if w]
    counts = {}
    for w in words:
        counts[w] = counts.get(w, 0) + 1
    top = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:n]
    return {
        "words": len(words),
        "unique": len(counts),
        "top": top,
        "longest": max(words, key=len) if words else "",
    }

sample = "The squat, the bench, and THE deadlift! Squat heavy; bench smart. (Deadlift?)"
print(analyze(sample, 3))`,
mac:`<p>Download any free book as a .txt file from Project Gutenberg, put it in your folder, and run your analyzer on the whole thing. Time it with <code>time.perf_counter()</code>. Then add a "stop words" set (the, and, of, a, to...) to skip boring words.</p>`}
],
predict:[
{c:'print([x * 2 for x in range(4) if x % 2 == 0])',a:"[0, 4]",o:["[0, 4]","[2, 6]","[0, 2, 4, 6]"],why:"Filter keeps 0 and 2, then doubles them."},
{c:'print({w: len(w) for w in ["hi", "yo"]})',a:"{'hi': 2, 'yo': 2}",o:["{'hi': 2, 'yo': 2}","[2, 2]","{2: 'yo'}"],why:"A dict comprehension maps each word to its length."},
{c:'def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\nprint(f(4))',a:"10",o:["4","10","24"],why:"4 + 3 + 2 + 1 + 0."},
{c:'print(sorted(["bb", "a", "ccc"], key=len, reverse=True))',a:"['ccc', 'bb', 'a']",o:["['a', 'bb', 'ccc']","['ccc', 'bb', 'a']","['bb', 'a', 'ccc']"],why:"Sorted by length, longest first."},
{c:'from collections import deque\nq = deque([1, 2, 3])\nq.append(4)\nprint(q.popleft())',a:"1",o:["1","4","3"],why:"A queue serves the front first."},
{c:'s = [1, 2, 3]\ns.append(4)\nprint(s.pop())',a:"4",o:["1","4","3"],why:"A stack pops the most recently added item."},
{c:'print(sorted([(2, "b"), (1, "z"), (2, "a")]))',a:"[(1, 'z'), (2, 'a'), (2, 'b')]",o:["[(1, 'z'), (2, 'a'), (2, 'b')]","[(1, 'z'), (2, 'b'), (2, 'a')]","[(2, 'a'), (2, 'b'), (1, 'z')]"],why:"Tuples compare item by item: first number, then letter on ties."},
{c:'print([[r * c for c in range(3)] for r in range(2)])',a:"[[0, 0, 0], [0, 1, 2]]",o:["[[0, 0, 0], [0, 1, 2]]","[0, 0, 0, 0, 1, 2]","[[0, 1, 2], [0, 0, 0]]"],why:"The outer comprehension makes a row for each r."},
{c:'x = 10\nprint(f"{x=}")',a:"x=10",o:["x=10","10","{x=}"],why:"The = inside an f-string prints the name and value."},
{c:'nums = [5, 3, 8]\nprint(max(range(len(nums)), key=lambda i: nums[i]))',a:"2",o:["8","2","0"],why:"It returns the index whose value is biggest."}
],
bugs:[
{c:'def fact(n):\n    return n * fact(n - 1)\nprint(fact(5))',o:"120",tip:"Recursion needs a base case."},
{c:'evens = [n for n in range(10) if n % 2 = 0]\nprint(evens)',o:"[0, 2, 4, 6, 8]",tip:"= assigns, == compares."},
{c:'nums = [1, 2, 3, 4]\ntotal = 0\nfor i in range(1, len(nums)):\n    total += nums[i]\nprint(total)',o:"10",tip:"Where does the range start?"},
{c:'people = [("Ana", 30), ("Ben", 25)]\nprint(sorted(people, key=lambda p: p[0])[0][0])',o:"Ben",tip:"We want the youngest first: which part of the tuple is the age?"},
{c:'items = [1, 2, 2, 3]\nfor x in items:\n    if x == 2:\n        items.remove(x)\nprint(items)',o:"[1, 3]",tip:"Removing from a list while looping over it skips items. Build a new list instead."}
]});
