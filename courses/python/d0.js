DETAIL("What programming is", {
deeper:`<p>When you press Run, several programs cooperate. Your text is saved as a <code>.py</code> file; the Python interpreter reads it, checks the grammar, translates it to bytecode, and executes it on a virtual machine that talks to your operating system, which talks to the hardware. Each layer hides the complexity below it. That idea, <strong>abstraction</strong>, is the core of computer science: you can write <code>print("hi")</code> without knowing how pixels get drawn.</p>
<p>Python is a <strong>high-level</strong> language: close to human thinking, far from machine instructions. That makes it slower than C or Rust for raw number-crunching, but much faster to write, read and fix, which is why it's one of the most used languages for automation, data science, AI, web backends and teaching. Python was created by Guido van Rossum and first released in 1991; this course uses Python 3.</p>
<p>A practical habit from day one: when something surprises you, ask which kind of error it is. Syntax errors stop the program before it starts, runtime errors stop it partway, and logic errors don't stop it at all. Knowing which one you're facing tells you where to look.</p>`,
terms:[["program","A sequence of instructions a computer follows."],["syntax","The grammar rules for how code must be written."],["semantics","What valid code actually means and does."],["interpreter","A program that reads and runs code directly, like python3."],["compiler","A program that translates a whole program to machine code ahead of time."],["keyword","A reserved word with fixed meaning, such as if, for or def."],["identifier","A name you choose for a variable, function or class."]],
mistakes:["Thinking the computer will understand what you meant. It does exactly what you wrote, nothing more.","Using a keyword such as class, for or None as a variable name.","Assuming a program that runs without errors is correct. Logic errors run silently."],
recap:["Lexis is the vocabulary, syntax the grammar, semantics the meaning.","Syntax errors stop everything; runtime errors stop at a line; logic errors give wrong results.","Python is interpreted (with a bytecode step) and high-level.","Names can't start with a digit, can't be keywords, and are case-sensitive."],
qs:[
{q:"Which kind of error does Python report before running any of your program?",o:["Syntax error","Runtime error","Logic error"],a:0,w:"Python checks the grammar of the whole file first. If it can't parse the code, nothing runs."},
{q:"Your program runs to the end but prints the wrong total. What kind of error is this?",o:["Syntax error","Runtime error","Logic error"],a:2,w:"The code is valid and didn't crash, so it's a mistake in the logic: you told the computer to do the wrong thing."},
{q:"Which of these is a valid Python variable name?",o:["2nd_place","max-weight","_total","for"],a:2,w:"Names can start with a letter or underscore, contain letters, digits and underscores, and can't be keywords."},
{q:"What word describes a reserved word like if, while or def that you cannot use as a name?",a:["keyword","a keyword","keywords","reserved word"],w:"Keywords have fixed meanings in Python's grammar."},
{q:"What does this print?",c:"import keyword\nprint(keyword.iskeyword(\"True\"))",a:"True",p:1,w:"True is a keyword (one of the three capitalized ones, with False and None)."},
{q:"Which statement about Python is true?",o:["It translates your whole program to machine code before running","It uses an interpreter that first compiles code to bytecode","It can only run on Windows","It ignores indentation"],a:1,w:"CPython compiles source to bytecode, then its virtual machine runs that bytecode."}
]});

DETAIL("Your first line of code", {
deeper:`<p><code>print</code> is a <strong>function</strong>: a named, reusable piece of code. Putting brackets after its name <em>calls</em> it, and whatever goes inside the brackets is the <strong>argument</strong>, the data you hand to it. Almost everything you do in Python follows this pattern: <code>name(arguments)</code>.</p>
<p>Python runs lines <strong>in order, top to bottom</strong>. The fourth line never runs before the third. This is called <em>sequential execution</em>, and later you'll learn tools (if, loops, functions) that change the order deliberately.</p>
<p>Text in quotes is called a <strong>string literal</strong>: the value written directly in the code. Python is <strong>case-sensitive</strong>, so <code>Print</code> and <code>PRINT</code> are different names from <code>print</code> and will raise a <code>NameError</code>. Quotes must match: start with <code>"</code> and end with <code>"</code>. Spaces inside the quotes are kept exactly; spaces outside them don't matter much, but the style guide prefers <code>print("hi")</code> with no space before the bracket.</p>`,
terms:[["function","A named block of code you can call to do a job."],["call","Running a function by writing its name followed by brackets."],["argument","A value passed into a function inside the brackets."],["string literal","Text written directly in code inside quotes."],["sequential execution","Running instructions one after another, top to bottom."]],
mistakes:["Forgetting the closing quote or bracket: print(\"Hello) is a SyntaxError.","Writing Print with a capital P. Python is case-sensitive.","Leaving out the quotes around text, so Python treats the words as variable names."],
recap:["print() shows its argument on the screen.","Text goes inside matching quotes.","Python runs lines top to bottom.","Capitals matter in names."],
qs:[
{q:"What does this print?",c:"print(\"Hi\")\nprint(\"there\")",o:["Hi there","Hi\nthere","there\nHi"],a:1,p:1,w:"Each print starts a new line, and lines run top to bottom."},
{q:"Which line is a valid call to print?",o:["print(\"Done\")","Print(\"Done\")","print \"Done\"","print(Done\")"],a:0,w:"Lowercase print, brackets, and matching quotes."},
{q:"What does this print?",c:"print(\"Python\")",a:"Python",p:1,w:"The text between the quotes is printed, without the quotes."},
{q:"In print(\"hello\"), what is the general name for \"hello\", the value inside the brackets?",a:["argument","an argument","the argument"],w:"Values passed to a function are its arguments."},
{q:"What error do you get from Print(\"hi\") with a capital P?",o:["SyntaxError","NameError","TypeError"],a:1,w:"Python doesn't know a name called Print, so it raises NameError."}
]});

