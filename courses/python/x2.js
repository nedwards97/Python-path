ADD(2, "How to solve any problem",
{t:"Numerical methods: guess, approximate, bisect",m:25,
b:`<p>Some problems have no neat formula, but a computer can still find the answer by searching cleverly. These techniques open MIT's intro course, because they show what computation adds to maths.</p>
<h3>1. Guess-and-check (exhaustive enumeration)</h3>
<p>Try every candidate until one works. Finding the integer cube root of 27: try 0, 1, 2, 3 → 3³ = 27. It's simple and correct, but slow for big search spaces, and it only finds exact answers.</p>
<h3>2. Approximation</h3>
<p>Most real answers (√2, interest rates, physics) aren't exact, so we accept an answer within an error tolerance, <strong>epsilon</strong> (ε): stop when <code>abs(guess ** 2 - x) &lt; epsilon</code>. Stepping the guess up by a tiny amount works, but it can take millions of steps, and if the step is too big, it can jump past the answer completely.</p>
<h3>3. Bisection search</h3>
<p>Binary search applied to numbers. The answer for √x lies between <code>low = 0</code> and <code>high = max(1, x)</code>. Guess the midpoint: if guess² is too big, the answer is in the lower half, so <code>high = guess</code>; if too small, <code>low = guess</code>. Each step halves the interval, so it reaches 10-digit accuracy in about 40 steps. It works for any problem where you can tell whether a guess is too high or too low: square roots, loan payments, break-even prices.</p>
<h3>4. Newton's method (Newton–Raphson)</h3>
<p>Even faster: improve the guess using the slope. For √x: <code>guess = guess - (guess**2 - x) / (2 * guess)</code>. The number of correct digits roughly doubles each step. Your calculator's square root key uses ideas like this.</p>
<h3>Floating-point care</h3>
<p>Because floats are approximate, never loop <code>while guess**2 != x</code>: it may never become exactly equal. Always use an epsilon, and also cap the number of steps.</p>`,
ex:R`x = 27
for guess in range(x + 1):            # guess-and-check
    if guess ** 3 == x:
        print("cube root of", x, "is", guess)

def sqrt_bisect(x, eps=1e-10):
    low, high, steps = 0.0, max(1.0, x), 0
    guess = (low + high) / 2
    while abs(guess ** 2 - x) >= eps:
        if guess ** 2 > x:
            high = guess
        else:
            low = guess
        guess = (low + high) / 2
        steps += 1
    return guess, steps

def sqrt_newton(x, eps=1e-10):
    guess, steps = x / 2 or 1.0, 0
    while abs(guess ** 2 - x) >= eps:
        guess -= (guess ** 2 - x) / (2 * guess)
        steps += 1
    return guess, steps

print(sqrt_bisect(2), sqrt_newton(2), 2 ** 0.5)
print(sqrt_bisect(0.25))`,
task:`<ol><li><code>cube_root(x, eps=1e-9)</code>: use bisection to find the cube root of any real number (negatives included: the cube root of −8 is −2), accurate so that <code>abs(guess ** 3 - x) &lt; eps</code>. Hint: for |x| &lt; 1 the root is bigger than x in size, so search between <code>-max(1, abs(x))</code> and <code>max(1, abs(x))</code>.</li><li><code>monthly_payment(principal, annual_rate, months)</code>: use bisection to find the smallest monthly payment, accurate to within 1 cent, that pays off a loan. Simulate each month: <code>balance = balance * (1 + annual_rate / 12) - payment</code>. Return it rounded to 2 decimals. No loan formula allowed.</li></ol>`,
st:R`def cube_root(x, eps=1e-9):
    pass

def monthly_payment(principal, annual_rate, months):
    pass
`,
ck:R`cr = g["cube_root"]; mp = g["monthly_payment"]
for x in (27, -8, 2, 0.001, 1000000, 0):
    r = cr(x)
    assert abs(r ** 3 - x) < 1e-6, f"cube_root({x}) is off: got {r}"
assert "**" in src and "1/3" not in src.replace(" ", "") and "1.0/3" not in src.replace(" ", ""), "Use bisection, not x ** (1/3)"
def ref(P, r, n):
    i = r / 12
    return P * i / (1 - (1 + i) ** -n)
for P, r, n in ((10000, 0.06, 36), (2500, 0.18, 12), (300000, 0.065, 360)):
    got = mp(P, r, n)
    assert isinstance(got, float) and abs(got - ref(P, r, n)) <= 0.011, f"monthly_payment({P}, {r}, {n}) should be about {ref(P, r, n):.2f}, got {got}"
assert "for " in src.split("def monthly_payment", 1)[0] + src.split("def monthly_payment", 1)[1] and "while" in src.split("def monthly_payment", 1)[1], "Use bisection (a while loop) with a month-by-month simulation"`,
h:`monthly_payment: low = principal / months / 2 (too small), high = principal * (1 + annual_rate) (too big). While high - low > 0.001: mid; simulate all months; if the final balance is > 0, low = mid, else high = mid. Return round(high, 2).`,
s:R`def cube_root(x, eps=1e-9):
    low, high = -max(1.0, abs(x)), max(1.0, abs(x))
    guess = (low + high) / 2
    for _ in range(500):
        if abs(guess ** 3 - x) < eps:
            break
        if guess ** 3 > x:
            high = guess
        else:
            low = guess
        guess = (low + high) / 2
    return guess

def remaining(principal, annual_rate, months, payment):
    balance = principal
    for _ in range(months):
        balance = balance * (1 + annual_rate / 12) - payment
    return balance

def monthly_payment(principal, annual_rate, months):
    low, high = 0.0, principal * (1 + annual_rate)
    while high - low > 0.001:
        mid = (low + high) / 2
        if remaining(principal, annual_rate, months, mid) > 0:
            low = mid
        else:
            high = mid
    return round(high, 2)`}
);

