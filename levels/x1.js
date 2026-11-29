ADD(1, "Sets and the counting pattern",
{t:"Nested data and the full collection toolkit",m:22,
b:`<h3>Lists of lists</h3>
<p>A list can hold lists, which gives you a grid (a <strong>matrix</strong>): <code>grid = [[1, 2, 3], [4, 5, 6]]</code>. <code>grid[1][2]</code> means row 1, then column 2 → 6. A list of grids is 3-D (a "cube"): <code>cube[layer][row][col]</code>. Loop over a grid with nested loops: <code>for row in grid: for value in row:</code>.</p>
<h3>Names point to the same list (aliasing)</h3>
<p><code>b = a</code> doesn't copy a list; it gives the <em>same</em> list a second name. Change it through either name and both see the change. To copy, use <code>a[:]</code>, <code>a.copy()</code> or <code>list(a)</code>. These are <em>shallow</em> copies: inner lists are still shared. For a grid, copy each row: <code>[row[:] for row in grid]</code>, or use <code>copy.deepcopy</code>. Level 7 goes deep on this.</p>
<p>The classic trap: <code>[[0] * 3] * 3</code> makes three references to <strong>one</strong> row. Build grids with a comprehension instead: <code>[[0] * 3 for _ in range(3)]</code>.</p>
<h3>The rest of the list toolkit</h3>
<table>
<tr><td><code>lst.extend(other)</code></td><td>add every item of another list (append would add the list as one item)</td></tr>
<tr><td><code>lst.index(x)</code></td><td>position of the first x (ValueError if missing)</td></tr>
<tr><td><code>lst.count(x)</code></td><td>how many times x appears</td></tr>
<tr><td><code>del lst[i]</code>, <code>del lst[1:3]</code></td><td>delete by position or slice (<code>del</code> also deletes variables and dict keys)</td></tr>
<tr><td><code>lst[1:3] = ["a", "b", "c"]</code></td><td>replace a slice (it can change the length)</td></tr>
<tr><td><code>lst.clear()</code>, <code>lst.reverse()</code>, <code>lst.copy()</code></td><td>empty it, reverse in place, shallow copy</td></tr>
<tr><td><code>x not in lst</code></td><td>the opposite of <code>in</code></td></tr>
</table>
<h3>Sets and dicts, completed</h3>
<ul><li>Sets: <code>s.add(x)</code>, <code>s.remove(x)</code> (KeyError if missing), <code>s.discard(x)</code> (no error), <code>s.pop()</code>, <code>s.issubset(t)</code>, <code>s.isdisjoint(t)</code>. Sets have no positions, so <code>s[0]</code> is an error.</li><li>Dicts: <code>d.update(other)</code> merges; <code>d | other</code> makes a merged copy; <code>d.setdefault(k, [])</code> returns the value, inserting the default first if the key is missing; <code>d.pop(k, None)</code> removes safely; <code>d.keys()</code>, <code>d.values()</code> and <code>d.items()</code> are live <em>views</em> that update when the dict changes. Don't add or remove keys while looping over a dict; loop over <code>list(d)</code> instead.</li><li>Tuples: <code>()</code> is empty and <code>(5,)</code> has one item. Tuples can be compared and sorted, element by element.</li></ul>`,
ex:R`grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
print(grid[1][2], [row[0] for row in grid])
total = 0
for row in grid:
    for value in row:
        total += value
print("total:", total)

a = [1, 2, 3]
b = a
c = a[:]
b.append(4)
print(a, c)

bad = [[0] * 3] * 3
bad[0][0] = 1
good = [[0] * 3 for _ in range(3)]
good[0][0] = 1
print(bad, good)

lifts = ["squat", "bench"]
lifts.extend(["row", "bench"])
print(lifts, lifts.index("row"), lifts.count("bench"))
del lifts[0]
lifts[1:2] = ["press", "dip"]
print(lifts)

s = {1, 2}; s.add(3); s.discard(99)
d = {"a": 1}; d.setdefault("b", []).append("x"); d.update({"c": 3})
print(s, d, d | {"a": 100}, (5,), (1, 2) < (1, 3))`,
task:`<ol><li><code>make_grid(rows, cols, fill)</code>: return a new grid where every row is a separate list.</li><li><code>transpose(grid)</code>: return a new grid with rows and columns swapped. <code>[[1, 2, 3], [4, 5, 6]]</code> → <code>[[1, 4], [2, 5], [3, 6]]</code>.</li><li><code>column_totals(grid)</code>: a list of each column's sum.</li><li><code>copy_grid(grid)</code>: a copy where changing a value in the copy never affects the original. Don't import anything.</li></ol>`,
st:R`def make_grid(rows, cols, fill):
    pass

def transpose(grid):
    pass

def column_totals(grid):
    pass

def copy_grid(grid):
    pass
`,
ck:R`mg = g["make_grid"]; tr = g["transpose"]; ct = g["column_totals"]; cg = g["copy_grid"]
m = mg(2, 3, 0)
assert m == [[0, 0, 0], [0, 0, 0]], "make_grid(2, 3, 0) should be [[0, 0, 0], [0, 0, 0]]"
m[0][0] = 9
assert m[1][0] == 0, "Each row in make_grid must be a separate list"
assert tr([[1, 2, 3], [4, 5, 6]]) == [[1, 4], [2, 5], [3, 6]] and tr([[7]]) == [[7]], "transpose is wrong"
assert ct([[1, 2], [3, 4], [5, 6]]) == [9, 12], "column_totals([[1,2],[3,4],[5,6]]) should be [9, 12]"
orig = [[1, 2], [3, 4]]; cp = cg(orig); cp[0][0] = 99
assert orig == [[1, 2], [3, 4]] and cp == [[99, 2], [3, 4]], "copy_grid must copy the inner lists too"
assert "import" not in src, "Don't import anything"`,
h:`make_grid: [[fill] * cols for _ in range(rows)]. transpose: [[row[c] for row in grid] for c in range(len(grid[0]))]. copy_grid: [row[:] for row in grid].`,
s:R`def make_grid(rows, cols, fill):
    return [[fill] * cols for _ in range(rows)]

def transpose(grid):
    return [[row[c] for row in grid] for c in range(len(grid[0]))]

def column_totals(grid):
    return [sum(col) for col in transpose(grid)]

def copy_grid(grid):
    return [row[:] for row in grid]`}
);