DETAIL("Text: strings", {
deeper:`<p>A string is a <strong>sequence</strong> of characters, and that word "sequence" matters: you'll soon index, slice and loop over strings exactly like lists. Each character has a position starting at 0.</p>
<p><code>+</code> on strings is called <strong>concatenation</strong>. It only works between two strings: <code>"Age: " + 30</code> fails because Python refuses to guess whether you meant text or maths. <code>*</code> with a whole number is <strong>repetition</strong>, handy for drawing lines like <code>"-" * 20</code>.</p>
<p>An <strong>empty string</strong> <code>""</code> has length 0, and is still a perfectly valid string. Strings can hold any Unicode character, including accented letters and emoji, and <code>len()</code> counts characters, not bytes (Level 1 explains the difference). Single and double quotes are equivalent; pick one style and be consistent (many teams use double quotes).</p>`,
terms:[["string","A sequence of characters, written in quotes."],["concatenation","Joining strings end to end with +."],["repetition","Repeating a string with * and a whole number."],["len()","A built-in function that returns how many items or characters something has."],["empty string","A string with no characters: \"\"."]],
mistakes:["Expecting + to add a space: \"Good\" + \"morning\" gives Goodmorning.","Adding a string and a number: \"Total: \" + 5 raises TypeError.","Multiplying a string by a float: \"ha\" * 2.5 is an error."],
recap:["Strings are sequences of characters in quotes.","+ joins strings; * repeats them.","len() counts characters, spaces included.","Single and double quotes work the same."],
qs:[
{q:"What does this print?",c:"print(\"ab\" + \"cd\")",a:"abcd",p:1,w:"Concatenation joins the strings with nothing in between."},
{q:"What does this print?",c:"print(\"-\" * 5)",a:"-----",p:1,w:"Repetition makes five copies."},
{q:"What does this print?",c:"print(len(\"hi there\"))",o:["7","8","2"],a:1,p:1,w:"The space counts as a character: h-i-space-t-h-e-r-e."},
{q:"What happens with \"Total: \" + 5 ?",o:["Prints Total: 5","TypeError","Total: 5 with no space"],a:1,w:"You can't add a str and an int. Convert first with str(5)."},
{q:"What is len(\"\")?",a:"0",w:"An empty string has no characters."},
{q:"What does this print?",c:"print(\"Na\" * 2 + \" Batman\")",a:"NaNa Batman",p:1,w:"* runs before +, so \"Na\" * 2 is \"NaNa\", then the rest is joined."}
]});

DETAIL("Printing and text in depth", {
deeper:`<p>The full signature of print is <code>print(*objects, sep=" ", end="\\n", file=sys.stdout, flush=False)</code>. The star means it accepts any number of values. Each value is converted with <code>str()</code> before printing, which is why you can print numbers and lists directly. <code>file=</code> lets you print to an error stream or an open file, and <code>flush=True</code> forces output to appear immediately, which helps with progress messages in long programs.</p>
<p>Escape sequences exist because some characters can't be typed directly into a string: a line break would end the line, and a quote would end the string. The backslash says "the next character is special". This is also why Windows paths like <code>"C:\\new"</code> go wrong: <code>\\n</code> becomes a newline. Raw strings (<code>r"..."</code>) turn escaping off.</p>
<p>Triple-quoted strings keep line breaks exactly as typed, including the indentation of the lines inside them, which is a common surprise inside indented code. They're also used for docstrings (Level 5).</p>`,
terms:[["sep","print's argument for what goes between values (default: a space)."],["end","print's argument for what goes after the last value (default: a newline)."],["escape sequence","A backslash code inside a string, like \\n or \\t."],["raw string","A string prefixed with r that treats backslashes literally."],["triple-quoted string","A string in three quotes that can span several lines."]],
mistakes:["Forgetting that end=\"\" keeps the next print on the same line.","Writing Windows paths without r\"...\", so \\n or \\t turn into special characters.","Using \\ at the very end of a string, which escapes the closing quote."],
recap:["print accepts many values; sep and end control spacing.","\\n is a newline and \\t a tab.","Use the other quote type, or \\\", to include quotes.","r\"...\" makes backslashes literal."],
qs:[
{q:"What does this print?",c:"print(\"a\", \"b\", \"c\", sep=\"/\")",a:"a/b/c",p:1,w:"sep goes between each pair of values."},
{q:"What does this print?",c:"print(\"x\", end=\"-\")\nprint(\"y\")",a:"x-y",p:1,w:"The first print ends with - instead of a newline."},
{q:"What does this print?",c:"print(len(\"a\\tb\"))",o:["4","3","2"],a:1,p:1,w:"\\t is one tab character, so the string is a, tab, b."},
{q:"Which string contains a real backslash followed by n (two characters)?",o:["\"\\n\"","r\"\\n\"","'\\n'"],a:1,w:"The raw string keeps the backslash; the others contain a single newline character."},
{q:"What is the default value of print's sep argument? Describe it in one word.",a:["space","a space","\" \"","' '"],w:"Values are separated by a single space unless you change sep."},
{q:"What does this print?",c:"print(\"Hi\", 3 + 4, sep=\"\")",a:"Hi7",p:1,w:"3 + 4 is evaluated first, then printed with nothing between."}
]});

