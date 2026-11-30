ADD(0, null,
{t:"What programming is",m:15,
b:`<p>A computer can only follow instructions, and it follows them exactly. A <strong>program</strong> is a list of those instructions; <strong>programming</strong> is writing them. A <strong>programming language</strong> is a precise, limited language that humans can write and a computer can be made to follow.</p>
<h3>Three layers of every language</h3>
<ul><li><strong>Lexis:</strong> the vocabulary: the allowed words and symbols, like <code>print</code>, <code>if</code>, <code>+</code>, <code>"text"</code>.</li><li><strong>Syntax:</strong> the grammar: how those pieces may be arranged. <code>print("hi")</code> is valid; <code>print "hi")</code> isn't.</li><li><strong>Semantics:</strong> the meaning: what a valid instruction actually does.</li></ul>
<h3>Three kinds of errors</h3>
<ul><li><strong>Syntax errors:</strong> breaking the grammar. Python refuses to run anything at all.</li><li><strong>Runtime errors:</strong> valid grammar, but something impossible happens while running, like dividing by zero. The program stops at that line.</li><li><strong>Logic errors:</strong> the program runs fine but does the wrong thing, like adding when you meant to multiply. Python can't detect these; only testing can. They're the hardest kind.</li></ul>
<h3>Compiled vs interpreted</h3>
<p>Processors only understand <strong>machine code</strong>: binary instructions. A <strong>compiler</strong> translates a whole program to machine code ahead of time (C, Rust, Swift). An <strong>interpreter</strong> reads and runs a program on the fly. Python is usually described as interpreted: the program called <code>python3</code> (CPython) reads your code and runs it. Under the hood it first compiles your code to an in-between form called bytecode, which you'll explore in Level 7.</p>
<h3>Python's building blocks</h3>
<ul><li><strong>Keywords</strong> are reserved words with fixed meanings (<code>if</code>, <code>for</code>, <code>def</code>, <code>True</code>, <code>None</code>...). You can't use them as names. Python 3 has 35.</li><li>An <strong>expression</strong> produces a value: <code>2 + 3</code>, <code>len("hi")</code>. A <strong>statement</strong> is a complete instruction: <code>x = 2 + 3</code>, <code>if</code> blocks, <code>import</code>. Expressions live inside statements.</li><li><strong>Indentation</strong> (the spaces at the start of lines) groups statements into blocks. In most languages it's just style; in Python it's grammar.</li><li><strong>Comments</strong> start with <code>#</code> and are ignored. Putting <code>#</code> in front of a line is a quick way to switch code off while testing ("commenting it out").</li></ul>
<h3>Naming rules (identifiers)</h3>
<p>Names may contain letters, digits and underscores, can't start with a digit, can't be a keyword, and are case-sensitive. By convention (PEP 8, Python's style guide) variable names are lowercase with underscores: <code>max_weight</code>.</p>`,
ex:R`import keyword

print(len(keyword.kwlist), "keywords:")
print(keyword.kwlist)
print(keyword.iskeyword("for"), keyword.iskeyword("lift"))
print("total_reps".isidentifier(), "2fast".isidentifier(), "my-name".isidentifier())

x = 2 + 3          # a statement containing the expression 2 + 3
print(x * 10)      # print(...) is itself an expression used as a statement
# print("this line is commented out")`,
task:`<p>For each name in <code>candidates</code>, print it if it <strong>can't</strong> be used as a variable name: either it isn't a valid identifier (<code>str.isidentifier()</code>) or it's a keyword (<code>keyword.iskeyword()</code>). Print them in the original order, one per line.</p><p>Expected: <code>2nd_set</code>, <code>class</code>, <code>max-weight</code>, <code>None</code>, <code>my lift</code>.</p>`,
st:R`import keyword

candidates = ["reps", "2nd_set", "class", "_private", "max-weight", "None", "Total", "my lift"]
`,
ck:R`assert lines == ["2nd_set", "class", "max-weight", "None", "my lift"], "Expected 2nd_set, class, max-weight, None, my lift (one per line)"
assert "iskeyword" in src and "isidentifier" in src, "Use both keyword.iskeyword and str.isidentifier"`,
h:`for name in candidates: if not name.isidentifier() or keyword.iskeyword(name): print(name)`,
s:R`import keyword

candidates = ["reps", "2nd_set", "class", "_private", "max-weight", "None", "Total", "my lift"]
for name in candidates:
    if not name.isidentifier() or keyword.iskeyword(name):
        print(name)`}
);