ADD(1, "String methods",
{t:"Characters, Unicode and bytes",m:22,
b:`<p>Every character is stored as a number called its <strong>code point</strong>. <code>ord("A")</code> → 65 gives a character's number; <code>chr(65)</code> → "A" goes the other way.</p>
<h3>ASCII, Unicode and UTF-8</h3>
<ul><li><strong>ASCII</strong> (1960s) defined 128 characters: English letters, digits, punctuation, control codes. No accents, no other alphabets, no emoji.</li><li><strong>Unicode</strong> assigns a unique code point to almost every character in every writing system, about 150,000 of them, emoji included. Python 3 strings are sequences of Unicode code points.</li><li><strong>UTF-8</strong> is the standard way to store Unicode as bytes: ASCII characters take 1 byte, accented letters 2, most Asian scripts 3, and emoji 4. That's why <code>len("é")</code> is 1 character but <code>len("é".encode("utf-8"))</code> is 2 bytes.</li></ul>
<h3>str vs bytes</h3>
<p>A <code>str</code> is text; a <code>bytes</code> object (<code>b"hi"</code>) is raw bytes: what files, networks and images actually contain. Convert with <code>text.encode("utf-8")</code> and <code>data.decode("utf-8")</code>. Decoding with the wrong encoding raises <code>UnicodeDecodeError</code> or produces garbled text.</p>
<h3>Comparing and sorting strings</h3>
<p>Strings compare character by character by code point. All uppercase letters (65–90) come before all lowercase ones (97–122), so <code>"Zebra" &lt; "apple"</code> is True. For human-friendly order, sort with <code>key=str.lower</code> (or <code>str.casefold</code>, which also handles special cases like the German ß). <code>sorted("python")</code> sorts a string's characters into a list.</p>
<h3>Classification and search methods</h3>
<table>
<tr><td><code>isalpha()</code>, <code>isdigit()</code>, <code>isdecimal()</code>, <code>isnumeric()</code>, <code>isalnum()</code></td><td>letters only; digits; decimal digits; any numeric characters (like ½); letters or digits</td></tr>
<tr><td><code>isspace()</code>, <code>isupper()</code>, <code>islower()</code></td><td>whitespace only; all cased letters upper / lower</td></tr>
<tr><td><code>find()</code> / <code>rfind()</code></td><td>first / last position, or −1 if absent</td></tr>
<tr><td><code>index()</code> / <code>rindex()</code></td><td>the same, but raise ValueError if absent</td></tr>
<tr><td><code>count(sub, start, end)</code></td><td>most search methods accept optional start and end positions</td></tr>
</table>
<p>All of these return False for an empty string, except find methods, which return −1.</p>`,
ex:R`print(ord("A"), ord("a"), chr(97), chr(9731), chr(128170))
for ch in ["A", "é", "中", "💪"]:
    print(ch, ord(ch), len(ch.encode("utf-8")), "bytes")
data = "café".encode("utf-8")
print(data, data.decode("utf-8"))
print("Zebra" < "apple", sorted(["banana", "Apple", "cherry"]), sorted(["banana", "Apple", "cherry"], key=str.lower))
print(sorted("python"))
print("42".isdigit(), "½".isnumeric(), "abc123".isalnum(), "   ".isspace(), "ABC".isupper())
s = "squat, bench, squat"
print(s.find("squat"), s.rfind("squat"), s.find("row"), s.count("squat", 1))
try:
    s.index("row")
except ValueError as e:
    print("index:", e)`,
task:`<ol><li><code>shift(text, k)</code>: a Caesar cipher. Shift each letter <code>k</code> places through the alphabet, wrapping around (z → a), keeping case. Leave other characters alone. Use <code>ord</code> and <code>chr</code>. <code>shift("Hi, Zed!", 1)</code> → <code>"Ij, Afe!"</code>. Negative k shifts backwards.</li><li><code>utf8_size(text)</code>: the number of bytes the text takes in UTF-8.</li><li><code>password_report(pw)</code>: a dict with counts: <code>{"upper": ..., "lower": ..., "digit": ..., "space": ..., "other": ...}</code> using the classification methods.</li></ol>`,
st:R`def shift(text, k):
    pass

def utf8_size(text):
    pass

def password_report(pw):
    pass
`,
ck:R`sh = g["shift"]; us = g["utf8_size"]; pr = g["password_report"]
assert sh("Hi, Zed!", 1) == "Ij, Afe!", "shift('Hi, Zed!', 1) should be 'Ij, Afe!'"
assert sh("abc xyz", 3) == "def abc" and sh(sh("Python 3!", 7), -7) == "Python 3!" and sh("a", 27) == "b", "shift should wrap around and undo with a negative k"
assert "ord(" in src and "chr(" in src, "Use ord and chr"
assert us("hi") == 2 and us("café") == 5 and us("💪") == 4, "utf8_size counts bytes, not characters"
assert pr("Ab3 $c") == {"upper": 1, "lower": 2, "digit": 1, "space": 1, "other": 1}, "password_report('Ab3 $c') is wrong"`,
h:`For a letter: base = ord("A") if ch.isupper() else ord("a"); chr((ord(ch) - base + k) % 26 + base). Check ch.isalpha() and ch.isascii() first.`,
s:R`def shift(text, k):
    out = []
    for ch in text:
        if ch.isascii() and ch.isalpha():
            base = ord("A") if ch.isupper() else ord("a")
            out.append(chr((ord(ch) - base + k) % 26 + base))
        else:
            out.append(ch)
    return "".join(out)

def utf8_size(text):
    return len(text.encode("utf-8"))

def password_report(pw):
    report = {"upper": 0, "lower": 0, "digit": 0, "space": 0, "other": 0}
    for ch in pw:
        if ch.isupper():
            report["upper"] += 1
        elif ch.islower():
            report["lower"] += 1
        elif ch.isdigit():
            report["digit"] += 1
        elif ch.isspace():
            report["space"] += 1
        else:
            report["other"] += 1
    return report`},
{t:"String formatting in depth",m:20,
b:`<p>Python has four ways to put values into text. f-strings are the modern default, but you'll meet all four in real code.</p>
<h3>1. f-strings and the format mini-language</h3>
<p>After a colon inside the braces comes a <strong>format specification</strong>: <code>{value:[fill][align][sign][width][,][.precision][type]}</code>.</p>
<table>
<tr><td><code>{x:10}</code> <code>{x:&lt;10}</code> <code>{x:&gt;10}</code> <code>{x:^10}</code></td><td>width 10; align left, right, centre</td></tr>
<tr><td><code>{x:*^10}</code></td><td>fill the space with *</td></tr>
<tr><td><code>{n:05d}</code></td><td>pad an integer with zeros: 00042</td></tr>
<tr><td><code>{p:.2f}</code> <code>{p:,.2f}</code></td><td>2 decimals; with thousands separators</td></tr>
<tr><td><code>{n:+d}</code></td><td>always show the sign</td></tr>
<tr><td><code>{r:.1%}</code></td><td>percentage: 0.257 → 25.7%</td></tr>
<tr><td><code>{big:.2e}</code></td><td>scientific: 1.23e+06</td></tr>
<tr><td><code>{n:b}</code> <code>{n:x}</code> <code>{n:o}</code></td><td>binary, hex, octal</td></tr>
<tr><td><code>{x!r}</code></td><td>use repr(): strings show their quotes</td></tr>
<tr><td><code>{x=}</code></td><td>debugging: prints <code>x=42</code></td></tr>
<tr><td><code>{x:{w}}</code></td><td>nested: the width comes from another variable</td></tr>
<tr><td><code>{d:%Y-%m-%d}</code></td><td>dates use their own codes (Level 4)</td></tr>
</table>
<h3>2. str.format()</h3>
<p><code>"{} lifted {}".format(name, weight)</code>, or by position <code>"{0} {1} {0}"</code>, or by name <code>"{lift}: {kg:.1f}".format(lift="squat", kg=102.5)</code>. Same mini-language. Useful when a template is stored separately from the values (for example in a config file).</p>
<h3>3. % formatting (legacy)</h3>
<p><code>"%s lifted %d lb (%.1f%%)" % (name, 225, 12.5)</code>. Older code and the <code>logging</code> module use it. <code>%s</code> string, <code>%d</code> integer, <code>%.2f</code> float, <code>%%</code> a literal percent sign.</p>
<h3>4. string.Template and safety</h3>
<p><code>Template("Hi $name").substitute(name="Ana")</code> uses simple <code>$name</code> placeholders. It exists for text that <em>users</em> write, like email templates in an app, because it can't evaluate expressions or reach attributes. Never let users supply f-string or <code>.format()</code> templates: <code>"{user.__class__}"</code>-style tricks can leak internal data. <code>safe_substitute</code> leaves unknown placeholders alone instead of raising.</p>
<p>Python 3.14 added <strong>t-strings</strong> (<code>t"Hi {name}"</code>), which look like f-strings but produce a template object that code can inspect and escape safely, aimed at building HTML and SQL without injection bugs.</p>`,
ex:R`from string import Template

name, weight, pct = "Nigel", 225, 0.257
print(f"|{name:<10}|{name:>10}|{name:^10}|{name:*^10}|")
print(f"{42:05d} {1234567.891:,.2f} {5:+d} {pct:.1%} {1234567:.2e}")
print(f"{10:b} {255:x} {8:o} {name!r} {weight=}")
w = 8
print(f"[{name:>{w}}]")
print("{} lifted {}".format(name, weight), "{0}-{1}-{0}".format("a", "b"), "{lift}: {kg:.1f}".format(lift="squat", kg=102.5))
print("%s lifted %d lb (%.1f%%)" % (name, weight, 12.5))
t = Template("Hi $name, your $item is ready")
print(t.substitute(name="Ana", item="order"))
print(t.safe_substitute(name="Ben"))`,
task:`<p>Write <code>receipt_line(item, qty, price)</code> that returns one aligned line of exactly 32 characters:</p><ul><li>the item name, left-aligned in 16 characters (cut to 16 if longer)</li><li>the quantity, right-aligned in 4 characters with an <code>x</code> after it (so 5 characters in total)</li><li>the line total (qty × price) right-aligned in 11 characters, with a <code>$</code>, thousands separators and 2 decimals</li></ul><p>Example: <code>receipt_line("USB-C cable", 3, 9.99)</code> → <code>"USB-C cable        3x     $29.97"</code>. Also write <code>fill_template(text, values)</code> that uses <code>string.Template.safe_substitute</code>.</p>`,
st:R`from string import Template

def receipt_line(item, qty, price):
    pass

def fill_template(text, values):
    pass

print(repr(receipt_line("USB-C cable", 3, 9.99)))
`,
ck:R`rl = g["receipt_line"]; ft = g["fill_template"]
assert rl("USB-C cable", 3, 9.99) == "USB-C cable        3x     $29.97", f"Got {rl('USB-C cable', 3, 9.99)!r}"
assert rl("Extra-long product name", 120, 99.5) == "Extra-long produ 120x $11,940.00", f"Got {rl('Extra-long product name', 120, 99.5)!r}"
assert all(len(rl(n, q, p)) == 32 for n, q, p in (("a", 1, 1), ("b" * 20, 9999, 1.5), ("cable", 2, 0.5))), "Every line should be exactly 32 characters"
assert ft("Hi $name, $missing", {"name": "Ana"}) == "Hi Ana, $missing", "fill_template should use safe_substitute"`,
h:`price_text = f"${"$"}{qty * price:,.2f}"; return f"{item[:16]:<16}{qty:>4}x{price_text:>11}". fill_template: return Template(text).safe_substitute(values).`,
s:R`from string import Template

def receipt_line(item, qty, price):
    total = f"${"$"}{qty * price:,.2f}"
    return f"{item[:16]:<16}{qty:>4}x{total:>11}"

def fill_template(text, values):
    return Template(text).safe_substitute(values)

print(repr(receipt_line("USB-C cable", 3, 9.99)))`}
);