DETAIL("Numbers and math", {
deeper:`<p>Python's arithmetic follows the same order of operations you learned in school, often remembered as PEMDAS: <strong>P</strong>arentheses, <strong>E</strong>xponents, <strong>M</strong>ultiplication and <strong>D</strong>ivision (including // and %, left to right), then <strong>A</strong>ddition and <strong>S</strong>ubtraction (left to right).</p>
<p><code>//</code> and <code>%</code> are a pair: for any whole numbers, <code>a == (a // b) * b + a % b</code>. They're more useful than they look. <code>% 2</code> tells you whether a number is odd or even; <code>minutes // 60</code> and <code>minutes % 60</code> split minutes into hours and leftover minutes; <code>index % len(items)</code> wraps around a list. With negative numbers, <code>//</code> rounds <em>down</em> (toward negative infinity), so <code>-7 // 2</code> is −4, not −3.</p>
<p>Mixing an int and a float gives a float: <code>2 + 1.0</code> is <code>3.0</code>. Dividing by zero raises <code>ZeroDivisionError</code>. Useful built-ins: <code>abs()</code> (distance from zero), <code>round(x, n)</code>, <code>min()</code>, <code>max()</code>, and <code>pow(a, b)</code> (same as <code>a ** b</code>).</p>`,
terms:[["integer (int)","A whole number such as 7 or -3."],["float","A number with a decimal point such as 2.5."],["floor division //","Division that rounds down to a whole number."],["modulo %","The remainder after division."],["operator precedence","The order in which operators are applied."]],
mistakes:["Expecting 10 / 2 to give 5. It gives 5.0, a float.","Forgetting brackets: 2 + 3 * 4 is 14, not 20.","Using ^ for powers. In Python ^ is bitwise XOR; use **."],
recap:["+ - * / work as expected; / always returns a float.","// floors and % gives the remainder.","** is power.","Brackets first, then **, then * / // %, then + -."],
qs:[
{q:"What does this print?",c:"print(17 // 5, 17 % 5)",a:"3 2",p:1,w:"17 = 3 × 5 + 2."},
{q:"What does this print?",c:"print(2 + 3 * 4)",o:["20","14","24"],a:1,p:1,w:"Multiplication happens before addition."},
{q:"What does this print?",c:"print(9 / 3)",a:"3.0",p:1,w:"A single / always produces a float."},
{q:"Which operator gives the remainder of a division?",o:["//","%","/","**"],a:1,w:"% is the modulo (remainder) operator."},
{q:"What does this print?",c:"print(2 ** 5)",a:"32",p:1,w:"2 × 2 × 2 × 2 × 2."},
{q:"What does this print?",c:"print(-7 // 2)",o:["-3","-4","-3.5"],a:1,p:1,w:"Floor division rounds down, toward negative infinity."}
]});

DETAIL("Variables", {
deeper:`<p>The box analogy is a useful start, but Python's real model is <strong>labels</strong>: a variable is a name <em>bound</em> to a value that lives in memory. <code>x = 5</code> attaches the label x to the value 5. <code>y = x</code> attaches a second label to the same value; it doesn't copy anything. For numbers and strings this makes no visible difference, but for lists it matters a lot (Level 1 and Level 7).</p>
<p>The right side of <code>=</code> is always evaluated first. That's why <code>count = count + 1</code> makes sense: Python reads the current value, adds 1, and then rebinds the name to the result. <strong>Augmented assignment</strong> shortens this: <code>count += 1</code>, and also <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code>, <code>**=</code>.</p>
<p>You can assign several names at once: <code>a, b = 1, 2</code>, or the same value to several: <code>x = y = 0</code>. A variable must be assigned before it's used, otherwise <code>NameError</code>. Constants (values that never change) are written in capitals by convention: <code>TAX_RATE = 0.0925</code>. Python doesn't enforce it, but every reader understands.</p>`,
terms:[["variable","A name that refers to a value."],["assignment","Binding a name to a value with =."],["augmented assignment","Shorthand like += that updates a variable using its old value."],["constant","A value meant never to change, named in CAPITALS by convention."],["snake_case","The Python naming style: lowercase words joined by underscores."]],
mistakes:["Reading = as 'equals'. It means 'store the right side under this name'.","Using a variable before assigning it, which raises NameError.","Mixing up capitals: Total and total are different variables."],
recap:["name = value stores a value under a name.","The right side is evaluated first.","x += 1 is short for x = x + 1.","Good names describe what they hold."],
qs:[
{q:"What does this print?",c:"x = 5\nx = x * 2\nx += 1\nprint(x)",a:"11",p:1,w:"5 doubled is 10, plus 1 is 11."},
{q:"What does this print?",c:"a = 3\nb = a\na = 10\nprint(b)",o:["10","3","Error"],a:1,p:1,w:"b was bound to the value 3; rebinding a later doesn't change b."},
{q:"What does this print?",c:"a, b = 1, 2\na, b = b, a + b\nprint(a, b)",a:"2 3",p:1,w:"The right side (2, 1 + 2) is computed first, then both names are rebound."},
{q:"Which name follows Python's convention for a constant?",o:["taxRate","TAX_RATE","Tax_rate","taxrate"],a:1,w:"Constants use CAPITALS with underscores."},
{q:"Write the augmented assignment that subtracts 3 from score (no spaces needed, but spaces are fine).",a:["score -= 3","score-=3"],w:"-= subtracts and stores in one step."},
{q:"What error do you get from print(totl) if you never created totl?",o:["SyntaxError","NameError","ValueError"],a:1,w:"Python doesn't know the name totl."}
]});