ADD(0, "Text: strings",
{t:"Printing and text in depth",m:15,
b:`<h3>print() has options</h3>
<p><code>print()</code> accepts any number of values separated by commas, and prints them with a space between: <code>print("Sets:", 5, "Reps:", 3)</code>. Two keyword arguments change that:</p>
<ul><li><code>sep=</code> sets what goes <em>between</em> values (default a space): <code>print(2026, 11, 29, sep="-")</code> → <code>2026-11-29</code>.</li><li><code>end=</code> sets what goes at the <em>end</em> (default a newline): <code>print("Loading", end="...")</code> keeps the next print on the same line.</li></ul>
<h3>Escape sequences</h3>
<p>A backslash inside a string starts a special character:</p>
<table><tr><td><code>\\n</code></td><td>new line</td></tr><tr><td><code>\\t</code></td><td>tab</td></tr><tr><td><code>\\\\</code></td><td>a real backslash</td></tr><tr><td><code>\\"</code> and <code>\\'</code></td><td>a quote that doesn't end the string</td></tr></table>
<p>Or avoid escaping quotes by using the other kind on the outside: <code>"It's heavy"</code>, <code>'She said "go"'</code>.</p>
<h3>Multi-line and raw strings</h3>
<ul><li>Triple quotes, <code>"""..."""</code> or <code>'''...'''</code>, make a string that can span several lines, line breaks included.</li><li>A <strong>raw string</strong>, <code>r"C:\\new\\table"</code>, treats backslashes as ordinary characters. You'll use these for regular expressions and Windows paths.</li></ul>
<h3>More case tools</h3>
<p><code>"hello world".capitalize()</code> → "Hello world" (only the first letter); <code>.title()</code> → "Hello World"; <code>.swapcase()</code> flips every letter's case; <code>.upper()</code> and <code>.lower()</code> you know. And <code>"lift" in "deadlift"</code> → True checks whether one string contains another.</p>`,
ex:R`print("Sets:", 5, "Reps:", 3)
print(2026, 11, 29, sep="-")
print("Loading", end="")
print("...", end="")
print(" done")
print("Name\tWeight\nSquat\t225")
print("A backslash: \\  and quotes: \" '")
print("""Line one
Line two""")
print(r"C:\new\table")
print("hello world".capitalize(), "|", "PyThOn".swapcase(), "|", "lift" in "deadlift")`,
task:`<p>Print this receipt <strong>exactly</strong>, using only the variables given. Use <code>sep</code>, <code>end</code>, <code>\\t</code> and <code>\\n</code> as needed:</p><pre>ITEM\tQTY
cable\t2
case\t1
TOTAL: 2026-11-29 *** paid</pre><p>The last line must come from two prints: one for <code>TOTAL: </code> plus the date (built with <code>sep="-"</code>), ending with <code>end=" *** "</code>, and one for <code>paid</code>.</p>`,
st:R`year, month, day = 2026, 11, 29
item1, qty1 = "cable", 2
item2, qty2 = "case", 1
`,
ck:R`assert out == "ITEM\tQTY\ncable\t2\ncase\t1\nTOTAL: 2026-11-29 *** paid\n", "The output doesn't match exactly yet. Check tabs, spaces and line endings."
assert 'sep="-"' in src.replace("'", '"') and 'end=" *** "' in src.replace("'", '"'), 'Use sep="-" and end=" *** "'`,
h:R`print("ITEM\tQTY"); then print(item1, qty1, sep="\t") and the same for item2. For the last line: print("TOTAL: " + str(year), month, day, sep="-", end=" *** ") then print("paid").`,
s:R`year, month, day = 2026, 11, 29
item1, qty1 = "cable", 2
item2, qty2 = "case", 1
print("ITEM\tQTY")
print(item1, qty1, sep="\t")
print(item2, qty2, sep="\t")
print("TOTAL: " + str(year), month, day, sep="-", end=" *** ")
print("paid")`}
);

