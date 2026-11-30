DETAIL("Lists: storing many things", {
deeper:`<p>Under the hood, a Python list is a <strong>dynamic array</strong>: a block of memory holding references to objects, stored side by side. That's why <code>lst[i]</code> is instant at any position: Python calculates where item i lives. Appending to the end is fast too (Python reserves spare room as the list grows). But inserting or removing at the <em>front</em> means shifting every other item along, which gets slow for big lists.</p>
<p>Indexing past the end raises <code>IndexError</code>, but <strong>slicing never does</strong>: <code>lst[10:20]</code> on a short list just returns what exists, possibly <code>[]</code>. Slices always create a new list, so <code>copy = lst[:]</code> is a quick (shallow) copy.</p>
<p>You can assign to slices to replace several items at once, and <code>del lst[i]</code> deletes by position. <code>list("abc")</code> turns any iterable into a list: <code>['a', 'b', 'c']</code>. <code>[0] * 5</code> makes <code>[0, 0, 0, 0, 0]</code>, handy for counters, but never use that trick with inner lists (Level 1, lesson 6 explains why).</p>`,
terms:[["list","An ordered, changeable collection: [1, 2, 3]."],["index","An item's position, starting at 0; negative indexes count from the end."],["slice","A sub-list taken with [start:stop:step]."],["mutable","Able to be changed after creation."],["IndexError","Raised when you ask for a position that doesn't exist."]],
mistakes:["Using lst[len(lst)] for the last item. Use lst[-1].","Expecting remove() to delete by position. It deletes by value; use pop(i) or del lst[i].","Expecting a slice's stop position to be included."],
recap:["Lists hold items in order and can be changed.","Indexes start at 0; -1 is the last item.","Slices [a:b] go up to but not including b.","append, insert, remove, pop and in are the core tools."],
qs:[
{q:"What does this print?",c:"x = [10, 20, 30, 40]\nprint(x[1], x[-2])",a:"20 30",p:1,w:"Index 1 is the second item; -2 is second from the end."},
{q:"What does this print?",c:"x = [1, 2, 3, 4, 5]\nprint(x[1:4])",o:["[2, 3, 4]","[1, 2, 3, 4]","[2, 3, 4, 5]"],a:0,p:1,w:"From index 1 up to, not including, 4."},
{q:"What does this print?",c:"x = [5, 6, 7]\nx.pop(0)\nx.append(8)\nprint(x)",a:"[6, 7, 8]",p:1,w:"pop(0) removes the first item; append adds to the end."},
{q:"What does this print?",c:"print([1, 2, 3][::-1])",a:"[3, 2, 1]",p:1,w:"A step of -1 walks backwards."},
{q:"What does [1, 2, 3][5] raise?",o:["Nothing, it returns None","IndexError","KeyError"],a:1,w:"Indexing past the end raises IndexError (slicing wouldn't)."},
{q:"What does this print?",c:"x = [1, 2, 3]\nprint(x[5:9])",o:["[]","IndexError","None"],a:0,p:1,w:"Slices never raise; they return whatever exists."}
]});

DETAIL("Working with lists", {
deeper:`<p><code>sorted()</code> works on <em>any</em> iterable and always returns a new list: <code>sorted("python")</code> sorts characters, <code>sorted({3, 1, 2})</code> sorts a set. <code>.sort()</code> exists only on lists and changes them in place. Both are <strong>stable</strong> and accept <code>key=</code> and <code>reverse=True</code>.</p>
<p>Sorting mixed types fails: <code>sorted([3, "a"])</code> raises <code>TypeError</code> because Python won't compare numbers and strings. Strings sort by character code, so capitals come first; use <code>key=str.lower</code> for natural alphabetical order.</p>
<p><code>enumerate(items, start=1)</code> gives <code>(position, item)</code> pairs; it's the Pythonic replacement for <code>range(len(items))</code>. <code>split()</code> with no argument splits on any run of whitespace and ignores leading and trailing spaces, while <code>split(" ")</code> splits on every single space and can produce empty strings. <code>join</code> needs strings: convert numbers first with <code>", ".join(str(n) for n in nums)</code>.</p>`,
terms:[["sorted()","Returns a new sorted list from any iterable."],["list.sort()","Sorts a list in place and returns None."],["enumerate()","Pairs each item with its position."],["split()","Breaks a string into a list of parts."],["join()","Combines a list of strings using a separator."]],
mistakes:["Writing nums = nums.sort(), which sets nums to None.","Calling join on numbers. Every item must be a string.","Dividing by len() of an empty list when computing an average."],
recap:["sum, min, max and len summarize lists.","sorted() returns a new list; .sort() changes the original.","enumerate gives positions and items together.","split turns text into a list; join turns a list into text."],
qs:[
{q:"What does this print?",c:"n = [4, 1, 3]\nprint(sorted(n), n)",a:"[1, 3, 4] [4, 1, 3]",p:1,w:"sorted() leaves the original list alone."},
{q:"What does this print?",c:"print(\"a,b,,c\".split(\",\"))",o:["['a', 'b', 'c']","['a', 'b', '', 'c']","['a,b,,c']"],a:1,p:1,w:"Two commas in a row produce an empty string between them."},
{q:"What does this print?",c:"print(\"-\".join([\"2026\", \"11\", \"29\"]))",a:"2026-11-29",p:1,w:"join places the separator between items."},
{q:"What does this print?",c:"for i, x in enumerate([\"a\", \"b\"], start=1):\n    print(i, x)",a:"1 a\n2 b",p:1,w:"start=1 begins numbering at 1."},
{q:"What does .sort() return?",o:["The sorted list","None","A copy"],a:1,w:"It sorts in place and returns None."},
{q:"What does this print?",c:"words = [\"b\", \"A\", \"c\"]\nprint(sorted(words, key=str.lower))",a:"['A', 'b', 'c']",p:1,w:"key=str.lower ignores case when sorting."}
]});