DETAIL("f-strings: mixing text and values", {
deeper:`<p>f-strings (formatted string literals, added in Python 3.6) are evaluated when the line runs: Python computes each expression inside <code>{}</code>, converts it with <code>str()</code>, and inserts it. Any expression works: arithmetic, function calls, method calls, even a conditional: <code>f"{'over' if total > 50 else 'under'} budget"</code>.</p>
<p>A colon inside the braces adds a format specification. You'll use these constantly: <code>{price:.2f}</code> for two decimals, <code>{count:,}</code> for thousands separators, <code>{pct:.0%}</code> for percentages and <code>{name:&gt;10}</code> to right-align in 10 characters. Level 1 covers the full mini-language.</p>
<p>To put a literal brace in an f-string, double it: <code>f"{{not a value}}"</code>. Inside the braces, use the other quote type from the one around the string (Python 3.12 relaxed this rule, but older versions require it). And <code>{x=}</code> prints <code>x=</code> followed by the value, which is the quickest way to debug.</p>`,
terms:[["f-string","A string prefixed with f where {expressions} are replaced by their values."],["replacement field","A {...} section inside an f-string."],["format specification","Text after : inside braces that controls formatting, like .2f."],["interpolation","Inserting values into a text template."]],
mistakes:["Forgetting the f, so the braces print literally.","Using the same quotes inside the braces as around the string (an error before Python 3.12).","Using + and str() for every value when an f-string would be clearer."],
recap:["Put f before the quote and values in {}.","Any expression can go in the braces.","A colon adds formatting: {x:.2f}.","{x=} prints the name and the value."],
qs:[
{q:"What does this print?",c:"name = \"Ana\"\nprint(f\"Hi {name}!\")",a:"Hi Ana!",p:1,w:"The braces are replaced by the value of name."},
{q:"What does this print?",c:"price = 3.5\nprint(f\"${price:.2f}\")",a:"$3.50",p:1,w:".2f shows exactly two decimals."},
{q:"What does this print?",c:"x = 4\nprint(\"{x}\")",o:["4","{x}","Error"],a:1,p:1,w:"Without the f prefix, it's an ordinary string."},
{q:"What does this print?",c:"a, b = 3, 4\nprint(f\"{a} + {b} = {a + b}\")",a:"3 + 4 = 7",p:1,w:"Expressions inside braces are evaluated."},
{q:"What does this print?",c:"reps = 8\nprint(f\"{reps=}\")",a:"reps=8",p:1,w:"The = specifier shows the expression and its value."},
{q:"Which f-string prints 1,250,000?",o:["f\"{n:.2f}\"","f\"{n:,}\"","f\"{n:%}\""],a:1,w:"The comma option inserts thousands separators."}
]});

DETAIL("Types and converting them", {
deeper:`<p>Python is <strong>dynamically typed</strong> (a name can refer to values of different types over time) but <strong>strongly typed</strong> (it won't silently convert between types the way some languages do). That's why <code>"5" + 5</code> fails instead of guessing.</p>
<p>Conversions can fail: <code>int("4.5")</code> raises <code>ValueError</code> because "4.5" isn't a whole number. You'd use <code>int(float("4.5"))</code>, and note that <code>int()</code> <strong>truncates</strong> toward zero (<code>int(4.9)</code> is 4, <code>int(-4.9)</code> is −4) rather than rounding. <code>int()</code> ignores surrounding spaces: <code>int(" 42 ")</code> is 42.</p>
<p><code>bool()</code> follows the rules of <strong>truthiness</strong>: <code>0</code>, <code>0.0</code>, <code>""</code>, empty collections and <code>None</code> are False; everything else is True. So <code>bool("False")</code> is True: it's a non-empty string! <code>type(x)</code> tells you a value's type, and <code>isinstance(x, int)</code> asks whether it is one, which is the preferred check in real code.</p>`,
terms:[["type","The kind of a value, which decides what you can do with it."],["type conversion","Creating a value of one type from another, like int(\"5\")."],["dynamic typing","A name can refer to values of any type at different times."],["truthiness","Whether a value counts as True or False in a condition."],["None","Python's special value meaning 'nothing' or 'no value'."]],
mistakes:["Expecting int(\"3.7\") to work. Convert to float first.","Expecting int(3.9) to round up. It cuts off the decimal part.","Assuming bool(\"False\") is False. Any non-empty string is True."],
recap:["The basic types are int, float, str and bool.","int(), float(), str() and bool() convert.","Text from users or files is always a string.","Empty and zero values are falsy."],
qs:[
{q:"What does this print?",c:"print(int(\"7\") + int(\"3\"))",a:"10",p:1,w:"Both strings become numbers before adding."},
{q:"What does this print?",c:"print(\"7\" + \"3\")",a:"73",p:1,w:"Adding strings joins them."},
{q:"What does this print?",c:"print(int(9.99))",o:["10","9","9.99"],a:1,p:1,w:"int() truncates, it doesn't round."},
{q:"What does this print?",c:"print(type(5 / 1).__name__)",a:"float",p:1,w:"/ always returns a float."},
{q:"What does this print?",c:"print(bool(\"\"), bool(\"0\"))",o:["False False","False True","True True"],a:1,p:1,w:"Only the empty string is falsy; \"0\" is a non-empty string."},
{q:"What exception does int(\"4.5\") raise?",a:["ValueError"],w:"The type is right (a string) but the value can't become a whole number."}
]});