ADD(2, "Stacks, queues and hash maps",
{t:"Linked lists and trees",m:28,
b:`<p>Lists, dicts and sets are built in. Two other structures appear constantly in computer science, and you build them from <strong>nodes</strong> that point to other nodes. (In Level 3 you'll write nodes as classes; here simple dicts keep the focus on the idea.)</p>
<h3>Linked lists</h3>
<p>Each node holds a value and a link to the next node: <code>{"value": 3, "next": node_b}</code>, with <code>None</code> at the end. Inserting at the front is O(1) (no shifting like a Python list), but reaching item <em>k</em> means walking k links, which is O(k). Linked structures underlie queues, undo histories and hash map internals.</p>
<h3>Trees</h3>
<p>A <strong>tree</strong> is nodes with children: a root at the top, branches, and leaves with no children. Folder structures, HTML pages, comment threads, org charts and the AST Python builds from your code (Level 7) are all trees. A <strong>binary tree</strong> gives each node at most two children, <em>left</em> and <em>right</em>.</p>
<h3>Binary search trees (BST)</h3>
<p>A binary tree with one rule: everything in a node's <em>left</em> subtree is smaller, and everything in its <em>right</em> subtree is larger. Searching is then like binary search: at each node, go left or right. In a balanced tree that's O(log n) for search and insert. If you insert values already in order, the tree degenerates into a chain and becomes O(n); real databases use self-balancing variants (B-trees, red-black trees) to prevent that.</p>
<h3>Traversals</h3>
<p>Ways to visit every node, all naturally recursive:</p>
<ul><li><strong>In-order</strong> (left, node, right): visits a BST's values in sorted order.</li><li><strong>Pre-order</strong> (node, left, right): copying a tree, printing folder structures.</li><li><strong>Post-order</strong> (left, right, node): deleting, or computing folder sizes from the bottom up.</li><li><strong>Level-order</strong> (breadth-first): row by row, using a queue.</li></ul>`,
ex:R`# Linked list built from dicts
c = {"value": "row", "next": None}
b = {"value": "bench", "next": c}
head = {"value": "squat", "next": b}
head = {"value": "warmup", "next": head}     # O(1) insert at front
node = head
while node:
    print(node["value"], end=" -> ")
    node = node["next"]
print("None")

# Binary search tree built from dicts
def insert(tree, value):
    if tree is None:
        return {"value": value, "left": None, "right": None}
    side = "left" if value < tree["value"] else "right"
    tree[side] = insert(tree[side], value)
    return tree

def in_order(tree):
    if tree is None:
        return []
    return in_order(tree["left"]) + [tree["value"]] + in_order(tree["right"])

root = None
for v in [50, 30, 70, 20, 40, 60, 80]:
    root = insert(root, v)
print(in_order(root))
print(root["left"]["right"]["value"])`,
task:`<p>Using the same dict-based BST (the starter includes <code>insert</code>), write:</p><ol><li><code>contains(tree, value)</code>: True or False, walking left or right (don't collect all the values).</li><li><code>height(tree)</code>: the number of nodes on the longest path from the root down (empty tree = 0, one node = 1).</li><li><code>min_value(tree)</code>: the smallest value (keep going left).</li><li><code>level_order(tree)</code>: a list of values row by row, left to right, using <code>collections.deque</code>.</li></ol>`,
st:R`from collections import deque

def insert(tree, value):
    if tree is None:
        return {"value": value, "left": None, "right": None}
    side = "left" if value < tree["value"] else "right"
    tree[side] = insert(tree[side], value)
    return tree

def contains(tree, value):
    pass

def height(tree):
    pass

def min_value(tree):
    pass

def level_order(tree):
    pass
`,
ck:R`ins = g["insert"]; co = g["contains"]; he = g["height"]; mn = g["min_value"]; lo = g["level_order"]
root = None
for v in [50, 30, 70, 20, 40, 60, 80, 65]:
    root = ins(root, v)
assert co(root, 65) and co(root, 20) and not co(root, 55) and not co(None, 1), "contains is wrong"
assert he(root) == 4 and he(None) == 0 and he(ins(None, 1)) == 1, "height is wrong (this tree has height 4)"
assert mn(root) == 20, "min_value should be 20"
assert lo(root) == [50, 30, 70, 20, 40, 60, 80, 65] and lo(None) == [], "level_order is wrong"
chain = None
for v in range(1, 11):
    chain = ins(chain, v)
assert he(chain) == 10, "Inserting sorted values makes a chain of height 10"`,
h:`contains: while tree: compare, return True on a match, else tree = tree["left"] or tree["right"]. height: 1 + max(height(left), height(right)). level_order: q = deque([tree]); popleft each node and append its non-None children.`,
s:R`from collections import deque

def insert(tree, value):
    if tree is None:
        return {"value": value, "left": None, "right": None}
    side = "left" if value < tree["value"] else "right"
    tree[side] = insert(tree[side], value)
    return tree

def contains(tree, value):
    while tree is not None:
        if value == tree["value"]:
            return True
        tree = tree["left"] if value < tree["value"] else tree["right"]
    return False

def height(tree):
    if tree is None:
        return 0
    return 1 + max(height(tree["left"]), height(tree["right"]))

def min_value(tree):
    while tree["left"] is not None:
        tree = tree["left"]
    return tree["value"]

def level_order(tree):
    if tree is None:
        return []
    out, q = [], deque([tree])
    while q:
        node = q.popleft()
        out.append(node["value"])
        for child in (node["left"], node["right"]):
            if child is not None:
                q.append(child)
    return out`},
{t:"Graphs: BFS and DFS",m:28,
b:`<p>A <strong>graph</strong> is a set of <strong>nodes</strong> (vertices) connected by <strong>edges</strong>. Road maps, social networks, the internet, course prerequisites, package dependencies and delivery routes are all graphs. Trees are a special case: graphs with no cycles.</p>
<h3>Representing a graph</h3>
<p>The usual way in Python is an <strong>adjacency list</strong>: a dict mapping each node to its neighbours: <code>{"A": ["B", "C"], "B": ["D"], ...}</code>. Edges can be <em>directed</em> (one-way streets) or <em>undirected</em>, and <em>weighted</em> (distances, costs) or not.</p>
<h3>Breadth-first search (BFS)</h3>
<p>Explore outward in rings: all neighbours first, then their neighbours, using a <strong>queue</strong>. Because it explores in order of distance, BFS finds the <strong>shortest path</strong> (fewest edges) in an unweighted graph. Keep a <code>visited</code> set so you never process a node twice; without it, cycles loop forever.</p>
<h3>Depth-first search (DFS)</h3>
<p>Go as deep as possible down one path before backtracking, using a <strong>stack</strong> or recursion. Good for: "can I reach X at all?", finding connected groups, detecting cycles, solving mazes and puzzles, and <strong>topological sorting</strong> (an order that respects dependencies, like which courses to take first, or the order pip installs packages).</p>
<h3>Beyond</h3>
<p>For <em>weighted</em> shortest paths (real driving distances), <strong>Dijkstra's algorithm</strong> uses a priority queue (<code>heapq</code>) instead of a plain queue; map apps use refinements of it. Both BFS and DFS visit every node and edge once: O(V + E). Grids are graphs too: each cell's neighbours are up, down, left and right.</p>`,
ex:R`from collections import deque

graph = {
    "Home": ["Gym", "Store"], "Gym": ["Home", "Park"], "Store": ["Home", "Park", "Mall"],
    "Park": ["Gym", "Store", "Lake"], "Mall": ["Store"], "Lake": ["Park"],
}

def bfs_path(graph, start, goal):
    q = deque([[start]])
    visited = {start}
    while q:
        path = q.popleft()
        if path[-1] == goal:
            return path
        for nxt in graph[path[-1]]:
            if nxt not in visited:
                visited.add(nxt)
                q.append(path + [nxt])
    return None

def dfs(graph, node, visited=None):
    visited = visited if visited is not None else []
    visited.append(node)
    for nxt in graph[node]:
        if nxt not in visited:
            dfs(graph, nxt, visited)
    return visited

print(bfs_path(graph, "Home", "Lake"))
print(dfs(graph, "Home"))`,
task:`<ol><li><code>shortest_steps(grid, start, goal)</code>: <code>grid</code> is a list of strings where <code>#</code> is a wall and <code>.</code> is open. Return the fewest moves (up, down, left, right) from <code>start</code> to <code>goal</code> (both <code>(row, col)</code> tuples), or −1 if unreachable. Use BFS.</li><li><code>course_order(prereqs)</code>: <code>prereqs</code> maps each course to the list of courses that must come <em>before</em> it. Return a valid order containing every course, choosing alphabetically among the courses that are ready at each step, or <code>None</code> if there's a cycle.</li></ol>`,
st:R`from collections import deque

MAZE = [
    "..#....",
    ".##.##.",
    "...#...",
    "#.....#",
]

def shortest_steps(grid, start, goal):
    pass

def course_order(prereqs):
    pass

print(shortest_steps(MAZE, (0, 0), (0, 6)))
print(course_order({"Calc 2": ["Calc 1"], "Physics": ["Calc 1"], "Calc 1": [], "ML": ["Calc 2", "Python"], "Python": []}))
`,
ck:R`ss = g["shortest_steps"]; co = g["course_order"]; M = g["MAZE"]
assert ss(M, (0, 0), (0, 6)) == 12, f"shortest_steps(MAZE, (0,0), (0,6)) should be 12, got {ss(M, (0, 0), (0, 6))}"
assert ss(M, (0, 0), (0, 0)) == 0 and ss(M, (0, 0), (2, 2)) == 4, "Check simple cases"
assert ss([".#.", ".#.", ".#."], (0, 0), (0, 2)) == -1, "Unreachable goals should give -1"
r = co({"Calc 2": ["Calc 1"], "Physics": ["Calc 1"], "Calc 1": [], "ML": ["Calc 2", "Python"], "Python": []})
assert r == ["Calc 1", "Calc 2", "Physics", "Python", "ML"], f"course_order is wrong: {r}"
assert co({"A": ["B"], "B": ["A"]}) is None, "A cycle should return None"
assert co({}) == [], "No courses -> []"`,
h:`Grid BFS: queue of (row, col, steps); for each of the 4 directions check bounds, wall and visited. Courses: repeatedly pick the alphabetically first course whose prerequisites are all already in the order; if none is ready but courses remain, return None.`,
s:R`from collections import deque

MAZE = [
    "..#....",
    ".##.##.",
    "...#...",
    "#.....#",
]

def shortest_steps(grid, start, goal):
    rows, cols = len(grid), len(grid[0])
    q = deque([(start, 0)])
    seen = {start}
    while q:
        (r, c), steps = q.popleft()
        if (r, c) == goal:
            return steps
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != "#" and (nr, nc) not in seen:
                seen.add((nr, nc))
                q.append(((nr, nc), steps + 1))
    return -1

def course_order(prereqs):
    order, taken = [], set()
    remaining = set(prereqs)
    while remaining:
        ready = sorted(c for c in remaining if all(p in taken for p in prereqs[c]))
        if not ready:
            return None
        course = ready[0]
        order.append(course)
        taken.add(course)
        remaining.remove(course)
    return order

print(shortest_steps(MAZE, (0, 0), (0, 6)))
print(course_order({"Calc 2": ["Calc 1"], "Physics": ["Calc 1"], "Calc 1": [], "ML": ["Calc 2", "Python"], "Python": []}))`}
);