ADD(0, "Types and converting them",
{t:"Input: talking to the user",m:15,
b:`<p>Real programs react to people. <code>input()</code> shows an optional prompt, waits for the user to type a line and press Enter, and gives back what they typed <strong>as a string</strong>, always, even if they typed a number.</p>
<pre>name = input("Your name? ")
age = int(input("Your age? "))   # convert before doing math</pre>
<h3>The input → process → output pattern</h3>
<p>Almost every simple program has this shape: get input, convert it to the right type, compute, then print the result. Keeping those steps separate makes programs easier to read and fix.</p>
<h3>On this page</h3>
<p>Under each editor there's a <strong>Program input</strong> box. Type the answers there, one line per <code>input()</code> call, before pressing Run. The page then plays them back as if you'd typed them. On your Mac the program genuinely pauses and waits.</p>
<h3>What can go wrong</h3>
<p>If the user types <code>abc</code> where you expected a number, <code>int()</code> raises a <code>ValueError</code>. In Level 1 you'll learn <code>try/except</code> to handle that gracefully. For now, string methods help: <code>"42".isdigit()</code> → True. Also, <code>input()</code> keeps spaces the user typed, so <code>.strip()</code> is a good habit.</p>`,
ex:R`name = input("Your name? ")
lift = input("Favourite lift? ").strip().lower()
weight = float(input("Best weight in lb? "))
print(f"{name}'s best {lift}: {weight} lb = {weight / 2.2046:.1f} kg")`,
exIn:"Nigel\n Squat \n225",
task:`<p>Write a program that asks for a <strong>price</strong> and a <strong>tip percent</strong> (two <code>input()</code> calls, in that order, as numbers), then prints exactly:</p><pre>Tip: $X.XX
Total: $Y.YY</pre><p>For input <code>40</code> and <code>20</code>, it prints <code>Tip: $8.00</code> then <code>Total: $48.00</code>. The checker runs your program with several different inputs.</p>`,
taskIn:"40\n20",
st:``,
ck:R`for price, pct, tip, total in (("40", "20", "8.00", "48.00"), ("19.99", "15", "3.00", "22.99"), ("7.5", "0", "0.00", "7.50")):
    o = run_with([price, pct])
    got = [l.strip() for l in o.strip().splitlines()][-2:]
    assert got == [f"Tip: ${"$"}{tip}", f"Total: ${"$"}{total}"], f"With price {price} and tip {pct}%, the last two lines should be Tip: ${"$"}{tip} and Total: ${"$"}{total}; got {got}"
assert src.count("input(") == 2, "Use exactly two input() calls"`,
h:`price = float(input("Price? ")); pct = float(input("Tip %? ")); tip = price * pct / 100; print(f"Tip: ${"$"}{tip:.2f}").`,
s:R`price = float(input("Price? "))
pct = float(input("Tip %? "))
tip = price * pct / 100
print(f"Tip: ${"$"}{tip:.2f}")
print(f"Total: ${"$"}{price + tip:.2f}")`},
{t:"How numbers really work",m:20,
b:`<h3>Binary and other bases</h3>
<p>Computers store everything as <strong>bits</strong>: 0s and 1s. In binary (base 2) each position is worth double the one to its right: <code>1011</code> = 8 + 0 + 2 + 1 = 11. Python lets you write and convert numbers in several bases:</p>
<table><tr><td>Binary</td><td><code>0b1011</code></td><td><code>bin(11)</code> → '0b1011'</td></tr><tr><td>Octal</td><td><code>0o13</code></td><td><code>oct(11)</code></td></tr><tr><td>Hexadecimal</td><td><code>0xB</code></td><td><code>hex(11)</code> → '0xb' (used for colours like #FF8800)</td></tr><tr><td>From text</td><td colspan="2"><code>int("1011", 2)</code> → 11, <code>int("ff", 16)</code> → 255</td></tr></table>
<p>Underscores make big numbers readable: <code>1_000_000</code>. Scientific notation writes very large or small floats: <code>1.5e3</code> is 1500.0, <code>2e-4</code> is 0.0002. Python's ints have <strong>no size limit</strong>: <code>2 ** 1000</code> works fine.</p>
<h3>Floats aren't exact</h3>
<p>Floats are stored in binary, and most decimals (like 0.1) can't be represented exactly in binary, just as 1/3 can't be written exactly in decimal. So <code>0.1 + 0.2</code> gives <code>0.30000000000000004</code>. Rules that follow:</p>
<ul><li>Never compare floats with <code>==</code>. Use <code>math.isclose(a, b)</code> or check <code>abs(a - b) &lt; 1e-9</code>.</li><li><code>round()</code> uses "banker's rounding": exact halves go to the nearest <em>even</em> number, so <code>round(2.5)</code> is 2 and <code>round(3.5)</code> is 4.</li><li>For money, work in whole cents or use the <code>decimal</code> module (Level 5).</li></ul>
<h3>Operator precedence and associativity</h3>
<p>From highest to lowest: <code>()</code> → <code>**</code> → unary <code>-x</code>, <code>+x</code>, <code>~x</code> → <code>* / // %</code> → <code>+ -</code> → shifts <code>&lt;&lt; &gt;&gt;</code> → <code>&amp;</code> → <code>^</code> → <code>|</code> → comparisons → <code>not</code> → <code>and</code> → <code>or</code>. Most operators group left to right (<code>10 - 4 - 3</code> is 3), but <code>**</code> groups right to left: <code>2 ** 3 ** 2</code> is 2 ** 9 = 512. And <code>-2 ** 2</code> is −4, because ** binds tighter than the minus. When in doubt, add brackets.</p>
<p>Comparisons can be chained: <code>18 &lt;= age &lt; 65</code> means <code>18 &lt;= age and age &lt; 65</code>.</p>
<h3>Bitwise operators</h3>
<p>These work on the individual bits of integers: <code>&amp;</code> (and), <code>|</code> (or), <code>^</code> (exclusive or), <code>~</code> (not: <code>~x</code> is <code>-x - 1</code>), <code>&lt;&lt;</code> and <code>&gt;&gt;</code> (shift left or right, multiplying or dividing by powers of 2). They're used for permissions flags, networking, graphics and fast tricks: <code>n &amp; 1</code> is 1 for odd numbers.</p>`,
ex:R`import math

print(0b1011, 0o13, 0xB, bin(11), hex(255), int("1011", 2), int("ff", 16))
print(1_000_000, 1.5e3, 2e-4, len(str(2 ** 1000)), "digits")
print(0.1 + 0.2, 0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))
print(round(2.5), round(3.5), round(2.675, 2))
print(2 ** 3 ** 2, -2 ** 2, (-2) ** 2, 10 - 4 - 3)
age = 30
print(18 <= age < 65)
print(6 & 3, 6 | 3, 6 ^ 3, ~6, 1 << 4, 64 >> 2, 7 & 1)`,
task:`<ol><li>Write <code>to_base(n, base)</code> that converts a non-negative int to a string in any base from 2 to 16, using repeated division: the remainder <code>n % base</code> is the last digit; then <code>n //= base</code> and repeat. Use the digit characters <code>"0123456789ABCDEF"</code>. <code>to_base(0, 2)</code> is <code>"0"</code>. Don't use <code>bin</code>, <code>oct</code>, <code>hex</code> or <code>format</code>.</li><li>Write <code>close_enough(a, b)</code> that returns True when two floats differ by less than 1e-9.</li></ol>`,
st:R`DIGITS = "0123456789ABCDEF"

def to_base(n, base):
    pass

def close_enough(a, b):
    pass
`,
ck:R`tb = g["to_base"]; ce = g["close_enough"]
for n, b in ((11, 2), (255, 16), (0, 2), (8, 8), (1000, 7), (48879, 16), (1, 2)):
    want = {2: lambda x: bin(x)[2:], 8: lambda x: oct(x)[2:], 16: lambda x: hex(x)[2:].upper()}.get(b, lambda x: None)(n)
    if want is None:
        d, w = "0123456789ABCDEF", ""
        m = n
        while m: w = d[m % b] + w; m //= b
        want = w or "0"
    assert tb(n, b) == want, f"to_base({n}, {b}) should be {want!r}, got {tb(n, b)!r}"
assert ce(0.1 + 0.2, 0.3) is True and ce(0.3, 0.31) is False, "close_enough(0.1 + 0.2, 0.3) should be True; close_enough(0.3, 0.31) False"
body = src.split("def to_base", 1)[1].split("def close_enough")[0]
for banned in ("bin(", "hex(", "oct(", "format("):
    assert banned not in body, f"Write the conversion yourself (no {banned})"`,
h:`if n == 0: return "0". result = "". while n > 0: result = DIGITS[n % base] + result; n //= base. return result. close_enough: return abs(a - b) < 1e-9.`,
s:R`DIGITS = "0123456789ABCDEF"

def to_base(n, base):
    if n == 0:
        return "0"
    result = ""
    while n > 0:
        result = DIGITS[n % base] + result
        n //= base
    return result

def close_enough(a, b):
    return abs(a - b) < 1e-9`}
);

