DETAIL("How to solve any problem", {
deeper:`<p>George Pólya's 1945 book <em>How to Solve It</em> described four steps that programmers still use: understand the problem, devise a plan, carry out the plan, look back. "Look back" is the most skipped: once it works, ask whether there's a simpler solution, whether it handles every edge case, and what you'd do differently next time. That reflection is where skill compounds.</p>
<p>Useful strategies when stuck: <strong>solve a smaller version</strong> (three items instead of a thousand); <strong>work backwards</strong> from the desired output; <strong>solve it by hand</strong> slowly and notice what you actually do, then write that down as steps; <strong>find a similar problem</strong> you've already solved; and <strong>brute force first</strong>, getting a slow correct solution before a fast clever one, so you can test the clever one against it.</p>
<p>Edge cases to check almost every time: empty input, one item, two items, duplicates, negative numbers, zero, very large values, and unusual text (spaces, capitals, punctuation, emoji). Write them down before coding.</p>`,
terms:[["algorithm","A precise, finite sequence of steps that solves a problem."],["edge case","An unusual input at the boundary of what's expected."],["pseudocode","Plain-language steps written before real code."],["decomposition","Splitting a problem into smaller sub-problems."],["brute force","Trying every possibility; simple and correct, often slow."]],
mistakes:["Starting to type code before understanding the inputs and outputs.","Testing only the 'normal' example and missing edge cases.","Writing everything at once instead of running small pieces as you go."],
recap:["Understand, plan, code, test, then refactor.","Work examples by hand, including edge cases.","Pseudocode separates thinking from syntax.","Get a correct solution before a fast one."],
qs:[
{q:"What does this print?",c:"out = []\nfor i in range(1, 16):\n    if i % 15 == 0: out.append(\"FB\")\n    elif i % 3 == 0: out.append(\"F\")\n    elif i % 5 == 0: out.append(\"B\")\nprint(out)",a:"['F', 'B', 'F', 'F', 'B', 'F', 'FB']",p:1,w:"Checking 15 first ensures 15 becomes FB."},
{q:"Which input is an edge case for a function that averages a list?",o:["[4, 5, 6]","[]","[10, 20]"],a:1,w:"An empty list would cause division by zero."},
{q:"What is the main benefit of writing pseudocode first?",o:["It runs faster","You can focus on the logic without worrying about syntax","Python requires it"],a:1,w:"It separates designing the steps from writing exact code."},
{q:"In the FizzBuzz problem, why must the 'multiple of 15' check come first?",o:["15 is the largest number","Otherwise 15 would match the 'multiple of 3' branch first","It doesn't matter"],a:1,w:"Only the first true branch runs."},
{q:"What is the term for a simple approach that tries every possibility?",a:["brute force"],w:"Brute force is slow but a valuable correctness baseline."},
{q:"What does this print?",c:"cents = round((20 - 13.59) * 100)\nprint(cents)",a:"641",p:1,w:"Working in whole cents avoids float errors."}
]});

DETAIL("Numerical methods: guess, approximate, bisect", {
deeper:`<p>Bisection is guaranteed to work whenever the function is <strong>monotonic</strong> on the interval (always increasing or always decreasing) and the answer is inside the starting bounds. Getting the bounds right is the main pitfall: for √0.25 the answer (0.5) is bigger than 0.25, so a search between 0 and x would never find it, which is why the bounds use <code>max(1, x)</code>.</p>
<p>The number of steps bisection needs is about log₂(width / ε): halving a range of 1,000 down to 0.000001 takes about 30 steps. Newton's method converges <em>quadratically</em> near the answer (the number of correct digits roughly doubles each step), but it needs the derivative and can misbehave with a bad starting guess. Real libraries often combine the two: use bisection for safety, Newton for speed.</p>
<p>These ideas reach far: solving equations with no formula, finding interest rates (the internal rate of return in finance), fitting models, and "binary search on the answer" in programming contests.</p>`,
terms:[["exhaustive enumeration","Guess-and-check over every candidate."],["approximation","An answer within an acceptable tolerance of the truth."],["epsilon (ε)","The tolerance: how close is close enough."],["bisection search","Repeatedly halving an interval that contains the answer."],["Newton's method","Improving a guess using the slope of the function."],["convergence","How quickly successive guesses approach the answer."]],
mistakes:["Looping until guess ** 2 == x with floats; it may never be exactly equal.","Setting search bounds that don't contain the answer (like 0 to x for x < 1).","Not capping the number of iterations."],
recap:["Guess-and-check is simple but limited to exact, small searches.","Approximate answers need an epsilon.","Bisection halves the search space every step.","Newton's method converges faster when it works."],
qs:[
{q:"What does this print?",c:"lo, hi, steps = 0.0, 100.0, 0\nwhile hi - lo > 1:\n    mid = (lo + hi) / 2\n    if mid * mid > 50: hi = mid\n    else: lo = mid\n    steps += 1\nprint(steps)",a:"7",p:1,w:"100 halved seven times is under 1."},
{q:"Why should a square-root bisection search use high = max(1, x) instead of high = x?",o:["It's faster","For x < 1 the root is bigger than x, so it wouldn't be in [0, x]","Bisection needs whole numbers"],a:1,w:"√0.25 = 0.5, which is outside [0, 0.25]."},
{q:"Roughly how many bisection steps shrink an interval of width 1,000,000 to width 1?",o:["About 20","About 1,000","About 500,000"],a:0,w:"2^20 is about a million."},
{q:"What does this print?",c:"x, g = 2, 1.0\nfor _ in range(5):\n    g = g - (g * g - x) / (2 * g)\nprint(round(g, 6))",a:"1.414214",p:1,w:"Newton's method for √2 converges in a few steps."},
{q:"What is the Greek letter traditionally used for the tolerance in approximations? Type its name.",a:["epsilon","ε"],w:"Epsilon is the 'close enough' threshold."},
{q:"What does this print?",c:"for g in range(100):\n    if g ** 3 == 64:\n        print(g)\n        break",a:"4",p:1,w:"Guess-and-check finds the exact cube root."}
]});