DETAIL("Input: talking to the user", {
deeper:`<p><code>input()</code> blocks: the program stops and waits until the user presses Enter. Whatever they typed (without the Enter) comes back as a <code>str</code>. If they just press Enter, you get an empty string <code>""</code>.</p>
<p>User input is <strong>untrusted</strong>: people mistype, add spaces, use capitals or type words where you wanted numbers. Robust programs <strong>validate</strong> input: strip spaces, normalize case with <code>.lower()</code>, check with methods like <code>.isdigit()</code>, and ask again if it's wrong. The pattern looks like this (you'll learn the pieces over the next lessons):</p>
<pre>while True:
    text = input("Reps? ").strip()
    if text.isdigit():
        reps = int(text)
        break
    print("Please type a whole number.")</pre>
<p>In professional programs, input often arrives in other ways: command-line arguments (Level 4), files, web forms or APIs. The input → process → output structure stays the same.</p>`,
terms:[["input()","A function that waits for the user to type a line and returns it as a string."],["prompt","The text shown to the user before they type."],["validation","Checking that input is acceptable before using it."],["input-process-output","The basic structure of most programs."]],
mistakes:["Doing maths on input() directly: input() returns text.","Forgetting a space at the end of the prompt, so typing runs into the question.","Not handling empty input or extra spaces."],
recap:["input() always returns a string.","Convert with int() or float() before maths.","Strip and validate what users type.","Structure programs as input, process, output."],
qs:[
{q:"What type does input() return?",o:["Whatever type the user typed","Always str","int if the user typed digits"],a:1,w:"input() always returns a string."},
{q:"If the user just presses Enter, what does input() return?",o:["None","An empty string","0","It raises an error"],a:1,w:"An empty line is the empty string \"\"."},
{q:"Which line correctly reads a whole number from the user?",o:["n = input(int(\"Number? \"))","n = int(input(\"Number? \"))","n = int input(\"Number? \")"],a:1,w:"Call input() first, then convert its result."},
{q:"Name the string method that removes spaces from both ends of what the user typed.",a:["strip","strip()",".strip()"],w:"text.strip() removes leading and trailing whitespace."},
{q:"A program does age = input(\"Age? \") then print(age + 1). What error happens?",a:["TypeError"],w:"age is a string, and you can't add a string and an int."}
]});

DETAIL("How numbers really work", {
deeper:`<p>Why binary? Electronic circuits are reliable at telling two states apart (on/off), so computers build everything from bits. 8 bits make a <strong>byte</strong>, which can hold 256 values (0–255); that's why colour channels and many limits use 255. Hexadecimal is popular with programmers because each hex digit maps to exactly 4 bits, so a byte is always two hex digits (<code>ff</code> = 255).</p>
<p>Floats follow the IEEE 754 standard used by nearly every computer: about 15–17 significant decimal digits of precision, plus special values <code>inf</code> and <code>nan</code> (not a number). Because precision is limited, adding a tiny number to a huge one can change nothing at all, and errors accumulate over many operations. Scientific code handles this with care, money uses decimals or integer cents, and comparisons use tolerances.</p>
<p>Python's integers, by contrast, grow as large as memory allows, which is unusual: in many languages integers overflow at about 2 billion or 9 quintillion. Python silently switches to a bigger representation, so <code>2 ** 100</code> is exact.</p>`,
terms:[["bit","A single binary digit, 0 or 1."],["byte","8 bits; can represent 256 different values."],["hexadecimal","Base 16, using digits 0-9 and letters a-f."],["floating point","The approximate binary format used to store floats."],["epsilon","A small tolerance used when comparing floats."],["bitwise operator","An operator that works on individual bits: & | ^ ~ << >>."]],
mistakes:["Comparing floats with ==, like 0.1 + 0.2 == 0.3 (False).","Writing -2 ** 2 and expecting 4; it's -4 because ** binds tighter than the minus sign.","Expecting round(2.5) to be 3; Python rounds halves to the nearest even number."],
recap:["0b, 0o and 0x write binary, octal and hex; int(text, base) converts back.","Floats are approximate; use math.isclose or a tolerance.","Python ints never overflow.","** groups right to left; comparisons can be chained."],
qs:[
{q:"What does this print?",c:"print(0b1010)",a:"10",p:1,w:"8 + 2 = 10."},
{q:"What does this print?",c:"print(int(\"ff\", 16))",a:"255",p:1,w:"f is 15, so ff is 15 × 16 + 15."},
{q:"What does this print?",c:"print(0.1 + 0.2 == 0.3)",o:["True","False"],a:1,p:1,w:"Binary floating point can't represent these decimals exactly."},
{q:"What does this print?",c:"print(-3 ** 2)",o:["9","-9","Error"],a:1,p:1,w:"** happens before the unary minus: -(3 ** 2)."},
{q:"What does this print?",c:"print(bin(5))",a:"0b101",p:1,w:"bin() returns a string with the 0b prefix."},
{q:"What does this print?",c:"print(7 & 1, 6 & 1)",a:"1 0",p:1,w:"n & 1 keeps only the lowest bit: 1 for odd numbers, 0 for even."}
]});

DETAIL("True, False and comparisons", {
deeper:`<p><code>and</code> and <code>or</code> <strong>short-circuit</strong>: Python stops evaluating as soon as the answer is known. In <code>x != 0 and 10 / x &gt; 2</code>, if x is 0 the division never runs, which avoids a crash. This makes the order of conditions meaningful.</p>
<p>They also return one of their operands, not necessarily True or False: <code>"" or "guest"</code> evaluates to <code>"guest"</code>. That's a common idiom for defaults: <code>name = typed_name or "Anonymous"</code>.</p>
<p>Precedence: <code>not</code> binds tighter than <code>and</code>, which binds tighter than <code>or</code>. So <code>a or b and c</code> means <code>a or (b and c)</code>. Use brackets for clarity. Comparisons chain: <code>0 &lt;= score &lt;= 100</code>. Strings compare alphabetically by character code (so all capitals come before lowercase letters). <code>True</code> and <code>False</code> are actually the integers 1 and 0 in disguise, so <code>sum([True, True, False])</code> counts the Trues: 2.</p>`,
terms:[["boolean (bool)","The type with two values, True and False."],["comparison operator","==, !=, <, >, <= or >=, producing a bool."],["logical operator","and, or, not: combine or invert conditions."],["short-circuit","Stopping evaluation once the result is already known."],["chained comparison","Writing a < b < c to mean a < b and b < c."]],
mistakes:["Using = (assignment) instead of == (comparison) in a condition.","Writing x == 1 or 2, which is always truthy. Write x == 1 or x == 2, or x in (1, 2).","Writing true or false in lowercase. Python's values are True and False."],
recap:["Comparisons produce True or False.","and needs both, or needs one, not flips.","and/or short-circuit and return an operand.","Chained comparisons read like maths."],
qs:[
{q:"What does this print?",c:"print(5 > 3 and 2 > 4)",a:"False",p:1,w:"and needs both sides to be True."},
{q:"What does this print?",c:"print(not (3 == 3))",a:"False",p:1,w:"3 == 3 is True, and not flips it."},
{q:"What does this print?",c:"x = 15\nprint(10 < x <= 15)",o:["True","False","Error"],a:0,p:1,w:"Both parts of the chain hold."},
{q:"What does this print?",c:"print(\"\" or \"guest\")",a:"guest",p:1,w:"or returns the first truthy operand; the empty string is falsy."},
{q:"Which condition correctly checks that day is either \"Sat\" or \"Sun\"?",o:["day == \"Sat\" or \"Sun\"","day == \"Sat\" or day == \"Sun\"","day == (\"Sat\" or \"Sun\")"],a:1,w:"Each side of or needs its own comparison. day in (\"Sat\", \"Sun\") also works."},
{q:"What does this print?",c:"print(sum([True, True, False, True]))",a:"3",p:1,w:"True counts as 1 and False as 0."}
]});