DETAIL("Tuples and unpacking", {
deeper:`<p>The <strong>comma</strong> makes a tuple, not the brackets: <code>t = 1, 2, 3</code> is a tuple, and <code>return a, b</code> returns one. Brackets are only needed for grouping or the empty tuple <code>()</code>.</p>
<p>Use tuples for <em>records</em> (a fixed set of different things about one item, like <code>(name, price, qty)</code>) and lists for <em>collections</em> (many items of the same kind). Tuples use a little less memory, are hashable when everything in them is, and signal to readers "this won't change".</p>
<p>Unpacking works anywhere a name is assigned: in for loops (<code>for name, qty in items:</code>), with nested structures (<code>(a, b), c = (1, 2), 3</code>), and with a star to collect the rest (<code>head, *middle, tail = items</code>). The number of names must match the number of values, or you get <code>ValueError: too many values to unpack</code>. Use <code>_</code> for values you don't need: <code>name, _, qty = record</code>.</p>`,
terms:[["tuple","An ordered, immutable sequence: (1, 2)."],["immutable","Cannot be changed after creation."],["unpacking","Assigning the items of a sequence to several names at once."],["star unpacking","Using *name to collect several items into a list."],["zip()","Pairs items from several iterables, stopping at the shortest."]],
mistakes:["Writing (5) and expecting a tuple; a one-item tuple needs a comma: (5,).","Trying to change a tuple item: t[0] = 1 raises TypeError.","Unpacking the wrong number of names, which raises ValueError."],
recap:["Tuples are fixed records; lists are changeable collections.","a, b = b, a swaps values.","* collects the rest during unpacking.","zip pairs up iterables."],
qs:[
{q:"What does this print?",c:"t = 1, 2, 3\nprint(type(t).__name__, len(t))",a:"tuple 3",p:1,w:"The commas make a tuple even without brackets."},
{q:"What does this print?",c:"first, *rest = [9, 8, 7]\nprint(first, rest)",a:"9 [8, 7]",p:1,w:"*rest gathers the remaining items into a list."},
{q:"What does this print?",c:"print(type((5)).__name__, type((5,)).__name__)",o:["tuple tuple","int tuple","int int"],a:1,p:1,w:"Only the trailing comma makes a one-item tuple."},
{q:"What happens with t = (1, 2); t[0] = 5 ?",o:["t becomes (5, 2)","TypeError","A new tuple is created"],a:1,w:"Tuples are immutable."},
{q:"What does this print?",c:"print(list(zip(\"ab\", [1, 2, 3])))",a:"[('a', 1), ('b', 2)]",p:1,w:"zip stops at the shorter input."},
{q:"What does this print?",c:"a, b, c = \"xyz\"\nprint(c, a)",a:"z x",p:1,w:"Any iterable can be unpacked, including strings."}
]});

DETAIL("Dictionaries: looking things up", {
deeper:`<p>Dicts are built on a <strong>hash table</strong>: each key is turned into a number (its hash) that tells Python exactly where to store and find it. That's why lookups take about the same time whether the dict has 10 items or 10 million, and why keys must be immutable: if a key could change, its hash would change and Python would look in the wrong place.</p>
<p>Iterating a dict gives its keys. <code>.items()</code> gives (key, value) pairs and is what you'll use most. Since Python 3.7 dicts keep insertion order, so printing or looping is predictable. Comparing two dicts with <code>==</code> checks they have the same keys and values regardless of order.</p>
<p>Two patterns to know: <code>d.get(key, default)</code> for safe lookups, and the merge operators <code>d1 | d2</code> (a new merged dict) and <code>d1 |= d2</code> (update in place); on clashing keys, the right side wins. Dicts of lists and lists of dicts are how almost all JSON data from web APIs looks, so get comfortable reading paths like <code>data["users"][0]["email"]</code>.</p>`,
terms:[["dictionary (dict)","A collection of key → value pairs."],["key","The unique, immutable label used to look up a value."],["value","The data stored under a key; can be anything."],["hash table","The structure behind dicts that makes lookups fast."],["KeyError","Raised when a key isn't in the dict."]],
mistakes:["Using d[key] for a key that might be missing. Use d.get(key) or check with in.","Expecting in to search values. It checks keys.","Using a list as a key, which raises TypeError: unhashable type."],
recap:["d[key] reads; d[key] = v adds or replaces.","get returns a default instead of raising.","Loop with .items() for keys and values together.","Keys are unique and immutable; values can be anything."],
qs:[
{q:"What does this print?",c:"d = {\"a\": 1, \"b\": 2}\nd[\"a\"] = 9\nd[\"c\"] = 3\nprint(d)",a:"{'a': 9, 'b': 2, 'c': 3}",p:1,w:"Assigning an existing key replaces; a new key is added at the end."},
{q:"What does this print?",c:"d = {\"x\": 1}\nprint(d.get(\"y\"), d.get(\"y\", 0))",a:"None 0",p:1,w:"get returns None by default, or the default you give."},
{q:"What does this print?",c:"d = {\"a\": 1, \"b\": 2}\nprint(\"b\" in d, 2 in d)",o:["True True","True False","False True"],a:1,p:1,w:"in checks keys, not values."},
{q:"What does this print?",c:"d = {\"a\": 1, \"b\": 2}\nprint(sum(d.values()))",a:"3",p:1,w:"values() gives 1 and 2."},
{q:"Which of these can't be a dictionary key?",o:["\"name\"","42","(1, 2)","[1, 2]"],a:3,w:"Lists are mutable and unhashable."},
{q:"What exception does {}[\"missing\"] raise?",a:["KeyError"],w:"Square-bracket lookup of a missing key raises KeyError."}
]});