DETAIL("Comprehensions", {
deeper:`<p>A comprehension has its own scope: the loop variable doesn't leak out afterwards (unlike a for loop). It's also often faster than an equivalent loop with <code>append</code>, because the looping happens in optimized internal code.</p>
<p>Comprehensions should <strong>build</strong> collections, not perform actions. <code>[print(x) for x in items]</code> works but builds a useless list of Nones; use a normal loop for side effects. And avoid deep nesting: two <code>for</code> clauses is about the readability limit.</p>
<p>When you only need to consume the values once (summing, checking, joining), use a <strong>generator expression</strong>, which skips building the list: <code>sum(x * x for x in nums)</code>, <code>any(n &lt; 0 for n in nums)</code>, <code>",".join(str(n) for n in nums)</code>. <code>any()</code> and <code>all()</code> with generator expressions are an especially clean way to express "is there at least one..." and "are they all...".</p>`,
terms:[["list comprehension","[expr for item in iterable if condition]."],["dict comprehension","{key: value for item in iterable}."],["set comprehension","{expr for item in iterable}."],["generator expression","(expr for item in iterable): lazy, no list built."],["any() / all()","True if at least one / every item is truthy."]],
mistakes:["Putting if/else at the end. A filter goes at the end; a value choice (x if c else y) goes at the front.","Using comprehensions for side effects like printing.","Writing nested comprehensions that are harder to read than loops."],
recap:["[expr for x in items] transforms; add if cond to filter.","Dict and set comprehensions use braces.","Generator expressions avoid building lists.","Readable beats clever."],
qs:[
{q:"What does this print?",c:"print([n * n for n in range(5) if n % 2])",a:"[1, 9]",p:1,w:"Only odd n (1 and 3) pass the filter."},
{q:"What does this print?",c:"print({w: len(w) for w in [\"hi\", \"hey\"]})",a:"{'hi': 2, 'hey': 3}",p:1,w:"A dict comprehension maps each word to its length."},
{q:"What does this print?",c:"print([\"big\" if n > 2 else \"small\" for n in [1, 5]])",a:"['small', 'big']",p:1,w:"if/else at the front chooses a value for each item."},
{q:"What does this print?",c:"print(any(n < 0 for n in [3, -1, 4]), all(n > 0 for n in [3, -1, 4]))",o:["True False","False True","True True"],a:0,p:1,w:"There is a negative, so any is True and all is False."},
{q:"What does this print?",c:"grid = [[1, 2], [3, 4]]\nprint([x for row in grid for x in row])",a:"[1, 2, 3, 4]",p:1,w:"The for clauses run in the same order as nested loops."},
{q:"Which is the better way to sum the squares of a huge range without building a list?",o:["sum([x*x for x in r])","sum(x*x for x in r)","They're the same"],a:1,w:"The generator expression produces values one at a time."}
]});

DETAIL("Searching: linear and binary", {
deeper:`<p>Binary search only works on <strong>sorted</strong> data, and sorting costs O(n log n). So if you search once, a linear search is cheaper. If you search many times, sort once and binary search after, or use a set or dict, which is faster still for exact matches.</p>
<p>Binary search finds more than exact matches. It can find the <em>insertion point</em>: where a value would go to keep the list sorted, which answers questions like "how many scores are below 80?" or "which tax bracket does this income fall in?". The <code>bisect</code> module does this: <code>bisect.bisect_left(sorted_list, x)</code> returns the insertion index, and <code>bisect.insort</code> inserts while keeping order.</p>
<p>A historical note: binary search is famously easy to get subtly wrong. A bug in the "midpoint" calculation (overflow when adding two large indexes) sat unnoticed in Java's standard library for about nine years. Python's integers can't overflow, but off-by-one errors in the loop condition and updates are still the classic trap. Test with lists of length 0, 1 and 2.</p>`,
terms:[["linear search","Checking items one by one: O(n)."],["binary search","Halving a sorted range each step: O(log n)."],["sorted invariant","The condition that data is in order, which binary search depends on."],["bisect module","The standard library's binary search tools."],["insertion point","Where a value would go to keep a list sorted."]],
mistakes:["Using binary search on unsorted data.","Writing while low < high when the logic needs low <= high (or vice versa).","Updating low = mid instead of mid + 1, causing an infinite loop."],
recap:["Linear search works on anything but checks every item.","Binary search needs sorted data and is O(log n).","A million items take about 20 binary search steps.","bisect does binary search for you."],
qs:[
{q:"What does this print?",c:"import bisect\nprint(bisect.bisect_left([10, 20, 30, 40], 25))",a:"2",p:1,w:"25 would be inserted at index 2."},
{q:"About how many steps does binary search need for 1,000,000 sorted items?",o:["20","1,000","500,000"],a:0,w:"log₂(1,000,000) ≈ 20."},
{q:"What must be true of a list before binary search works?",o:["It has no duplicates","It is sorted","It contains numbers"],a:1,w:"Binary search relies on order to discard half each step."},
{q:"What does this print?",c:"items, target, low, high = [1, 3, 5, 7, 9], 7, 0, 4\nwhile low <= high:\n    mid = (low + high) // 2\n    if items[mid] == target: break\n    if items[mid] < target: low = mid + 1\n    else: high = mid - 1\nprint(mid)",a:"3",p:1,w:"First mid is 2 (value 5), then 3 (value 7)."},
{q:"What is the Big-O time of linear search? Type it like O(...).",a:["O(n)","o(n)"],w:"It may check every item."},
{q:"You'll search the same 10,000 names thousands of times for exact matches. What's the best structure?",o:["Unsorted list","Sorted list with binary search","Set"],a:2,w:"Set membership is O(1) on average."}
]});