DETAIL("Decisions: if, elif, else", {
deeper:`<p>Order matters in an if/elif chain: Python takes the <strong>first</strong> true branch and skips the rest. So put the most specific conditions first. A chain like <code>if score &gt;= 60: "D" elif score &gt;= 90: "A"</code> never gives an A, because 95 already matched the first test. That second branch is <strong>unreachable</strong>.</p>
<p>Branches can be <strong>nested</strong> (an if inside an if), but deep nesting gets hard to read. Often you can flatten with <code>and</code>, or by handling special cases first and returning early (the "guard clause" pattern you'll meet with functions).</p>
<p>Python also has a one-line <strong>conditional expression</strong> for choosing between two values: <code>label = "even" if n % 2 == 0 else "odd"</code>. Any value can be a condition thanks to truthiness: <code>if items:</code> means "if the list isn't empty", and <code>if name:</code> means "if the string isn't empty". Python 3.10 added <code>match</code>/<code>case</code> for matching shapes of data; you'll learn it in Level 7.</p>`,
terms:[["condition","An expression that is True or False, which decides a branch."],["branch","One of the alternative blocks in an if/elif/else."],["block","A group of indented lines that belong together."],["conditional expression","A one-line choice: a if condition else b."],["unreachable code","Code that can never run, often a sign of a logic error."]],
mistakes:["Forgetting the colon at the end of if, elif or else lines.","Inconsistent indentation inside a block.","Putting a broad condition before a narrow one, so the narrow branch never runs."],
recap:["if runs a block when its condition is true.","elif checks more conditions only if earlier ones failed.","else catches everything left.","Only the first matching branch runs."],
qs:[
{q:"What does this print?",c:"t = 75\nif t > 80:\n    print(\"hot\")\nelif t > 60:\n    print(\"warm\")\nelse:\n    print(\"cold\")",a:"warm",p:1,w:"75 fails the first test and passes the second."},
{q:"What does this print?",c:"n = 7\nprint(\"even\" if n % 2 == 0 else \"odd\")",a:"odd",p:1,w:"The conditional expression picks the else value."},
{q:"What does this print?",c:"s = 95\nif s >= 60:\n    print(\"D\")\nelif s >= 90:\n    print(\"A\")",o:["A","D","D\nA"],a:1,p:1,w:"95 >= 60 is checked first, so the A branch is unreachable."},
{q:"What does this print?",c:"items = []\nif items:\n    print(\"has items\")\nelse:\n    print(\"empty\")",a:"empty",p:1,w:"An empty list is falsy."},
{q:"What punctuation must end every if, elif and else line?",a:[":","colon","a colon"],w:"The colon starts the indented block."},
{q:"How many branches of one if/elif/else chain can run at most?",o:["One","All whose conditions are true","Two"],a:0,w:"The first true branch runs and the rest are skipped."}
]});

DETAIL("Repeating: for loops", {
deeper:`<p>A for loop works with any <strong>iterable</strong>: strings (character by character), lists, tuples, dicts (by key), sets, ranges, files (line by line) and more. The loop variable is a normal variable that's reassigned each pass, and it keeps its last value after the loop ends.</p>
<p>Common loop patterns you'll use for the rest of your life:</p>
<ul><li><strong>Accumulator:</strong> start <code>total = 0</code> before the loop, add inside.</li><li><strong>Counter:</strong> <code>count += 1</code> when something matches.</li><li><strong>Builder:</strong> start with an empty list or string and add to it.</li><li><strong>Best-so-far:</strong> track the largest or smallest value seen.</li></ul>
<p><code>range</code> doesn't build a list in memory; it generates numbers on demand, so <code>range(1_000_000_000)</code> is instant. When you need the position as well as the item, use <code>enumerate</code> instead of looping over <code>range(len(...))</code>. And if you don't need the loop variable, call it <code>_</code> by convention: <code>for _ in range(3):</code>.</p>`,
terms:[["for loop","A loop that runs once for each item in an iterable."],["iterable","Anything you can loop over: strings, lists, ranges, files..."],["loop variable","The name that holds the current item on each pass."],["range()","Generates a sequence of integers: range(start, stop, step)."],["accumulator","A variable that collects a running result across a loop."]],
mistakes:["Expecting range(5) to include 5. It stops before the end.","Resetting the accumulator inside the loop instead of before it.","Forgetting to indent the loop body."],
recap:["for item in iterable: runs once per item.","range(stop) starts at 0 and stops before stop.","range(a, b, step) controls start and step.","Initialize accumulators before the loop."],
qs:[
{q:"What does this print?",c:"total = 0\nfor n in range(1, 5):\n    total += n\nprint(total)",a:"10",p:1,w:"1 + 2 + 3 + 4."},
{q:"What does this print?",c:"print(list(range(2, 10, 3)))",o:["[2, 5, 8]","[2, 5, 8, 11]","[3, 6, 9]"],a:0,p:1,w:"Start at 2 and step 3, stopping before 10."},
{q:"What does this print?",c:"count = 0\nfor ch in \"banana\":\n    if ch == \"a\":\n        count += 1\nprint(count)",a:"3",p:1,w:"There are three a's."},
{q:"How many times does the body run in: for i in range(4):",o:["3","4","5"],a:1,w:"range(4) gives 0, 1, 2, 3."},
{q:"What does this print?",c:"for i in range(3):\n    pass\nprint(i)",a:"2",p:1,w:"The loop variable keeps its last value after the loop."},
{q:"What does this print?",c:"word = \"\"\nfor ch in \"abc\":\n    word = ch + word\nprint(word)",a:"cba",p:1,w:"Each character is added to the front, reversing the string."}
]});

