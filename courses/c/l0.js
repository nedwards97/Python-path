/* generated from course-src/c/l0.txt — edit the source, not this file */
LEVELS.push({
"n": 0,
"title": "C foundations",
"blurb": "What C is and how a C program is compiled and run, printf and format specifiers, variables and the basic types, arithmetic, integer division and casting, comparisons and logic, if/else, switch, loops and constants, ending with a unit-price calculator. No experience needed.",
"lessons": [
{
"t": "What C is",
"m": 12,
"b": "<p><strong>C</strong> (1972, Dennis Ritchie at Bell Labs) is the language underneath almost everything: the Linux, macOS and Windows kernels, the Python and Ruby interpreters, databases like SQLite and PostgreSQL, the firmware in cars, routers and microwaves. Learning C teaches you how computers actually work: memory, bytes and the cost of every operation.</p>\n<p>C is <strong>compiled</strong> straight to machine code. You write <code>main.c</code>, a compiler (Clang on your Mac, GCC on Linux) turns it into a program file, and you run that file. There's no virtual machine and very little hidden work, which is why C is fast and why it trusts you completely, mistakes included.</p>\n<pre><code>#include &lt;stdio.h&gt;      // bring in the standard input/output library\n\nint main(void) {        // every program starts at main\n    printf(\"Hello, C!\\n\");\n    return 0;           // 0 tells the operating system \"success\"\n}</code></pre>\n<ul><li><code>#include</code> is a <strong>preprocessor</strong> directive: it pastes in declarations of library functions like <code>printf</code>.</li><li><code>printf</code> doesn't add a newline: <code>\\n</code> does.</li><li>Statements end with <code>;</code>; blocks use <code>{ }</code>.</li></ul>",
"ex": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Hello, Nigel!\\n\");\n    printf(\"C compiles to machine code.\\n\");\n    printf(\"No newline here...\");\n    printf(\" so this continues the same line.\\n\");\n    return 0;\n}",
"task": "<p>Write a program that prints exactly two lines: <code>I am learning C</code> and <code>It compiles to machine code</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    // print two lines here\n    return 0;\n}",
"ck": "assert(/printf\\s*\\(/.test(code), \"Use printf.\");\nassert(out.trim() === \"I am learning C\\nIt compiles to machine code\", \"Print exactly:\\nI am learning C\\nIt compiles to machine code\");",
"h": "printf(\"I am learning C\\n\"); printf(\"It compiles to machine code\\n\");",
"s": "#include <stdio.h>\n\nint main(void) {\n    printf(\"I am learning C\\n\");\n    printf(\"It compiles to machine code\\n\");\n    return 0;\n}",
"deeper": "<p>Compiling happens in stages: the <strong>preprocessor</strong> handles <code>#include</code> and <code>#define</code>, the <strong>compiler</strong> turns C into assembly, the <strong>assembler</strong> makes an object file, and the <strong>linker</strong> joins your code with library code into an executable. <code>cc -E main.c</code> shows the preprocessed source; <code>cc -S main.c</code> the assembly.</p>\n<p>The language is standardised by ISO: C89, C99, C11, C17 and C23. This course uses C17 (<code>-std=c17</code>), the version every current compiler supports fully.</p>\n<p>Kernighan and Ritchie's <em>The C Programming Language</em> (1978, 2nd ed. 1988), known as K&amp;R, is one of the most influential programming books ever written, and its \"hello, world\" started the tradition.</p>",
"terms": [
[
"compiler",
"Translates source code into machine code."
],
[
"preprocessor",
"Handles # directives before compiling."
],
[
"main",
"The function where a C program starts."
],
[
"header",
"A .h file declaring library functions (stdio.h)."
],
[
"executable",
"The program file the compiler produces."
]
],
"mistakes": [
"Forgetting \\n and getting output on one line.",
"Missing semicolons.",
"Forgetting #include <stdio.h> before using printf."
],
"recap": [
"C compiles directly to machine code.",
"#include <stdio.h> for printf.",
"int main(void) { ... return 0; }",
"\\n ends a line."
],
"qs": [
{
"q": "What does return 0 from main tell the operating system?",
"w": "Non-zero means an error.",
"o": [
"The program succeeded",
"The program printed nothing",
"Restart the program"
],
"a": 0
},
{
"q": "What's printed?",
"w": "printf only breaks lines at \\n.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"a\");\n    printf(\"b\");\n    printf(\"c\\n\");\n    return 0;\n}",
"a": "abc"
},
{
"q": "Which directive makes printf available?",
"w": "Standard input/output.",
"a": "#include <stdio.h>"
},
{
"q": "Who created C?",
"w": "At Bell Labs, for Unix.",
"o": [
"Dennis Ritchie",
"Bjarne Stroustrup",
"Guido van Rossum"
],
"a": 0
},
{
"q": "Which tool joins your object files with library code?",
"w": "The last stage.",
"o": [
"The linker",
"The preprocessor",
"The debugger"
],
"a": 0
},
{
"q": "Which C standard does this course use?",
"w": "-std=c17.",
"o": [
"C17",
"C89",
"C++20"
],
"a": 0
}
],
"exOut": "Hello, Nigel!\nC compiles to machine code.\nNo newline here... so this continues the same line."
},
{
"t": "printf and format specifiers",
"m": 12,
"b": "<p><code>printf</code> prints a <strong>format string</strong> with placeholders replaced by values:</p>\n<pre><code>printf(\"%s has %d items costing $%.2f\\n\", \"Nigel\", 3, 13.47);</code></pre>\n<table><tr><th>Specifier</th><th>Prints</th></tr>\n<tr><td><code>%d</code></td><td>an <code>int</code></td></tr>\n<tr><td><code>%ld</code> / <code>%lld</code></td><td><code>long</code> / <code>long long</code></td></tr>\n<tr><td><code>%u</code> / <code>%zu</code></td><td><code>unsigned</code> / <code>size_t</code> (sizes)</td></tr>\n<tr><td><code>%f</code>, <code>%.2f</code></td><td>a <code>double</code> (6 decimals by default, or 2)</td></tr>\n<tr><td><code>%c</code></td><td>a single <code>char</code></td></tr>\n<tr><td><code>%s</code></td><td>a string</td></tr>\n<tr><td><code>%x</code>, <code>%p</code></td><td>hexadecimal; a pointer address</td></tr>\n<tr><td><code>%%</code></td><td>a literal %</td></tr></table>\n<p>Width and alignment: <code>%5d</code> right-aligns in 5 columns, <code>%-10s</code> left-aligns in 10, <code>%05d</code> pads with zeros. Escape sequences: <code>\\n</code> newline, <code>\\t</code> tab, <code>\\\"</code> quote, <code>\\\\</code> backslash.</p>\n<p>The compiler can't always stop you from passing the wrong type for a specifier, and the result is undefined: always compile with <code>-Wall</code>, which warns about mismatches.</p>",
"ex": "#include <stdio.h>\n\nint main(void) {\n    printf(\"%s has %d items costing $%.2f\\n\", \"Nigel\", 3, 13.47);\n    printf(\"[%5d] [%-5d] [%05d]\\n\", 42, 42, 42);\n    printf(\"[%-8s|%8s]\\n\", \"left\", \"right\");\n    printf(\"char %c, hex %x, percent 100%%\\n\", 'A', 255);\n    printf(\"Tab\\tseparated\\t\\\"quoted\\\"\\n\");\n    return 0;\n}",
"task": "<p>Print this aligned receipt using width specifiers (item names left-aligned in 8 columns, quantities right-aligned in 3, prices with 2 decimals right-aligned in 7):</p>\n<pre><code>oats      2   8.98\nmilk      1   3.89\nbagels   12   7.99</code></pre>",
"st": "#include <stdio.h>\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert(/%-8s/.test(code) && /%3d/.test(code) && /%7\\.2f/.test(code), \"Use %-8s, %3d and %7.2f.\");\nassert(out.replace(/\\s+$/, \"\") === \"oats      2   8.98\\nmilk      1   3.89\\nbagels   12   7.99\", \"Match the receipt exactly, spaces included.\");",
"h": "printf(\"%-8s%3d%7.2f\\n\", \"oats\", 2, 8.98);",
"s": "#include <stdio.h>\n\nint main(void) {\n    printf(\"%-8s%3d%7.2f\\n\", \"oats\", 2, 8.98);\n    printf(\"%-8s%3d%7.2f\\n\", \"milk\", 1, 3.89);\n    printf(\"%-8s%3d%7.2f\\n\", \"bagels\", 12, 7.99);\n    return 0;\n}",
"deeper": "<p>printf is a <strong>variadic</strong> function: it takes any number of arguments and trusts the format string to say what they are. A mismatch (<code>%d</code> with a double) reads the wrong bytes, which is undefined behaviour. Format strings taken from user input are a classic security hole (\"format string attacks\"): always write <code>printf(\"%s\", text)</code>, never <code>printf(text)</code>.</p>\n<p><code>%.2f</code> rounds for display only; it doesn't change the stored value. Money in real systems is stored as integer cents (Level 0's project does this).</p>\n<p><code>puts(\"text\")</code> prints a string plus a newline, a simpler alternative when there's nothing to format.</p>",
"terms": [
[
"format string",
"Text with placeholders like %d that printf fills in."
],
[
"format specifier",
"A % code saying how to print a value."
],
[
"width",
"The minimum number of columns a value occupies."
],
[
"escape sequence",
"A backslash code like \\n or \\t."
],
[
"variadic",
"Taking a variable number of arguments."
]
],
"mistakes": [
"Wrong specifier for the type (%d for a double).",
"Passing user text as the format string.",
"Writing % alone instead of %%."
],
"recap": [
"%d int, %f double, %c char, %s string.",
"Width: %5d, %-10s, %05d; precision: %.2f.",
"\\n, \\t, \\\", \\\\.",
"Compile with -Wall to catch mismatches."
],
"qs": [
{
"q": "What's printed?",
"w": "Right-aligned in 4 columns.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"[%4d]\\n\", 7);\n    return 0;\n}",
"a": "[   7]"
},
{
"q": "Which specifier prints a double with two decimals?",
"w": "Precision .2.",
"o": [
"%.2f",
"%2f",
"%d.2"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Three chars.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"%c%c%c\\n\", 'C', 'a', 't');\n    return 0;\n}",
"a": "Cat"
},
{
"q": "How do you print a literal percent sign?",
"w": "Doubling escapes it.",
"a": "%%"
},
{
"q": "What's printed?",
"w": "Zero-padded; 26 is 1a in hex.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"%03d-%x\\n\", 5, 26);\n    return 0;\n}",
"a": "005-1a"
},
{
"q": "Why is printf(user_text) dangerous?",
"w": "Use printf(\"%s\", user_text).",
"o": [
"The text can contain % codes that read memory (format string attack)",
"It's slower",
"It doesn't compile"
],
"a": 0
}
],
"exOut": "Nigel has 3 items costing $13.47\n[   42] [42   ] [00042]\n[left    |   right]\nchar A, hex ff, percent 100%\nTab\tseparated\t\"quoted\""
},
{
"t": "Variables and types",
"m": 14,
"b": "<p>A <strong>variable</strong> is a named piece of memory with a fixed <strong>type</strong>:</p>\n<pre><code>int quantity = 3;           // whole numbers\ndouble price = 4.49;        // decimals (double precision)\nchar grade = 'A';           // one character, single quotes\nlong long views = 9000000000LL;\nunsigned int count = 0;     // never negative\n_Bool ok = 1;               // or bool with #include &lt;stdbool.h&gt;</code></pre>\n<p>Type sizes depend on the platform; on 64-bit Macs and Linux: <code>char</code> 1 byte, <code>short</code> 2, <code>int</code> 4 (about ±2.1 billion), <code>long</code> 8, <code>long long</code> 8, <code>float</code> 4, <code>double</code> 8. <code>sizeof(type)</code> tells you, as a <code>size_t</code> printed with <code>%zu</code>.</p>\n<p>When the exact size matters, <code>&lt;stdint.h&gt;</code> gives fixed-width types: <code>int32_t</code>, <code>uint8_t</code>, <code>int64_t</code>.</p>\n<p>Unlike most languages, C does <strong>not</strong> set local variables for you: an uninitialised local holds whatever bytes were there, and reading it is undefined behaviour. Always initialise.</p>",
"ex": "#include <stdio.h>\n#include <stdint.h>\n#include <stdbool.h>\n\nint main(void) {\n    int quantity = 3;\n    double price = 4.49;\n    char grade = 'A';\n    bool in_stock = true;\n    int64_t big = 9000000000;\n    printf(\"%d x $%.2f, grade %c, in stock %d\\n\", quantity, price, grade, in_stock);\n    printf(\"big = %lld\\n\", (long long) big);\n    printf(\"sizes: char %zu, int %zu, long %zu, double %zu, int64_t %zu\\n\",\n           sizeof(char), sizeof(int), sizeof(long), sizeof(double), sizeof(int64_t));\n    printf(\"'A' is stored as the number %d\\n\", grade);\n    return 0;\n}",
"task": "<p>Declare <code>int items = 12</code>, <code>double weight_kg = 2.5</code>, <code>char size = 'L'</code> and <code>bool fragile = false</code> (include <code>stdbool.h</code>). Print <code>12 items, 2.50 kg, size L, fragile 0</code>, then <code>int uses 4 bytes</code> using <code>sizeof</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n\n    return 0;\n}",
"ck": "assert(/int\\s+items\\s*=\\s*12/.test(code) && /double\\s+weight_kg/.test(code) && /char\\s+size\\s*=\\s*'L'/.test(code) && /bool\\s+fragile/.test(code), \"Declare items, weight_kg, size and fragile with the right types.\");\nassert(/sizeof\\s*\\(\\s*int\\s*\\)/.test(code), \"Use sizeof(int).\");\nassert(out.trim() === \"12 items, 2.50 kg, size L, fragile 0\\nint uses 4 bytes\", \"Print the two lines exactly.\");",
"h": "printf(\"int uses %zu bytes\\n\", sizeof(int));",
"s": "#include <stdio.h>\n#include <stdbool.h>\n\nint main(void) {\n    int items = 12;\n    double weight_kg = 2.5;\n    char size = 'L';\n    bool fragile = false;\n    printf(\"%d items, %.2f kg, size %c, fragile %d\\n\", items, weight_kg, size, fragile);\n    printf(\"int uses %zu bytes\\n\", sizeof(int));\n    return 0;\n}",
"deeper": "<p>A <code>char</code> is just a small integer: <code>'A'</code> is 65 in ASCII. That's why you can do arithmetic on characters (<code>'a' + 1</code> is <code>'b'</code>).</p>\n<p>C's original lack of a boolean type explains the convention you'll see everywhere: 0 is false, any non-zero value is true. C99 added <code>_Bool</code> and <code>stdbool.h</code>; C23 makes <code>bool</code>, <code>true</code> and <code>false</code> keywords.</p>\n<p>Use <code>double</code> by default for decimals; <code>float</code> only has about 7 significant digits.</p>",
"terms": [
[
"type",
"What kind of value a variable holds and how many bytes it uses."
],
[
"sizeof",
"Operator giving a type's or object's size in bytes."
],
[
"size_t",
"The unsigned type for sizes, printed with %zu."
],
[
"fixed-width integer",
"A type with a guaranteed size, like int32_t."
],
[
"uninitialised",
"A variable never given a value; reading it is undefined."
]
],
"mistakes": [
"Reading uninitialised variables.",
"Using double quotes for a char ('A', not \"A\").",
"Assuming int is always 4 bytes everywhere."
],
"recap": [
"int, double, char, bool, long long.",
"sizeof and %zu.",
"stdint.h for exact sizes.",
"Always initialise locals."
],
"qs": [
{
"q": "What's printed?",
"w": "chars are numbers.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    char c = 'B';\n    printf(\"%d %c\\n\", c, c + 1);\n    return 0;\n}",
"a": "66 C"
},
{
"q": "What's sizeof(char)?",
"w": "By definition.",
"a": "1"
},
{
"q": "Which header provides int32_t?",
"w": "Fixed-width integers.",
"a": [
"stdint.h",
"<stdint.h>"
]
},
{
"q": "What value does an uninitialised local int have?",
"w": "C doesn't initialise locals.",
"o": [
"Unpredictable: reading it is undefined behaviour",
"0",
"-1"
],
"a": 0
},
{
"q": "In C conditions, which values count as true?",
"w": "0 is false.",
"o": [
"Any non-zero value",
"Only 1",
"Only positive numbers"
],
"a": 0
},
{
"q": "What's printed?",
"w": "On 64-bit Macs and Linux.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"%zu %zu\\n\", sizeof(int), sizeof(double));\n    return 0;\n}",
"a": "4 8"
}
],
"exOut": "3 x $4.49, grade A, in stock 1\nbig = 9000000000\nsizes: char 1, int 4, long 8, double 8, int64_t 8\n'A' is stored as the number 65"
},
{
"t": "Arithmetic, integer division and casting",
"m": 14,
"b": "<p>C's arithmetic operators are <code>+ - * / %</code>. The types of the operands decide the result:</p>\n<ul><li><code>int / int</code> is <strong>integer division</strong>: the fraction is discarded (truncated toward zero). <code>7 / 2</code> is 3; <code>-7 / 2</code> is -3.</li><li><code>%</code> gives the remainder: <code>7 % 2</code> is 1. It only works on integers.</li><li>If either operand is a <code>double</code>, the other is converted and you get a double: <code>7 / 2.0</code> is 3.5.</li><li>A <strong>cast</strong> converts explicitly: <code>(double) total / count</code>. Casting a double to int truncates: <code>(int) 3.99</code> is 3.</li><li>Shortcuts: <code>x += 5</code>, <code>x *= 2</code>, <code>x++</code>, <code>x--</code>.</li></ul>\n<p><strong>Overflow</strong>: signed integers that exceed their range cause undefined behaviour (anything can happen); unsigned integers wrap around modulo 2<sup>n</sup>. Pick types large enough for your values.</p>",
"ex": "#include <stdio.h>\n\nint main(void) {\n    int total = 17, people = 5;\n    printf(\"%d / %d = %d remainder %d\\n\", total, people, total / people, total % people);\n    printf(\"exact: %.2f\\n\", (double) total / people);\n    printf(\"wrong: %.2f\\n\", (double) (total / people));\n    printf(\"(int) 3.99 = %d, -7 / 2 = %d, -7 %% 2 = %d\\n\", (int) 3.99, -7 / 2, -7 % 2);\n    unsigned char small = 250;\n    small += 10;\n    printf(\"unsigned wraps: 250 + 10 = %d\\n\", small);\n    int cents = 1347;\n    printf(\"$%d.%02d\\n\", cents / 100, cents % 100);\n    return 0;\n}",
"task": "<p>A delivery took <code>int seconds = 7384</code>. Print it as <code>2h 3m 4s</code> using <code>/</code> and <code>%</code>. Then, for a shift of <code>int deliveries = 9</code> earning <code>int tips_cents = 4750</code>, print the average tip per delivery as <code>Average tip: $5.28</code> (cast to double before dividing).</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    int seconds = 7384;\n    int deliveries = 9;\n    int tips_cents = 4750;\n\n    return 0;\n}",
"ck": "assert(/%\\s*3600|%\\s*60/.test(code), \"Use % to find the leftover minutes and seconds.\");\nassert(/\\(\\s*double\\s*\\)/.test(code), \"Cast to double before dividing.\");\nassert(out.trim() === \"2h 3m 4s\\nAverage tip: $5.28\", \"Print 2h 3m 4s then Average tip: $5.28.\");",
"h": "int h = seconds / 3600, m = seconds % 3600 / 60, s = seconds % 60;",
"s": "#include <stdio.h>\n\nint main(void) {\n    int seconds = 7384;\n    int deliveries = 9;\n    int tips_cents = 4750;\n    int h = seconds / 3600;\n    int m = seconds % 3600 / 60;\n    int s = seconds % 60;\n    printf(\"%dh %dm %ds\\n\", h, m, s);\n    printf(\"Average tip: $%.2f\\n\", (double) tips_cents / deliveries / 100);\n    return 0;\n}",
"deeper": "<p>Why is signed overflow undefined rather than wrapping? It lets compilers optimise loops aggressively (assuming <code>i + 1 &gt; i</code>). The flip side: a compiler may delete an overflow check you wrote the wrong way. Check before the operation (<code>if (a &gt; INT_MAX - b)</code>), or use compiler builtins like <code>__builtin_add_overflow</code>.</p>\n<p>Mixed arithmetic follows the \"usual arithmetic conversions\": smaller types are promoted to <code>int</code>, then to the larger type. Mixing signed and unsigned is a classic trap: <code>-1 &lt; 1u</code> is false, because -1 converts to a huge unsigned number. <code>-Wextra</code> warns about such comparisons.</p>\n<p><code>&lt;math.h&gt;</code> has <code>round</code>, <code>floor</code>, <code>ceil</code>, <code>pow</code>, <code>sqrt</code> (link with <code>-lm</code> on Linux; not needed on a Mac).</p>",
"terms": [
[
"integer division",
"Division of integers that discards the fraction."
],
[
"modulo",
"The remainder operator %."
],
[
"cast",
"An explicit type conversion like (double) x."
],
[
"overflow",
"A result too large for its type."
],
[
"undefined behaviour",
"Code the C standard gives no meaning to; anything may happen."
]
],
"mistakes": [
"Expecting 7 / 2 to be 3.5.",
"Casting after the integer division: (double)(a / b).",
"Letting signed integers overflow."
],
"recap": [
"int / int truncates; % is the remainder.",
"Cast before dividing for decimals.",
"Unsigned wraps; signed overflow is undefined.",
"Cents as integers for money."
],
"qs": [
{
"q": "What's printed?",
"w": "Truncation toward zero.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"%d %d %d\\n\", 9 / 4, 9 % 4, -9 / 4);\n    return 0;\n}",
"a": "2 1 -2"
},
{
"q": "What's printed?",
"w": "9 / 2 happens first in the first expression.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"%.1f %.1f\\n\", 9 / 2 * 1.0, 9 / 2.0);\n    return 0;\n}",
"a": "4.0 4.5"
},
{
"q": "What's (int) -2.7?",
"w": "Casting truncates toward zero.",
"o": [
"-2",
"-3",
"-2.7"
],
"a": 0
},
{
"q": "What happens when a signed int overflows?",
"w": "Only unsigned wrapping is defined.",
"o": [
"Undefined behaviour",
"It wraps to the negative range, guaranteed",
"It becomes 0"
],
"a": 0
},
{
"q": "What's printed?",
"w": "(5+3)*2-1.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int x = 5;\n    x += 3;\n    x *= 2;\n    x--;\n    printf(\"%d\\n\", x);\n    return 0;\n}",
"a": "15"
},
{
"q": "What's printed?",
"w": "Unsigned wraps around to the maximum.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    unsigned int u = 0;\n    u = u - 1;\n    printf(\"%u\\n\", u);\n    return 0;\n}",
"a": "4294967295"
}
],
"exOut": "17 / 5 = 3 remainder 2\nexact: 3.40\nwrong: 3.00\n(int) 3.99 = 3, -7 / 2 = -3, -7 % 2 = -1\nunsigned wraps: 250 + 10 = 4\n$13.47"
},
{
"t": "Comparisons, logic and if/else",
"m": 14,
"b": "<p>Comparisons (<code>== != &lt; &gt; &lt;= &gt;=</code>) produce 1 (true) or 0 (false). Combine them with <code>&amp;&amp;</code> (and), <code>||</code> (or) and <code>!</code> (not); <code>&amp;&amp;</code> and <code>||</code> <strong>short-circuit</strong>, skipping the right side when the left already decides.</p>\n<pre><code>if (total &gt;= 5000) {\n    shipping = 0;\n} else if (total &gt;= 2500) {\n    shipping = 299;\n} else {\n    shipping = 599;\n}</code></pre>\n<ul><li>The <strong>ternary</strong> operator chooses a value: <code>int fee = member ? 0 : 199;</code></li><li>The infamous bug: <code>if (x = 5)</code> <em>assigns</em> 5 and is always true. Use <code>==</code>; <code>-Wall</code> warns about this.</li><li>Always use braces, even for one line: the 2014 Apple \"goto fail\" security bug came from a missing pair.</li><li>Comparing doubles with <code>==</code> is unreliable (<code>0.1 + 0.2 != 0.3</code>); compare the difference with a small tolerance.</li></ul>",
"ex": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    int totals[] = {6200, 3100, 1800};\n    for (int i = 0; i < 3; i++) {\n        int total = totals[i], shipping;\n        if (total >= 5000) {\n            shipping = 0;\n        } else if (total >= 2500) {\n            shipping = 299;\n        } else {\n            shipping = 599;\n        }\n        printf(\"order %d: shipping %d %s\\n\", total, shipping, shipping == 0 ? \"(free)\" : \"\");\n    }\n    int age = 20, has_id = 1;\n    printf(\"can buy: %d, not: %d\\n\", age >= 18 && has_id, !(age >= 18));\n    double a = 0.1 + 0.2;\n    printf(\"0.1 + 0.2 == 0.3? %d, close enough? %d\\n\", a == 0.3, fabs(a - 0.3) < 1e-9);\n    return 0;\n}",
"task": "<p>Classify each delivery distance in miles: under 2 → <code>short</code>, 2 up to (but not including) 6 → <code>medium</code>, 6 to 15 inclusive → <code>long</code>, over 15 → <code>out of range</code>. Also mark <code>rush</code> when the distance is under 6 <em>and</em> the order is urgent, using the ternary operator. For the arrays in the starter print lines like <code>1.5 short rush</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    double miles[] = {1.5, 4.0, 6.0, 15.0, 22.3};\n    int urgent[] = {1, 0, 1, 0, 1};\n    for (int i = 0; i < 5; i++) {\n        // classify miles[i] and print it\n    }\n    return 0;\n}",
"ck": "assert(/else\\s+if/.test(code), \"Use an if / else if chain.\");\nassert(/\\?[^:]*:/.test(code), \"Use the ternary operator for rush.\");\nassert(out.trim() === \"1.5 short rush\\n4.0 medium\\n6.0 long\\n15.0 long\\n22.3 out of range\", \"Expected:\\n1.5 short rush\\n4.0 medium\\n6.0 long\\n15.0 long\\n22.3 out of range\");",
"h": "printf(\"%.1f %s%s\\n\", miles[i], label, (miles[i] < 6 && urgent[i]) ? \" rush\" : \"\");",
"s": "#include <stdio.h>\n\nint main(void) {\n    double miles[] = {1.5, 4.0, 6.0, 15.0, 22.3};\n    int urgent[] = {1, 0, 1, 0, 1};\n    for (int i = 0; i < 5; i++) {\n        const char *label;\n        if (miles[i] < 2) {\n            label = \"short\";\n        } else if (miles[i] < 6) {\n            label = \"medium\";\n        } else if (miles[i] <= 15) {\n            label = \"long\";\n        } else {\n            label = \"out of range\";\n        }\n        printf(\"%.1f %s%s\\n\", miles[i], label, (miles[i] < 6 && urgent[i]) ? \" rush\" : \"\");\n    }\n    return 0;\n}",
"deeper": "<p><code>const char *label</code> holds a string; Level 2 explains exactly what that type means (a pointer to read-only characters).</p>\n<p>The \"goto fail\" bug: Apple's TLS code had two <code>goto fail;</code> lines under an <code>if</code> without braces. The second always ran, skipping certificate verification on millions of devices. Many style guides (and the CERT C rules) require braces for this reason.</p>\n<p>Short-circuiting is useful for guards: <code>if (count &gt; 0 &amp;&amp; total / count &gt; 10)</code> never divides by zero.</p>",
"terms": [
[
"boolean expression",
"An expression that is true (non-zero) or false (0)."
],
[
"short-circuit",
"Skipping the right operand of && or || when the result is already known."
],
[
"ternary operator",
"cond ? a : b."
],
[
"tolerance",
"An allowed difference when comparing floating-point values."
]
],
"mistakes": [
"= instead of == in a condition.",
"Missing braces around if bodies.",
"Comparing doubles with ==."
],
"recap": [
"Comparisons give 1 or 0.",
"&&, ||, ! with short-circuiting.",
"if / else if / else; ternary for values.",
"Braces always; == not =."
],
"qs": [
{
"q": "What's printed?",
"w": "Assignment, not comparison.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int x = 0;\n    if (x = 5) printf(\"yes %d\\n\", x); else printf(\"no\\n\");\n    return 0;\n}",
"a": "yes 5"
},
{
"q": "What's printed?",
"w": "Comparisons are ints.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"%d %d %d\\n\", 3 > 2, 2 == 3, !0);\n    return 0;\n}",
"a": "1 0 1"
},
{
"q": "What's printed?",
"w": "Short-circuit avoids dividing by zero.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int n = 0;\n    if (n != 0 && 10 / n > 1) printf(\"big\\n\"); else printf(\"safe\\n\");\n    return 0;\n}",
"a": "safe"
},
{
"q": "What's printed?",
"w": "Chained ternaries.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int points = 72;\n    printf(\"%s\\n\", points >= 90 ? \"A\" : points >= 70 ? \"C\" : \"F\");\n    return 0;\n}",
"a": "C"
},
{
"q": "Why is comparing doubles with == risky?",
"w": "Use a tolerance.",
"o": [
"Rounding makes mathematically equal values differ slightly",
"doubles can't be compared",
"== only works for chars"
],
"a": 0
},
{
"q": "Which famous bug came from a missing pair of braces?",
"w": "TLS verification was skipped.",
"o": [
"Apple's \"goto fail\"",
"Heartbleed",
"Y2K"
],
"a": 0
}
],
"exOut": "order 6200: shipping 0 (free)\norder 3100: shipping 299 \norder 1800: shipping 599 \ncan buy: 1, not: 0\n0.1 + 0.2 == 0.3? 0, close enough? 1"
},
{
"t": "switch",
"m": 10,
"b": "<p><code>switch</code> picks a branch by comparing an integer (or char) against constant cases:</p>\n<pre><code>switch (code) {\n    case 'D':\n        printf(\"Delivered\\n\");\n        break;\n    case 'O':\n        printf(\"Out for delivery\\n\");\n        break;\n    case 'C':\n    case 'X':                 // several labels share a branch\n        printf(\"Cancelled\\n\");\n        break;\n    default:\n        printf(\"Unknown\\n\");\n}</code></pre>\n<ul><li>Without <code>break</code>, execution <strong>falls through</strong> into the next case. Occasionally intended; usually a bug. Comment intended fall-through (<code>/* fall through */</code>); <code>-Wimplicit-fallthrough</code> warns about the rest.</li><li>Case labels must be constant integers: no strings, no ranges, no variables.</li><li>Always include <code>default</code>.</li></ul>",
"ex": "#include <stdio.h>\n\nint main(void) {\n    const char codes[] = \"DOCXQ\";\n    for (int i = 0; codes[i] != '\\0'; i++) {\n        printf(\"%c: \", codes[i]);\n        switch (codes[i]) {\n            case 'D':\n                printf(\"Delivered\\n\");\n                break;\n            case 'O':\n                printf(\"Out for delivery\\n\");\n                break;\n            case 'C':\n            case 'X':\n                printf(\"Cancelled\\n\");\n                break;\n            default:\n                printf(\"Unknown\\n\");\n        }\n    }\n    int level = 2;\n    printf(\"Perks for level %d:\", level);\n    switch (level) {\n        case 3: printf(\" lounge\"); /* fall through */\n        case 2: printf(\" free-shipping\"); /* fall through */\n        case 1: printf(\" points\");\n    }\n    printf(\"\\n\");\n    return 0;\n}",
"task": "<p>Write a function-free program that, for each day number 1–7 in the starter array, prints the day's opening hours with a <code>switch</code>: 1–5 (Mon–Fri) → <code>8-22</code>, 6 → <code>9-21</code>, 7 → <code>10-18</code>, anything else → <code>invalid</code>. Group the weekdays with stacked case labels. Expected: <code>1 8-22</code>, <code>6 9-21</code>, <code>7 10-18</code>, <code>9 invalid</code>, <code>3 8-22</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    int days[] = {1, 6, 7, 9, 3};\n    for (int i = 0; i < 5; i++) {\n\n    }\n    return 0;\n}",
"ck": "assert(/switch\\s*\\(/.test(code), \"Use a switch.\");\nassert(/case\\s+1\\s*:\\s*case\\s+2\\s*:/.test(code.replace(/\\n/g, \" \")), \"Stack the weekday case labels (case 1: case 2: ...).\");\nassert(/default\\s*:/.test(code), \"Include a default case.\");\nassert(out.trim() === \"1 8-22\\n6 9-21\\n7 10-18\\n9 invalid\\n3 8-22\", \"Check the five lines.\");",
"h": "case 1: case 2: case 3: case 4: case 5: hours = \"8-22\"; break;",
"s": "#include <stdio.h>\n\nint main(void) {\n    int days[] = {1, 6, 7, 9, 3};\n    for (int i = 0; i < 5; i++) {\n        const char *hours;\n        switch (days[i]) {\n            case 1:\n            case 2:\n            case 3:\n            case 4:\n            case 5:\n                hours = \"8-22\";\n                break;\n            case 6:\n                hours = \"9-21\";\n                break;\n            case 7:\n                hours = \"10-18\";\n                break;\n            default:\n                hours = \"invalid\";\n        }\n        printf(\"%d %s\\n\", days[i], hours);\n    }\n    return 0;\n}",
"deeper": "<p>Compilers often turn a dense switch into a <strong>jump table</strong>: an array of code addresses indexed by the value, so choosing a branch is one lookup instead of many comparisons.</p>\n<p>Fall-through enables \"Duff's device\", a famous (and famously confusing) 1983 loop-unrolling trick that interleaves a switch with a do-while loop. Clever, but don't write it.</p>\n<p>C23 adds the <code>[[fallthrough]]</code> attribute to mark intended fall-through officially.</p>",
"terms": [
[
"switch",
"A multi-way branch on an integer value."
],
[
"case label",
"A constant value a switch can jump to."
],
[
"fall-through",
"Continuing into the next case without break."
],
[
"default",
"The branch taken when no case matches."
]
],
"mistakes": [
"Forgetting break.",
"Trying to switch on strings.",
"No default case."
],
"recap": [
"switch (int or char) { case X: ... break; }",
"Stack labels to share code.",
"break prevents fall-through.",
"Always add default."
],
"qs": [
{
"q": "What's printed?",
"w": "Fall-through without break.",
"c": "#include <stdio.h>\nint main(void) {\n    int n = 2;\n    switch (n) {\n        case 1: printf(\"one \");\n        case 2: printf(\"two \");\n        case 3: printf(\"three \");\n    }\n    printf(\"\\n\");\n    return 0;\n}",
"o": [
"two three",
"two",
"one two three"
],
"a": 0
},
{
"q": "Can you switch on a string in C?",
"w": "Use if/strcmp for strings.",
"o": [
"No, only integer types (including char)",
"Yes"
],
"a": 0
},
{
"q": "What's printed?",
"w": "No case matched.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    char c = 'x';\n    switch (c) {\n        case 'a': printf(\"A\\n\"); break;\n        default: printf(\"other\\n\"); break;\n    }\n    return 0;\n}",
"a": "other"
},
{
"q": "Which keyword stops a case from falling through?",
"w": "Exits the switch.",
"a": "break"
},
{
"q": "What's printed?",
"w": "1 + 10 + 1.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int total = 0;\n    for (int i = 1; i <= 3; i++) {\n        switch (i) { case 2: total += 10; break; default: total += 1; }\n    }\n    printf(\"%d\\n\", total);\n    return 0;\n}",
"a": "12"
},
{
"q": "What may a compiler build for a dense switch?",
"w": "One lookup instead of many comparisons.",
"o": [
"A jump table",
"A linked list",
"A hash map"
],
"a": 0
}
],
"exOut": "D: Delivered\nO: Out for delivery\nC: Cancelled\nX: Cancelled\nQ: Unknown\nPerks for level 2: free-shipping points"
},
{
"t": "Loops: while, do-while and for",
"m": 14,
"b": "<p>C has three loops:</p>\n<pre><code>while (stock &gt; 0) { ... }                 // check first\ndo { ... } while (answer != 'q');          // run at least once\nfor (int i = 0; i &lt; 10; i++) { ... }       // init; condition; step</code></pre>\n<ul><li><code>break</code> leaves the loop; <code>continue</code> skips to the next iteration.</li><li>The <code>for</code> loop's three parts are all optional: <code>for (;;)</code> loops forever.</li><li>Off-by-one errors are the classic loop bug: <code>&lt; n</code> runs n times starting at 0; <code>&lt;= n</code> runs n+1 times.</li><li>Variables declared in the <code>for</code> header exist only inside the loop (C99 and later).</li></ul>",
"ex": "#include <stdio.h>\n\nint main(void) {\n    int stock = 7, sold = 0;\n    while (stock >= 3) {\n        stock -= 3;\n        sold++;\n    }\n    printf(\"sold %d packs, %d left\\n\", sold, stock);\n\n    for (int row = 1; row <= 3; row++) {\n        for (int col = 1; col <= 4; col++) printf(\"%4d\", row * col);\n        printf(\"\\n\");\n    }\n\n    int n = 0;\n    do {\n        n++;\n        if (n % 2 == 0) continue;\n        if (n > 7) break;\n        printf(\"%d \", n);\n    } while (n < 20);\n    printf(\"\\n\");\n    return 0;\n}",
"task": "<p>Print the <strong>Collatz sequence</strong> starting at 27: while n isn't 1, if n is even halve it, otherwise set it to <code>3n + 1</code>. Don't print every term; print the number of steps to reach 1 and the highest value reached: <code>steps 111, peak 9232</code>. Then use a <code>for</code> loop to print the sum of all multiples of 3 or 5 below 1000: <code>233168</code>.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    long n = 27;\n\n    return 0;\n}",
"ck": "assert(/while\\s*\\(/.test(code), \"Use a while loop for the Collatz sequence.\");\nassert(/for\\s*\\(/.test(code), \"Use a for loop for the sum.\");\nassert(out.trim() === \"steps 111, peak 9232\\n233168\", \"Print steps 111, peak 9232 then 233168.\");",
"h": "while (n != 1) { n = (n % 2 == 0) ? n / 2 : 3 * n + 1; steps++; if (n > peak) peak = n; }",
"s": "#include <stdio.h>\n\nint main(void) {\n    long n = 27;\n    long peak = n;\n    int steps = 0;\n    while (n != 1) {\n        n = (n % 2 == 0) ? n / 2 : 3 * n + 1;\n        steps++;\n        if (n > peak) peak = n;\n    }\n    printf(\"steps %d, peak %ld\\n\", steps, peak);\n    int sum = 0;\n    for (int i = 1; i < 1000; i++) {\n        if (i % 3 == 0 || i % 5 == 0) sum += i;\n    }\n    printf(\"%d\\n\", sum);\n    return 0;\n}",
"deeper": "<p>Nobody has proved that the Collatz sequence reaches 1 for every starting number (the Collatz conjecture, open since 1937), though it's been checked by computer beyond 10<sup>20</sup>.</p>\n<p>The multiples-of-3-or-5 sum is Project Euler problem 1; projecteuler.net has hundreds more, great practice for C loops and arithmetic.</p>\n<p>A <code>for</code> loop is equivalent to a <code>while</code> loop with the init before it and the step at the end of the body; choose whichever states the intent more clearly.</p>",
"terms": [
[
"loop",
"Code that repeats while a condition holds."
],
[
"iteration",
"One pass through a loop body."
],
[
"break / continue",
"Leave the loop / skip to the next iteration."
],
[
"off-by-one error",
"Looping one time too many or too few."
]
],
"mistakes": [
"<= where < was meant.",
"Forgetting to change the condition variable (infinite loop).",
"A stray semicolon: for (...); { } runs the body once."
],
"recap": [
"while, do-while, for.",
"break and continue.",
"Watch < vs <=.",
"for-header variables are loop-scoped."
],
"qs": [
{
"q": "What's printed?",
"w": "Step of 3.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    for (int i = 0; i < 10; i += 3) printf(\"[%d]\", i);\n    printf(\"\\n\");\n    return 0;\n}",
"a": "[0][3][6][9]"
},
{
"q": "How many times does the body of for (int i = 1; i <= 5; i++) run?",
"w": "1 through 5.",
"o": [
"5",
"4",
"6"
],
"a": 0
},
{
"q": "What's printed?",
"w": "do-while runs at least once.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int i = 10;\n    do { printf(\"%d\\n\", i); } while (i < 5);\n    return 0;\n}",
"a": "10"
},
{
"q": "What's printed?",
"w": "Even numbers only.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int total = 0;\n    for (int i = 1; i <= 10; i++) {\n        if (i % 2) continue;\n        total += i;\n    }\n    printf(\"%d\\n\", total);\n    return 0;\n}",
"a": "30"
},
{
"q": "What's printed?",
"w": "The stray semicolon makes an empty loop body.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int i;\n    for (i = 0; i < 3; i++);\n    printf(\"%d\\n\", i);\n    return 0;\n}",
"a": "3"
},
{
"q": "Which loop always runs its body at least once?",
"w": "The test comes at the end.",
"o": [
"do-while",
"while",
"for"
],
"a": 0
}
],
"exOut": "sold 2 packs, 1 left\n   1   2   3   4\n   2   4   6   8\n   3   6   9  12\n1 3 5 7 "
},
{
"t": "Constants, #define and enums",
"m": 10,
"b": "<p>Magic numbers scattered through code are hard to read and change. Name them:</p>\n<pre><code>#define TAX_RATE_BP 725          // preprocessor text replacement (basis points)\nconst int MAX_ITEMS = 50;        // a typed, read-only variable\nenum Size { SMALL, MEDIUM, LARGE };   // named integer constants 0, 1, 2\nenum { FREE_SHIPPING_CENTS = 5000 };  // a common trick for typed integer constants</code></pre>\n<ul><li><code>#define</code> replaces text before compiling: no type, no scope. Wrap expressions in parentheses: <code>#define SQUARE(x) ((x) * (x))</code>.</li><li><code>const</code> variables have a type and scope, and the compiler stops you from assigning to them.</li><li>Enums give names to related integer values; you can set values: <code>enum Status { PLACED = 1, SHIPPED = 2, DELIVERED = 4 };</code>.</li><li>By convention, macros and enum constants are UPPER_CASE.</li></ul>",
"ex": "#include <stdio.h>\n\n#define TAX_RATE_BP 725\n#define SQUARE(x) ((x) * (x))\n#define BAD_SQUARE(x) x * x\n\nenum Size { SMALL, MEDIUM, LARGE };\nenum { FREE_SHIPPING_CENTS = 5000 };\n\nint main(void) {\n    const int subtotal = 4200;\n    int tax = subtotal * TAX_RATE_BP / 10000;\n    printf(\"tax on %d cents: %d\\n\", subtotal, tax);\n    printf(\"free shipping? %s\\n\", subtotal >= FREE_SHIPPING_CENTS ? \"yes\" : \"no\");\n    enum Size s = LARGE;\n    printf(\"LARGE = %d\\n\", s);\n    printf(\"SQUARE(2 + 1) = %d, BAD_SQUARE(2 + 1) = %d\\n\", SQUARE(2 + 1), BAD_SQUARE(2 + 1));\n    return 0;\n}",
"task": "<p>Define <code>#define MAX_PER_ORDER 6</code> and <code>enum Plan { BASIC, PLUS, PRO };</code>. Use a <code>const int prices[] = {999, 1499, 2499};</code> indexed by the plan. For each requested quantity in the starter (plan, qty pairs) print the cost in cents, capping quantity at <code>MAX_PER_ORDER</code>: <code>BASIC x2 = 1998</code>, <code>PRO x6 = 14994</code> (capped from 9), <code>PLUS x1 = 1499</code>. Use a <code>const char *names[]</code> for the plan names.</p>",
"st": "#include <stdio.h>\n\nint main(void) {\n    int plans[] = {0, 2, 1};\n    int qtys[] = {2, 9, 1};\n\n    return 0;\n}",
"ck": "assert(/#define\\s+MAX_PER_ORDER\\s+6/.test(code), \"#define MAX_PER_ORDER 6.\");\nassert(/enum\\s+Plan\\s*\\{\\s*BASIC\\s*,\\s*PLUS\\s*,\\s*PRO\\s*\\}/.test(code), \"Declare enum Plan { BASIC, PLUS, PRO }.\");\nassert(/const\\s+int\\s+prices\\s*\\[\\s*\\]/.test(code), \"Use const int prices[].\");\nassert(out.trim() === \"BASIC x2 = 1998\\nPRO x6 = 14994\\nPLUS x1 = 1499\", \"Check the three lines.\");",
"h": "int q = qtys[i] > MAX_PER_ORDER ? MAX_PER_ORDER : qtys[i];",
"s": "#include <stdio.h>\n\n#define MAX_PER_ORDER 6\n\nenum Plan { BASIC, PLUS, PRO };\n\nint main(void) {\n    const int prices[] = {999, 1499, 2499};\n    const char *names[] = {\"BASIC\", \"PLUS\", \"PRO\"};\n    int plans[] = {0, 2, 1};\n    int qtys[] = {2, 9, 1};\n    for (int i = 0; i < 3; i++) {\n        enum Plan p = plans[i];\n        int q = qtys[i] > MAX_PER_ORDER ? MAX_PER_ORDER : qtys[i];\n        printf(\"%s x%d = %d\\n\", names[p], q, prices[p] * q);\n    }\n    return 0;\n}",
"deeper": "<p><code>BAD_SQUARE(2 + 1)</code> expands to <code>2 + 1 * 2 + 1</code>, which is 5: macros substitute text, not values. Even <code>SQUARE(i++)</code> is broken (it increments twice). Prefer <code>const</code>, enums and (from Level 1) inline functions; keep macros for things only the preprocessor can do.</p>\n<p>In C, unlike C++, a <code>const int</code> isn't a compile-time constant: you can't use it as an array size at file scope or as a case label. That's why <code>enum { N = 50 };</code> is a common idiom.</p>\n<p>Enums in C are just ints: nothing stops you assigning 7 to an <code>enum Size</code>. C23 adds enums with a fixed underlying type.</p>",
"terms": [
[
"magic number",
"An unexplained literal value in code."
],
[
"macro",
"A preprocessor text substitution (#define)."
],
[
"const",
"A qualifier making a variable read-only."
],
[
"enum",
"A set of named integer constants."
]
],
"mistakes": [
"Macros without parentheses.",
"Passing expressions with side effects to macros.",
"Magic numbers repeated across the code."
],
"recap": [
"#define for preprocessor constants and macros.",
"const for typed read-only values.",
"enum for related named integers.",
"Parenthesise macro arguments and bodies."
],
"qs": [
{
"q": "What's printed?",
"w": "3 + 3 * 2.",
"p": 1,
"c": "#include <stdio.h>\n#define DOUBLE(x) x + x\nint main(void) {\n    printf(\"%d\\n\", DOUBLE(3) * 2);\n    return 0;\n}",
"a": "9"
},
{
"q": "What's printed?",
"w": "Values continue from the last one set.",
"p": 1,
"c": "#include <stdio.h>\nenum Color { RED, GREEN = 5, BLUE };\nint main(void) {\n    printf(\"%d %d %d\\n\", RED, GREEN, BLUE);\n    return 0;\n}",
"a": "0 5 6"
},
{
"q": "When does #define substitution happen?",
"w": "Pure text replacement.",
"o": [
"Before compilation, by the preprocessor",
"At run time",
"During linking"
],
"a": 0
},
{
"q": "What happens if you assign to a const variable?",
"w": "The compiler enforces it.",
"o": [
"A compile error",
"It works silently",
"A runtime crash"
],
"a": 0
},
{
"q": "Is a C enum value an integer?",
"w": "C enums are ints.",
"o": [
"Yes",
"No, it's a separate type with no numeric value"
],
"a": 0
},
{
"q": "What's printed?",
"w": "Parentheses make it correct.",
"p": 1,
"c": "#include <stdio.h>\n#define SQ(x) ((x) * (x))\nint main(void) {\n    printf(\"%d\\n\", SQ(1 + 2));\n    return 0;\n}",
"a": "9"
}
],
"exOut": "tax on 4200 cents: 304\nfree shipping? no\nLARGE = 2\nSQUARE(2 + 1) = 9, BAD_SQUARE(2 + 1) = 5"
},
{
"t": "Level project: a unit-price calculator",
"m": 30,
"project": true,
"b": "<p>Shoppers compare value by unit price. Build a calculator over a small product list stored in parallel arrays. Requirements:</p>\n<ul><li>Arrays: names (<code>const char *</code>), price in cents, package size and a unit code char: <code>'g'</code> grams, <code>'k'</code> kilograms, <code>'o'</code> ounces, <code>'c'</code> count.</li><li>Convert every weight to grams with a <code>switch</code> (1 oz = 28.3495 g; use <code>#define GRAMS_PER_OZ 28.3495</code>). Count items have no weight: print <code>per item</code> instead.</li><li>For weighed items print the price per 100 g in cents with one decimal; for count items the price per item.</li><li>Track and print the best value weighed item (lowest price per 100 g) at the end.</li></ul>\n<p>Expected output:</p>\n<pre><code>Rolled oats    $4.49     1.4 kg    32.1 c/100g\nPeanut butter  $3.79    16.0 oz    83.6 c/100g\nCoffee beans   $11.99  340.0 g    352.6 c/100g\nBagels         $5.99       6 ct    99.8 c/item\nBest value: Rolled oats</code></pre>",
"ex": "#include <stdio.h>\n\nint main(void) {\n    const char *names[] = {\"tea\", \"rice\"};\n    int cents[] = {399, 650};\n    double grams[] = {100, 2000};\n    for (int i = 0; i < 2; i++) {\n        printf(\"%-6s %6.1f c/100g\\n\", names[i], cents[i] / grams[i] * 100);\n    }\n    return 0;\n}",
"task": "<p>Build the calculator in the starter so it prints the expected output exactly.</p>",
"st": "#include <stdio.h>\n\n#define GRAMS_PER_OZ 28.3495\n\nint main(void) {\n    const char *names[] = {\"Rolled oats\", \"Peanut butter\", \"Coffee beans\", \"Bagels\"};\n    int cents[] = {449, 379, 1199, 599};\n    double size[] = {1.4, 16, 340, 6};\n    char unit[] = {'k', 'o', 'g', 'c'};\n\n    return 0;\n}",
"ck": "assert(/switch\\s*\\(\\s*unit\\s*\\[/.test(code), \"Use a switch on the unit code.\");\nassert(/GRAMS_PER_OZ/.test(code.replace(/#define\\s+GRAMS_PER_OZ[^\\n]*/, \"\")), \"Use GRAMS_PER_OZ in the conversion.\");\nassert(out.replace(/\\s+$/, \"\") === \"Rolled oats    $4.49     1.4 kg    32.1 c/100g\\nPeanut butter  $3.79    16.0 oz    83.6 c/100g\\nCoffee beans   $11.99  340.0 g    352.6 c/100g\\nBagels         $5.99       6 ct    99.8 c/item\\nBest value: Rolled oats\", \"Match the expected output exactly, including spacing.\");",
"h": "Format string for weighed lines: \"%-14s $%-6.2f %5.1f %-2s %7.1f c/100g\\n\" with cents[i] / 100.0 as the price.",
"s": "#include <stdio.h>\n\n#define GRAMS_PER_OZ 28.3495\n\nint main(void) {\n    const char *names[] = {\"Rolled oats\", \"Peanut butter\", \"Coffee beans\", \"Bagels\"};\n    int cents[] = {449, 379, 1199, 599};\n    double size[] = {1.4, 16, 340, 6};\n    char unit[] = {'k', 'o', 'g', 'c'};\n    int best = -1;\n    double best_per100 = 0;\n\n    for (int i = 0; i < 4; i++) {\n        double grams = 0;\n        const char *label = \"\";\n        switch (unit[i]) {\n            case 'g': grams = size[i]; label = \"g\"; break;\n            case 'k': grams = size[i] * 1000; label = \"kg\"; break;\n            case 'o': grams = size[i] * GRAMS_PER_OZ; label = \"oz\"; break;\n            case 'c': grams = 0; label = \"ct\"; break;\n            default: label = \"?\";\n        }\n        if (unit[i] == 'c') {\n            printf(\"%-14s $%-6.2f %5d %-2s %7.1f c/item\\n\", names[i], cents[i] / 100.0,\n                   (int) size[i], label, cents[i] / size[i]);\n        } else {\n            double per100 = cents[i] / grams * 100;\n            printf(\"%-14s $%-6.2f %5.1f %-2s %7.1f c/100g\\n\", names[i], cents[i] / 100.0,\n                   size[i], label, per100);\n            if (best == -1 || per100 < best_per100) {\n                best = i;\n                best_per100 = per100;\n            }\n        }\n    }\n    printf(\"Best value: %s\\n\", best >= 0 ? names[best] : \"none\");\n    return 0;\n}",
"deeper": "<p>Parallel arrays work but are fragile: nothing ties <code>names[2]</code> to <code>cents[2]</code>. Level 3's <code>struct</code> groups each product's fields into one value, which is how you'd write this for real.</p>\n<p>Lining up columns exactly is a good exercise in reading format specifiers; real reports often compute widths from the data instead of hard-coding them (<code>%*s</code> takes the width as an argument).</p>\n<p>US retailers are required in many states to show unit prices on shelf tags, though the units vary (per ounce, per pound, per count), which is exactly the conversion problem this solves.</p>",
"terms": [
[
"unit price",
"Price divided by quantity, for comparing value."
],
[
"parallel arrays",
"Several arrays whose same index describes one item."
],
[
"conversion factor",
"A constant multiplier between units, like grams per ounce."
]
],
"mistakes": [
"Mixing units without converting.",
"Integer division in the per-100 g calculation.",
"Forgetting count items have no weight."
],
"recap": [
"switch to convert units.",
"#define for the conversion factor.",
"Width and precision for aligned columns.",
"Track the best value while looping."
],
"mac": "<p>On your Mac, compile with <code>cc -std=c17 -Wall -Wextra -o unit main.c &amp;&amp; ./unit</code>. Try removing the <code>default:</code> case and adding <code>-Wswitch-default</code> to see the compiler's warning.</p>",
"qs": [
{
"q": "How many grams is 16 oz (one decimal)?",
"w": "16 × 28.3495.",
"a": "453.6"
},
{
"q": "What's printed?",
"w": "Splitting cents into dollars and cents.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    int c = 1199;\n    printf(\"$%d.%02d\\n\", c / 100, c % 100);\n    return 0;\n}",
"a": "$11.99"
},
{
"q": "What's printed?",
"w": "Cents per 100 g.",
"p": 1,
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"%.1f\\n\", 449 / 1400.0 * 100);\n    return 0;\n}",
"a": "32.1"
},
{
"q": "Which C feature would group a product's name, price and size into one value?",
"w": "Level 3.",
"o": [
"struct",
"enum",
"switch"
],
"a": 0
},
{
"q": "What does %-14s do?",
"w": "The minus means left.",
"o": [
"Left-aligns a string in 14 columns",
"Prints 14 characters maximum",
"Right-aligns in 14 columns"
],
"a": 0
},
{
"q": "Why would 449 / 1400 * 100 print 0 if all were ints?",
"w": "Use a double operand.",
"o": [
"Integer division truncates 449 / 1400 to 0",
"printf can't print ints",
"100 is a double"
],
"a": 0
}
],
"exOut": "tea     399.0 c/100g\nrice     32.5 c/100g"
}
],
"predict": [
{
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"%d\\n\", 10 / 4 * 4);\n    return 0;\n}",
"o": [
"8",
"10",
"10.0"
],
"a": "8",
"why": "10 / 4 is 2."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int a = 5, b = 2;\n    printf(\"%.2f\\n\", (double) a / b);\n    return 0;\n}",
"o": [
"2.50",
"2.00"
],
"a": "2.50",
"why": "The cast happens before dividing."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    char c = 'a';\n    c += 2;\n    printf(\"%c\\n\", c);\n    return 0;\n}",
"o": [
"c",
"99",
"a2"
],
"a": "c",
"why": "chars are small integers."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int x = 7;\n    int y = x++;\n    int z = ++x;\n    printf(\"%d %d %d\\n\", x, y, z);\n    return 0;\n}",
"o": [
"9 7 9",
"9 8 9",
"8 7 8"
],
"a": "9 7 9",
"why": "x++ yields the old value; ++x the new one."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int n = 3;\n    while (n--) printf(\"%d\", n);\n    printf(\"\\n\");\n    return 0;\n}",
"o": [
"210",
"321",
"3210"
],
"a": "210",
"why": "n-- tests the old value, then decrements."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"[%-4s][%4s]\\n\", \"ab\", \"cd\");\n    return 0;\n}",
"o": [
"[ab  ][  cd]",
"[  ab][cd  ]"
],
"a": "[ab  ][  cd]",
"why": "Minus means left-aligned."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int s = 0;\n    for (int i = 0; i < 5; i++) {\n        if (i == 3) break;\n        s += i;\n    }\n    printf(\"%d\\n\", s);\n    return 0;\n}",
"o": [
"3",
"10",
"6"
],
"a": "3",
"why": "0 + 1 + 2."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"%d\\n\", 1 + 2 * 3 % 4);\n    return 0;\n}",
"o": [
"3",
"1",
"7"
],
"a": "3",
"why": "* and % first, left to right: 6 % 4 = 2."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    printf(\"%d\\n\", -1 < 1u);\n    return 0;\n}",
"o": [
"0",
"1"
],
"a": "0",
"why": "-1 converts to a huge unsigned value."
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int x = 5;\n    if (x > 3)\n        if (x > 10) printf(\"big\\n\");\n    else printf(\"small\\n\");\n    return 0;\n}",
"o": [
"small",
"Nothing",
"big"
],
"a": "small",
"why": "The else belongs to the nearest if (dangling else), despite the indentation."
}
],
"bugs": [
{
"c": "#include <stdio.h>\nint main(void) {\n    int items = 7, boxes = 2;\n    double per_box = items / boxes;\n    printf(\"%.1f\\n\", per_box);\n    return 0;\n}",
"o": "3.5",
"tip": "items / boxes is integer division (3) before the conversion. Cast first.",
"fix": "#include <stdio.h>\nint main(void) {\n    int items = 7, boxes = 2;\n    double per_box = (double) items / boxes;\n    printf(\"%.1f\\n\", per_box);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int total = 0;\n    for (int i = 1; i < 10; i++) total += i;\n    printf(\"sum 1..10 = %d\\n\", total);\n    return 0;\n}",
"o": "sum 1..10 = 55",
"tip": "Off by one: < 10 stops at 9. Use <= 10.",
"fix": "#include <stdio.h>\nint main(void) {\n    int total = 0;\n    for (int i = 1; i <= 10; i++) total += i;\n    printf(\"sum 1..10 = %d\\n\", total);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int stock = 0;\n    if (stock = 0) printf(\"out of stock\\n\");\n    else printf(\"in stock\\n\");\n    return 0;\n}",
"o": "out of stock",
"tip": "= assigns 0 (false). Compare with ==.",
"fix": "#include <stdio.h>\nint main(void) {\n    int stock = 0;\n    if (stock == 0) printf(\"out of stock\\n\");\n    else printf(\"in stock\\n\");\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    char status = 'S';\n    switch (status) {\n        case 'P': printf(\"placed\\n\");\n        case 'S': printf(\"shipped\\n\");\n        case 'D': printf(\"delivered\\n\");\n    }\n    return 0;\n}",
"o": "shipped",
"tip": "Missing break statements cause fall-through.",
"fix": "#include <stdio.h>\nint main(void) {\n    char status = 'S';\n    switch (status) {\n        case 'P': printf(\"placed\\n\"); break;\n        case 'S': printf(\"shipped\\n\"); break;\n        case 'D': printf(\"delivered\\n\"); break;\n    }\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    double price = 4.5;\n    int qty = 3;\n    printf(\"total %d\\n\", price * qty);\n    return 0;\n}",
"o": "total 13.50",
"tip": "%d with a double is undefined behaviour. Use %.2f.",
"fix": "#include <stdio.h>\nint main(void) {\n    double price = 4.5;\n    int qty = 3;\n    printf(\"total %.2f\\n\", price * qty);\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\n#define AREA(w, h) w * h\nint main(void) {\n    printf(\"%d\\n\", AREA(2 + 3, 4));\n    return 0;\n}",
"o": "20",
"tip": "The macro expands to 2 + 3 * 4. Parenthesise the parameters and body.",
"fix": "#include <stdio.h>\n#define AREA(w, h) ((w) * (h))\nint main(void) {\n    printf(\"%d\\n\", AREA(2 + 3, 4));\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    for (int i = 1; i <= 9; i++) {\n        if (i % 2 == 0) printf(\"%d \", i);\n    }\n    printf(\"<- odd numbers\\n\");\n    return 0;\n}",
"o": "1 3 5 7 9 <- odd numbers",
"tip": "i % 2 == 0 selects even numbers. Odd numbers have remainder 1.",
"fix": "#include <stdio.h>\nint main(void) {\n    for (int i = 1; i <= 9; i++) {\n        if (i % 2 == 1) printf(\"%d \", i);\n    }\n    printf(\"<- odd numbers\\n\");\n    return 0;\n}"
},
{
"c": "#include <stdio.h>\nint main(void) {\n    int pct = 15;\n    int cents = 2000;\n    int tip = pct / 100 * cents;\n    printf(\"tip %d\\n\", tip);\n    return 0;\n}",
"o": "tip 300",
"tip": "15 / 100 is 0 in integer division. Multiply first: cents * pct / 100.",
"fix": "#include <stdio.h>\nint main(void) {\n    int pct = 15;\n    int cents = 2000;\n    int tip = cents * pct / 100;\n    printf(\"tip %d\\n\", tip);\n    return 0;\n}"
}
]
});