DETAIL("Sets and the counting pattern", {
deeper:`<p>Sets use the same hashing as dict keys, so <code>x in s</code> is fast no matter how big the set is, while <code>x in some_list</code> checks every item. Turning a list into a set before many membership checks is one of the simplest big performance wins in Python.</p>
<p>Sets are <strong>unordered</strong>: printing one may show items in any order, and they have no indexes. If you need unique items <em>in their original order</em>, use <code>list(dict.fromkeys(items))</code> instead of <code>list(set(items))</code>.</p>
<p>Besides the operators, sets have methods with names: <code>a.union(b)</code>, <code>a.intersection(b)</code>, <code>a.difference(b)</code>, <code>a.symmetric_difference(b)</code> (in one but not both, also <code>a ^ b</code>), <code>a.issubset(b)</code> (also <code>a &lt;= b</code>). Real uses: finding customers who bought both A and B, tags shared by two posts, or which required fields are missing: <code>required - given.keys()</code>.</p>`,
terms:[["set","An unordered collection of unique items."],["union |","Items in either set."],["intersection &","Items in both sets."],["difference -","Items in the first set but not the second."],["Counter","A dict subclass from collections that counts items."]],
mistakes:["Writing {} for an empty set; that's an empty dict. Use set().","Expecting sets to keep order or support indexing.","Putting lists inside sets, which raises TypeError (unhashable)."],
recap:["Sets store unique items and test membership fast.","| & - ^ combine sets.","The counting pattern: counts[k] = counts.get(k, 0) + 1.","collections.Counter does counting for you."],
qs:[
{q:"What does this print?",c:"print(len({1, 2, 2, 3, 3, 3}))",a:"3",p:1,w:"Duplicates are dropped."},
{q:"What does this print?",c:"a, b = {1, 2, 3}, {2, 3, 4}\nprint(sorted(a - b), sorted(a ^ b))",a:"[1] [1, 4]",p:1,w:"- keeps items only in a; ^ keeps items in exactly one set."},
{q:"What does type({}) give?",o:["set","dict","tuple"],a:1,w:"Empty braces make an empty dict."},
{q:"What does this print?",c:"counts = {}\nfor w in \"a b a c a\".split():\n    counts[w] = counts.get(w, 0) + 1\nprint(counts[\"a\"])",a:"3",p:1,w:"The counting pattern adds 1 each time."},
{q:"What does this print?",c:"from collections import Counter\nprint(Counter(\"hello\").most_common(1))",a:"[('l', 2)]",p:1,w:"l appears twice, more than any other letter."},
{q:"Why is x in big_set faster than x in big_list?",o:["Sets are sorted","Sets use hashing to jump straight to the item","Sets are smaller"],a:1,w:"Hashing finds the slot directly instead of scanning."}
]});