MORE(1, {
predict:[
{c:'a = [1, 2]\nb = a\nb.append(3)\nprint(len(a))',a:"3",o:["2","3","Error"],why:"b and a are the same list."},
{c:'x = [1, 2]\nx.append([3, 4])\nprint(len(x))',a:"3",o:["3","4","Error"],why:"append adds the whole list as one item; extend would add 2."},
{c:'print(ord("b") - ord("a"))',a:"1",o:["1","98","Error"],why:"Letters have consecutive code points."},
{c:'print("Zoo" < "apple")',a:"True",o:["True","False","Error"],why:"Uppercase letters have smaller code points than lowercase."},
{c:'print(len("é".encode("utf-8")))',a:"2",o:["1","2","4"],why:"é takes 2 bytes in UTF-8."},
{c:'print(f"{7:03d}|{0.5:.0%}")',a:"007|50%",o:["007|50%","7|0.5%","007|0.50"],why:"03d pads with zeros; .0% shows a percentage."},
{c:'print("%s has %d" % ("Ana", 3))',a:"Ana has 3",o:["Ana has 3","%s has %d","Error"],why:"Old-style % formatting fills the placeholders in order."},
{c:'print("banana".rfind("a"))',a:"5",o:["1","5","-1"],why:"rfind searches from the right."}
],
bugs:[
{c:'grid = [[0] * 2] * 2\ngrid[0][0] = 1\nprint(grid)',o:"[[1, 0], [0, 0]]",tip:"All the rows are the same list. Build them with a comprehension."},
{c:'price = 3.5\nprint(f"Price: {price:.2}")',o:"Price: 3.50",tip:".2 means 2 significant digits. Add the f type for 2 decimals."}
]});