DETAIL("Repeating: while loops", {
deeper:`<p>Use <code>for</code> when you know what you're looping over (a list, a range). Use <code>while</code> when you're looping <em>until something happens</em>: until the user types a valid answer, until a balance is paid off, until a guess is close enough. Every while loop needs three things: a variable that controls it, a condition that checks it, and code inside the loop that changes it.</p>
<p>An <strong>infinite loop</strong> is a loop whose condition never becomes False. Sometimes that's deliberate: <code>while True:</code> with a <code>break</code> is the standard way to write "repeat until done" when the exit check fits best in the middle of the loop. Servers and games run deliberate infinite loops that only stop when told to.</p>
<p>Off-by-one errors are as common with while as with range. Ask: does the loop run one time too many or too few? Trace the first and last passes by hand, writing down the variable values. That technique, <strong>tracing</strong>, is the most valuable debugging skill at this stage.</p>`,
terms:[["while loop","A loop that repeats as long as its condition is True."],["loop condition","The expression checked before each pass."],["infinite loop","A loop that never ends because its condition never becomes False."],["tracing","Following code by hand, writing down variable values at each step."],["off-by-one error","A loop or index that's one too many or one too few."]],
mistakes:["Forgetting to change the loop variable inside the loop, creating an infinite loop.","Changing it in the wrong direction (count + 1 instead of count - 1).","Writing count + 1 instead of count += 1, which computes but doesn't store."],
recap:["while repeats while its condition is True.","Something inside must move toward stopping.","while True plus break handles exits in the middle.","Trace the first and last passes to catch off-by-one errors."],
qs:[
{q:"What does this print?",c:"n = 1\nwhile n < 20:\n    n *= 3\nprint(n)",a:"27",p:1,w:"1, 3, 9, 27: the loop stops once n is no longer below 20."},
{q:"What does this print?",c:"count = 0\nn = 10\nwhile n > 0:\n    n -= 4\n    count += 1\nprint(count, n)",a:"3 -2",p:1,w:"10 → 6 → 2 → -2 after three passes."},
{q:"When is a while loop better than a for loop?",o:["When you know exactly which items to loop over","When you loop until a condition changes","Never; they are identical"],a:1,w:"while suits 'repeat until...' situations."},
{q:"What does this print?",c:"x = 5\nwhile x > 0:\n    x -= 2\nprint(x)",a:"-1",p:1,w:"5 → 3 → 1 → -1."},
{q:"Which keyword exits a loop immediately?",o:["stop","break","exit","continue"],a:1,w:"break ends the innermost loop."},
{q:"What does this print?",c:"total, n = 0, 0\nwhile total < 10:\n    n += 1\n    total += n\nprint(n)",a:"4",p:1,w:"1 + 2 + 3 + 4 = 10 reaches the limit at n = 4."}
]});

DETAIL("Loop control: break, continue, pass and else", {
deeper:`<p>The loop <code>else</code> is one of Python's least-known features, and it reads oddly at first. Think of it as "no break": it runs when the loop ran out of items normally. It replaces the "flag variable" pattern (<code>found = False</code> ... <code>if not found:</code>) with something more direct.</p>
<p><code>continue</code> is often used as a <strong>guard</strong> at the top of a loop body: <code>if not line.strip(): continue</code> skips blank lines, keeping the main logic un-nested. <code>break</code> inside nested loops only exits the inner loop; to escape several levels, move the loops into a function and use <code>return</code>, which is usually cleaner anyway.</p>
<p>Nested loops multiply work: 100 outer × 100 inner = 10,000 passes. That's fine for small data, but it's the root of slow programs (Level 2 explains Big-O). <code>pass</code> is also useful while sketching a program: write the structure with <code>pass</code> in empty blocks, then fill them in.</p>`,
terms:[["break","Exits the innermost loop immediately."],["continue","Skips the rest of the current pass and starts the next one."],["pass","A statement that does nothing, used as a placeholder."],["loop else","A block after a loop that runs only if no break happened."],["nested loop","A loop inside another loop."],["walrus operator :=","Assigns a value inside an expression."]],
mistakes:["Lining up the loop's else with an if inside the loop instead of with the for or while.","Expecting break to exit all nested loops at once.","Using continue as the last line of a loop, where it does nothing."],
recap:["break stops a loop; continue skips to the next pass.","pass is a do-nothing placeholder.","A loop's else runs only when there was no break.","Nested loops run the inner loop fully for each outer pass."],
qs:[
{q:"What does this print?",c:"for n in range(1, 6):\n    if n == 3:\n        continue\n    print(n, end=\" \")",a:"1 2 4 5",p:1,w:"continue skips printing 3."},
{q:"What does this print?",c:"for n in range(1, 6):\n    if n == 3:\n        break\n    print(n, end=\" \")",a:"1 2",p:1,w:"break stops the loop at 3."},
{q:"What does this print?",c:"for n in [2, 4, 6]:\n    if n % 2:\n        print(\"odd found\")\n        break\nelse:\n    print(\"all even\")",a:"all even",p:1,w:"No break happened, so the loop's else runs."},
{q:"How many times does print run?",c:"for i in range(3):\n    for j in range(4):\n        print(i, j)",o:["7","12","3"],a:1,w:"The inner loop runs 4 times for each of 3 outer passes."},
{q:"Which keyword is a do-nothing placeholder for an empty block?",o:["pass","continue","None","skip"],a:0,w:"pass satisfies Python's need for a statement."},
{q:"What does this print?",c:"print(list(range(10, 0, -3)))",a:"[10, 7, 4, 1]",p:1,w:"A negative step counts down."}
]});