DETAIL("Nested data and the full collection toolkit", {
deeper:`<p>Real data is nested: a list of orders, each a dict with a list of items, each item a dict. The skill is reading access paths left to right: <code>orders[0]["items"][1]["price"]</code> means the first order, its items, the second one, its price. When a path fails, print each step to see where the structure differs from what you expected.</p>
<p>Shallow copies copy only the outer container. For nested data, changes to inner lists show through every shallow copy. <code>copy.deepcopy()</code> copies everything, recursively. The aliasing trap with <code>[[0] * 3] * 3</code> is the same bug in disguise: one inner list, referenced three times.</p>
<p>Choosing a structure is a design decision. A list keeps order and duplicates. A set gives uniqueness and fast membership. A dict maps keys to values. A tuple is a fixed record. When in doubt, ask "how will I look things up?" If it's by position, use a list; by name or ID, use a dict; "is it there?", use a set.</p>`,
terms:[["nested data","Collections inside collections, such as a list of dicts."],["matrix","A grid of values, stored as a list of row lists."],["aliasing","Two names referring to the same mutable object."],["shallow copy","A new outer container that shares inner objects."],["deep copy","A full copy, including everything inside."]],
mistakes:["Creating grids with [[0] * n] * m, which shares one row.","Using append to add several items; extend adds each item.","Modifying a dict's keys while looping over it."],
recap:["grid[r][c] reads row r, column c.","b = a shares a list; a[:] or a.copy() copies it.","Copy nested lists row by row, or with deepcopy.","Pick the structure that matches how you'll look things up."],
qs:[
{q:"What does this print?",c:"g = [[1, 2], [3, 4]]\nprint(g[1][0])",a:"3",p:1,w:"Row 1 is [3, 4]; column 0 is 3."},
{q:"What does this print?",c:"g = [[0] * 2] * 2\ng[0][1] = 5\nprint(g)",o:["[[0, 5], [0, 0]]","[[0, 5], [0, 5]]","Error"],a:1,p:1,w:"Both rows are the same list object."},
{q:"What does this print?",c:"a = [1, 2]\na.extend([3, 4])\na.append([5])\nprint(len(a))",a:"5",p:1,w:"extend adds two items; append adds one item (a list)."},
{q:"What does this print?",c:"x = [1, 2, 3, 4, 5]\ndel x[1:3]\nprint(x)",a:"[1, 4, 5]",p:1,w:"del removes the slice from index 1 up to 3."},
{q:"What does this print?",c:"s = {1, 2}\ns.discard(9)\ns.add(2)\nprint(len(s))",a:"2",p:1,w:"discard ignores missing items and add ignores duplicates."},
{q:"Which structure is best for checking whether an email is already registered?",o:["list","set","tuple"],a:1,w:"Fast membership checks are what sets are for."}
]});

DETAIL("String methods", {
deeper:`<p>Because strings are immutable, every method returns a <strong>new</strong> string; nothing changes the original. That's why chains work: <code>raw.strip().lower().replace(" ", "_")</code> creates a new string at each step.</p>
<p>A few distinctions that matter in real data cleaning: <code>strip()</code> removes whitespace (spaces, tabs, newlines) from both ends, and <code>strip("-")</code> removes specific characters instead. <code>replace(old, new, count)</code> can limit how many replacements happen. <code>startswith</code> and <code>endswith</code> accept a tuple of options: <code>filename.endswith((".jpg", ".png"))</code>. <code>partition(":")</code> splits once into a 3-tuple (before, separator, after), which is safer than <code>split</code> when the separator may be missing.</p>
<p>Other useful methods: <code>center</code>, <code>ljust</code>, <code>rjust</code> and <code>zfill</code> for padding; <code>splitlines()</code> for multi-line text; <code>casefold()</code> for caseless comparison; <code>removeprefix</code> and <code>removesuffix</code> (3.9+). <code>help(str)</code> lists them all.</p>`,
terms:[["method","A function attached to a value, called with a dot: s.upper()."],["immutable","Cannot be changed; string methods return new strings."],["method chaining","Calling methods one after another: s.strip().lower()."],["whitespace","Spaces, tabs and newlines."],["format specification","Rules after : in an f-string, like :.2f or :>10."]],
mistakes:["Calling name.strip() without storing the result.","Using find() and forgetting it returns -1 when not found (which is a valid index!).","Using split(\" \") on text with double spaces, which creates empty strings."],
recap:["Methods return new strings; store the result.","strip, lower, replace, split and join cover most cleaning.","Strings index and slice like lists.","Format specs (:.2f, :,, :>10) control layout."],
qs:[
{q:"What does this print?",c:"s = \"  Hello World  \"\nprint(s.strip().lower())",a:"hello world",p:1,w:"strip removes outer spaces, then lower changes case."},
{q:"What does this print?",c:"s = \"python\"\ns.upper()\nprint(s)",o:["PYTHON","python","None"],a:1,p:1,w:"The result of upper() wasn't stored."},
{q:"What does this print?",c:"print(\"banana\".replace(\"a\", \"o\", 2))",a:"bonona",p:1,w:"The third argument limits it to two replacements."},
{q:"What does this print?",c:"print(\"data.csv\".endswith((\".csv\", \".txt\")))",a:"True",p:1,w:"endswith accepts a tuple of options."},
{q:"What does \"hello\".find(\"z\") return?",o:["None","-1","An error"],a:1,w:"find returns -1 when the substring is absent."},
{q:"What does this print?",c:"print(\"key: value\".partition(\": \"))",a:"('key', ': ', 'value')",p:1,w:"partition splits once into before, separator, after."}
]});

