/* generated from course-src/go/l0.txt — edit the source, not this file */
LEVELS.push({
"n": 0,
"title": "Go basics",
"blurb": "Your first Go programs: packages and fmt, variables, zero values and short declarations, numbers and explicit conversions, formatted printing, strings, bytes and runes, if and switch, Go's single for loop, constants and iota, and parsing text with strconv, ending with a shift-pay calculator.",
"lessons": [
{
"t": "What Go is",
"m": 10,
"b": "<p><strong>Go</strong> was designed at Google in 2007 by Robert Griesemer, Rob Pike and Ken Thompson (co-creator of Unix and C) to make large server software simple to write, fast to compile and easy to run. Docker, Kubernetes, Terraform and much of the cloud are written in Go.</p>\n<pre><code>package main            // every executable starts in package main\n\nimport \"fmt\"            // the formatting and printing package\n\nfunc main() {           // execution starts here\n\tfmt.Println(\"Hello, Nigel!\")\n}</code></pre>\n<ul><li>Go is <strong>compiled</strong> to a single native binary with no runtime to install, yet it has garbage collection, so you don't free memory by hand.</li><li>It is <strong>statically typed</strong> but often infers types for you.</li><li>The language is deliberately small (25 keywords). Formatting is standardised by <code>gofmt</code>: tabs, braces on the same line, no debates.</li><li>The compiler is strict: an unused variable or import is an <em>error</em>, not a warning.</li><li><code>fmt.Println</code> prints its arguments separated by spaces, then a newline; <code>fmt.Print</code> adds no newline (and spaces only between non-strings).</li></ul>",
"ex": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"Hello, Nigel!\")\n\tfmt.Println(\"Go compiles to native code.\", \"Arguments are joined with spaces.\")\n\tfmt.Println(6*7, \"is the answer\")\n\tfmt.Print(\"no newline, \")\n\tfmt.Print(\"until I add one\\n\")\n}",
"task": "<p>Print exactly two lines: <code>I am learning Go</code> and <code>Version 1.22 or newer</code>. Use <code>fmt.Println</code> with at least two arguments on the second line (for example the number 1.22 as a separate argument).</p>",
"st": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\n}",
"ck": "assert(/fmt\\.Println/.test(code), \"Use fmt.Println.\");\nassert(/fmt\\.Println\\([^)]*,[^)]*\\)/.test(code), \"Pass at least two arguments to Println on one line.\");\nassert(out.trim() === \"I am learning Go\\nVersion 1.22 or newer\", \"Print exactly:\\nI am learning Go\\nVersion 1.22 or newer\");",
"h": "fmt.Println(\"Version\", 1.22, \"or newer\")",
"s": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"I am learning Go\")\n\tfmt.Println(\"Version\", 1.22, \"or newer\")\n}",
"deeper": "<p>Go's design favours reading over writing: one loop keyword, no classes or inheritance, no exceptions, explicit error values. Code written by different teams looks the same, which matters when thousands of engineers share a codebase.</p>\n<p><code>go run main.go</code> compiles to a temporary binary and runs it; <code>go build</code> leaves the binary behind. Cross-compiling for another OS is one environment variable away: <code>GOOS=linux go build</code>.</p>",
"terms": [
[
"package",
"A named group of Go files; executables use package main."
],
[
"import",
"Bringing another package's exported names into scope."
],
[
"fmt",
"The standard package for formatted input and output."
],
[
"gofmt",
"The standard formatter every Go project uses."
]
],
"mistakes": [
"Leaving an unused import (compile error).",
"Putting the opening brace on the next line (syntax error from automatic semicolons).",
"Forgetting package main or func main."
],
"recap": [
"package main + func main.",
"import \"fmt\".",
"Println joins with spaces and ends the line.",
"Unused variables and imports don't compile."
],
"qs": [
{
"q": "What's printed?",
"w": "Println separates arguments with spaces.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"a\", 1, \"b\")\n}",
"a": "a 1 b"
},
{
"q": "What happens if you import a package and never use it?",
"w": "Go treats it as an error.",
"o": [
"The program doesn't compile",
"A warning is printed",
"Nothing"
],
"a": 0
},
{
"q": "Which package must an executable's main function be in?",
"w": "The entry point.",
"a": [
"main",
"package main"
]
},
{
"q": "What's printed?",
"w": "Print adds no newline.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Print(\"x\")\n\tfmt.Print(\"y\")\n\tfmt.Println()\n}",
"a": "xy"
},
{
"q": "Which tool formats Go code the standard way?",
"w": "Every project uses it.",
"a": [
"gofmt",
"go fmt"
]
},
{
"q": "Who designed Go?",
"w": "2007, released 2009.",
"o": [
"Robert Griesemer, Rob Pike and Ken Thompson at Google",
"Bjarne Stroustrup at Bell Labs",
"Guido van Rossum"
],
"a": 0
}
],
"exOut": "Hello, Nigel!\nGo compiles to native code. Arguments are joined with spaces.\n42 is the answer\nno newline, until I add one"
},
{
"t": "Variables, zero values and :=",
"m": 12,
"b": "<p>Go has two ways to declare variables:</p>\n<pre><code>var tips int              // declared with its zero value: 0\nvar name string = \"Nigel\" // type and value\nvar rate = 17.50          // type inferred: float64\norders := 12              // short declaration (inside functions only): int\na, b := 3, \"four\"         // several at once</code></pre>\n<ul><li>Every type has a <strong>zero value</strong>: <code>0</code> for numbers, <code>\"\"</code> for strings, <code>false</code> for bools, <code>nil</code> for pointers, slices, maps and similar. There are no uninitialised variables in Go.</li><li><code>:=</code> declares <em>and</em> assigns; <code>=</code> assigns to an existing variable. <code>:=</code> needs at least one new name on the left.</li><li>Basic types: <code>int</code> (64-bit on modern machines), <code>float64</code>, <code>string</code>, <code>bool</code>, plus sized forms like <code>int32</code>, <code>uint8</code> (alias <code>byte</code>).</li><li>The blank identifier <code>_</code> discards a value you must receive but don't need.</li><li>Names starting with a capital letter are <em>exported</em> (visible to other packages); lowercase names are private to the package.</li></ul>",
"ex": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar tips int\n\tvar name string\n\tvar done bool\n\tfmt.Println(tips, name == \"\", done)\n\n\trate := 17.50\n\thours := 6\n\tcity, shifts := \"Oakland\", 4\n\tfmt.Println(rate, hours, city, shifts)\n\n\thours = hours + 2\n\thours, extra := 9, 1\n\tfmt.Println(hours, extra)\n\n\tfmt.Printf(\"%T %T %T\\n\", rate, hours, city)\n}",
"task": "<p>Declare <code>store</code> with <code>var</code> and the value <code>\"Downtown\"</code>, <code>deliveries</code> with <code>:=</code> set to 14, and <code>var late int</code> with no value. Then increase <code>deliveries</code> by 3 with <code>=</code>, and print <code>Downtown 17 0</code> on one line with <code>fmt.Println</code>, then the type of <code>deliveries</code> with <code>%T</code> (<code>int</code>).</p>",
"st": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\n}",
"ck": "assert(/var\\s+store\\b/.test(code), \"Declare store with var.\");\nassert(/deliveries\\s*:=\\s*14/.test(code), \"Declare deliveries with :=.\");\nassert(/var\\s+late\\s+int/.test(code), \"Declare var late int with no value.\");\nassert(out.trim() === \"Downtown 17 0\\nint\", \"Print Downtown 17 0 then int.\");",
"h": "fmt.Printf(\"%T\\n\", deliveries)",
"s": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar store = \"Downtown\"\n\tdeliveries := 14\n\tvar late int\n\tdeliveries = deliveries + 3\n\tfmt.Println(store, deliveries, late)\n\tfmt.Printf(\"%T\\n\", deliveries)\n}",
"deeper": "<p>Zero values remove a whole class of bugs (reading garbage memory, which C and C++ allow) and let many types work without constructors: an empty <code>strings.Builder</code> or <code>sync.Mutex</code> is ready to use.</p>\n<p><code>:=</code> with a name already declared in an <em>outer</em> scope creates a new, shadowing variable instead of assigning. It's a common source of bugs, especially with <code>err</code>; <code>go vet -vettool</code> shadow checkers can flag it.</p>",
"terms": [
[
"zero value",
"The value a variable has before you assign one (0, \"\", false, nil)."
],
[
"short declaration",
"name := value, declaring and initialising with an inferred type."
],
[
"blank identifier",
"_, used to discard a value."
],
[
"exported",
"Starting with a capital letter, visible outside the package."
]
],
"mistakes": [
"Using := outside a function (only var works there).",
":= with no new variable on the left (compile error).",
"Shadowing a variable with := in an inner block."
],
"recap": [
"var x T, var x = v, x := v.",
"Zero values for everything.",
"= assigns, := declares.",
"Capitalised names are exported."
],
"qs": [
{
"q": "What's printed?",
"w": "Zero values.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar n int\n\tvar s string\n\tfmt.Println(n, len(s))\n}",
"a": "0 0"
},
{
"q": "What type does x := 2.5 have?",
"w": "Floating-point literals default to float64.",
"o": [
"float64",
"float32",
"double"
],
"a": 0
},
{
"q": "What's printed?",
"w": "a is reassigned; c is new.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ta, b := 1, 2\n\ta, c := 10, 3\n\tfmt.Println(a + b + c)\n}",
"a": "15"
},
{
"q": "Can := be used at package level, outside functions?",
"w": ":= works only inside functions.",
"o": [
"No, only var",
"Yes"
],
"a": 0
},
{
"q": "What's the zero value of a bool?",
"w": "Numbers 0, strings \"\".",
"a": "false"
},
{
"q": "Which names are visible outside their package?",
"w": "Total, not total.",
"o": [
"Names starting with a capital letter",
"Names declared with var",
"All names"
],
"a": 0
}
],
"exOut": "0 true false\n17.5 6 Oakland 4\n9 1\nfloat64 int string"
},
{
"t": "Numbers and conversions",
"m": 12,
"b": "<p>Go never converts between numeric types automatically, even int to float64. You convert explicitly with <code>T(value)</code>:</p>\n<pre><code>miles := 23                     // int\nrate := 0.67                    // float64\npay := float64(miles) * rate    // must convert miles\nwhole := int(pay)               // truncates toward zero</code></pre>\n<ul><li>Integer division truncates: <code>7 / 2</code> is <code>3</code>; <code>%</code> gives the remainder (sign follows the left operand).</li><li>Untyped constants are flexible: <code>2.5 * 4</code> is fine, and a constant like <code>100</code> can be used as an int or a float.</li><li>Fixed-size integers overflow by wrapping silently (<code>int8(127) + 1</code> becomes -128 at run time).</li><li>The <code>math</code> package has <code>math.Round</code>, <code>math.Sqrt</code>, <code>math.Max</code>, <code>math.MaxInt64</code> and friends.</li><li>For money, work in integer cents; floats can't represent most decimals exactly.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n)\n\nfunc main() {\n\tmiles := 23\n\trate := 0.67\n\tpay := float64(miles) * rate\n\tfmt.Println(pay)\n\tfmt.Println(int(pay), math.Round(pay*100)/100)\n\tfmt.Println(7/2, 7%2, -7/2, -7%2)\n\tfmt.Println(7.0 / 2)\n\tvar small int8 = 127\n\tsmall++\n\tfmt.Println(small)\n\tfmt.Println(0.1+0.2 == 0.3, math.Abs(0.1+0.2-0.3) < 1e-9)\n\tcents := 1999 * 3\n\tfmt.Println(cents/100, cents%100)\n}",
"task": "<p>A delivery pays a base of 250 cents plus 62 cents per mile, and miles are recorded as a <code>float64</code> (8.4). Compute the pay in whole cents rounded to nearest with <code>math.Round</code> and convert to <code>int</code>: <code>771</code>. Then split it into dollars and cents with <code>/</code> and <code>%</code> and print <code>$7 and 71 cents</code>. Finally, print the average pay over 3 deliveries of 771, 940 and 1205 cents as a float with integer inputs converted: <code>972</code> (use <code>float64(total) / 3</code>).</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n)\n\nfunc main() {\n\tmiles := 8.4\n\n}",
"ck": "assert(/math\\.Round/.test(code), \"Round with math.Round.\");\nassert(/float64\\(/.test(code) && /int\\(/.test(code), \"Convert explicitly with float64(...) and int(...).\");\nassert(out.trim() === \"771\\n$7 and 71 cents\\n972\", \"Check the three lines.\");",
"h": "pay := int(math.Round(250 + 62*miles))",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n)\n\nfunc main() {\n\tmiles := 8.4\n\tpay := int(math.Round(250 + 62*miles))\n\tfmt.Println(pay)\n\tfmt.Println(\"$\" + fmt.Sprint(pay/100) + \" and \" + fmt.Sprint(pay%100) + \" cents\")\n\ttotal := 771 + 940 + 1205\n\tfmt.Println(float64(total) / 3)\n}",
"deeper": "<p>62 × 8.4 = 520.8, plus 250 gives 770.8, which rounds to 771. The average is exactly 972 (2916 / 3), and <code>Println</code> prints a whole-valued float64 without a decimal point.</p>\n<p>Go's refusal to mix types implicitly is a deliberate reaction to C, where silent conversions cause real bugs (signed/unsigned comparisons, precision loss). The cost is a few extra <code>float64(...)</code> calls; the benefit is that every conversion is visible.</p>",
"terms": [
[
"explicit conversion",
"Writing T(x) to change a value's type."
],
[
"integer division",
"Division of integers that discards the remainder."
],
[
"untyped constant",
"A constant whose type is decided by how it's used."
],
[
"overflow",
"Exceeding a type's range; Go integers wrap around."
]
],
"mistakes": [
"Mixing int and float64 without converting.",
"Expecting 7/2 to be 3.5.",
"Storing money in float64."
],
"recap": [
"No implicit numeric conversion.",
"int / int truncates.",
"math.Round, math.Abs, math.Max.",
"Money in integer cents."
],
"qs": [
{
"q": "What's printed?",
"w": "Truncating division and remainder.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(17/5, 17%5)\n}",
"a": "3 2"
},
{
"q": "Does n := 3; x := 2.5 * n compile?",
"w": "No implicit conversions.",
"o": [
"No, n is an int and must be converted with float64(n)",
"Yes, n is promoted to float64"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Conversion truncates.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tf := 9.99\n\tfmt.Println(int(f))\n}",
"a": "9"
},
{
"q": "What's printed?",
"w": "Unsigned wrap-around.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar b uint8 = 255\n\tb++\n\tfmt.Println(b)\n}",
"a": "0"
},
{
"q": "Which package provides Round and Sqrt?",
"w": "import \"math\".",
"a": "math"
},
{
"q": "Why store prices as integer cents?",
"w": "0.1 + 0.2 != 0.3.",
"o": [
"Floats can't represent most decimal fractions exactly",
"Integers are required by fmt",
"Floats are slower to print"
],
"a": 0
}
],
"exOut": "15.41\n15 15.41\n3 1 -3 -1\n3.5\n-128\ntrue true\n59 97"
},
{
"t": "Formatted printing with Printf",
"m": 12,
"b": "<p><code>fmt.Printf</code> formats with <strong>verbs</strong>; <code>fmt.Sprintf</code> returns the string instead of printing it:</p>\n<table><tr><th>Verb</th><th>Meaning</th></tr>\n<tr><td><code>%d</code></td><td>integer</td></tr><tr><td><code>%f</code>, <code>%.2f</code></td><td>float, with 2 decimals</td></tr><tr><td><code>%s</code></td><td>string</td></tr><tr><td><code>%q</code></td><td>quoted string</td></tr><tr><td><code>%v</code></td><td>default format of any value</td></tr><tr><td><code>%+v</code></td><td>struct with field names</td></tr><tr><td><code>%T</code></td><td>the type</td></tr><tr><td><code>%t</code></td><td>bool</td></tr><tr><td><code>%x</code></td><td>hexadecimal</td></tr><tr><td><code>%%</code></td><td>a literal %</td></tr></table>\n<ul><li>Width and alignment: <code>%8.2f</code> (right-aligned in 8), <code>%-10s</code> (left-aligned in 10), <code>%05d</code> (zero-padded).</li><li><code>Printf</code> does not add a newline; end the format with <code>\\n</code>.</li><li><code>go vet</code> checks that verbs match argument types.</li></ul>",
"ex": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\titem, qty, price := \"oat milk\", 3, 4.29\n\tfmt.Printf(\"%s x%d at $%.2f\\n\", item, qty, price)\n\tfmt.Printf(\"|%-10s|%6.2f|%04d|\\n\", \"rice\", 8.5, 42)\n\tfmt.Printf(\"%v %v %q %t\\n\", qty, price, item, qty > 2)\n\tfmt.Printf(\"%T %x %%\\n\", price, 255)\n\tline := fmt.Sprintf(\"total $%.2f\", float64(qty)*price)\n\tfmt.Println(line, len(line))\n}",
"task": "<p>Print a three-line aligned receipt with <code>fmt.Printf</code>: item names left-aligned in 10 characters, quantity right-aligned in 3, price right-aligned in 8 with 2 decimals, separated by single spaces, then a total line using <code>Sprintf</code> for the amount. Items: bananas ×6 at 0.25, coffee ×1 at 11.99, eggs ×2 at 3.49. Expected:</p>\n<pre><code>bananas      6     1.50\ncoffee       1    11.99\neggs         2     6.98\nTOTAL $20.47</code></pre>",
"st": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\n}",
"ck": "assert(/Printf\\(\\s*\"%-10s %3d %8\\.2f\\\\n\"/.test(code), \"Use the format \\\"%-10s %3d %8.2f\\\\n\\\".\");\nassert(/Sprintf/.test(code), \"Build the total with Sprintf.\");\nassert(out.replace(/\\s+$/, \"\") === \"bananas      6     1.50\\ncoffee       1    11.99\\neggs         2     6.98\\nTOTAL $20.47\", \"Check the alignment and totals.\");",
"h": "fmt.Printf(\"%-10s %3d %8.2f\\n\", \"bananas\", 6, 6*0.25)",
"s": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Printf(\"%-10s %3d %8.2f\\n\", \"bananas\", 6, 6*0.25)\n\tfmt.Printf(\"%-10s %3d %8.2f\\n\", \"coffee\", 1, 1*11.99)\n\tfmt.Printf(\"%-10s %3d %8.2f\\n\", \"eggs\", 2, 2*3.49)\n\ttotal := fmt.Sprintf(\"$%.2f\", 6*0.25+11.99+2*3.49)\n\tfmt.Println(\"TOTAL\", total)\n}",
"deeper": "<p>The line totals are computed in floats here because <code>%.2f</code> rounds for display. In real money code you'd keep cents as ints and format with <code>fmt.Sprintf(\"$%d.%02d\", c/100, c%100)</code>.</p>\n<p>Any type can control how <code>%v</code> prints it by having a <code>String() string</code> method (the Stringer interface, Level 3).</p>",
"terms": [
[
"verb",
"A % directive in a format string, like %d or %s."
],
[
"Sprintf",
"Formats into a string instead of printing."
],
[
"width",
"The minimum number of characters a formatted value occupies."
],
[
"%v",
"The default format for any value."
]
],
"mistakes": [
"Forgetting \\n at the end of Printf.",
"Mismatched verbs and arguments (go vet catches them).",
"Using %d for floats."
],
"recap": [
"Printf, Sprintf, Println.",
"%d %s %.2f %v %T %q.",
"Width: %8.2f, %-10s, %05d.",
"go vet checks formats."
],
"qs": [
{
"q": "What's printed?",
"w": "Right then left alignment.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Printf(\"[%5s][%-5s]\\n\", \"ab\", \"ab\")\n}",
"a": "[   ab][ab   ]"
},
{
"q": "Which verb prints any value in its default format?",
"w": "Works for structs, slices, maps.",
"o": [
"%v",
"%s",
"%d"
],
"a": 0
},
{
"q": "What's printed?",
"w": "2.25 rounds to even in binary: 2.2.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ts := fmt.Sprintf(\"%03d-%.1f\", 7, 2.25)\n\tfmt.Println(s)\n}",
"a": "007-2.2"
},
{
"q": "How do you print a literal percent sign with Printf?",
"w": "One % is a verb.",
"a": "%%"
},
{
"q": "What's printed?",
"w": "%T shows the type.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Printf(\"%T %T\\n\", 3, \"x\")\n}",
"a": "int string"
},
{
"q": "Does Printf add a newline at the end?",
"w": "Add \\n yourself.",
"o": [
"No",
"Yes"
],
"a": 0
}
],
"exOut": "oat milk x3 at $4.29\n|rice      |  8.50|0042|\n3 4.29 \"oat milk\" true\nfloat64 ff %\ntotal $12.87 12"
},
{
"t": "Strings, bytes and runes",
"m": 14,
"b": "<p>A Go <code>string</code> is an immutable sequence of <strong>bytes</strong>, normally UTF-8 text. That has consequences:</p>\n<pre><code>s := \"café\"\nlen(s)                  // 5: é takes 2 bytes in UTF-8\ns[0]                    // 99: a byte (uint8), the letter c\nutf8.RuneCountInString(s) // 4 characters\nfor i, r := range s {}  // range decodes runes (Unicode code points) and their byte offsets</code></pre>\n<ul><li>A <code>rune</code> (alias for <code>int32</code>) is one Unicode code point, written <code>'é'</code>.</li><li>Strings are immutable: build new ones with <code>+</code>, <code>fmt.Sprintf</code>, or efficiently with <code>strings.Builder</code>.</li><li>Raw strings use backticks and ignore escapes: <code>`C:\\new\\path`</code>.</li><li>The <code>strings</code> package: <code>Contains</code>, <code>HasPrefix</code>, <code>Index</code>, <code>ToUpper</code>, <code>TrimSpace</code>, <code>Split</code>, <code>Fields</code>, <code>Join</code>, <code>Repeat</code>, <code>ReplaceAll</code>.</li><li>Slicing <code>s[1:4]</code> takes bytes 1–3, which can cut a multi-byte character in half.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n\t\"unicode/utf8\"\n)\n\nfunc main() {\n\ts := \"café\"\n\tfmt.Println(len(s), utf8.RuneCountInString(s), s[0], string(s[0]))\n\tfor i, r := range s {\n\t\tfmt.Printf(\"%d:%c \", i, r)\n\t}\n\tfmt.Println()\n\torder := \"  SKU-1042, oat milk , 3  \"\n\tparts := strings.Split(strings.TrimSpace(order), \",\")\n\tfor i := range parts {\n\t\tparts[i] = strings.TrimSpace(parts[i])\n\t}\n\tfmt.Printf(\"%q\\n\", parts)\n\tfmt.Println(strings.HasPrefix(parts[0], \"SKU-\"), strings.ToUpper(parts[1]), strings.Fields(\"a  b   c\"))\n\tvar b strings.Builder\n\tfor i := 1; i <= 3; i++ {\n\t\tfmt.Fprintf(&b, \"[%d]\", i)\n\t}\n\tfmt.Println(b.String(), strings.Repeat(\"-\", 5), `raw\\n`)\n}",
"task": "<p>Clean up a customer name and build a pickup code. Given <code>raw := \"  josé ramírez \"</code>: trim it, capitalise each word's first letter (split with <code>strings.Fields</code>, convert each word to <code>[]rune</code>, upper-case the first rune with <code>unicode.ToUpper</code>, join with spaces) and print <code>José Ramírez</code>. Then print its length in bytes and in runes (<code>14 12</code>), and a pickup code made from the first rune of each word plus the rune count, using a <code>strings.Builder</code>: <code>JR12</code>.</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n\t\"unicode\"\n\t\"unicode/utf8\"\n)\n\nfunc main() {\n\traw := \"  josé ramírez \"\n\n}",
"ck": "assert(/strings\\.Fields/.test(code) && /\\[\\]rune/.test(code), \"Split with strings.Fields and work with []rune.\");\nassert(/strings\\.Builder/.test(code), \"Build the code with strings.Builder.\");\nassert(out.trim() === \"José Ramírez\\n14 12\\nJR12\", \"Check the three lines.\");",
"h": "r := []rune(w); r[0] = unicode.ToUpper(r[0]); words[i] = string(r)",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n\t\"unicode\"\n\t\"unicode/utf8\"\n)\n\nfunc main() {\n\traw := \"  josé ramírez \"\n\twords := strings.Fields(raw)\n\tfor i, w := range words {\n\t\tr := []rune(w)\n\t\tr[0] = unicode.ToUpper(r[0])\n\t\twords[i] = string(r)\n\t}\n\tname := strings.Join(words, \" \")\n\tfmt.Println(name)\n\trunes := utf8.RuneCountInString(name)\n\tfmt.Println(len(name), runes)\n\tvar code strings.Builder\n\tfor _, w := range words {\n\t\tfirst, _ := utf8.DecodeRuneInString(w)\n\t\tcode.WriteRune(first)\n\t}\n\tfmt.Fprintf(&code, \"%d\", runes)\n\tfmt.Println(code.String())\n}",
"deeper": "<p>\"José Ramírez\" has 12 characters, but é and í are 2 bytes each in UTF-8, so <code>len</code> reports 14. Mixing up bytes and characters is the classic text bug in every language; Go just makes the distinction explicit.</p>\n<p>Converting to <code>[]rune</code> copies the string into an array of code points, which is fine for short names. Even runes aren't always what users think of as characters: an emoji with a skin tone, or \"é\" written as e plus a combining accent, is several runes. For that level, use the <code>golang.org/x/text</code> packages.</p>",
"terms": [
[
"byte",
"An 8-bit value (uint8); strings are sequences of bytes."
],
[
"rune",
"A Unicode code point (int32)."
],
[
"UTF-8",
"The variable-width encoding Go uses for text."
],
[
"strings.Builder",
"An efficient way to build a string piece by piece."
],
[
"raw string",
"A backtick literal with no escape processing."
]
],
"mistakes": [
"Using len(s) as a character count.",
"Indexing s[i] expecting a character.",
"Building long strings with + in a loop."
],
"recap": [
"Strings are immutable UTF-8 bytes.",
"range yields runes; s[i] yields bytes.",
"strings package for searching and splitting.",
"strings.Builder for building."
],
"qs": [
{
"q": "What's printed?",
"w": "é is 2 bytes.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ts := \"héllo\"\n\tfmt.Println(len(s))\n}",
"a": "6"
},
{
"q": "What does ranging over a string yield?",
"w": "range decodes UTF-8.",
"o": [
"Byte offsets and runes",
"Indexes and bytes",
"Only characters"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Split then Join.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tfmt.Println(strings.Join(strings.Split(\"a-b-c\", \"-\"), \"+\"))\n}",
"a": "a+b+c"
},
{
"q": "What type is the literal 'x'?",
"w": "An int32 code point.",
"o": [
"rune",
"byte",
"string"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Contains is case-sensitive.",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\ts := \"  Oat Milk  \"\n\tfmt.Printf(\"[%s] %t\\n\", strings.TrimSpace(s), strings.Contains(s, \"milk\"))\n}",
"a": "[Oat Milk] false"
},
{
"q": "Which type builds strings efficiently piece by piece?",
"w": "Avoids repeated copying.",
"a": "strings.Builder"
}
],
"exOut": "5 4 99 c\n0:c 1:a 2:f 3:é \n[\"SKU-1042\" \"oat milk\" \"3\"]\ntrue OAT MILK [a b c]\n[1][2][3] ----- raw\\n"
},
{
"t": "if and switch",
"m": 12,
"b": "<p><code>if</code> needs no parentheses but always needs braces. It can start with a short statement whose variables are scoped to the if/else:</p>\n<pre><code>if n := len(order); n == 0 {\n\tfmt.Println(\"empty\")\n} else if n &gt; 10 {\n\tfmt.Println(\"large\")\n} else {\n\tfmt.Println(n, \"items\")\n}</code></pre>\n<p><code>switch</code> is more flexible than in C: cases don't fall through (no <code>break</code> needed), a case can list several values, and a switch with no condition replaces long if/else chains:</p>\n<pre><code>switch day {\ncase \"Sat\", \"Sun\":\n\trate = 1.5\ndefault:\n\trate = 1.0\n}\n\nswitch {                        // like switch true\ncase cents &gt;= 10000: tier = \"gold\"\ncase cents &gt;= 5000:  tier = \"silver\"\n}</code></pre>\n<ul><li>Conditions must be <code>bool</code>; Go has no \"truthy\" integers or strings.</li><li><code>fallthrough</code> explicitly continues into the next case (rarely used).</li><li>Logical operators <code>&amp;&amp;</code>, <code>||</code>, <code>!</code> short-circuit.</li></ul>",
"ex": "package main\n\nimport \"fmt\"\n\nfunc tier(cents int) string {\n\tswitch {\n\tcase cents >= 10000:\n\t\treturn \"gold\"\n\tcase cents >= 5000:\n\t\treturn \"silver\"\n\tdefault:\n\t\treturn \"standard\"\n\t}\n}\n\nfunc main() {\n\tfor _, day := range []string{\"Mon\", \"Sat\"} {\n\t\tswitch day {\n\t\tcase \"Sat\", \"Sun\":\n\t\t\tfmt.Println(day, \"weekend rate\")\n\t\tdefault:\n\t\t\tfmt.Println(day, \"weekday rate\")\n\t\t}\n\t}\n\tfmt.Println(tier(12000), tier(5000), tier(4999))\n\tif n := len(\"oat milk\"); n > 5 {\n\t\tfmt.Println(\"long name:\", n)\n\t} else {\n\t\tfmt.Println(\"short name\")\n\t}\n\tswitch x := 2; x {\n\tcase 2:\n\t\tfmt.Print(\"two \")\n\t\tfallthrough\n\tcase 3:\n\t\tfmt.Println(\"and three\")\n\t}\n}",
"task": "<p>Write <code>func deliveryFee(miles float64, rush bool, member bool) int</code> returning cents: use a condition-less <code>switch</code> for distance (under 3 miles: 299; under 8: 499; otherwise 799), then add 200 if <code>rush</code>, and halve the result (integer division) if <code>member</code>. Also write <code>func dayType(day string) string</code> with a value switch listing <code>\"Sat\", \"Sun\"</code> in one case (<code>\"weekend\"</code>, default <code>\"weekday\"</code>). Print <code>299 699 499 weekend weekday</code> for (2.5, false, false), (5, true, false), (12, true, true), \"Sun\", \"Tue\".</p>",
"st": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\n}",
"ck": "assert(/switch\\s*\\{/.test(code), \"Use a condition-less switch for distance.\");\nassert(/case\\s+\"Sat\",\\s*\"Sun\"/.test(code), \"List \\\"Sat\\\", \\\"Sun\\\" in one case.\");\nassert(out.trim() === \"299 699 499 weekend weekday\", \"Print 299 699 499 weekend weekday.\");",
"h": "fee := 0; switch { case miles < 3: fee = 299; case miles < 8: fee = 499; default: fee = 799 }",
"s": "package main\n\nimport \"fmt\"\n\nfunc deliveryFee(miles float64, rush bool, member bool) int {\n\tfee := 0\n\tswitch {\n\tcase miles < 3:\n\t\tfee = 299\n\tcase miles < 8:\n\t\tfee = 499\n\tdefault:\n\t\tfee = 799\n\t}\n\tif rush {\n\t\tfee += 200\n\t}\n\tif member {\n\t\tfee /= 2\n\t}\n\treturn fee\n}\n\nfunc dayType(day string) string {\n\tswitch day {\n\tcase \"Sat\", \"Sun\":\n\t\treturn \"weekend\"\n\tdefault:\n\t\treturn \"weekday\"\n\t}\n}\n\nfunc main() {\n\tfmt.Println(deliveryFee(2.5, false, false), deliveryFee(5, true, false), deliveryFee(12, true, true), dayType(\"Sun\"), dayType(\"Tue\"))\n}",
"deeper": "<p>12 miles is 799, plus 200 rush is 999, halved for members is 499 (integer division drops the half cent). Whether to round down, up or to nearest is a business rule; write it down and test it.</p>\n<p>Go removed implicit fallthrough because forgetting <code>break</code> is one of C's most common bugs. The rare times you want it, <code>fallthrough</code> makes the intent explicit.</p>",
"terms": [
[
"short statement",
"A declaration before an if or switch condition, scoped to it."
],
[
"fallthrough",
"Explicitly continuing into the next switch case."
],
[
"tagless switch",
"switch with no expression; cases are boolean conditions."
],
[
"short-circuit",
"&& and || stop evaluating once the result is known."
]
],
"mistakes": [
"Expecting C-style fallthrough.",
"Using non-bool conditions like if n {.",
"Putting else on a new line after }."
],
"recap": [
"if with optional short statement.",
"switch: no fallthrough, multiple values per case.",
"Tagless switch for ranges.",
"Conditions are bool only."
],
"qs": [
{
"q": "What's printed?",
"w": "The first matching case wins.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tswitch n := 4; {\n\tcase n > 3:\n\t\tfmt.Println(\"big\")\n\tcase n > 1:\n\t\tfmt.Println(\"medium\")\n\t}\n}",
"a": "big"
},
{
"q": "Do Go switch cases fall through by default?",
"w": "Use fallthrough to continue.",
"o": [
"No",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "y is scoped to the if/else.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tx := 5\n\tif y := x * 2; y > 8 {\n\t\tfmt.Println(\"yes\", y)\n\t} else {\n\t\tfmt.Println(\"no\", y)\n\t}\n}",
"a": "yes 10"
},
{
"q": "Does if count { ... } compile when count is an int?",
"w": "Write count != 0.",
"o": [
"No, conditions must be bool",
"Yes, non-zero is true"
],
"a": 0
},
{
"q": "Which keyword continues into the next switch case?",
"w": "Explicit only.",
"a": "fallthrough"
},
{
"q": "What's printed?",
"w": "Only the first matching case runs.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tn := 15\n\tswitch {\n\tcase n%15 == 0:\n\t\tfmt.Println(\"fizzbuzz\")\n\tcase n%5 == 0:\n\t\tfmt.Println(\"buzz\")\n\t}\n}",
"a": "fizzbuzz"
}
],
"exOut": "Mon weekday rate\nSat weekend rate\ngold silver standard\nlong name: 8\ntwo and three"
},
{
"t": "for: Go's only loop",
"m": 12,
"b": "<p>Go has one loop keyword, <code>for</code>, in several forms:</p>\n<pre><code>for i := 0; i &lt; 5; i++ { }        // classic three-part\nfor balance &lt; goal { }            // like while\nfor { if done { break } }          // infinite until break\nfor i, v := range slice { }        // index and value\nfor i := range 10 { }              // Go 1.22+: 0..9\nfor _, r := range \"text\" { }       // runes of a string</code></pre>\n<ul><li><code>break</code> leaves the loop; <code>continue</code> skips to the next iteration. Labels (<code>outer:</code>) let you break out of nested loops.</li><li>Since Go 1.22, each iteration has its own loop variable, so closures and goroutines capturing <code>i</code> see that iteration's value.</li><li><code>range</code> over a slice copies each element into <code>v</code>; modify through the index (<code>s[i] = ...</code>) to change the slice.</li><li><code>i++</code> is a statement, not an expression: <code>x = i++</code> doesn't compile.</li></ul>",
"ex": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfor i := 0; i < 3; i++ {\n\t\tfmt.Print(i, \" \")\n\t}\n\tfmt.Println()\n\tbalance, weeks := 100, 0\n\tfor balance < 200 {\n\t\tbalance += 35\n\t\tweeks++\n\t}\n\tfmt.Println(weeks, \"weeks to reach\", balance)\n\tfor i := range 5 {\n\t\tif i%2 == 0 {\n\t\t\tcontinue\n\t\t}\n\t\tfmt.Print(i, \" \")\n\t}\n\tfmt.Println()\n\tprices := []int{349, 899, 120}\n\tfor i, p := range prices {\n\t\tprices[i] = p * 2\n\t}\n\tfmt.Println(prices)\nouter:\n\tfor a := 1; a <= 3; a++ {\n\t\tfor b := 1; b <= 3; b++ {\n\t\t\tif a*b == 4 {\n\t\t\t\tfmt.Println(\"found\", a, b)\n\t\t\t\tbreak outer\n\t\t\t}\n\t\t}\n\t}\n}",
"task": "<p>A courier earns tips through the day: <code>tips := []int{450, 0, 320, 875, 0, 610, 200}</code> (cents). Using loops: count the deliveries with a tip (skip zeros with <code>continue</code>), find the first delivery number (1-based) at which the running total reaches at least 1500 cents (use <code>break</code>), and use a while-style <code>for</code> to find how many more 300-cent tips would be needed after the day to reach 4000 cents total. Print <code>5 tipped</code>, <code>1500 reached at delivery 4</code>, <code>need 6 more</code>.</p>",
"st": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttips := []int{450, 0, 320, 875, 0, 610, 200}\n\n}",
"ck": "assert(/continue/.test(code) && /break/.test(code), \"Use continue and break.\");\nassert(/for\\s+\\w+\\s*<\\s*4000/.test(code), \"Use a while-style for (for total < 4000).\");\nassert(out.trim() === \"5 tipped\\n1500 reached at delivery 4\\nneed 6 more\", \"Check the three lines.\");",
"h": "total := 0; for i, t := range tips { total += t; if total >= 1500 { fmt.Println(..., i+1); break } }",
"s": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttips := []int{450, 0, 320, 875, 0, 610, 200}\n\ttipped := 0\n\tfor _, t := range tips {\n\t\tif t == 0 {\n\t\t\tcontinue\n\t\t}\n\t\ttipped++\n\t}\n\tfmt.Println(tipped, \"tipped\")\n\trunning := 0\n\tfor i, t := range tips {\n\t\trunning += t\n\t\tif running >= 1500 {\n\t\t\tfmt.Println(\"1500 reached at delivery\", i+1)\n\t\t\tbreak\n\t\t}\n\t}\n\ttotal := 0\n\tfor _, t := range tips {\n\t\ttotal += t\n\t}\n\tmore := 0\n\tfor total < 4000 {\n\t\ttotal += 300\n\t\tmore++\n\t}\n\tfmt.Println(\"need\", more, \"more\")\n}",
"deeper": "<p>The day's tips total 2455 cents; 4000 − 2455 = 1545, which is 5.15 tips' worth. After 5 more tips the total is 3955, still under 4000, so the loop runs a sixth time. A while-style loop answers \"how many until\" questions without any fractional arithmetic or rounding decisions.</p>\n<p>Before Go 1.22, all iterations shared one loop variable, so goroutines started in a loop often all saw the last value. The change fixed one of Go's most famous gotchas.</p>",
"terms": [
[
"range",
"Iterates over slices, strings, maps, channels and integers."
],
[
"break",
"Exits the innermost loop (or a labelled one)."
],
[
"continue",
"Skips to the next iteration."
],
[
"label",
"A name for a loop, used with break or continue."
]
],
"mistakes": [
"Modifying the range value copy instead of s[i].",
"Infinite loops from conditions that never change.",
"Writing while (Go has no while keyword)."
],
"recap": [
"for init; cond; post.",
"for cond (while), for (forever).",
"for i, v := range x; for i := range n.",
"break, continue, labels."
],
"qs": [
{
"q": "What's printed?",
"w": "0 + 1 + 2 + 3.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ts := 0\n\tfor i := range 4 {\n\t\ts += i\n\t}\n\tfmt.Println(s)\n}",
"a": "6"
},
{
"q": "How do you write a while loop in Go?",
"w": "One keyword.",
"o": [
"for condition { }",
"while condition { }",
"do { } while"
],
"a": 0
},
{
"q": "What's printed?",
"w": "n is a copy.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tnums := []int{1, 2, 3}\n\tfor _, n := range nums {\n\t\tn *= 10\n\t}\n\tfmt.Println(nums)\n}",
"a": "[1 2 3]"
},
{
"q": "What's printed?",
"w": "3, 6, 9, 12.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tn := 0\n\tfor {\n\t\tn += 3\n\t\tif n > 10 {\n\t\t\tbreak\n\t\t}\n\t}\n\tfmt.Println(n)\n}",
"a": "12"
},
{
"q": "Which statement exits an outer loop from inside an inner one?",
"w": "break outer.",
"o": [
"break with a label",
"return only",
"goto only"
],
"a": 0
},
{
"q": "Does x = i++ compile in Go?",
"w": "Increment on its own line.",
"o": [
"No, ++ is a statement",
"Yes"
],
"a": 0
}
],
"exOut": "0 1 2 \n3 weeks to reach 205\n1 3 \n[698 1798 240]\nfound 2 2"
},
{
"t": "Constants, iota and parsing text",
"m": 12,
"b": "<p><code>const</code> declares compile-time values. Inside a const block, <code>iota</code> counts 0, 1, 2… which makes enumerations easy:</p>\n<pre><code>const TaxBasisPoints = 725\n\ntype Status int\nconst (\n\tPending Status = iota   // 0\n\tPicked                  // 1\n\tDelivered               // 2\n)</code></pre>\n<p>Text from users, files and networks must be <strong>parsed</strong>. The <code>strconv</code> package converts strings to numbers and back, and reports errors as values:</p>\n<pre><code>n, err := strconv.Atoi(\"42\")          // int\nif err != nil { ... }                   // \"abc\" gives an error, not a crash\nf, err := strconv.ParseFloat(\"8.4\", 64)\nb, err := strconv.ParseBool(\"true\")\ns := strconv.Itoa(1299)                 // int to string</code></pre>\n<ul><li>Go has no exceptions for ordinary failures: functions return an <code>error</code> as their last result, and you check it with <code>if err != nil</code>. Level 2 goes deep on this.</li><li><code>string(65)</code> gives \"A\" (a rune), not \"65\"; use <code>strconv.Itoa</code>.</li></ul>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\ntype Status int\n\nconst (\n\tPending Status = iota\n\tPicked\n\tDelivered\n)\n\nconst TaxBasisPoints = 725\n\nfunc main() {\n\tfmt.Println(Pending, Picked, Delivered)\n\tfor _, s := range []string{\"42\", \"4x2\", \"-7\"} {\n\t\tn, err := strconv.Atoi(s)\n\t\tif err != nil {\n\t\t\tfmt.Println(\"bad:\", err)\n\t\t\tcontinue\n\t\t}\n\t\tfmt.Println(\"ok:\", n*2)\n\t}\n\tf, _ := strconv.ParseFloat(\"8.4\", 64)\n\tfmt.Println(f*2, strconv.Itoa(1299)+\"c\", string(rune(65)))\n\tcents := 2000\n\tfmt.Println(\"tax:\", (cents*TaxBasisPoints+5000)/10000)\n}",
"task": "<p>Parse a line of scanner input, <code>\"SKU-1042,3,4.29,true\"</code> (sku, quantity, unit price in dollars, taxable). Split on commas, parse the quantity with <code>strconv.Atoi</code>, the price with <code>strconv.ParseFloat</code>, and taxable with <code>strconv.ParseBool</code>, checking each error. Convert the price to integer cents with <code>math.Round</code>. Compute subtotal and tax (725 basis points as a <code>const</code>, half up) and print <code>SKU-1042 3 x 429 = 1287 + tax 93</code>. Then try parsing the bad quantity <code>\"three\"</code> and print <code>error: bad quantity</code> when Atoi fails.</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nfunc main() {\n\tline := \"SKU-1042,3,4.29,true\"\n\n}",
"ck": "assert(/const\\s+\\w+\\s*=\\s*725/.test(code), \"Declare the tax rate as a const.\");\nassert(/strconv\\.Atoi/.test(code) && /strconv\\.ParseFloat/.test(code) && /strconv\\.ParseBool/.test(code), \"Use Atoi, ParseFloat and ParseBool.\");\nassert(/err\\s*!=\\s*nil/.test(code), \"Check the errors.\");\nassert(out.trim() === \"SKU-1042 3 x 429 = 1287 + tax 93\\nerror: bad quantity\", \"Check both lines.\");",
"h": "qty, err := strconv.Atoi(parts[1]); if err != nil { fmt.Println(\"error: bad quantity\"); return }",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nconst taxBasisPoints = 725\n\nfunc main() {\n\tline := \"SKU-1042,3,4.29,true\"\n\tparts := strings.Split(line, \",\")\n\tqty, err := strconv.Atoi(parts[1])\n\tif err != nil {\n\t\tfmt.Println(\"error: bad quantity\")\n\t\treturn\n\t}\n\tprice, err := strconv.ParseFloat(parts[2], 64)\n\tif err != nil {\n\t\tfmt.Println(\"error: bad price\")\n\t\treturn\n\t}\n\ttaxable, err := strconv.ParseBool(parts[3])\n\tif err != nil {\n\t\tfmt.Println(\"error: bad taxable flag\")\n\t\treturn\n\t}\n\tunit := int(math.Round(price * 100))\n\tsub := unit * qty\n\ttax := 0\n\tif taxable {\n\t\ttax = (sub*taxBasisPoints + 5000) / 10000\n\t}\n\tfmt.Printf(\"%s %d x %d = %d + tax %d\\n\", parts[0], qty, unit, sub, tax)\n\tif _, err := strconv.Atoi(\"three\"); err != nil {\n\t\tfmt.Println(\"error: bad quantity\")\n\t}\n}",
"deeper": "<p>4.29 in binary is 4.28999999…, so <code>price * 100</code> is 428.99999…; truncating with <code>int(...)</code> would give 428. <code>math.Round</code> gives 429. Converting money from text should parse the digits directly or round, never truncate.</p>\n<p>Returning errors as values makes every failure point visible in the code. It's more verbose than exceptions, which Go's designers accepted in exchange for code whose control flow you can read top to bottom.</p>",
"terms": [
[
"const",
"A compile-time constant value."
],
[
"iota",
"A counter that increments within a const block."
],
[
"strconv",
"The package converting between strings and basic types."
],
[
"error value",
"A returned value describing a failure, nil on success."
]
],
"mistakes": [
"Ignoring the error from Atoi.",
"string(n) to convert an int to text.",
"Truncating parsed prices with int(price*100)."
],
"recap": [
"const and iota for enumerations.",
"strconv.Atoi, ParseFloat, ParseBool, Itoa.",
"if err != nil after every parse.",
"Round when converting to cents."
],
"qs": [
{
"q": "What's printed?",
"w": "iota counts up.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nconst (\n\tA = iota\n\tB\n\tC\n)\n\nfunc main() {\n\tfmt.Println(A, B, C)\n}",
"a": "0 1 2"
},
{
"q": "What does strconv.Atoi(\"12a\") return?",
"w": "Errors are values.",
"o": [
"0 and a non-nil error",
"12 and nil",
"It panics"
],
"a": 0
},
{
"q": "What's printed?",
"w": "\"40\" + \"2\" = \"402\".",
"p": 1,
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\ts := strconv.Itoa(40) + strconv.Itoa(2)\n\tn, _ := strconv.Atoi(s)\n\tfmt.Println(n + 1)\n}",
"a": "403"
},
{
"q": "What does string(rune(65)) produce?",
"w": "A code point, not digits.",
"o": [
"\"A\"",
"\"65\""
],
"a": 0
},
{
"q": "What's printed?",
"w": "iota 1 and 2.",
"p": 1,
"c": "package main\n\nimport \"fmt\"\n\nconst (\n\t_  = iota\n\tKB = 1 << (10 * iota)\n\tMB\n)\n\nfunc main() {\n\tfmt.Println(KB, MB)\n}",
"a": "1024 1048576"
},
{
"q": "How does Go report an ordinary failure such as a bad number?",
"w": "Check err != nil.",
"o": [
"By returning an error value",
"By throwing an exception",
"By returning -1 always"
],
"a": 0
}
],
"exOut": "0 1 2\nok: 84\nbad: strconv.Atoi: parsing \"4x2\": invalid syntax\nok: -14\n16.8 1299c A\ntax: 145"
},
{
"t": "Level project: a shift-pay calculator",
"m": 35,
"project": true,
"b": "<p>Build a pay calculator for a retail and delivery worker from a week of shift records. Each record is a line of text: <code>day,start,end,deliveries,tips</code>, with times as <code>HH:MM</code> (24-hour) and tips in cents. Rules:</p>\n<ul><li>Base pay $18.50/hour (1850 cents), paid per minute: <code>minutes * 1850 / 60</code>, rounded half up.</li><li>Weekend shifts (Sat, Sun) pay 1.5× base.</li><li>Each delivery pays 125 cents.</li><li>Hours over 40 for the week are overtime: an extra 0.5× base per overtime minute (weekday rate basis).</li><li>Lines that fail to parse print <code>skip: &lt;line&gt;</code> and are ignored.</li></ul>\n<p>Print one line per valid shift, then totals. The demo must print:</p>\n<pre><code>Mon  8:30 base $157.25 deliveries $5.00 tips $12.50\nTue  9:00 base $166.50 deliveries $0.00 tips $0.00\nskip: Wed,9:00,17:xx,4,500\nThu 10:15 base $189.63 deliveries $7.50 tips $21.75\nSat  7:00 base $194.25 deliveries $11.25 tips $36.20\nFri  9:45 base $180.38 deliveries $2.50 tips $8.00\nweek 44:30, overtime 4:30, overtime pay $41.63\nTOTAL $1034.34</code></pre>",
"ex": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nfunc parseHHMM(s string) (int, bool) {\n\th, m, ok := strings.Cut(s, \":\")\n\tif !ok {\n\t\treturn 0, false\n\t}\n\thh, err1 := strconv.Atoi(h)\n\tmm, err2 := strconv.Atoi(m)\n\tif err1 != nil || err2 != nil || mm > 59 {\n\t\treturn 0, false\n\t}\n\treturn hh*60 + mm, true\n}\n\nfunc main() {\n\tfor _, s := range []string{\"09:30\", \"17:xx\"} {\n\t\tm, ok := parseHHMM(s)\n\t\tfmt.Println(s, m, ok)\n\t}\n}",
"task": "<p>Implement the calculator for the records in the starter. Suggested pieces: <code>parseHHMM</code> (as in the example), <code>money(cents int) string</code>, <code>hm(minutes int) string</code> (<code>8:30</code>), and a loop over <code>strings.Split(records, \"\\n\")</code>.</p>",
"st": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nconst records = `Mon,08:00,16:30,4,1250\nTue,09:00,18:00,0,0\nWed,9:00,17:xx,4,500\nThu,07:45,18:00,6,2175\nSat,10:00,17:00,9,3620\nFri,08:15,18:00,2,800`\n\nfunc main() {\n\n}",
"ck": "assert(/strconv\\.Atoi/.test(code) && /strings\\.Split/.test(code), \"Parse with strings.Split and strconv.Atoi.\");\nassert(/func\\s+money\\s*\\(/.test(code), \"Write a money helper.\");\nassert(out.trim() === \"Mon  8:30 base $157.25 deliveries $5.00 tips $12.50\\nTue  9:00 base $166.50 deliveries $0.00 tips $0.00\\nskip: Wed,9:00,17:xx,4,500\\nThu 10:15 base $189.63 deliveries $7.50 tips $21.75\\nSat  7:00 base $194.25 deliveries $11.25 tips $36.20\\nFri  9:45 base $180.38 deliveries $2.50 tips $8.00\\nweek 44:30, overtime 4:30, overtime pay $41.63\\nTOTAL $1034.34\", \"Check the report line by line.\");",
"h": "pay := (minutes*1850 + 30) / 60; if weekend { pay = (minutes*1850*3/2 + 30) / 60 }",
"s": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nconst records = `Mon,08:00,16:30,4,1250\nTue,09:00,18:00,0,0\nWed,9:00,17:xx,4,500\nThu,07:45,18:00,6,2175\nSat,10:00,17:00,9,3620\nFri,08:15,18:00,2,800`\n\nconst baseCentsPerHour = 1850\n\nfunc parseHHMM(s string) (int, bool) {\n\th, m, ok := strings.Cut(s, \":\")\n\tif !ok {\n\t\treturn 0, false\n\t}\n\thh, err1 := strconv.Atoi(h)\n\tmm, err2 := strconv.Atoi(m)\n\tif err1 != nil || err2 != nil || hh > 23 || mm > 59 {\n\t\treturn 0, false\n\t}\n\treturn hh*60 + mm, true\n}\n\nfunc money(c int) string { return fmt.Sprintf(\"$%d.%02d\", c/100, c%100) }\n\nfunc hm(m int) string { return fmt.Sprintf(\"%d:%02d\", m/60, m%60) }\n\nfunc main() {\n\tweekMinutes, total := 0, 0\n\tfor _, line := range strings.Split(records, \"\\n\") {\n\t\tf := strings.Split(line, \",\")\n\t\tif len(f) != 5 {\n\t\t\tfmt.Println(\"skip:\", line)\n\t\t\tcontinue\n\t\t}\n\t\tstart, ok1 := parseHHMM(f[1])\n\t\tend, ok2 := parseHHMM(f[2])\n\t\tdeliveries, err1 := strconv.Atoi(f[3])\n\t\ttips, err2 := strconv.Atoi(f[4])\n\t\tif !ok1 || !ok2 || end <= start || err1 != nil || err2 != nil {\n\t\t\tfmt.Println(\"skip:\", line)\n\t\t\tcontinue\n\t\t}\n\t\tminutes := end - start\n\t\tvar base int\n\t\tswitch f[0] {\n\t\tcase \"Sat\", \"Sun\":\n\t\t\tbase = (minutes*baseCentsPerHour*3/2 + 30) / 60\n\t\tdefault:\n\t\t\tbase = (minutes*baseCentsPerHour + 30) / 60\n\t\t}\n\t\tdel := deliveries * 125\n\t\tfmt.Printf(\"%s %5s base %s deliveries %s tips %s\\n\", f[0], hm(minutes), money(base), money(del), money(tips))\n\t\tweekMinutes += minutes\n\t\ttotal += base + del + tips\n\t}\n\tovertime := 0\n\tif weekMinutes > 40*60 {\n\t\tovertime = weekMinutes - 40*60\n\t}\n\totPay := (overtime*baseCentsPerHour/2 + 30) / 60\n\ttotal += otPay\n\tfmt.Printf(\"week %s, overtime %s, overtime pay %s\\n\", hm(weekMinutes), hm(overtime), money(otPay))\n\tfmt.Println(\"TOTAL\", money(total))\n}",
"deeper": "<p>Rounding is done once per pay component with integer arithmetic (<code>+30</code> before dividing by 60 rounds half up), so there are no floating-point surprises. Thursday is 615 minutes: 615 × 1850 / 60 = 18962.5 cents, which rounds to 18963 ($189.63).</p>\n<p>The design separates parsing (which can fail per line) from calculation (which can't), and a bad record is reported and skipped rather than stopping the whole run. Batch jobs in production work the same way, usually writing rejected lines to a separate file for review.</p>",
"terms": [
[
"batch processing",
"Running a calculation over many records at once."
],
[
"overtime",
"Hours beyond a weekly threshold, paid at a higher rate."
],
[
"half-up rounding",
"Rounding .5 upward, done here by adding half the divisor."
]
],
"mistakes": [
"Floats for pay.",
"Stopping the whole run on one bad line.",
"Forgetting to validate end > start."
],
"recap": [
"Split lines and fields, parse with strconv.",
"Integer cents and half-up rounding.",
"switch for weekend rates.",
"Skip and report bad records."
],
"mac": "<p>On your Mac, read the records from a file instead of a constant: <code>data, err := os.ReadFile(\"shifts.csv\")</code>, check <code>err</code>, then <code>strings.Split(strings.TrimSpace(string(data)), \"\\n\")</code>. Try adding a Sunday shift.</p>",
"qs": [
{
"q": "How many minutes is 07:45 to 18:00?",
"w": "10 h 15 min.",
"a": "615"
},
{
"q": "What does adding 30 before dividing by 60 do?",
"w": "Integer half-up rounding.",
"o": [
"Rounds to nearest, half up",
"Adds 30 cents of pay",
"Truncates"
],
"a": 0
},
{
"q": "How many overtime minutes is a 44:30 week over 40 hours?",
"w": "4 h 30 min.",
"a": "270"
},
{
"q": "Why is the Wed line skipped?",
"w": "Validation.",
"o": [
"17:xx doesn't parse as a time",
"Wednesday isn't paid",
"It has too many fields"
],
"a": 0
},
{
"q": "What's 420 minutes at 1.5 × 1850 cents per hour, in cents?",
"w": "420 × 2775 / 60.",
"a": "19425"
},
{
"q": "Why keep pay in integer cents?",
"w": "Money must be exact.",
"o": [
"Exact arithmetic with explicit rounding",
"fmt can't print floats",
"Integers are smaller"
],
"a": 0
}
],
"exOut": "09:30 570 true\n17:xx 0 false"
}
],
"predict": [
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tx := 7\n\ty := 2\n\tfmt.Println(x/y, float64(x)/float64(y))\n}",
"o": [
"3 3.5",
"3.5 3.5"
],
"a": "3 3.5",
"why": "Integer then float division."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ts := \"go!\"\n\tfor i := range s {\n\t\tfmt.Print(i)\n\t}\n\tfmt.Println(len(s))\n}",
"o": [
"0123",
"1233"
],
"a": "0123",
"why": "Indexes 0 1 2, then length 3."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tn := 10\n\tfor n > 1 {\n\t\tn /= 3\n\t}\n\tfmt.Println(n)\n}",
"o": [
"1",
"0"
],
"a": "1",
"why": "10, 3, 1."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tswitch x := 3; {\n\tcase x > 5:\n\t\tfmt.Println(\"a\")\n\tcase x > 2:\n\t\tfmt.Println(\"b\")\n\tdefault:\n\t\tfmt.Println(\"c\")\n\t}\n}",
"o": [
"b",
"c"
],
"a": "b",
"why": "3 > 2."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Printf(\"%5.1f|%-4d|\\n\", 3.14159, 7)\n}",
"o": [
"  3.1|7   |",
" 3.14|7   |"
],
"a": "  3.1|7   |",
"why": "Width 5, one decimal."
},
{
"c": "package main\n\nimport \"fmt\"\n\nconst (\n\tSmall = iota + 1\n\tMedium\n\tLarge\n)\n\nfunc main() {\n\tfmt.Println(Small, Large)\n}",
"o": [
"1 3",
"0 2"
],
"a": "1 3",
"why": "iota + 1 repeats."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tfmt.Println(len(strings.Fields(\"  a b   c \")), strings.Count(\"banana\", \"a\"))\n}",
"o": [
"3 3",
"6 3"
],
"a": "3 3",
"why": "Fields drops empty pieces."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar u uint8 = 0\n\tu--\n\tfmt.Println(u)\n}",
"o": [
"255",
"-1"
],
"a": "255",
"why": "Unsigned wrap."
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\t_, err := strconv.Atoi(\"\")\n\tfmt.Println(err != nil)\n}",
"o": [
"true",
"false"
],
"a": "true",
"why": "An empty string isn't a number."
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttotal := 0\n\tfor i := 1; i <= 5; i++ {\n\t\tif i == 3 {\n\t\t\tcontinue\n\t\t}\n\t\ttotal += i\n\t}\n\tfmt.Println(total)\n}",
"o": [
"12",
"15"
],
"a": "12",
"why": "3 is skipped."
}
],
"bugs": [
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\thours := 7\n\trate := 18.5\n\tpay := float64(hours / 2) * rate\n\tfmt.Println(pay)\n}",
"o": "64.75",
"tip": "hours / 2 is integer division (3) before converting. Convert first: float64(hours) / 2.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\thours := 7\n\trate := 18.5\n\tpay := float64(hours) / 2 * rate\n\tfmt.Println(pay)\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tprices := []int{100, 250, 400}\n\tfor _, p := range prices {\n\t\tp += 50\n\t}\n\tfmt.Println(prices)\n}",
"o": "[150 300 450]",
"tip": "p is a copy of each element. Assign through the index.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tprices := []int{100, 250, 400}\n\tfor i := range prices {\n\t\tprices[i] += 50\n\t}\n\tfmt.Println(prices)\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tname := \"Zoë\"\n\tfmt.Println(len(name), \"letters\")\n}",
"o": "3 letters",
"tip": "len counts bytes; ë is 2 bytes. Count runes with utf8.RuneCountInString.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"unicode/utf8\"\n)\n\nfunc main() {\n\tname := \"Zoë\"\n\tfmt.Println(utf8.RuneCountInString(name), \"letters\")\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\tcount := 12\n\tlabel := \"items: \" + string(rune(count))\n\tfmt.Println(label)\n\t_ = strconv.Itoa\n}",
"o": "items: 12",
"tip": "string(rune(12)) makes the character with code 12, not the digits. Use strconv.Itoa(count).",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\tcount := 12\n\tlabel := \"items: \" + strconv.Itoa(count)\n\tfmt.Println(label)\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc fee(miles int) int {\n\tswitch {\n\tcase miles < 8:\n\t\treturn 499\n\tcase miles < 3:\n\t\treturn 299\n\tdefault:\n\t\treturn 799\n\t}\n}\n\nfunc main() {\n\tfmt.Println(fee(2))\n}",
"o": "299",
"tip": "The first matching case wins, and miles < 8 matches 2. Order the cases from narrowest to widest.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc fee(miles int) int {\n\tswitch {\n\tcase miles < 3:\n\t\treturn 299\n\tcase miles < 8:\n\t\treturn 499\n\tdefault:\n\t\treturn 799\n\t}\n}\n\nfunc main() {\n\tfmt.Println(fee(2))\n}"
},
{
"c": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n)\n\nfunc main() {\n\tprice := 4.35\n\tcents := int(price * 100)\n\tfmt.Println(cents)\n\t_ = math.Round\n}",
"o": "435",
"tip": "4.35 × 100 is 434.999… in binary, and int() truncates to 434. Round first.",
"fix": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n)\n\nfunc main() {\n\tprice := 4.35\n\tcents := int(math.Round(price * 100))\n\tfmt.Println(cents)\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttotal := 0\n\tfor i := 1; i < 5; i++ {\n\t\ttotal += i\n\t}\n\tfmt.Println(\"sum of 1 to 5 is\", total)\n}",
"o": "sum of 1 to 5 is 15",
"tip": "i < 5 stops at 4 (sum 10). Use i <= 5.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttotal := 0\n\tfor i := 1; i <= 5; i++ {\n\t\ttotal += i\n\t}\n\tfmt.Println(\"sum of 1 to 5 is\", total)\n}"
},
{
"c": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tday := \"Sun\"\n\trate := 1.0\n\tswitch day {\n\tcase \"Sat\":\n\t\trate = 1.5\n\tcase \"sun\":\n\t\trate = 1.5\n\t}\n\tfmt.Println(rate)\n}",
"o": "1.5",
"tip": "String comparison is case-sensitive: \"Sun\" doesn't match \"sun\". List both days in one case with the right spelling.",
"fix": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tday := \"Sun\"\n\trate := 1.0\n\tswitch day {\n\tcase \"Sat\", \"Sun\":\n\t\trate = 1.5\n\t}\n\tfmt.Println(rate)\n}"
}
]
});