DETAIL("Sorting: algorithms and keys", {
deeper:`<p>Python's built-in sort is <strong>Timsort</strong>, designed by Tim Peters in 2002 for Python and later adopted by Java and Android. It finds runs that are already sorted and merges them, using insertion sort on small chunks, so it's extremely fast on real-world data, which is often partly sorted. Worst case O(n log n), best case O(n).</p>
<p>A <strong>stable</strong> sort keeps equal items in their original order. That lets you sort by several keys in passes, least important first: sort by name, then by team, and players within each team stay alphabetical. Usually a tuple key does it in one pass: <code>key=lambda p: (p.team, p.name)</code>.</p>
<p>No comparison-based sort can beat O(n log n) in general; that's a proven lower bound. Special-case algorithms (counting sort, radix sort) can be faster when the values are small integers. <code>operator.itemgetter("age")</code> and <code>operator.attrgetter("price")</code> are fast alternatives to simple lambdas, and <code>heapq.nsmallest(k, items)</code> beats a full sort when you only need the top few.</p>`,
terms:[["stable sort","A sort that keeps equal items in their original order."],["key function","A function that turns each item into the value to sort by."],["lambda","A small anonymous function: lambda x: x[1]."],["merge sort","Divide, sort halves recursively, then merge: O(n log n)."],["insertion sort","Build a sorted section item by item: O(n²), fast on nearly sorted data."]],
mistakes:["Sorting records without key=, so Python compares whole tuples or dicts (or fails).","Using reverse=True when only one of several keys should be descending; negate that key instead.","Implementing a sort by hand in real code instead of using sorted()."],
recap:["Use sorted() or .sort() in real code.","key= sorts by any computed value; tuples sort by several keys.","Python's sort is stable (Timsort).","Merge sort is O(n log n); bubble and insertion sort are O(n²)."],
qs:[
{q:"What does this print?",c:"print(sorted([\"pear\", \"fig\", \"apple\"], key=len))",a:"['fig', 'pear', 'apple']",p:1,w:"Sorted by length: 3, 4, 5."},
{q:"What does this print?",c:"people = [(\"Ana\", 30), (\"Ben\", 25), (\"Cy\", 30)]\nprint([n for n, a in sorted(people, key=lambda p: (-p[1], p[0]))])",a:"['Ana', 'Cy', 'Ben']",p:1,w:"Age descending, then name ascending."},
{q:"What does 'stable' mean for a sort?",o:["It never crashes","Equal items keep their original relative order","It sorts in place"],a:1,w:"Stability lets you sort in several passes."},
{q:"What is the time complexity of merge sort? Type it like O(...).",a:["O(n log n)","O(nlogn)","o(n log n)"],w:"Each of the log n levels does O(n) merging work."},
{q:"What does this print?",c:"import heapq\nprint(heapq.nlargest(2, [5, 1, 9, 3]))",a:"[9, 5]",p:1,w:"nlargest returns the k biggest items, in order."},
{q:"Which algorithm does Python's built-in sort use?",o:["Quicksort","Bubble sort","Timsort"],a:2,w:"Timsort blends merge sort and insertion sort."}
]});

DETAIL("Big-O: how fast is your code?", {
deeper:`<p>Big-O drops constants and smaller terms because they stop mattering as n grows: 3n² + 100n + 7 is O(n²). With n = 1,000,000, the n² term is a trillion while 100n is a mere hundred million. That's also why an O(n) algorithm with a slow constant eventually beats an O(n²) algorithm with a fast one.</p>
<p><strong>Amortized</strong> analysis averages cost over many operations: <code>list.append</code> occasionally resizes the whole list (O(n)), but so rarely that each append costs O(1) on average. Dict and set operations are O(1) on <em>average</em>, with a rare O(n) worst case when many keys collide.</p>
<p>A cheat sheet for Python's built-ins: list index, append, pop() from the end: O(1). <code>x in list</code>, <code>insert(0, x)</code>, <code>pop(0)</code>, <code>remove</code>, <code>index</code>, slicing and copying: O(n). Sorting: O(n log n). Dict and set get, set, delete and <code>in</code>: O(1) average. <code>deque</code> append and pop at either end: O(1). <code>"".join(parts)</code>: O(total length), while building a string with <code>+=</code> in a loop can be O(n²).</p>`,
terms:[["Big-O","How the work grows with input size, ignoring constants."],["time complexity","How running time grows with input size."],["space complexity","How memory use grows with input size."],["amortized cost","The average cost per operation over many operations."],["hashing","Turning a key into an index for O(1) average lookups."]],
mistakes:["Putting x in some_list inside a loop, creating O(n²) without noticing.","Optimizing tiny details before fixing an O(n²) algorithm.","Assuming code is fast because it's short; one line can hide a loop."],
recap:["O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).","Nested loops over the same data are usually O(n²).","in on lists is O(n); in on sets and dicts is O(1).","Trade memory for speed with sets and dicts."],
qs:[
{q:"What is the Big-O of this code?",c:"for a in items:\n    for b in items:\n        print(a, b)",o:["O(n)","O(n log n)","O(n²)"],a:2,w:"n passes of an inner loop over n items."},
{q:"Which operation is O(n) on a Python list?",o:["lst[5]","lst.append(x)","x in lst","lst.pop()"],a:2,w:"in has to scan the list."},
{q:"What is 3n² + 100n + 7 in Big-O notation? Type it like O(...).",a:["O(n²)","O(n^2)","o(n^2)","o(n²)"],w:"Keep the fastest-growing term and drop constants."},
{q:"What does this print?",c:"steps, n = 0, 1024\nwhile n > 1:\n    n //= 2\n    steps += 1\nprint(steps)",a:"10",p:1,w:"Halving each time is O(log n): log₂ 1024 = 10."},
{q:"Your duplicate checker compares every pair of items. What's the usual fix?",o:["Use a faster computer","Track seen items in a set","Sort descending"],a:1,w:"One pass with a set makes it O(n)."},
{q:"What does 'amortized O(1)' mean for list.append?",o:["Every append is instant","Appends are O(1) on average, despite occasional resizing","Appends never resize"],a:1,w:"The rare expensive resizes average out."}
]});