DETAIL("Characters, Unicode and bytes", {
deeper:`<p>Some characters can be written in several ways: "é" can be one code point, or "e" plus a combining accent. They look identical but compare as different strings. <code>unicodedata.normalize("NFC", s)</code> converts both to the same form, which matters when comparing user input or names.</p>
<p>UTF-8 is compatible with ASCII (every ASCII file is valid UTF-8), it's compact for English, and it's the default encoding for the web, for macOS and Linux files, and for Python source code. Always be explicit with files: <code>open(path, encoding="utf-8")</code>. On older Windows systems the default encoding differs, which is a classic source of "it works on my machine" bugs.</p>
<p>When decoding bytes that might be damaged, <code>data.decode("utf-8", errors="replace")</code> substitutes a replacement character instead of crashing. Emoji are a good test case for your code: some, like flags or skin tones, are several code points that display as one symbol, so <code>len()</code> can surprise you.</p>`,
terms:[["code point","The number Unicode assigns to a character."],["Unicode","The standard that numbers characters from all writing systems."],["UTF-8","The common encoding that stores Unicode as 1 to 4 bytes per character."],["bytes","An immutable sequence of raw byte values (0–255)."],["encode / decode","Converting str → bytes and bytes → str."]],
mistakes:["Confusing character count with byte count.","Comparing names without casefold() or normalization.","Opening text files without encoding=\"utf-8\"."],
recap:["ord() and chr() convert between characters and code points.","Python strings are Unicode; files and networks carry bytes.","encode() makes bytes; decode() makes text.","Strings sort by code point, so capitals come first."],
qs:[
{q:"What does this print?",c:"print(ord(\"A\"), chr(66))",a:"65 B",p:1,w:"A is code point 65, and 66 is B."},
{q:"What does this print?",c:"print(len(\"café\"), len(\"café\".encode(\"utf-8\")))",a:"4 5",p:1,w:"é is one character but two bytes in UTF-8."},
{q:"What does this print?",c:"print(sorted([\"b\", \"B\", \"a\"]))",o:["['a', 'b', 'B']","['B', 'a', 'b']","['a', 'B', 'b']"],a:1,p:1,w:"Uppercase letters have smaller code points."},
{q:"What does this print?",c:"print(\"12\".isdigit(), \"1.5\".isdigit())",a:"True False",p:1,w:"The dot isn't a digit."},
{q:"Which converts text into bytes?",o:["text.decode(\"utf-8\")","text.encode(\"utf-8\")","bytes.text()"],a:1,w:"encode goes from str to bytes."},
{q:"What does \"banana\".rfind(\"an\") return? Type the number.",a:"3",w:"The last \"an\" starts at index 3."}
]});

DETAIL("String formatting in depth", {
deeper:`<p>Every object decides how it's formatted through its <code>__format__</code> method, which is why dates understand <code>{d:%Y-%m-%d}</code> while numbers understand <code>{x:.2f}</code>. Your own classes can define <code>__format__</code> too.</p>
<p>The <code>!r</code>, <code>!s</code> and <code>!a</code> conversions apply <code>repr()</code>, <code>str()</code> or <code>ascii()</code> before formatting. <code>!r</code> is valuable in error messages and logs because it shows quotes and invisible characters: <code>f"bad value {x!r}"</code> reveals a trailing space or newline that plain printing hides.</p>
<p>Format specs can be built dynamically: <code>f"{value:{width}.{precision}f}"</code>. For tables, compute column widths from the data with <code>max(len(...))</code>, then pad. And a performance note: f-strings are compiled into fast bytecode, so they're usually the quickest option as well as the clearest. The logging module still uses <code>%</code> style so messages are only formatted if they're actually emitted.</p>`,
terms:[["format spec","The mini-language after : that controls width, alignment, precision and type."],["alignment","< left, > right, ^ centre within a width."],["precision",".N: decimal places for f, or significant digits for g."],["!r conversion","Formats the repr() of a value, showing quotes."],["string.Template","Simple $name substitution, safe for user-written templates."]],
mistakes:["Writing {x:.2} and expecting 2 decimals; that's 2 significant digits. Use .2f.","Letting users write f-string or .format() templates, which can expose internal data.","Mixing up % formatting's %d (int) and %s (string)."],
recap:["f\"{x:<10}\" pads and aligns; .2f sets decimals.","{x!r} shows the repr; {x=} helps debugging.","str.format and % formatting appear in older code and logging.","Use string.Template for templates written by users."],
qs:[
{q:"What does this print?",c:"print(f\"[{'ab':>5}]\")",a:"[   ab]",p:1,w:"Right-aligned in a width of 5."},
{q:"What does this print?",c:"print(f\"{3.14159:.2f}|{0.256:.1%}\")",a:"3.14|25.6%",p:1,w:".2f gives two decimals; .1% multiplies by 100."},
{q:"What does this print?",c:"print(f\"{42:08.2f}\")",o:["00042.00","42.00000","42.00"],a:0,p:1,w:"Width 8 with zero padding: 00042.00."},
{q:"What does this print?",c:"print(\"{1}-{0}\".format(\"a\", \"b\"))",a:"b-a",p:1,w:"Numbered fields pick arguments by position."},
{q:"What does this print?",c:"name = \"Ana \"\nprint(f\"{name!r}\")",a:"'Ana '",p:1,w:"!r shows quotes, revealing the trailing space."},
{q:"Which is the safe choice for templates that app users write themselves?",o:["f-strings","str.format","string.Template"],a:2,w:"Template only substitutes $names; it can't evaluate expressions."}
]});