ADD(2, "Problem patterns: two pointers and sliding windows",
{t:"Dynamic programming",m:30,
b:`<p><strong>Dynamic programming</strong> (DP) solves a big problem by combining answers to overlapping smaller problems, computing each smaller answer <strong>once</strong>. You've seen the idea already: memoized Fibonacci went from exponential to linear time.</p>
<h3>When DP applies</h3>
<ul><li><strong>Optimal substructure:</strong> the best answer is built from best answers to subproblems.</li><li><strong>Overlapping subproblems:</strong> the same subproblems come up again and again.</li></ul>
<p>Typical signals: "how many ways...", "minimum cost...", "maximum value...", "longest...", "can you make exactly...".</p>
<h3>Two styles</h3>
<ul><li><strong>Top-down (memoization):</strong> write the natural recursive solution, then cache results with <code>@lru_cache</code> or a dict.</li><li><strong>Bottom-up (tabulation):</strong> fill a table from the smallest subproblems upward with loops. No recursion limit, often faster, and sometimes you only need to keep the last row.</li></ul>
<h3>The recipe</h3>
<ol><li>Define the subproblem in words: "<code>ways[n]</code> = number of ways to climb n steps".</li><li>Write the <strong>recurrence</strong>: <code>ways[n] = ways[n-1] + ways[n-2]</code>.</li><li>Set the base cases: <code>ways[0] = 1</code>, <code>ways[1] = 1</code>.</li><li>Choose an order that computes each value after the ones it depends on.</li></ol>
<h3>Classic DP problems</h3>
<p>Coin change (fewest coins for an amount, where greedy fails: with coins 1, 3 and 4, greedy makes 6 as 4+1+1 but the best is 3+3), the 0/1 knapsack (best value within a weight limit), longest common subsequence (what <code>diff</code> and Git use to compare files), edit distance (spell-checkers), and many route and scheduling problems.</p>`,
ex:R`from functools import lru_cache

@lru_cache(maxsize=None)
def climb(n):                         # top-down
    if n <= 1:
        return 1
    return climb(n - 1) + climb(n - 2)

def climb_table(n):                   # bottom-up
    ways = [1, 1] + [0] * (n - 1)
    for i in range(2, n + 1):
        ways[i] = ways[i - 1] + ways[i - 2]
    return ways[n]

print(climb(40), climb_table(40))

def min_coins(coins, amount):
    best = [0] + [float("inf")] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                best[a] = min(best[a], best[a - c] + 1)
    return best[amount] if best[amount] != float("inf") else -1

print(min_coins([1, 3, 4], 6), min_coins([2], 3))`,
task:`<ol><li><code>knapsack(items, capacity)</code>: <code>items</code> is a list of <code>(weight, value)</code>. Return the maximum total value that fits within the capacity, using each item at most once. Use a bottom-up table: <code>best[w]</code> = best value with capacity w, looping weights <strong>downward</strong> for each item so it isn't reused.</li><li><code>lcs(a, b)</code>: the length of the longest common subsequence of two strings (characters in order, not necessarily adjacent). <code>lcs("ABCBDAB", "BDCABA")</code> → 4.</li><li><code>edit_distance(a, b)</code>: the minimum number of single-character inserts, deletes or replacements to turn a into b. <code>edit_distance("kitten", "sitting")</code> → 3.</li></ol>`,
st:R`def knapsack(items, capacity):
    pass

def lcs(a, b):
    pass

def edit_distance(a, b):
    pass
`,
ck:R`import time
ks = g["knapsack"]; l = g["lcs"]; ed = g["edit_distance"]
assert ks([(1, 1), (3, 4), (4, 5), (5, 7)], 7) == 9, "knapsack example should be 9"
assert ks([(10, 60), (20, 100), (30, 120)], 50) == 220 and ks([], 10) == 0 and ks([(5, 10)], 4) == 0, "knapsack is wrong"
assert l("ABCBDAB", "BDCABA") == 4 and l("", "abc") == 0 and l("abc", "abc") == 3, "lcs is wrong"
assert ed("kitten", "sitting") == 3 and ed("", "abc") == 3 and ed("flaw", "lawn") == 2 and ed("same", "same") == 0, "edit_distance is wrong"
t = time.perf_counter(); r = l("ACGT" * 75, "TGCA" * 75); t = time.perf_counter() - t
assert t < 1.5, f"lcs is too slow ({t:.1f}s) on 300-character strings. Use a table instead of plain recursion."
items = [(w, w * 3 % 17 + 1) for w in range(1, 60)]
t = time.perf_counter(); ks(items, 500); t = time.perf_counter() - t
assert t < 1.5, f"knapsack is too slow ({t:.1f}s). Use the 1-D table."`,
h:`lcs: table t of size (len(a)+1) x (len(b)+1); if a[i-1] == b[j-1]: t[i][j] = t[i-1][j-1] + 1 else max(t[i-1][j], t[i][j-1]). edit_distance: row 0 is 0..len(b), column 0 is 0..len(a); otherwise min of delete, insert, replace (+1 unless the characters match).`,
s:R`def knapsack(items, capacity):
    best = [0] * (capacity + 1)
    for weight, value in items:
        for w in range(capacity, weight - 1, -1):
            best[w] = max(best[w], best[w - weight] + value)
    return best[capacity]

def lcs(a, b):
    t = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                t[i][j] = t[i - 1][j - 1] + 1
            else:
                t[i][j] = max(t[i - 1][j], t[i][j - 1])
    return t[len(a)][len(b)]

def edit_distance(a, b):
    prev = list(range(len(b) + 1))
    for i in range(1, len(a) + 1):
        cur = [i] + [0] * len(b)
        for j in range(1, len(b) + 1):
            cost = 0 if a[i - 1] == b[j - 1] else 1
            cur[j] = min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost)
        prev = cur
    return prev[len(b)]`},
{t:"Greedy algorithms and backtracking",m:25,
b:`<h3>Greedy algorithms</h3>
<p>A <strong>greedy</strong> algorithm makes the choice that looks best right now and never reconsiders. When it works, it's simple and fast. The register change-maker in this level's first lesson was greedy, and it gives the fewest coins for US coins. But greedy is only correct when you can prove a locally best choice never ruins the overall answer, and with coins 1, 3 and 4 it fails (that's what DP is for).</p>
<p>A classic greedy success is <strong>interval scheduling</strong>: to fit the most non-overlapping events (deliveries, meetings, gym classes) into a day, repeatedly take the one that <em>finishes earliest</em>. That choice provably leaves the most room for the rest. Others: Dijkstra's shortest paths, Huffman compression, and minimum spanning trees.</p>
<h3>Backtracking</h3>
<p><strong>Backtracking</strong> builds a solution step by step, and as soon as a partial solution can't work, it undoes the last choice and tries the next option. It's a smart version of trying everything: it prunes dead ends early. The shape is always the same:</p>
<pre>def solve(partial):
    if partial is a complete solution: record it; return
    for choice in options(partial):
        if choice is allowed:
            make the choice
            solve(partial)
            undo the choice</pre>
<p>Used for: generating all subsets, permutations and combinations; Sudoku and crossword solvers; the N-queens puzzle; route planning with constraints. The worst case is still exponential, so pruning matters.</p>`,
ex:R`def max_events(events):
    chosen, last_end = [], float("-inf")
    for start, end, name in sorted(events, key=lambda e: e[1]):
        if start >= last_end:
            chosen.append(name)
            last_end = end
    return chosen

events = [(9, 11, "legs"), (10, 12, "yoga"), (11, 13, "spin"), (12, 14, "core"), (13, 15, "swim")]
print(max_events(events))

def permutations(items):
    results, current, used = [], [], [False] * len(items)
    def backtrack():
        if len(current) == len(items):
            results.append(current[:])
            return
        for i, x in enumerate(items):
            if not used[i]:
                used[i] = True; current.append(x)
                backtrack()
                current.pop(); used[i] = False       # undo
    backtrack()
    return results

print(permutations("ABC"))`,
task:`<ol><li><code>subsets_summing(nums, target)</code>: return every combination of <strong>distinct positions</strong> from <code>nums</code> (positive integers) that adds up to target, as sorted lists, in the order your backtracking finds them when choosing indexes in increasing order. Prune: stop exploring a branch once the running sum exceeds target. <code>subsets_summing([2, 3, 5, 7], 10)</code> → <code>[[2, 3, 5], [3, 7]]</code>.</li><li><code>n_queens(n)</code>: the number of ways to place n queens on an n×n chessboard so that none attack each other (no shared row, column or diagonal). <code>n_queens(6)</code> → 4, <code>n_queens(8)</code> → 92.</li></ol>`,
st:R`def subsets_summing(nums, target):
    pass

def n_queens(n):
    pass
`,
ck:R`ss = g["subsets_summing"]; nq = g["n_queens"]
assert ss([2, 3, 5, 7], 10) == [[2, 3, 5], [3, 7]], f"Got {ss([2, 3, 5, 7], 10)}"
assert ss([1, 1, 2], 2) == [[1, 1], [2]], "Equal values at different positions count separately"
assert ss([5], 3) == [] and ss([], 0) == [[]], "Edge cases: [5] -> [], and an empty selection sums to 0"
assert [nq(n) for n in (1, 2, 3, 4, 5, 6, 8)] == [1, 0, 0, 2, 10, 4, 92], "n_queens counts are wrong"`,
h:`subsets: def bt(start, chosen, total): if total == target: record a sorted copy and return (adding more positive numbers can only overshoot); for i in range(start, len(nums)): if total + nums[i] <= target: choose, bt(i + 1, ...), undo. Queens: place row by row, tracking used columns and both diagonals (r - c and r + c) in sets.`,
s:R`def subsets_summing(nums, target):
    results, chosen = [], []
    def bt(start, total):
        if total == target:
            results.append(sorted(chosen))
            return
        for i in range(start, len(nums)):
            if total + nums[i] <= target:
                chosen.append(nums[i])
                bt(i + 1, total + nums[i])
                chosen.pop()
    bt(0, 0)
    return results

def n_queens(n):
    cols, diag1, diag2 = set(), set(), set()
    def place(row):
        if row == n:
            return 1
        count = 0
        for c in range(n):
            if c in cols or row - c in diag1 or row + c in diag2:
                continue
            cols.add(c); diag1.add(row - c); diag2.add(row + c)
            count += place(row + 1)
            cols.remove(c); diag1.remove(row - c); diag2.remove(row + c)
        return count
    return place(0)`}
);

MORE(2, {
predict:[
{c:'lo, hi = 0, 16\nfor _ in range(3):\n    mid = (lo + hi) // 2\n    lo = mid\nprint(lo)',a:"14",o:["14","8","12"],why:"lo moves to 8, then 12, then 14."},
{c:'from functools import lru_cache\n@lru_cache\ndef f(n):\n    return n if n < 2 else f(n-1) + f(n-2)\nprint(f(10))',a:"55",o:["55","89","10"],why:"The 10th Fibonacci number is 55."},
{c:'g = {"A": ["B"], "B": ["C"], "C": []}\nprint(len(g["A"]) + len(g["C"]))',a:"1",o:["1","2","3"],why:"A has one neighbour and C has none."}
],
bugs:[
{c:'def bfs(graph, start):\n    order, q = [], [start]\n    while q:\n        n = q.pop(0)\n        order.append(n)\n        q.extend(graph[n])\n    return order\nprint(bfs({"A": ["B"], "B": ["A"]}, "A"))',o:"['A', 'B']",tip:"Without a visited set, a cycle loops forever. (This one gets stopped.)"}
]});