ADD(0, "Repeating: while loops",
{t:"Loop control: break, continue, pass and else",m:18,
b:`<p>Four keywords give you precise control over loops:</p>
<ul><li><code>break</code> exits the loop immediately. Code after the loop runs next.</li><li><code>continue</code> skips the rest of <em>this</em> pass and jumps to the next one.</li><li><code>pass</code> does nothing. Python requires every block to contain something, so <code>pass</code> is a placeholder: <code>def todo(): pass</code>.</li><li>A loop can have an <code>else</code> block. It runs only if the loop finished <strong>without a break</strong>. It's ideal for searches: "look for something; else (never found it), do this".</li></ul>
<h3>Nested loops</h3>
<p>A loop inside a loop: the inner loop runs completely for <em>each</em> pass of the outer one. With 3 outer passes and 4 inner ones, the inner body runs 12 times. Use nested loops for grids, tables and comparing every pair of items. <code>break</code> only exits the innermost loop it's in.</p>
<h3>range in full</h3>
<p><code>range(start, stop, step)</code> counts from start up to, but not including, stop. A negative step counts down: <code>range(10, 0, -2)</code> → 10, 8, 6, 4, 2. If the step can never reach stop, like <code>range(5, 1)</code>, the range is empty and the loop body never runs.</p>
<h3>Sentinels and the walrus operator</h3>
<p>A <strong>sentinel</strong> is a special value meaning "stop", like the word <code>done</code>. The pattern is <code>while True:</code> plus a <code>break</code> when the sentinel arrives. The <strong>walrus operator</strong> <code>:=</code> assigns a value and uses it in the same expression, which tidies these loops: <code>while (word := input()) != "done":</code>.</p>`,
ex:R`for n in [4, -1, 7, 0, 9]:
    if n < 0:
        continue          # skip negatives
    if n == 0:
        break             # stop at zero; 9 is never reached
    print("got", n)

for n in [9, 15, 21]:
    if n % 2 == 0:
        print("found an even number:", n)
        break
else:
    print("no even numbers")

for row in range(1, 4):
    for col in range(1, 5):
        print(row * col, end="\t")
    print()

print(list(range(10, 0, -2)), list(range(5, 1)))

words = ["squat", "bench", "done", "row"]
i = 0
while (w := words[i]) != "done":
    print(w.upper())
    i += 1`,
task:`<ol><li>Write <code>total_until_zero(nums)</code>: add up the numbers, <strong>skipping</strong> negative ones with <code>continue</code> and <strong>stopping</strong> at the first 0 with <code>break</code>.</li><li>Write <code>smallest_factor(n)</code> for n ≥ 2: loop <code>d</code> from 2 up to n − 1; on the first d that divides n, <code>break</code>. Use the loop's <code>else</code> to handle "no divisor found". Return d, or n itself if n is prime.</li><li>Write <code>times_table(n)</code> that <strong>returns</strong> a list of n lists, where row r (starting at 1) holds r×1 ... r×n. Use nested loops.</li></ol>`,
st:R`def total_until_zero(nums):
    pass

def smallest_factor(n):
    pass

def times_table(n):
    pass
`,
ck:R`tu = g["total_until_zero"]; sf = g["smallest_factor"]; tt = g["times_table"]
assert tu([4, -1, 7, 0, 9]) == 11 and tu([-5, -2]) == 0 and tu([]) == 0 and tu([3, 3]) == 6, "total_until_zero([4, -1, 7, 0, 9]) should be 11"
assert [sf(n) for n in (2, 9, 15, 13, 49, 97)] == [2, 3, 3, 13, 7, 97], "smallest_factor is wrong"
assert tt(3) == [[1, 2, 3], [2, 4, 6], [3, 6, 9]] and tt(1) == [[1]], "times_table(3) should be [[1, 2, 3], [2, 4, 6], [3, 6, 9]]"
assert "continue" in src and "break" in src, "Use continue and break"
import re as _re
assert _re.search(r"\n\s*else\s*:", src.split("def smallest_factor", 1)[1].split("def times_table")[0]), "Use a for ... else in smallest_factor"`,
h:`smallest_factor: for d in range(2, n): if n % d == 0: break, then else: d = n (the else lines up with the for, not the if). return d.`,
s:R`def total_until_zero(nums):
    total = 0
    for n in nums:
        if n < 0:
            continue
        if n == 0:
            break
        total += n
    return total

def smallest_factor(n):
    for d in range(2, n):
        if n % d == 0:
            break
    else:
        d = n
    return d

def times_table(n):
    table = []
    for r in range(1, n + 1):
        row = []
        for c in range(1, n + 1):
            row.append(r * c)
        table.append(row)
    return table`}
);