DETAIL("Functions: writing your own", {
deeper:`<p>Defining a function doesn't run it: <code>def</code> just creates a function object and binds it to a name. The body runs only when called. So a function can be defined before the variables it uses exist, as long as they exist when it's <em>called</em>.</p>
<p>Each call gets a fresh set of local variables, which is what makes functions safe to reuse. <code>return</code> can appear in several places (an early return for special cases is common), and a function without one returns <code>None</code>, which is a frequent cause of <code>TypeError: unsupported operand type(s) for +: 'NoneType'</code>.</p>
<p>Good function design: one job, a verb-phrase name (<code>calculate_total</code>, <code>is_valid_email</code>), few parameters (more than four or five suggests the function does too much), and no surprises: it shouldn't print, modify global data or change its arguments unless that's clearly its purpose. Small functions are easier to test, and tests are how professionals know their code works.</p>`,
terms:[["def","The keyword that defines a function."],["parameter","A name in the function definition that receives a value."],["argument","The actual value passed in a call."],["return value","The value a function sends back to the caller."],["docstring","A string on the first line of a function that documents it."],["default argument","A parameter value used when the caller doesn't supply one."]],
mistakes:["Printing inside a function when the caller needs the value returned.","Forgetting the brackets when calling: total instead of total().","Putting parameters with defaults before ones without; Python requires defaults last."],
recap:["def name(params): defines a function; calling it runs the body.","return hands a value back and ends the call.","No return means the function returns None.","Defaults and keyword arguments make calls flexible and clear."],
qs:[
{q:"What does this print?",c:"def add(a, b=10):\n    return a + b\nprint(add(5), add(5, 1))",a:"15 6",p:1,w:"b defaults to 10 unless given."},
{q:"What does this print?",c:"def shout(x):\n    print(x.upper())\nr = shout(\"hi\")\nprint(r)",a:"HI\nNone",p:1,w:"The function prints, then returns None."},
{q:"What does this print?",c:"def f(a, b):\n    return a - b\nprint(f(b=1, a=10))",a:"9",p:1,w:"Keyword arguments match by name, not position."},
{q:"Which definition is invalid?",o:["def f(a, b=2):","def f(a=1, b):","def f(a, b):"],a:1,w:"Parameters without defaults must come before those with defaults."},
{q:"What does a function return if it has no return statement?",o:["0","None","An empty string","It raises an error"],a:1,w:"Python returns None automatically."},
{q:"What does this print?",c:"def check(n):\n    if n < 0:\n        return \"negative\"\n    return \"ok\"\nprint(check(-3), check(4))",a:"negative ok",p:1,w:"The early return ends the call for negative numbers."}
]});

DETAIL("Scope and better functions", {
deeper:`<p>When Python compiles a function, it decides which names are local: <strong>any name assigned anywhere in the function is local throughout it</strong>. That causes a famous error: if a function reads a global <code>count</code> and later assigns <code>count += 1</code>, the read fails with <code>UnboundLocalError</code>, because count is local for the whole function and hasn't been assigned yet when it's read.</p>
<p>Global variables make programs hard to reason about: any function might change them, and tests interfere with each other. The professional alternative is to pass values in and return results out; if many functions share state, a class (Level 3) groups the state and the functions together.</p>
<p>Parameter kinds, in the order they must appear: positional parameters, <code>*args</code>, keyword-only parameters, <code>**kwargs</code>. Mutable default values (<code>def f(items=[])</code>) are created once and shared between calls, a bug Level 7 examines; use <code>None</code> as the default and create the list inside.</p>`,
terms:[["scope","The region of code where a name can be seen."],["local variable","A name created inside a function, visible only there."],["global variable","A name created at the top level of a module."],["LEGB","Python's lookup order: Local, Enclosing, Global, Built-in."],["*args / **kwargs","Collect extra positional arguments (tuple) and keyword arguments (dict)."],["pure function","A function whose result depends only on its inputs, with no side effects."]],
mistakes:["Assigning to a global inside a function and expecting the global to change.","Using a mutable default argument like items=[].","Overusing global instead of passing values and returning results."],
recap:["Names assigned in a function are local to it.","Python searches Local, Enclosing, Global, then Built-in names.","Return several values as a tuple and unpack them.","*args and **kwargs accept any extra arguments."],
qs:[
{q:"What does this print?",c:"x = 1\ndef f():\n    x = 2\n    return x\nprint(f(), x)",a:"2 1",p:1,w:"The assignment inside f creates a local x."},
{q:"What does this print?",c:"def f(*args):\n    return len(args)\nprint(f(1, 2, 3))",a:"3",p:1,w:"args is a tuple of all positional arguments."},
{q:"What does this print?",c:"def f(**kw):\n    return sorted(kw)\nprint(f(b=1, a=2))",a:"['a', 'b']",p:1,w:"kw is a dict; sorted() returns its keys in order."},
{q:"What does LEGB stand for?",o:["Local, Enclosing, Global, Built-in","List, Element, Group, Block","Local, External, General, Base"],a:0,w:"That's the order Python searches for names."},
{q:"What does this print?",c:"def lo_hi(n):\n    return min(n), max(n)\na, b = lo_hi([4, 9, 2])\nprint(b - a)",a:"7",p:1,w:"The function returns a tuple (2, 9), which is unpacked."},
{q:"Which error appears when a function reads a global and later assigns to the same name?",o:["NameError","UnboundLocalError","SyntaxError"],a:1,w:"The name is local for the whole function, so reading it before assignment fails."}
]});