DETAIL("Recursion", {
deeper:`<p>Every recursive solution has the same proof structure as mathematical induction: if the base case is right, and each step correctly reduces to a smaller case, then the whole thing is right. That's why the advice is to <strong>trust the recursion</strong>: assume the recursive call returns the correct answer for the smaller problem, and only check that you combine it correctly.</p>
<p>Recursion has costs: each call uses stack memory, and Python's default limit is about 1000 nested calls (<code>sys.setrecursionlimit</code> can raise it, but deep recursion can crash the interpreter). Python doesn't optimize "tail calls" the way some languages do, so very deep recursion over long lists should usually become a loop.</p>
<p>Any recursion can be rewritten iteratively with your own stack (a list you push to and pop from), which is exactly what the computer does under the hood. Recursion shines when the data is naturally recursive: trees, nested JSON, file systems, grammar parsing (the final project), and divide-and-conquer algorithms like merge sort and quicksort.</p>`,
terms:[["recursion","A function calling itself on a smaller version of the problem."],["base case","The smallest case, answered directly without recursing."],["call stack","The stack of active function calls waiting to finish."],["RecursionError","Raised when recursion goes too deep."],["memoization","Caching results of calls so they're computed once."]],
mistakes:["Forgetting the base case, or writing one that's never reached.","Recursing on a problem that isn't smaller, causing infinite recursion.","Using plain recursion for Fibonacci-style problems without memoization (exponential time)."],
recap:["Every recursive function needs a base case and a smaller recursive case.","Trust the recursive call to solve the smaller problem.","Python limits recursion depth to about 1000.","lru_cache turns exponential recursion into linear time when subproblems repeat."],
qs:[
{q:"What does this print?",c:"def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\nprint(f(5))",a:"15",p:1,w:"5 + 4 + 3 + 2 + 1 + 0."},
{q:"What does this print?",c:"def rev(s):\n    if s == \"\":\n        return \"\"\n    return rev(s[1:]) + s[0]\nprint(rev(\"abc\"))",a:"cba",p:1,w:"Each call moves the first character to the end."},
{q:"What does this print?",c:"def depth(x):\n    if not isinstance(x, list):\n        return 0\n    return 1 + max([depth(i) for i in x] + [0])\nprint(depth([1, [2, [3]]]))",a:"3",p:1,w:"Three levels of list nesting."},
{q:"What happens when a recursive function has no reachable base case?",o:["It returns None","RecursionError","An infinite loop with no error"],a:1,w:"Python stops it at the recursion limit."},
{q:"Which decorator caches the results of a recursive function?",o:["@staticmethod","@lru_cache","@property"],a:1,w:"functools.lru_cache memoizes calls."},
{q:"What is the name for the smallest case a recursive function answers directly?",a:["base case","the base case"],w:"Every recursion must reach a base case."}
]});

DETAIL("Debugging like a professional", {
deeper:`<p>Professional debuggers think in terms of <strong>expected versus actual</strong>: at which exact point does the program's state first differ from what you expected? Bisect the code to find that point: add a print halfway through; if the state is already wrong there, the bug is earlier, otherwise later. This is binary search applied to debugging, and it's how bugs in huge programs get cornered. Git even automates it: <code>git bisect</code> finds which commit introduced a bug.</p>
<p>The debugger (<code>breakpoint()</code>, or a red dot in VS Code) lets you pause anywhere and inspect everything without editing code. Key commands in pdb: <code>n</code> (next line), <code>s</code> (step into a call), <code>c</code> (continue), <code>p expr</code> (print a value), <code>l</code> (list nearby code), <code>w</code> (where am I in the call stack), <code>q</code> (quit).</p>
<p>When you fix a bug, write a test that would have caught it. And be suspicious of fixes you don't understand: if you change something and the bug disappears, but you can't explain why, it's often still there.</p>`,
terms:[["bug","A defect that makes a program behave incorrectly."],["breakpoint","A place where the debugger pauses execution."],["stepping","Running one line at a time in a debugger."],["minimal reproduction","The smallest input or code that still shows the bug."],["rubber duck debugging","Explaining code aloud, line by line, to find the flaw."]],
mistakes:["Changing several things at once, so you don't know which one fixed it.","Assuming what a variable holds instead of printing or inspecting it.","Deleting debug prints too early, before the root cause is confirmed."],
recap:["Reproduce, hypothesize, test, fix one thing, repeat.","print(f\"{x=}\") shows names and values.","breakpoint() and IDE debuggers pause and inspect.","Write a test for every bug you fix."],
qs:[
{q:"What does this print?",c:"total = 5\nprint(f\"{total=}\")",a:"total=5",p:1,w:"The = specifier is a quick debug print."},
{q:"What is the first step when you find a bug?",o:["Rewrite the function","Reproduce it reliably","Add try/except around it"],a:1,w:"If you can't reproduce it, you can't confirm a fix."},
{q:"What does this print?",c:"nums = [3, 1, 2]\nbest = 0\nfor i in range(len(nums)):\n    best = max(best, nums[i - 1])\nprint(best)",a:"3",p:1,w:"nums[-1] on the first pass wraps to the last item; still 3 here, which is how such bugs hide."},
{q:"In pdb, which command runs the next line?",o:["n","s","c","q"],a:0,w:"n is next; s steps into function calls."},
{q:"What built-in function call pauses a program in the debugger? Type it with brackets.",a:["breakpoint()"],w:"breakpoint() drops into pdb, or your IDE's debugger."},
{q:"What does this print?",c:"def avg(xs):\n    total = 0\n    for x in xs:\n        total = x\n    return total / len(xs)\nprint(avg([2, 4, 6]))",a:"2.0",p:1,w:"Bug: total = x overwrites instead of adding (should be +=). Tracing reveals it."}
]});

