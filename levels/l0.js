LEVELS.push({n:0,title:"Foundations",blurb:"Printing, text, numbers, variables, types, decisions and loops: the building blocks every program is made from. No experience needed.",
lessons:[
{t:"Your first line of code",m:5,
b:`<p>Code is a list of instructions for the computer. Python reads your instructions <strong>top to bottom, one line at a time</strong>, and does exactly what each line says — nothing more, nothing less.</p>
<p>The first instruction everyone learns is <code>print()</code>. It shows whatever you put inside the brackets. Text goes inside quote marks so Python knows it's text and not an instruction.</p>
<ul><li><code>print</code> is the instruction (called a <em>function</em>).</li><li>The brackets <code>( )</code> hold what you're giving it.</li><li>The quotes <code>" "</code> mark the start and end of the text.</li></ul>
<p>Press <strong>Run</strong> on the example. Then change the words and run it again — you can't break anything here.</p>`,
ex:`print("Hello, Nigel!")
print("Python reads one line at a time.")`,
task:`Make Python print exactly: <code>I am learning Python</code>`,
st:`# Write your line below (lines starting with # are notes Python ignores)
`,
ck:[`assert out.strip() != "", "Nothing was printed yet. Use print()."`,`assert out.strip() == "I am learning Python", "Close! The output must match exactly, including capitals: I am learning Python"`],
h:`Copy the shape of the example: print("your words here")`,
s:`print("I am learning Python")`},

{t:"Text: strings",m:8,
b:`<p>In Python, a piece of text is called a <strong>string</strong> (a string of characters). You can use double quotes <code>"hi"</code> or single quotes <code>'hi'</code> — just start and end with the same kind.</p>
<p>Strings can be combined:</p>
<ul><li><code>+</code> glues strings together: <code>"Hot" + "dog"</code> → <code>Hotdog</code></li><li><code>*</code> repeats a string: <code>"ha" * 3</code> → <code>hahaha</code></li><li><code>len()</code> counts the characters: <code>len("Python")</code> → <code>6</code></li></ul>
<p>Spaces are characters too. <code>"Good" + "morning"</code> gives <code>Goodmorning</code>; you'd need <code>"Good " + "morning"</code> to get a space.</p>`,
ex:`print("Hot" + "dog")
print("ha" * 3)
print(len("Python"))
print("Good " + "morning")`,
task:`Use <code>*</code> to print <code>GoGoGo</code> without typing "Go" more than once.`,
st:``,
ck:[`assert out.strip() == "GoGoGo", "The output should be exactly GoGoGo"`,`assert "*" in src, "Use * to repeat the string"`,`assert src.count("Go") == 1, "Type \\"Go\\" only once and let * do the repeating"`],
h:`print("Go" * 3)`,
s:`print("Go" * 3)`},

{t:"Numbers and math",m:8,
b:`<p>Numbers don't use quotes. <code>5</code> is a number; <code>"5"</code> is text that happens to look like a number. That difference will matter a lot.</p>
<p>Python is a very good calculator:</p>
<ul><li><code>+ - * /</code> add, subtract, multiply, divide</li><li><code>//</code> divides and drops the remainder: <code>7 // 2</code> → <code>3</code></li><li><code>%</code> gives only the remainder: <code>7 % 2</code> → <code>1</code></li><li><code>**</code> is "to the power of": <code>2 ** 3</code> → <code>8</code></li></ul>
<p>Whole numbers are called <strong>integers</strong> (<code>int</code>). Numbers with a decimal point are <strong>floats</strong>. Normal <code>/</code> always gives a float: <code>10 / 2</code> → <code>5.0</code>. Python follows normal math order — multiply before add — and brackets go first.</p>`,
ex:`print(3 + 4 * 2)
print((3 + 4) * 2)
print(10 / 4)
print(10 // 4)
print(10 % 4)
print(2 ** 10)`,
task:`Print how many minutes are in a week. Let Python do the math — don't type the answer.`,
st:``,
ck:[`assert out.strip() == "10080", "Not quite. Think: days × hours × minutes"`,`assert "10080" not in src, "Make Python calculate it instead of typing the answer"`],
h:`7 days, 24 hours in a day, 60 minutes in an hour. Multiply them inside print().`,
s:`print(7 * 24 * 60)`},

{t:"Variables",m:10,
b:`<p>A <strong>variable</strong> is a labelled box that holds a value so you can use it later. You make one with a single <code>=</code>:</p>
<p><code>reps = 12</code> means "put 12 in a box labelled <em>reps</em>." It's not a math equation — it's an instruction to store something.</p>
<ul><li>Use the name anywhere you'd use the value: <code>print(reps * 2)</code></li><li>You can replace the contents: <code>reps = reps + 1</code> takes the old value, adds 1, and stores the result back.</li><li>Names can use letters, numbers and underscores, can't start with a number, and capitals matter (<code>Reps</code> and <code>reps</code> are different boxes).</li><li>Good names say what's inside: <code>total_weight</code> beats <code>x</code>.</li></ul>`,
ex:`reps = 12
weight = 135
print(reps * weight)
reps = reps + 1
print(reps)`,
task:`Create <code>reps</code> holding 12 and <code>sets</code> holding 4. Then print the total reps using the two variables.`,
st:``,
ck:[`assert "reps" in g and g["reps"] == 12, "Create a variable called reps that holds 12"`,`assert "sets" in g and g["sets"] == 4, "Create a variable called sets that holds 4"`,`assert out.strip() == "48", "Print reps times sets"`,`assert "48" not in src, "Use the variables instead of typing 48"`],
h:`Two lines to create the variables, then print(reps * sets).`,
s:`reps = 12
sets = 4
print(reps * sets)`},

{t:"f-strings: mixing text and values",m:8,
b:`<p>You'll constantly want sentences with values inside them. The cleanest way is an <strong>f-string</strong>: put an <code>f</code> right before the opening quote, then put any variable inside curly braces <code>{ }</code>.</p>
<p><code>f"I did {reps} reps"</code> → <code>I did 12 reps</code></p>
<p>You can even do math inside the braces: <code>f"Total: {reps * sets}"</code>. Forget the <code>f</code> and Python prints the braces literally, which is a very common beginner slip.</p>`,
ex:`name = "Nigel"
reps = 12
sets = 4
print(f"{name} did {sets} sets of {reps}")
print(f"That's {reps * sets} reps total")
print("{name} forgot the f")`,
task:`Given the variables in the editor, use an f-string to print exactly: <code>I bought 3 protein bars</code>`,
st:`item = "protein bars"
count = 3
`,
ck:[`assert out.strip() == "I bought 3 protein bars", "Output should be exactly: I bought 3 protein bars"`,`assert ('f"' in src or "f'" in src), "Use an f-string (an f before the quote)"`,`assert "{count}" in src.replace(" ","") and "{item}" in src.replace(" ",""), "Put both variables inside { } in the f-string"`],
h:`print(f"I bought {count} {item}")`,
s:`item = "protein bars"
count = 3
print(f"I bought {count} {item}")`},

{t:"Types and converting them",m:10,
b:`<p>Every value has a <strong>type</strong>. The four basic ones:</p>
<ul><li><code>int</code> — whole numbers: <code>40</code></li><li><code>float</code> — decimals: <code>2.5</code></li><li><code>str</code> — text: <code>"40"</code></li><li><code>bool</code> — <code>True</code> or <code>False</code> (next lesson)</li></ul>
<p><code>type(x)</code> tells you what type something is. Types matter because Python won't guess: <code>"40" + 2</code> is an error (text plus a number?), and <code>"5" + "5"</code> is <code>"55"</code>, not 10.</p>
<p>Convert with <code>int()</code>, <code>float()</code> and <code>str()</code>. <code>int("40")</code> turns text into the number 40. <code>str(40)</code> turns the number into text. This matters later when you read input from a user, which always arrives as text.</p>`,
ex:`print(type(40))
print(type("40"))
print(type(2.5))
print("5" + "5")
print(int("5") + int("5"))
print("Age: " + str(30))`,
task:`<code>text_number</code> holds the text "40". Convert it and print the result of adding 2 to it as a number (the answer is 42).`,
st:`text_number = "40"
`,
ck:[`assert out.strip() == "42", "Output should be 42"`,`assert "int(" in src, "Use int() to convert the text into a number"`,`assert "42" not in src, "Let Python do the adding"`],
h:`int(text_number) gives you a real number you can add to.`,
s:`text_number = "40"
print(int(text_number) + 2)`},

{t:"True, False and comparisons",m:10,
b:`<p>Programs make decisions by asking yes/no questions. In Python the answers are <code>True</code> and <code>False</code> (capital first letter), a type called <strong>bool</strong>.</p>
<ul><li><code>==</code> equal to (two equals signs: one <code>=</code> stores, two compare)</li><li><code>!=</code> not equal to</li><li><code>&lt;  &gt;  &lt;=  &gt;=</code> less than, greater than, or equal</li></ul>
<p>Combine questions with <code>and</code> (both must be true), <code>or</code> (at least one), and <code>not</code> (flips it).</p>`,
ex:`score = 85
print(score > 90)
print(score == 85)
print(score != 85)
print(score >= 80 and score < 90)
print(score < 50 or score > 80)
print(not True)`,
task:`<code>score</code> is 85. Print whether it's <em>at least 80</em> <strong>and</strong> <em>below 90</em> in a single comparison.`,
st:`score = 85
`,
ck:[`assert out.strip() == "True", "The output should be True"`,`assert " and " in src, "Use and to combine the two checks"`,`assert ">=" in src and "<" in src, "Use >= 80 and < 90"`],
h:`print(score >= 80 and score < 90)`,
s:`score = 85
print(score >= 80 and score < 90)`},

{t:"Decisions: if, elif, else",m:12,
b:`<p><code>if</code> runs code only when a condition is True. The shape is strict:</p>
<ul><li>End the <code>if</code> line with a colon <code>:</code></li><li>Indent the lines that belong to it by <strong>4 spaces</strong> (the Tab key does this here). Indentation is how Python knows what's "inside" the if.</li><li><code>elif</code> ("else if") checks another condition only if the earlier ones were False.</li><li><code>else</code> catches everything left over. It has no condition.</li></ul>
<p>Python checks from the top and runs <strong>only the first</strong> branch that's True, then skips the rest.</p>`,
ex:`hour = 14
if hour < 12:
    print("Good morning")
elif hour < 18:
    print("Good afternoon")
else:
    print("Good evening")
print("This line is not indented, so it always runs")`,
task:`Using <code>temp</code>: print <code>Hot</code> if it's above 85, <code>Nice</code> if it's 60 or more, and <code>Cold</code> otherwise. Use if, elif and else.`,
st:`temp = 72
`,
ck:[`assert "elif" in src and "else" in src and "if " in src, "Use if, elif, and else"`,`assert out.strip() == "Nice", "With temp = 72 the output should be Nice"`,`import re`,`for t, want in [(90,"Hot"),(60,"Nice"),(40,"Cold")]:
    o = __import__("io").StringIO(); s2 = re.sub(r"temp\\s*=\\s*\\d+", "temp = "+str(t), src, count=1)
    import contextlib
    with contextlib.redirect_stdout(o): exec(s2, {})
    assert o.getvalue().strip() == want, f"Works for 72, but with temp = {t} it should print {want}"`],
h:`if temp > 85: ... elif temp >= 60: ... else: ...  (each print indented 4 spaces)`,
s:`temp = 72
if temp > 85:
    print("Hot")
elif temp >= 60:
    print("Nice")
else:
    print("Cold")`},

{t:"Repeating: for loops",m:12,
b:`<p>A <strong>loop</strong> repeats code so you don't write the same line 100 times. A <code>for</code> loop goes through items one by one:</p>
<p><code>for letter in "abc":</code> runs the indented block three times, with <code>letter</code> holding "a", then "b", then "c".</p>
<p><code>range()</code> makes a sequence of numbers to loop over:</p>
<ul><li><code>range(5)</code> → 0, 1, 2, 3, 4 (starts at 0, stops <em>before</em> 5)</li><li><code>range(1, 6)</code> → 1 to 5</li><li><code>range(0, 10, 2)</code> → 0, 2, 4, 6, 8 (the third number is the step)</li></ul>
<p>"Stops before the end" trips up everyone at first. It's deliberate, and you'll come to like it.</p>`,
ex:`for letter in "abc":
    print(letter)

for set_number in range(1, 4):
    print(f"Set {set_number} done")

total = 0
for n in range(1, 11):
    total = total + n
print(f"1 to 10 adds up to {total}")`,
task:`Use a for loop to print the numbers 1 through 5, each on its own line.`,
st:``,
ck:[`assert "for " in src, "Use a for loop"`,`assert lines == ["1","2","3","4","5"], "Print 1, 2, 3, 4, 5 on separate lines (watch where range stops)"`],
h:`range(1, 6) gives 1 to 5.`,
s:`for n in range(1, 6):
    print(n)`},

{t:"Repeating: while loops",m:12,
b:`<p>A <code>while</code> loop keeps repeating <strong>as long as</strong> its condition is True. Use it when you don't know in advance how many times you'll loop.</p>
<p>The danger: if the condition never becomes False, the loop runs forever. Something inside the loop must move it toward stopping — usually changing a variable. (This page stops runaway loops for you; on your Mac, press <code>Ctrl + C</code> in Terminal.)</p>
<ul><li><code>count = count - 1</code> can be shortened to <code>count -= 1</code> (and <code>+=</code> works too).</li><li><code>break</code> exits a loop immediately.</li></ul>`,
ex:`count = 3
while count > 0:
    print(count)
    count -= 1
print("Done")

total = 0
while True:
    total += 7
    if total > 30:
        break
print(total)`,
task:`Use a while loop to count down from 5 to 1 (one number per line), then print <code>Liftoff!</code>`,
st:`count = 5
`,
ck:[`assert "while" in src, "Use a while loop"`,`assert lines == ["5","4","3","2","1","Liftoff!"], "Expected 5, 4, 3, 2, 1 then Liftoff! — each on its own line"`],
h:`while count > 0: print, then count -= 1. Put the Liftoff! print after the loop, not indented.`,
s:`count = 5
while count > 0:
    print(count)
    count -= 1
print("Liftoff!")`},
{t:"Comments, structure and reading errors",m:12,
b:`<p>Three habits separate people who get stuck from people who keep moving.</p>
<p><strong>1. Comments.</strong> Anything after <code>#</code> is a note for humans, and Python ignores it. Use comments to explain <em>why</em> you did something, not to restate what the code obviously does.</p>
<p><strong>2. Structure.</strong> Real programs follow a simple shape: set up your values at the top, do the work in the middle, show results at the end. Blank lines between sections make code far easier to read.</p>
<p><strong>3. Reading errors.</strong> Errors are not failures; they're Python telling you exactly what confused it. Always read three things:</p>
<ul><li><strong>The line number</strong> tells you where Python noticed the problem. The real mistake is often on that line or the one just before it.</li><li><strong>The error type</strong>, such as <code>NameError</code>, <code>TypeError</code> or <code>SyntaxError</code>, tells you what kind of problem it is.</li><li><strong>The message</strong> gives the detail, like <code>name 'totl' is not defined</code>.</li></ul>
<p>On your Mac, errors appear as a <em>traceback</em>, a list of where the program was when it broke. Read it from the bottom up: the last line is the error itself.</p>
<p><strong>Remember input():</strong> it always gives back a <em>string</em>, so convert it before doing math: <code>age = int(input("Age? "))</code>. On this page, type the answers in the Program input box under the editor.</p>`,
ex:`# --- setup ---
bodyweight = 180      # pounds
protein_per_lb = 0.8  # common target, grams per pound

# --- work ---
protein = bodyweight * protein_per_lb

# --- results ---
print(f"Daily protein target: {protein} g")

# Uncomment the next line (delete the #) and run to see a NameError:
# print(protien)`,
task:`The code below has <strong>three</strong> bugs. Run it, read each error, and fix them one at a time until it prints <code>Total: 30</code>.`,
st:`a = 10
b = 20
total = a + B
print("Total: " + total`,
ck:[`assert out.strip() == "Total: 30", "It should print exactly: Total: 30"`],
h:`Bugs: a capital letter, a type mix (text + number), and a missing bracket. Fix whichever error Python reports first.`,
s:`a = 10
b = 20
total = a + b
print("Total: " + str(total))`},
{t:"Level project: training volume report",m:25,project:true,
b:`<p>Time to combine everything from Level 0 into one small program. Projects are where it really clicks, because you have to decide the steps yourself.</p>
<p>Training volume is weight × reps × sets. You'll write a program that works out the volume for three exercises, adds them up, and prints a short report with a verdict.</p>
<p>Plan before you type. Real programmers sketch the steps first:</p>
<ol><li>Store each exercise's weight, reps and sets in variables.</li><li>Calculate each exercise's volume.</li><li>Add them up for the total.</li><li>Use if/elif/else to pick a verdict.</li><li>Print the report with f-strings.</li></ol>`,
task:`<p>Using the variables given, print exactly these four lines:</p>
<pre>Squat: 6750
Bench: 4050
Row: 3600
Total: 14400 - High volume day</pre>
<p>The verdict rule: total over 12000 is <code>High volume day</code>, 8000 or more is <code>Moderate volume day</code>, otherwise <code>Light day</code>. Your verdict must come from an if/elif/else, not be typed in.</p>`,
st:`squat_weight, squat_reps, squat_sets = 225, 6, 5
bench_weight, bench_reps, bench_sets = 135, 10, 3
row_weight, row_reps, row_sets = 120, 10, 3
# Your code here
`,
ck:[`assert lines == ["Squat: 6750","Bench: 4050","Row: 3600","Total: 14400 - High volume day"], "Output doesn't match the four expected lines yet"`,`assert "elif" in src and "else" in src, "Pick the verdict with if / elif / else"`,`assert "14400" not in src and "6750" not in src, "Calculate the numbers with code rather than typing them"`],
h:`Make squat = squat_weight * squat_reps * squat_sets (same for the others), total = squat + bench + row, then set verdict with if/elif/else before printing.`,
s:`squat_weight, squat_reps, squat_sets = 225, 6, 5
bench_weight, bench_reps, bench_sets = 135, 10, 3
row_weight, row_reps, row_sets = 120, 10, 3

squat = squat_weight * squat_reps * squat_sets
bench = bench_weight * bench_reps * bench_sets
row = row_weight * row_reps * row_sets
total = squat + bench + row

if total > 12000:
    verdict = "High volume day"
elif total >= 8000:
    verdict = "Moderate volume day"
else:
    verdict = "Light day"

print(f"Squat: {squat}")
print(f"Bench: {bench}")
print(f"Row: {row}")
print(f"Total: {total} - {verdict}")`,
mac:`<p>Recreate this project as <code>volume.py</code> on your Mac, but use <code>input()</code> so it asks for each weight, rep count and set count. Remember that <code>input()</code> gives you text, so wrap it in <code>int()</code>.</p>`}

],
predict:[
{c:"print(3 + 4 * 2)",a:"11",o:["14","11","10"],why:"Multiplication happens before addition: 4 * 2 = 8, then 3 + 8."},
{c:'print("ab" * 2)',a:"abab",o:["ab2","abab","ab ab"],why:"* repeats a string with no spaces added."},
{c:"print(7 // 2)",a:"3",o:["3.5","3","4"],why:"// divides and drops the remainder."},
{c:"print(7 % 3)",a:"1",o:["2","1","0"],why:"% gives the remainder: 7 = 2 × 3 + 1."},
{c:"x = 5\nx = x + 2\nprint(x)",a:"7",o:["5","7","x + 2"],why:"x = x + 2 takes the old value, adds 2, and stores the result back."},
{c:'print(len("hello"))',a:"5",o:["4","5","6"],why:"len counts characters: h-e-l-l-o."},
{c:"print(10 / 4)",a:"2.5",o:["2","2.5","2.0"],why:"A single / always gives a float."},
{c:"print(2 ** 3)",a:"8",o:["6","8","9"],why:"** is power: 2 × 2 × 2."},
{c:'print("5" + "5")',a:"55",o:["10","55","Error"],why:"These are strings, so + glues them together."},
{c:"print(5 > 3 and 2 > 4)",a:"False",o:["True","False","Error"],why:"and needs both sides True, and 2 > 4 is False."},
{c:"for i in range(3):\n    print(i)",a:"0\n1\n2",o:["1\n2\n3","0\n1\n2","0\n1\n2\n3"],why:"range(3) starts at 0 and stops before 3."},
{c:'n = 10\nif n > 5:\n    print("big")\nelse:\n    print("small")',a:"big",o:["small","big","big\nsmall"],why:"Only the first True branch runs."},
{c:'name = "Py"\nprint(f"{name}thon")',a:"Python",o:["{name}thon","Python","Py thon"],why:"The f-string swaps {name} for its value."},
{c:"print(type(3.0))",a:"<class 'float'>",o:["<class 'int'>","<class 'float'>","<class 'str'>"],why:"The decimal point makes it a float, even though it's .0."},
{c:"count = 0\nwhile count < 3:\n    count += 1\nprint(count)",a:"3",o:["2","3","0\n1\n2"],why:"The print is outside the loop, so it runs once at the end."},
{c:'print(int("7") + 1)',a:"8",o:["71","8","Error"],why:"int() turns the text into a real number first."},
{c:'print("Hi" + str(2))',a:"Hi2",o:["Hi 2","Hi2","Error"],why:"str(2) is \"2\" and + adds no space."},
{c:"print(not 5 == 5)",a:"False",o:["True","False","5"],why:"5 == 5 is True, and not flips it."}
],
bugs:[
{c:'print("Hello)',o:"Hello",tip:"A string is missing its closing quote."},
{c:'Print("Hi")',o:"Hi",tip:"Capitals matter in Python."},
{c:'if 5 > 3\n    print("yes")',o:"yes",tip:"An if line has to end with something."},
{c:'age = 30\nprint("Age: " + age)',o:"Age: 30",tip:"You can't + text and a number. Convert one."},
{c:"for i in range(3):\nprint(i)",o:"0\n1\n2",tip:"The loop body needs indenting."},
{c:"total = 0\nfor n in range(1, 4):\n    total = total + n\nprint(totl)",o:"6",tip:"Read the variable names very carefully."},
{c:"count = 3\nwhile count > 0:\n    print(count)\n    count + 1",o:"3\n2\n1",tip:"Is count actually changing? And in which direction?"}
]});