MORE(0, {
predict:[
{c:'print(1, 2, 3, sep="-")',a:"1-2-3",o:["1 2 3","1-2-3","123"],why:"sep goes between values."},
{c:'print("a", end="")\nprint("b")',a:"ab",o:["a\nb","ab","a b"],why:"end=\"\" stops the newline."},
{c:'print(0b101 + 0x10)',a:"21",o:["21","115","Error"],why:"0b101 is 5 and 0x10 is 16."},
{c:'print(round(2.5), round(3.5))',a:"2 4",o:["3 4","2 4","2 3"],why:"Banker's rounding sends exact halves to the even number."},
{c:'print(2 ** 3 ** 2)',a:"512",o:["64","512","Error"],why:"** groups right to left: 2 ** 9."},
{c:'for i in range(3):\n    if i == 1:\n        continue\n    print(i)',a:"0\n2",o:["0\n1\n2","0\n2","0"],why:"continue skips printing 1."},
{c:'for i in range(3):\n    pass\nelse:\n    print("done")',a:"done",o:["done","","Error"],why:"No break happened, so the loop's else runs."},
{c:'print(list(range(5, 0, -2)))',a:"[5, 3, 1]",o:["[5, 3, 1]","[5, 3]","[]"],why:"A negative step counts down and stops before 0."}
],
bugs:[
{c:'age = input("Age? ")\nprint(age + 1)',o:"Age? 30\n31",tip:"input() returns a string. (Type 30 in Program input.)"},
{c:'for n in [3, 8, 5]:\n    if n % 2 == 0:\n        print("even found")\n        break\n    else:\n        print("none")',o:"even found",tip:"The loop's else should line up with the for, not the if."},
{c:'print(0.1 + 0.2 == 0.3)',o:"True",tip:"Floats aren't exact. Compare with math.isclose."}
]});