DETAIL("Stacks, queues and hash maps", {
deeper:`<p>These structures are <strong>abstract data types</strong>: defined by what operations they support, not how they're built. A stack promises push and pop at one end; a queue promises adding at the back and removing from the front. Python's list happens to make a great stack, and <code>collections.deque</code> (a "double-ended queue", built as linked blocks of memory) makes a great queue.</p>
<p>The <strong>priority queue</strong> serves the most important item first rather than the oldest. <code>heapq</code> implements it with a <em>binary heap</em> stored in a plain list: push and pop are O(log n), and peeking at the smallest is O(1). Operating systems use priority queues to schedule work, and Dijkstra's shortest path algorithm depends on one.</p>
<p>Hash maps work by computing <code>hash(key)</code>, using it to pick a slot, and handling <strong>collisions</strong> (two keys in one slot) by probing for another. When the table gets about two-thirds full, Python grows it and re-inserts everything. Python's <code>hash()</code> for strings is randomized per run for security, which is why set ordering can differ between runs.</p>`,
terms:[["stack (LIFO)","Last in, first out: push and pop at the same end."],["queue (FIFO)","First in, first out: add at the back, remove from the front."],["deque","A double-ended queue with O(1) operations at both ends."],["heap / priority queue","Always gives the smallest (or highest-priority) item next."],["hash collision","Two keys mapping to the same slot in a hash table."]],
mistakes:["Using list.pop(0) as a queue on large data (O(n) each time).","Popping from an empty list or deque without checking, which raises IndexError.","Expecting heapq to keep the whole list sorted; only the smallest item is guaranteed at index 0."],
recap:["Stack: list.append + list.pop.","Queue: deque.append + deque.popleft.","Priority queue: heapq.heappush + heappop.","Dicts and sets are hash tables: O(1) average lookups."],
qs:[
{q:"What does this print?",c:"s = []\nfor x in \"abc\":\n    s.append(x)\nprint(s.pop(), s.pop())",a:"c b",p:1,w:"A stack returns the most recent item first."},
{q:"What does this print?",c:"from collections import deque\nq = deque()\nfor x in \"abc\":\n    q.append(x)\nprint(q.popleft(), q.popleft())",a:"a b",p:1,w:"A queue returns the oldest item first."},
{q:"What does this print?",c:"import heapq\nh = []\nfor x in [5, 1, 8, 3]:\n    heapq.heappush(h, x)\nprint(heapq.heappop(h), heapq.heappop(h))",a:"1 3",p:1,w:"A min-heap pops the smallest items first."},
{q:"Which structure would you use for an undo button?",o:["Queue","Stack","Set"],a:1,w:"Undo reverses the most recent action first: last in, first out."},
{q:"Why is list.pop(0) slow for big lists?",o:["It sorts the list","Every remaining item shifts left","It copies the list twice"],a:1,w:"Removing from the front is O(n)."},
{q:"What does FIFO stand for?",a:["first in, first out","first in first out"],w:"Queues are FIFO; stacks are LIFO."}
]});

DETAIL("Linked lists and trees", {
deeper:`<p>Trees appear everywhere once you look: your file system, the HTML of every web page (the DOM), the AST of every Python program, org charts, decision trees in machine learning, and the B-trees inside every database index. A <strong>heap</strong> (last lesson) is a tree too, stored cleverly inside a list.</p>
<p>Tree vocabulary: the <strong>root</strong> has no parent; <strong>leaves</strong> have no children; a node's <strong>depth</strong> is its distance from the root; the tree's <strong>height</strong> is the longest root-to-leaf path. A <strong>balanced</strong> tree keeps height around log₂(n), which is what keeps BST operations fast. Self-balancing trees (AVL, red-black) rotate nodes after inserts to stay balanced.</p>
<p>Deleting from a BST is the trickiest operation: a leaf is just removed, a node with one child is replaced by that child, and a node with two children is replaced by its in-order successor (the smallest value in its right subtree). In Python, you'd normally use dicts, sets and <code>sortedcontainers</code> rather than writing trees, but building one teaches how databases and compilers work inside.</p>`,
terms:[["node","An element holding a value and links to other nodes."],["linked list","A chain of nodes, each pointing to the next."],["binary tree","A tree where each node has at most two children."],["binary search tree (BST)","Left subtree smaller, right subtree larger, at every node."],["traversal","Visiting every node in a set order: in-order, pre-order, post-order or level-order."],["height","The number of nodes on the longest path from root to leaf."]],
mistakes:["Inserting sorted data into a plain BST, which makes it a slow chain.","Forgetting the None checks for missing children.","Confusing depth (from the root down to a node) with height (from a node down to its deepest leaf)."],
recap:["Linked lists make front inserts O(1) but indexing O(n).","BSTs give O(log n) search when balanced.","In-order traversal of a BST yields sorted values.","Level-order traversal uses a queue."],
qs:[
{q:"What does this print?",c:"def ins(t, v):\n    if t is None: return {\"v\": v, \"l\": None, \"r\": None}\n    k = \"l\" if v < t[\"v\"] else \"r\"\n    t[k] = ins(t[k], v)\n    return t\ndef inorder(t):\n    return [] if t is None else inorder(t[\"l\"]) + [t[\"v\"]] + inorder(t[\"r\"])\nroot = None\nfor v in [5, 2, 8, 1]: root = ins(root, v)\nprint(inorder(root))",a:"[1, 2, 5, 8]",p:1,w:"In-order traversal of a BST gives sorted order."},
{q:"In a BST, where are all values smaller than the root?",o:["In the right subtree","In the left subtree","At the leaves only"],a:1,w:"That's the BST ordering rule."},
{q:"What does inserting 1, 2, 3, 4, 5 in that order into a plain BST produce?",o:["A balanced tree","A chain where every node has only a right child","A heap"],a:1,w:"Sorted input degenerates the tree into a linked list."},
{q:"Which traversal visits a tree row by row, using a queue?",o:["Pre-order","In-order","Level-order"],a:2,w:"Level-order is breadth-first."},
{q:"What is the name of the node at the top of a tree, which has no parent?",a:["root","the root"],w:"Every tree has exactly one root."},
{q:"What is the time to reach the k-th item of a linked list?",o:["O(1)","O(k)","O(log k)"],a:1,w:"You have to follow k links."}
]});