DETAIL("Errors and exceptions", {
deeper:`<p>The full form is <code>try / except / else / finally</code>. The <code>else</code> block runs only if no exception happened, which keeps the try block focused on just the risky line. <code>finally</code> always runs, even after a <code>return</code> or an unhandled error, so it's where cleanup goes (though <code>with</code> statements usually handle that for you).</p>
<p>Exceptions are objects. <code>except ValueError as e</code> gives you the object: <code>str(e)</code> is its message, <code>e.args</code> its arguments, and <code>type(e).__name__</code> its class name. When you catch an error, either handle it fully, or log it and re-raise with a bare <code>raise</code>. Silently swallowing errors (<code>except: pass</code>) hides bugs, sometimes for years.</p>
<p>Raise exceptions as early as possible, with messages that say what was wrong and what was expected: <code>raise ValueError(f"qty must be positive, got {qty}")</code>. The person reading that message at 2 a.m. might be you. Level 3 covers the exception hierarchy, custom exception classes and chaining.</p>`,
terms:[["exception","An error object raised while a program runs."],["try / except","Run code and handle specific exceptions it raises."],["else (in try)","Runs only if the try block raised nothing."],["finally","Runs no matter what, for cleanup."],["raise","Signal an exception yourself."],["EAFP","Easier to Ask Forgiveness than Permission: try it and handle failure."]],
mistakes:["Using a bare except: that hides every error, including typos.","Wrapping too much code in one try, so you can't tell which line failed.","Catching an exception and doing nothing, so the program continues in a broken state."],
recap:["try/except handles errors instead of crashing.","Catch specific exception types.","else runs on success; finally always runs.","raise stops bad input early with a clear message."],
qs:[
{q:"What does this print?",c:"try:\n    x = int(\"12\")\nexcept ValueError:\n    print(\"bad\")\nelse:\n    print(\"good\", x)\nfinally:\n    print(\"done\")",a:"good 12\ndone",p:1,w:"No exception, so else runs; finally always runs."},
{q:"What does this print?",c:"try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print(\"no\")",a:"no",p:1,w:"Dividing by zero is caught."},
{q:"What does this print?",c:"try:\n    [1, 2][5]\nexcept (KeyError, IndexError) as e:\n    print(type(e).__name__)",a:"IndexError",p:1,w:"One except can catch several types listed in a tuple."},
{q:"Why is a bare except: a bad idea?",o:["It's slower","It also hides bugs like typos and Ctrl+C","It's a syntax error"],a:1,w:"It catches everything, so real mistakes are silently ignored."},
{q:"Which block runs whether or not an exception happened?",o:["else","finally","except"],a:1,w:"finally always runs."},
{q:"What keyword do you use to signal an error yourself?",a:["raise"],w:"raise ValueError(\"...\") stops execution with that error."}
]});

DETAIL("Files: reading and writing", {
deeper:`<p>File paths can be <strong>relative</strong> (to the folder the program is run from, the <em>current working directory</em>) or <strong>absolute</strong> (starting from the root, like <code>/Users/nigel/python-path/log.txt</code>). Most "file not found" errors are relative paths resolved from an unexpected folder. <code>import os; print(os.getcwd())</code> shows where Python is looking.</p>
<p>Writing is buffered: data may sit in memory until the file is closed. That's another reason to use <code>with</code>, which guarantees the file is flushed and closed. For big files, read line by line (<code>for line in f</code>) rather than <code>read()</code>, so memory use stays small whatever the file size.</p>
<p>Mode "w" erases the file the moment it's opened, even if you never write. When overwriting important data, a safer pattern is to write to a temporary file and then rename it over the original, so a crash halfway can't leave a half-written file. Level 4 covers binary files, more modes, and pathlib.</p>`,
terms:[["file handle","The object returned by open(), used to read or write."],["mode","How a file is opened: r, w, a, x, plus b for binary."],["with statement","Opens a resource and closes it automatically."],["newline character","\\n, the invisible character ending each line."],["current working directory","The folder relative paths are measured from."]],
mistakes:["Opening with \"w\" when you meant \"a\", erasing the file.","Forgetting that each line read from a file ends with \\n.","Using a relative path from the wrong folder and getting FileNotFoundError."],
recap:["Always open files with with.","r reads, w overwrites, a appends.","Loop over a file to read it line by line.","Pass encoding=\"utf-8\" for text."],
qs:[
{q:"Which mode adds to the end of an existing file without erasing it?",o:["\"r\"","\"w\"","\"a\""],a:2,w:"a means append."},
{q:"What does this print?",c:"with open(\"t.txt\", \"w\") as f:\n    f.write(\"a\\nb\\n\")\nwith open(\"t.txt\") as f:\n    print(len(f.readlines()))",a:"2",p:1,w:"Two lines were written."},
{q:"What does this print?",c:"with open(\"t2.txt\", \"w\") as f:\n    f.write(\"hi\\n\")\nwith open(\"t2.txt\") as f:\n    line = f.readline()\nprint(repr(line))",a:"'hi\\n'",p:1,w:"Lines keep their newline character until you strip it."},
{q:"What does the with statement guarantee?",o:["The file is read faster","The file is closed, even if an error happens","The file is created if missing"],a:1,w:"with closes the file automatically."},
{q:"Which exception is raised when opening a missing file for reading?",a:["FileNotFoundError"],w:"Mode r requires the file to exist."}
]});