DETAIL("Comments, structure and reading errors", {
deeper:`<p>A <strong>traceback</strong> lists the chain of calls that led to an error, oldest at the top and the actual failure at the bottom. In bigger programs, most lines in a traceback belong to libraries; find the lines that point into <em>your</em> files. They're where the fix usually is.</p>
<p>Some error messages point to the line <em>after</em> the real mistake. A missing closing bracket on line 3 is often reported on line 4, because Python only realizes something's wrong when the next line doesn't fit. When a <code>SyntaxError</code> line looks fine, check the line above it.</p>
<p>Comments rot: when code changes and its comment doesn't, the comment lies. So prefer clear names to explanatory comments, and use comments for the <em>why</em>: business rules ("tax is applied before the discount, per store policy"), surprising decisions, and workarounds. A good program reads top to bottom like a short story: constants and setup, then functions, then the main flow.</p>`,
terms:[["comment","Text after # that Python ignores, written for humans."],["traceback","Python's report of where an error happened and how the program got there."],["exception type","The category of an error, like NameError or TypeError."],["commenting out","Putting # in front of code to disable it temporarily."]],
mistakes:["Reading only the first line of a traceback. The last line names the actual error.","Searching only the reported line for a SyntaxError; the cause is often just above.","Writing comments that repeat the code instead of explaining why."],
recap:["# starts a comment.","Errors give a line number, a type and a message.","Read tracebacks from the bottom up.","Comments should explain why, not what."],
qs:[
{q:"Which part of a traceback names the actual error?",o:["The first line","The last line","The middle"],a:1,w:"The final line has the exception type and message."},
{q:"What does this print?",c:"# print(\"one\")\nprint(\"two\")  # print(\"three\")",a:"two",p:1,w:"Everything after # on a line is ignored."},
{q:"What error type does print(\"hi\" + 5) raise?",a:["TypeError"],w:"You can't add a string and an int."},
{q:"A SyntaxError is reported on line 5, but line 5 looks correct. Where should you look first?",o:["Line 6","The line just above it","The first line of the file"],a:1,w:"An unclosed bracket or quote on the line above is the usual cause."},
{q:"What is the best use of a comment?",o:["Repeating what each line does","Explaining why the code does something non-obvious","Storing old versions of code"],a:1,w:"Code says what; comments explain why. Git stores old versions."}
]});

DETAIL("Level project: training volume report", {
deeper:`<p>Projects build a different skill from lessons: <strong>decomposition</strong>, deciding the steps yourself. A reliable method: write the expected output first, then work backwards: what values does each line need? Where does each value come from?</p>
<p>Notice how much repetition the project has: three nearly identical calculations. That's a signal. In Level 1 you'll store the exercises in a list and loop over them, and then write a <code>volume()</code> function, so adding a tenth exercise means adding one line of data rather than three lines of code. Spotting repetition and removing it is one of the main ways programs improve.</p>
<p>Also notice the thresholds 12000 and 8000 buried in the if statements. In professional code those become named constants (<code>HIGH_VOLUME = 12000</code>) at the top of the file, so the rules are visible and easy to change.</p>`,
terms:[["decomposition","Breaking a problem into smaller steps."],["training volume","Weight × reps × sets, a common measure of workload."],["magic number","An unexplained number in code; better as a named constant."],["refactoring","Improving code's structure without changing what it does."]],
mistakes:["Typing results instead of calculating them.","Checking thresholds in the wrong order, so a high total gets the moderate label.","Small differences in output text, such as a missing space or a different dash."],
recap:["Plan the output first, then the steps.","Calculate everything from the variables.","Order if/elif conditions from most to least specific.","Repetition is a hint that a loop or function would help."],
qs:[
{q:"What does this print?",c:"w, r, s = 100, 10, 3\nprint(w * r * s)",a:"3000",p:1,w:"Volume is weight × reps × sets."},
{q:"With total = 12000, which verdict does the project's rule give (over 12000 high, 8000 or more moderate)?",o:["High volume day","Moderate volume day","Light day"],a:1,w:"12000 is not over 12000, but it is 8000 or more."},
{q:"What is the term for an unexplained number like 12000 buried in code?",a:["magic number","a magic number"],w:"Name it with a constant such as HIGH_VOLUME."},
{q:"What does this print?",c:"total = 9000\nif total > 12000:\n    v = \"High\"\nelif total >= 8000:\n    v = \"Moderate\"\nelse:\n    v = \"Light\"\nprint(f\"Total: {total} - {v}\")",a:"Total: 9000 - Moderate",p:1,w:"9000 falls in the moderate range."},
{q:"Which skill does a project practise more than a lesson does?",o:["Memorizing syntax","Deciding the steps yourself","Typing speed"],a:1,w:"Decomposing a problem is the heart of programming."}
]});