DETAIL("Graphs: BFS and DFS", {
deeper:`<p>Two ways to store a graph: an <strong>adjacency list</strong> (each node maps to its neighbours) uses memory proportional to the number of edges and suits most real graphs, which are sparse. An <strong>adjacency matrix</strong> (a V×V grid of True/False) answers "is there an edge from A to B?" instantly but uses V² memory.</p>
<p>BFS explores in order of distance, so the first time it reaches a node is via a shortest path (in edges). DFS goes deep; its "discovery and finish" order powers cycle detection and topological sorting. Both must track <code>visited</code>, and both are O(V + E).</p>
<p>When edges have weights, BFS no longer finds shortest paths. <strong>Dijkstra's algorithm</strong> uses a priority queue to always expand the closest unvisited node; it requires non-negative weights. <strong>A*</strong> adds a heuristic (like straight-line distance) to head toward the goal, and is used in games and route planning. Delivery apps solve harder relatives of these problems at huge scale when batching orders and routing drivers.</p>`,
terms:[["graph","Nodes (vertices) connected by edges."],["adjacency list","A dict mapping each node to its neighbours."],["BFS","Breadth-first search: explores by distance using a queue."],["DFS","Depth-first search: goes deep first using a stack or recursion."],["topological sort","An ordering of nodes that respects every dependency."],["Dijkstra's algorithm","Shortest paths with non-negative weights, using a priority queue."]],
mistakes:["Forgetting the visited set, so cycles loop forever.","Using DFS to find shortest paths; it doesn't guarantee them.","Marking nodes visited when popped instead of when queued in BFS, which processes nodes several times."],
recap:["Represent graphs as dicts of neighbour lists.","BFS (queue) finds fewest-edge paths.","DFS (stack or recursion) explores and detects cycles.","Weighted shortest paths need Dijkstra's algorithm."],
qs:[
{q:"What does this print?",c:"from collections import deque\ng = {\"A\": [\"B\", \"C\"], \"B\": [\"D\"], \"C\": [\"D\"], \"D\": []}\nseen, q, order = {\"A\"}, deque([\"A\"]), []\nwhile q:\n    n = q.popleft(); order.append(n)\n    for m in g[n]:\n        if m not in seen: seen.add(m); q.append(m)\nprint(order)",a:"['A', 'B', 'C', 'D']",p:1,w:"BFS visits A, then its neighbours, then theirs."},
{q:"Which algorithm finds the fewest-edge path in an unweighted graph?",o:["DFS","BFS","Binary search"],a:1,w:"BFS explores in order of distance."},
{q:"What does this print?",c:"g = {1: [2, 3], 2: [4], 3: [], 4: []}\ndef dfs(n, out):\n    out.append(n)\n    for m in g[n]: dfs(m, out)\n    return out\nprint(dfs(1, []))",a:"[1, 2, 4, 3]",p:1,w:"DFS goes deep (2 then 4) before visiting 3."},
{q:"What goes wrong without a visited set on a graph with a cycle?",o:["It finds wrong answers but finishes","It loops forever","Nothing"],a:1,w:"The search keeps revisiting the cycle."},
{q:"What is the time complexity of BFS? Type it like O(...).",a:["O(V + E)","O(V+E)","o(v + e)","o(v+e)"],w:"Each vertex and edge is processed once."},
{q:"Ordering courses so prerequisites come first is called a...",o:["topological sort","binary sort","heap sort"],a:0,w:"Topological sorting respects dependencies."}
]});