DETAIL("Modules and the standard library", {
deeper:`<p>Python's documentation at docs.python.org has a page for every standard module, and reading it is a core professional skill. Each page starts with a summary, then documents each function: parameters, return value, exceptions, and usually an example. When you meet an unfamiliar function in someone's code, the docs (or <code>help()</code> in the interactive shell) are faster and more reliable than guessing.</p>
<p>Modules worth recognizing now: <code>math</code>, <code>random</code>, <code>statistics</code>, <code>datetime</code>, <code>collections</code>, <code>itertools</code>, <code>functools</code>, <code>pathlib</code>, <code>os</code>, <code>sys</code>, <code>json</code>, <code>csv</code>, <code>re</code>, <code>time</code>, <code>string</code>, <code>textwrap</code>, <code>pprint</code> (pretty-prints nested data) and <code>timeit</code>. Beyond the standard library, PyPI hosts hundreds of thousands of third-party packages (Level 3).</p>
<p>Import style (PEP 8): put imports at the top of the file, one module per line, grouped standard library first, then third-party, then your own modules, with a blank line between groups.</p>`,
terms:[["module","A Python file whose code can be imported."],["standard library","The modules that come with Python."],["import","Loading a module so its names can be used."],["alias","A short name given with as, like import numpy as np."],["__name__","\"__main__\" when a file runs directly; the module name when imported."]],
mistakes:["Naming your own file after a standard module (random.py), which shadows the real one.","Using from module import *, which hides where names come from.","Running import-time code that should be inside if __name__ == \"__main__\":."],
recap:["import gives access to a module's functions.","The standard library covers maths, randomness, dates, files and much more.","Seed random for repeatable results.","Guard 'run the program' code with if __name__ == \"__main__\":."],
qs:[
{q:"What does this print?",c:"import math\nprint(math.floor(-2.5), math.trunc(-2.5), math.ceil(-2.5))",a:"-3 -2 -2",p:1,w:"floor goes down, trunc chops toward zero, ceil goes up."},
{q:"What does this print?",c:"import random\nrandom.seed(5)\na = random.random()\nrandom.seed(5)\nprint(a == random.random())",a:"True",p:1,w:"The same seed gives the same sequence."},
{q:"What does this print?",c:"from statistics import median\nprint(median([3, 1, 4, 1, 5]))",a:"3",p:1,w:"Sorted: 1, 1, 3, 4, 5; the middle value is 3."},
{q:"What is __name__ when a file is run directly with python3 file.py?",o:["The file name","\"__main__\"","None"],a:1,w:"Directly run code has __name__ == \"__main__\"."},
{q:"Which random function picks k different items from a list?",o:["random.choice","random.sample","random.shuffle"],a:1,w:"sample(seq, k) returns k unique picks."},
{q:"Complete the alias: import datetime ___ dt (type the missing keyword).",a:["as"],w:"as gives a module a shorter name."}
]});

DETAIL("Level project: workout log analyzer", {
deeper:`<p>This project uses a pattern you'll see in every data program: <strong>parse → validate → aggregate → report</strong>. Each stage is a small function, and each can be tested alone. When something goes wrong, you can tell which stage failed.</p>
<p>Notice how <code>parse_line</code> returns <code>None</code> for bad input instead of crashing. That's a design choice: one malformed line in a 10,000-line log shouldn't stop the whole analysis. In production you'd also <em>count and report</em> skipped lines, so problems in the data don't go unnoticed.</p>
<p>Idea for extending it: store each parsed entry as a dict (as you did), then group by lift with a dict of lists, and compute more than volume, like the best estimated one-rep max using the Epley formula, <code>weight × (1 + reps / 30)</code>. That's essentially what fitness apps do with your logged sets.</p>`,
terms:[["parse","Turning raw text into structured data."],["validation","Checking data is well-formed before using it."],["aggregation","Combining many records into totals or summaries."],["robustness","Handling bad input gracefully instead of crashing."]],
mistakes:["Crashing on one bad line instead of skipping and reporting it.","Forgetting to strip spaces and normalize case before grouping.","Calling max() on an empty dict, which raises ValueError."],
recap:["Split the job into parse, aggregate and report functions.","Return None for invalid records and skip them.","Use dicts to group and total by key.","max(d, key=d.get) finds the key with the biggest value."],
qs:[
{q:"What does this print?",c:"totals = {\"squat\": 2250, \"bench\": 2325}\nprint(max(totals, key=totals.get))",a:"bench",p:1,w:"key=totals.get compares by value and returns the key."},
{q:"What does this print?",c:"parts = \" Squat , 225 , 5\".split(\",\")\nprint([p.strip() for p in parts])",a:"['Squat', '225', '5']",p:1,w:"strip cleans each part."},
{q:"Why should parse_line return None instead of raising on a bad line?",o:["None is faster","So one bad line doesn't stop the whole analysis","Python requires it"],a:1,w:"Robust programs skip bad records and keep going."},
{q:"What does this print?",c:"w, r = 225, 5\nprint(round(w * (1 + r / 30), 1))",a:"262.5",p:1,w:"The Epley one-rep max estimate."},
{q:"What does max({}) raise?",o:["It returns None","ValueError","KeyError"],a:1,w:"max() of an empty sequence raises ValueError, which is why top_lift checks first."}
]});