DETAIL("Problem patterns: two pointers and sliding windows", {
deeper:`<p>The two-pointer technique works on sorted data because each comparison eliminates a whole set of possibilities. In the pair-sum problem, if <code>left + right</code> is too small, then <code>left</code> paired with <em>any</em> other remaining item is also too small, so <code>left</code> can be discarded for good. That reasoning, "this comparison rules out a whole group", is what turns O(n²) into O(n).</p>
<p>Sliding windows come in two kinds. <strong>Fixed-size</strong> windows (best k consecutive days) add one item and remove one each step. <strong>Variable-size</strong> windows grow the right edge and shrink the left edge while a condition is violated, as in "the longest stretch of deliveries under $100 total" or "the longest substring without repeating characters".</p>
<p><strong>Prefix sums</strong> are a related trick: precompute <code>prefix[i]</code> = sum of the first i items, and then any range sum is <code>prefix[j] - prefix[i]</code>, which is O(1) per query after O(n) setup. <code>itertools.accumulate</code> builds prefix sums in one line.</p>`,
terms:[["two pointers","Two indexes moving through data to avoid nested loops."],["sliding window","A range that moves across data, updated incrementally."],["prefix sum","A running total that answers any range-sum query in O(1)."],["pattern recognition","Matching a new problem to a known technique."]],
mistakes:["Using two pointers on unsorted data when the logic depends on order.","Re-summing the whole window each step instead of updating it.","Off-by-one errors at window edges (i - k + 1 for the start)."],
recap:["Two pointers can turn O(n²) pair searches into O(n).","Sliding windows update incrementally: add the new item, subtract the old.","Prefix sums answer range sums in O(1).","Recognizing patterns is most of interview problem-solving."],
qs:[
{q:"What does this print?",c:"nums, k = [2, 1, 5, 1, 3, 2], 3\nwin = sum(nums[:k]); best = win\nfor i in range(k, len(nums)):\n    win += nums[i] - nums[i - k]\n    best = max(best, win)\nprint(best)",a:"9",p:1,w:"The window 5 + 1 + 3 = 9 is the best."},
{q:"What does this print?",c:"from itertools import accumulate\np = [0] + list(accumulate([3, 1, 4, 1, 5]))\nprint(p[4] - p[1])",a:"6",p:1,w:"The range sum of items 1..3 is 1 + 4 + 1."},
{q:"Two pointers for finding a pair summing to a target requires the data to be...",o:["Sorted","Unique","Positive"],a:0,w:"The move rules rely on sorted order."},
{q:"What does this print?",c:"s = \"racecar\"\ni, j = 0, len(s) - 1\nok = True\nwhile i < j:\n    if s[i] != s[j]: ok = False\n    i, j = i + 1, j - 1\nprint(ok)",a:"True",p:1,w:"Two pointers from both ends confirm a palindrome."},
{q:"What is the time complexity of a fixed-size sliding window over n items? Type it like O(...).",a:["O(n)","o(n)"],w:"Each step does constant work."},
{q:"Which technique answers many 'sum of items i to j' queries fastest?",o:["Re-summing each range","Prefix sums","Sorting first"],a:1,w:"Each query becomes one subtraction."}
]});

DETAIL("Dynamic programming", {
deeper:`<p>The name "dynamic programming" was chosen by Richard Bellman in the 1950s partly because it sounded impressive to funding committees; "programming" here means planning, as in a TV programme schedule, not coding. The idea itself is simple: never solve the same subproblem twice.</p>
<p>Debugging DP means printing the table. For small inputs, fill it by hand and compare. Most DP bugs are in base cases (row 0 and column 0) or loop ranges. Once the table version works, look for a <strong>space optimization</strong>: if each row only depends on the previous row, keep just two rows (as in the edit distance solution), cutting memory from O(n·m) to O(m).</p>
<p>To recover the actual solution (which items went in the knapsack, the actual common subsequence), store choices alongside the values, or walk back through the table from the final cell, following whichever neighbour produced each value. This "traceback" is how <code>diff</code> shows exactly which lines changed between two files.</p>`,
terms:[["dynamic programming","Solving problems by combining cached answers to overlapping subproblems."],["memoization","Top-down DP: recursion with a cache."],["tabulation","Bottom-up DP: filling a table with loops."],["recurrence","A formula expressing a solution in terms of smaller solutions."],["optimal substructure","The best overall answer is built from best sub-answers."]],
mistakes:["Getting base cases wrong, like row 0 and column 0 of the table.","Looping knapsack weights upward, which reuses an item several times.","Using DP when a simple greedy or formula already works."],
recap:["DP = recursion + never repeating work.","Define the subproblem, the recurrence, base cases and an order.","Top-down uses a cache; bottom-up fills a table.","Classics: coin change, knapsack, LCS, edit distance."],
qs:[
{q:"What does this print?",c:"ways = [1, 1]\nfor i in range(2, 6):\n    ways.append(ways[-1] + ways[-2])\nprint(ways[5])",a:"8",p:1,w:"1, 1, 2, 3, 5, 8: ways to climb 5 steps taking 1 or 2 at a time."},
{q:"What does this print?",c:"coins, amt = [1, 3, 4], 6\nbest = [0] + [99] * amt\nfor a in range(1, amt + 1):\n    for c in coins:\n        if c <= a: best[a] = min(best[a], best[a - c] + 1)\nprint(best[amt])",a:"2",p:1,w:"3 + 3 uses two coins; greedy would use three (4 + 1 + 1)."},
{q:"Which two properties make a problem suitable for DP?",o:["Sorted input and unique values","Optimal substructure and overlapping subproblems","Recursion and loops"],a:1,w:"Those are the two classic conditions."},
{q:"What's the difference between memoization and tabulation?",o:["Memoization is top-down with a cache; tabulation is bottom-up with a table","They're unrelated to DP","Tabulation uses recursion"],a:0,w:"Both avoid repeated work; they differ in direction."},
{q:"What is the edit distance between \"cat\" and \"cut\"? Type the number.",a:"1",w:"One replacement: a → u."},
{q:"What is the length of the longest common subsequence of \"ABC\" and \"AXC\"? Type the number.",a:"2",w:"\"AC\" appears in order in both."}
]});

DETAIL("Greedy algorithms and backtracking", {
deeper:`<p>Proving a greedy algorithm correct usually uses an <strong>exchange argument</strong>: take any optimal solution and show you can swap in the greedy choice without making it worse. For interval scheduling: the event that ends earliest can replace the first event of any optimal schedule, since it leaves at least as much room afterwards. If you can't find such an argument, test the greedy idea against brute force on many small random inputs before trusting it.</p>
<p>Backtracking explores a <strong>state-space tree</strong>: each level is a decision, each branch a choice. Pruning cuts whole subtrees: in N-queens, placing a queen that's already attacked is rejected immediately, so millions of hopeless boards are never built. Good pruning and good choice ordering (try the most constrained decision first) can make exponential searches practical.</p>
<p>Many hard real-world problems (route planning, scheduling shifts, packing deliveries) are <strong>NP-hard</strong>: no known algorithm solves every case quickly. Practical systems combine heuristics, greedy starts, and pruned search to get good answers fast, even without a guarantee of the best one.</p>`,
terms:[["greedy algorithm","Makes the locally best choice at each step without reconsidering."],["exchange argument","A proof technique showing the greedy choice can't hurt."],["backtracking","Building solutions step by step and undoing choices that fail."],["pruning","Abandoning a branch as soon as it can't lead to a valid solution."],["NP-hard","A class of problems with no known fast exact algorithm."]],
mistakes:["Assuming greedy is optimal without checking; it fails for coins 1, 3, 4.","Forgetting to undo a choice after exploring it in backtracking.","Appending the working list itself to the results instead of a copy (current[:])."],
recap:["Greedy is fast and simple but only correct when provable.","Earliest-finish-first solves interval scheduling.","Backtracking: choose, explore, un-choose.","Pruning keeps exponential searches practical."],
qs:[
{q:"What does this print?",c:"ev = [(1, 4), (3, 5), (0, 6), (5, 7), (8, 9)]\nend, n = -1, 0\nfor s, e in sorted(ev, key=lambda x: x[1]):\n    if s >= end:\n        n += 1; end = e\nprint(n)",a:"3",p:1,w:"(1,4), (5,7) and (8,9) fit without overlapping."},
{q:"What does this print?",c:"res = []\ndef bt(cur, rest):\n    if not rest:\n        res.append(cur); return\n    for i in range(len(rest)):\n        bt(cur + rest[i], rest[:i] + rest[i+1:])\nbt(\"\", \"abc\")\nprint(len(res), res[0])",a:"6 abc",p:1,w:"3! = 6 permutations, starting with abc."},
{q:"For coins 1, 3 and 4 and amount 6, what does greedy (largest coin first) give?",o:["2 coins","3 coins","4 coins"],a:1,w:"4 + 1 + 1 = 3 coins, but 3 + 3 = 2 is optimal."},
{q:"In backtracking, what must happen after exploring a choice?",o:["Restart from scratch","Undo the choice","Sort the results"],a:1,w:"Undo, then try the next option."},
{q:"How many solutions does the 8-queens puzzle have? Type the number.",a:"92",w:"There are 92 ways to place 8 non-attacking queens."},
{q:"Which greedy rule maximizes the number of non-overlapping events?",o:["Shortest event first","Earliest start first","Earliest finish first"],a:2,w:"Finishing early leaves the most room for others."}
]});

DETAIL("Level project: text analyzer", {
deeper:`<p>Word counting is the "hello world" of text processing, and the same pipeline powers search engines: <strong>tokenize</strong> (split into words), <strong>normalize</strong> (lowercase, strip punctuation), optionally remove <strong>stop words</strong> (the, and, of), then count. Real systems add <strong>stemming</strong> or <strong>lemmatization</strong> (treating "lifting", "lifted" and "lifts" as "lift").</p>
<p>A smarter measure than raw counts is <strong>TF-IDF</strong> (term frequency × inverse document frequency): a word scores highly in a document if it's common there but rare across all documents. That's how a search engine knows "deadlift" says more about a page than "the" does, and it's a classic first step in natural language processing.</p>
<p>Your sort key <code>(-count, word)</code> is worth remembering: negate a number to sort it descending while another key stays ascending. It's a pattern you'll use in leaderboards, reports and rankings.</p>`,
terms:[["tokenization","Splitting text into words or other units."],["normalization","Making text consistent: lowercase, no punctuation."],["stop words","Very common words often ignored in analysis."],["frequency","How often something occurs."],["TF-IDF","A score for how characteristic a word is of one document."]],
mistakes:["Counting \"Squat\" and \"squat,\" as different words.","Breaking ties inconsistently, so output order changes between runs.","Forgetting that text which is only punctuation produces empty words."],
recap:["Tokenize, normalize, filter, count.","Sort by (-count, word) for ranked output with stable ties.","Handle empty input explicitly.","Real text analysis adds stop words, stemming and TF-IDF."],
qs:[
{q:"What does this print?",c:"w = \"Hello, hello! HELLO?\".lower().split()\nprint([x.strip(\",!?\") for x in w])",a:"['hello', 'hello', 'hello']",p:1,w:"Lowercasing and stripping punctuation normalizes the words."},
{q:"What does this print?",c:"c = {\"b\": 2, \"a\": 2, \"c\": 5}\nprint(sorted(c.items(), key=lambda kv: (-kv[1], kv[0])))",a:"[('c', 5), ('a', 2), ('b', 2)]",p:1,w:"Count descending, then alphabetically for ties."},
{q:"What are words like 'the' and 'and' often called in text analysis?",o:["Stop words","Keywords","Tokens only"],a:0,w:"Stop words are usually filtered out."},
{q:"What does this print?",c:"print(max([\"abc\", \"de\", \"fgh\"], key=len))",a:"abc",p:1,w:"max returns the first of the tied longest items."},
{q:"What is splitting text into words called?",o:["Normalization","Tokenization","Lemmatization"],a:1,w:"Tokens are the units of text analysis."}
]});
